"""Print the hero's Sculta scene. Pipe into sculta eval --scene --out 24-cell.glb."""

import json
import sys
from itertools import product
from math import cos, pi, sin, sqrt


def normalize(vector):
    length = sqrt(sum(x * x for x in vector))
    return [x / length for x in vector]


def project(vector, turn=0):
    # Rotate in two 4D planes before choosing the 3D viewing orientation.
    v = normalize(vector)
    for a, b, angle in [(0, 3, .31 + turn), (1, 3, -.24), (2, 3, .2), (0, 2, .48), (1, 2, -.25)]:
        v[a], v[b] = v[a] * cos(angle) - v[b] * sin(angle), v[a] * sin(angle) + v[b] * cos(angle)
    return [2 * value / (1.36 - v[3]) for value in v[:3]]


def coords(values):
    return '(' + ','.join(f'{v:.5f}' for v in values) + ')'


def curve(start, end, turn=0):
    # Normalized interpolation follows the short great-circle arc between vertices.
    points = []
    for step in range(13):
        p = [a + (b - a) * step / 12 for a, b in zip(start, end)]
        points.append(project(p, turn))
    return points


# The 24 permutations of (±1, ±1, 0, 0) have 96 nearest-neighbour edges.
vertices = [v for v in product([-1, 0, 1], repeat=4) if sum(x*x for x in v) == 2]
profile = ','.join(coords((.066*cos(i*pi/6), .066*sin(i*pi/6))) for i in range(12))
alloy = 'mat("alloy",color=(0.72,0.75,0.78))'
enamel = 'mat("enamel",color=(0.98,0.03,0.03))'
# Export corresponding samples for the two 4D views in Sculta GLB (Y-up) space.
if '--paths' in sys.argv:
    paths = {}
    for i, start in enumerate(vertices):
        for j, end in enumerate(vertices[:i]):
            if sum(a*b for a, b in zip(start, end)) == 1:
                paths[f'rail{i}_{j}'] = [
                    [[x, z, -y] for x, y, z in curve(start, end, turn)] for turn in (0, .55)
                ]
    print(json.dumps(paths))
    sys.exit(0)

for i, start in enumerate(vertices):
    print(f'joint{i} = sphere(0.071) | move{coords(project(start))} | {alloy}')
    for j, end in enumerate(vertices[:i]):
        if sum(a*b for a, b in zip(start, end)) == 1:
            finish = enamel if start[3] == end[3] else alloy
            path = ','.join(coords(p) for p in curve(start, end))
            print(f'rail{i}_{j} = sweep([{profile}],[{path}]) | {finish}')
