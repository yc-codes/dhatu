// Offline asset tool. Install @gltf-transform/core and three in the asset tool environment.
// Usage: build-motion.mjs sculta.glb paths.json reveal|projection|projection-mobile output.glb
// Generate paths.json with python3 24-cell.py --paths.
import { readFile } from 'node:fs/promises';
import { Document, NodeIO } from '@gltf-transform/core';
import { Quaternion, Vector3 } from 'three';

const io = new NodeIO();
const source = await io.read(process.argv[2]);
const doc = new Document();
const buffer = doc.createBuffer();
const mesh = doc.createMesh('24-cell');
const node = doc.createNode('Sculpture').setMesh(mesh);
doc.createScene().addChild(node);
const paths = JSON.parse(await readFile(process.argv[3], 'utf8'));
const variant = process.argv[4];
if (!['reveal', 'projection', 'projection-mobile'].includes(variant)) throw new Error('Choose reveal or projection.');
const projection = variant.startsWith('projection');
const rails = source
  .getRoot()
  .listNodes()
  .filter((part) => part.getName().startsWith('rail'));
const forward = new Vector3(0.56, 0.43, 0.71).normalize();
const right = new Vector3(forward.z, 0, -forward.x).normalize();

function openShell(point) {
  const front = Math.max(0, Math.min(1, (point.dot(forward) + 0.2) / 1.6));
  const lateral = point.dot(right);
  return point.clone().addScaledVector(right, 0.95 * Math.tanh(2.6 * lateral) * front * front);
}

// Match vertices of the Sculta tube (including cap duplicates) to its sampled centreline.
function nearestSegment(point, path) {
  let bestDistance = Infinity;
  let nearest;
  for (let i = 1; i < path.length; i++) {
    const axis = path[i].clone().sub(path[i - 1]);
    const t = Math.max(
      0,
      Math.min(
        1,
        point
          .clone()
          .sub(path[i - 1])
          .dot(axis) / axis.lengthSq(),
      ),
    );
    const center = path[i - 1].clone().addScaledVector(axis, t);
    const distance = point.distanceToSquared(center);
    if (distance < bestDistance) {
      bestDistance = distance;
      nearest = { i, t, center, axis };
    }
  }
  return nearest;
}

