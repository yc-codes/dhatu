// Generates src/generated/api-reference.json: the props of every exported part of every registry
// component, read from the TypeScript types. A prop is listed when Dhatu declares it or the wrapped
// Base UI part does; native HTML attributes are left out. Run through `bun run registry:build`.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { type JSDocableNode, Node, Project, type Symbol as TsSymbol, type Type, ts } from 'ts-morph';

export interface ApiProp {
  name: string;
  type: string;
  default?: string;
  description?: string;
  required?: boolean;
  /** `dhatu` when the component declares the prop, `base-ui` when it comes from the wrapped part. */
  source: 'dhatu' | 'base-ui';
}
export interface ApiPart {
  name: string;
  props: ApiProp[];
}
export type ApiReference = Record<string, ApiPart[]>;

const root = path.join(import.meta.dirname, '..');
const project = new Project({ tsConfigFilePath: path.join(root, 'tsconfig.json'), skipAddingFilesFromTsConfig: true });
const files = project.addSourceFilesAtPaths(path.join(root, 'registry/dhatu/ui/*.tsx'));

// Present on every part; documented once in the handbook instead of in every table.
const universal = new Set(['className', 'style', 'children', 'render', 'ref', 'key']);
const typeFlags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

function clean(text: string) {
  return text
    .replace(/import\("[^"]+"\)\./g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Type text in the docs' house style: single quotes, and React's ref union under its public name. */
function tidy(text: string) {
  const ref = text.match(/^\(\(instance: (\w+) \| null\) => .*DO_NOT_USE.*React\.RefObject<\1 \| null>$/);
  return (ref ? `React.Ref<${ref[1]}>` : text).replace(/\b(\w+)Primitive\./g, '$1.').replace(/"([^"]*)"/g, "'$1'");
}

/** The type as written for a reader: no `undefined` or `null` arms, which only mark the prop optional. */
function typeText(type: Type, at: Node) {
  const arms = type.isUnion() ? type.getUnionTypes().filter((arm) => !arm.isUndefined() && !arm.isNull()) : [type];
  // `boolean` is the union `false | true`; show it as one arm.
  const texts = [...new Set(arms.map((arm) => clean(arm.getText(at, typeFlags))))];
  const hasBoolean = texts.includes('true') && texts.includes('false');
  const shown = hasBoolean ? ['boolean', ...texts.filter((text) => text !== 'true' && text !== 'false')] : texts;
  return tidy(shown.map((text) => (text.includes('=>') && shown.length > 1 ? `(${text})` : text)).join(' | '));
}

function jsDoc(symbol: TsSymbol) {
  for (const declaration of symbol.getDeclarations()) {
    if (!Node.isJSDocable(declaration)) continue;
    const doc = (declaration as JSDocableNode).getJsDocs().at(-1);
    if (!doc) continue;
    const fallback = doc.getTags().find((tag) => tag.getTagName() === 'default');
    return {
      description: clean(doc.getDescription()) || undefined,
      default: fallback ? clean(fallback.getCommentText() ?? '') || undefined : undefined,
    };
  }
  return {};
}

/** Defaults a component sets itself: destructuring defaults, then the `defaultVariants` of any cva helper it calls. */
function ownDefaults(declaration: Node, cvaDefaults: Map<string, Record<string, string>>) {
  const defaults: Record<string, string> = {};
  const fn = Node.isFunctionDeclaration(declaration)
    ? declaration
    : Node.isVariableDeclaration(declaration)
      ? declaration.getInitializerIfKind(ts.SyntaxKind.ArrowFunction)
      : undefined;
  if (!fn) return defaults;
  for (const [helper, values] of cvaDefaults) {
    if (fn.getDescendantsOfKind(ts.SyntaxKind.CallExpression).some((call) => call.getExpression().getText() === helper))
      Object.assign(defaults, values);
  }
  const binding = fn.getParameters()[0]?.getNameNode();
  if (binding && Node.isObjectBindingPattern(binding)) {
    for (const element of binding.getElements()) {
      const initializer = element.getInitializer();
      if (initializer)
        defaults[(element.getPropertyNameNode() ?? element.getNameNode()).getText()] = initializer.getText();
    }
  }
  return defaults;
}

const reference: ApiReference = {};

for (const file of files.sort((a, b) => a.getBaseName().localeCompare(b.getBaseName()))) {
  const filePath = file.getFilePath();
  const cvaDefaults = new Map<string, Record<string, string>>();
  for (const variable of file.getVariableDeclarations()) {
    const call = variable.getInitializerIfKind(ts.SyntaxKind.CallExpression);
    if (call?.getExpression().getText() !== 'cva') continue;
    const config = call.getArguments()[1];
    const defaults = Node.isObjectLiteralExpression(config) ? config.getProperty('defaultVariants') : undefined;
    const literal = Node.isPropertyAssignment(defaults) ? defaults.getInitializer() : undefined;
    const values: Record<string, string> = {};
    if (Node.isObjectLiteralExpression(literal)) {
      for (const property of literal.getProperties()) {
        if (Node.isPropertyAssignment(property))
          values[property.getName()] = property.getInitializer()?.getText() ?? '';
      }
    }
    cvaDefaults.set(variable.getName(), values);
  }

  const parts: ApiPart[] = [];
  for (const [name, declarations] of file.getExportedDeclarations()) {
    const declaration = declarations[0];
    if (!/^[A-Z]/.test(name) || !declaration) continue;
    if (!Node.isFunctionDeclaration(declaration) && !Node.isVariableDeclaration(declaration)) continue;
    const signature = declaration.getType().getCallSignatures()[0];
    const parameter = signature?.getParameters()[0];
    if (!signature) continue;
    const defaults = ownDefaults(declaration, cvaDefaults);
    const props: ApiProp[] = [];
    for (const symbol of parameter?.getTypeAtLocation(declaration).getApparentProperties() ?? []) {
      const propName = symbol.getName();
      if (universal.has(propName) || propName.startsWith('data-') || propName.startsWith('aria-')) continue;
      const declaredIn = symbol.getDeclarations().map((node) => node.getSourceFile().getFilePath() as string);
      const own =
        declaredIn.length === 0 || declaredIn.some((p) => p === filePath || p.includes('class-variance-authority'));
      const baseUi = declaredIn.some((p) => p.includes('/@base-ui/'));
      // Everything else is a native attribute from React's own types.
      if (!own && !baseUi && !declaredIn.some((p) => p.includes('/registry/dhatu/'))) continue;
      const docs = jsDoc(symbol);
      const fallback = defaults[propName] ?? docs.default;
      props.push({
        name: propName,
        type: typeText(symbol.getTypeAtLocation(declaration), declaration),
        ...(fallback ? { default: fallback.replace(/^"(.*)"$/, "'$1'") } : {}),
        ...(docs.description ? { description: docs.description } : {}),
        ...(symbol.isOptional() ? {} : { required: true }),
        source: baseUi && !own ? 'base-ui' : 'dhatu',
      });
    }
    // Dhatu's own props first, then Base UI's, each in alphabetical order.
    props.sort((a, b) => Number(a.source !== 'dhatu') - Number(b.source !== 'dhatu') || a.name.localeCompare(b.name));
    parts.push({ name, props });
  }
  // Source order, which follows how the parts nest.
  parts.sort(
    (a, b) => (file.getFullText().indexOf(` ${a.name}`) ?? 0) - (file.getFullText().indexOf(` ${b.name}`) ?? 0),
  );
  reference[file.getBaseNameWithoutExtension()] = parts;
}

await writeFile(path.join(root, 'src/generated/api-reference.json'), `${JSON.stringify(reference, null, 2)}\n`);
const count = Object.values(reference).reduce((sum, parts) => sum + parts.length, 0);
console.log(`✓ src/generated/api-reference.json (${Object.keys(reference).length} components, ${count} parts)`);