function attribute(type, values, ArrayType = Float32Array) {
  return doc.createAccessor().setType(type).setArray(new ArrayType(values)).setBuffer(buffer);
}
// Two quarter-cycle poses let the GPU synthesize a continuous traveling wave.
const phases = [0, Math.PI / 2];
for (const name of ['alloy', 'enamel']) {
  const pos = [],
    normals = [],
    delta = [],
    normalDelta = [],
    indices = [];
  const ripple = phases.map(() => ({ positions: [], normals: [] }));
  for (const rail of rails) {
    const primitive = rail.getMesh().listPrimitives()[0];
    if (primitive.getMaterial().getName() !== name) continue;
    const [path, projected] = paths[rail.getName()].map((points) => points.map((p) => new Vector3(...p)));
    const nextPath = projection ? projected : path.map(openShell);
    const origin = path[0],
      chord = path.at(-1).clone().sub(origin);
    const tangent = chord.clone().normalize();
    const midpoint = path[Math.floor(path.length / 2)];
    if (variant === 'projection-mobile' && midpoint.length() < 1.12) continue;
    const across = midpoint.clone().cross(tangent).normalize();
    const outward = tangent.clone().cross(across).normalize();
    const phase = midpoint.y * 1.4 + midpoint.z * 0.9 + midpoint.x * 0.6;
    const amplitude = Math.min(0.33, chord.length() * 0.24);
    const radiusScale = projection ? 0.65 : 0.62 + 0.38 * Math.min(1, midpoint.length() / 2.6);
    const positions = primitive.getAttribute('POSITION');
    const offset = pos.length / 3;
    for (const index of primitive.getIndices().getArray()) indices.push(index + offset);
    for (let i = 0; i < positions.getCount(); i++) {
      const vertex = new Vector3(...positions.getElement(i, [])).add(new Vector3(...rail.getTranslation()));
      const n = new Vector3(...primitive.getAttribute('NORMAL').getElement(i, []));
      const sample = nearestSegment(vertex, path);
      const crossSection = vertex.clone().sub(sample.center).multiplyScalar(radiusScale);
      const p = sample.center.clone().add(crossSection);
      const t = Math.max(0, Math.min(1, p.clone().sub(origin).dot(chord) / chord.lengthSq()));
      // A flat envelope at each joint keeps the ends and their tangents fixed.
      const u = Math.max(0, Math.min(1, (t - 0.09) / 0.82));
      const envelope = Math.sin(Math.PI * u) ** 2;
      const slope = Math.PI * Math.sin(2 * Math.PI * u);
      phases.forEach((shift, k) => {
        const angle = phase + u * Math.PI + shift;
        const bend = outward
          .clone()
          .multiplyScalar(Math.sin(angle))
          .addScaledVector(across, 0.48 * Math.cos(angle));
        const twist = outward
          .clone()
          .multiplyScalar(Math.cos(angle))
          .addScaledVector(across, -0.48 * Math.sin(angle));
        ripple[k].positions.push(
          ...bend
            .clone()
            .multiplyScalar(amplitude * envelope)
            .toArray(),
        );
        const derivative = bend.multiplyScalar(slope).addScaledVector(twist, Math.PI * envelope);
        const corrected = n
          .clone()
          .addScaledVector(tangent, (-amplitude * derivative.dot(n)) / (0.82 * chord.length()));
        ripple[k].normals.push(...corrected.normalize().sub(n).toArray());
      });
      const j = sample.i;
      const targetAxis = nextPath[j]
        .clone()
        .sub(nextPath[j - 1])
        .normalize();
      const rotation = new Quaternion().setFromUnitVectors(sample.axis.normalize(), targetAxis);
      const rotated = n.clone().applyQuaternion(rotation);
      const target = nextPath[j - 1].clone().lerp(nextPath[j], sample.t).add(crossSection.applyQuaternion(rotation));
      pos.push(...p.toArray());
      normals.push(...n.toArray());
      delta.push(...target.sub(p).toArray());
      normalDelta.push(...rotated.sub(n).toArray());
    }
  }
  const coating = name === 'enamel';
  const material = doc
    .createMaterial(name)
    .setBaseColorFactor(coating ? [0.01, 0.22, 0.24, 1] : [0.44, 0.49, 0.57, 1])
    .setMetallicFactor(coating ? 0.35 : 0.78)
    .setRoughnessFactor(coating ? 0.33 : 0.42);
  const folded = doc
    .createPrimitive()
    .setMaterial(material)
    .setIndices(attribute('SCALAR', indices, Uint16Array))
    .setAttribute('POSITION', attribute('VEC3', pos))
    .setAttribute('NORMAL', attribute('VEC3', normals))
    .addTarget(
      doc
        .createPrimitiveTarget()
        .setAttribute('POSITION', attribute('VEC3', delta))
        .setAttribute('NORMAL', attribute('VEC3', normalDelta)),
    );
  for (const pose of ripple) {
    folded.addTarget(
      doc
        .createPrimitiveTarget()
        .setAttribute('POSITION', attribute('VEC3', pose.positions))
        .setAttribute('NORMAL', attribute('VEC3', pose.normals)),
    );
  }
  mesh.addPrimitive(folded);
}
mesh.setWeights([0, 0, 0]);
function clip(name, times, weights) {
  const sampler = doc
    .createAnimationSampler()
    .setInput(attribute('SCALAR', times))
    .setOutput(attribute('SCALAR', weights));
  doc
    .createAnimation(name)
    .addSampler(sampler)
    .addChannel(doc.createAnimationChannel().setTargetNode(node).setTargetPath('weights').setSampler(sampler));
}
const turns = Array.from({ length: 65 }, (_, i) => i / 64);
clip(
  'Ripple',
  turns.map((t) => t * 6.8),
  turns.flatMap((t) => [0, Math.cos(t * Math.PI * 2), Math.sin(t * Math.PI * 2)]),
);
clip(
  'Scroll',
  turns.map((t) => t * 6.8),
  turns.flatMap((t) => [1, 0.55 * Math.cos(t * Math.PI * 2), 0.55 * Math.sin(t * Math.PI * 2)]),
);
await io.write(process.argv[5], doc);
