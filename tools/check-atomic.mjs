import { readFileSync, readdirSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));
const lib = resolve(root, 'design-system/src/lib');
const app = resolve(root, 'src/app');

// Les dépendances entre voisins d'un même niveau restent possibles, par exemple UiTabs / UiTab.
const allowed = {
  foundations: [],
  atoms: ['foundations'],
  layout: ['foundations'],
  molecules: ['foundations', 'layout', 'atoms'],
  organisms: ['foundations', 'layout', 'atoms', 'molecules'],
};

const violations = [];
function check(file, message) {
  violations.push(relative(root, file) + ' — ' + message);
}

function imports(file) {
  const text = readFileSync(file, 'utf8');
  return file.endsWith('.ts')
    ? ts.preProcessFile(text, true, true).importedFiles.map((ref) => ref.fileName)
    : Array.from(text.matchAll(/@(?:use|forward|import)\s+['"]([^'"]+)['"]/g), (match) => match[1]);
}

function layer(path) {
  return relative(lib, path).split(sep)[0];
}

for (const path of [lib, app]) {
  for (const name of readdirSync(path, { recursive: true })) {
    if (!/\.(ts|scss)$/.test(name) || name.endsWith('.spec.ts')) continue;
    const file = resolve(path, name);
    const from = layer(file);
    if (path === lib && !Object.hasOwn(allowed, from) && name !== 'core-ui.ts') {
      check(file, 'Dossier non classé');
      continue;
    }
    for (const specifier of imports(file)) {
      const target = resolve(dirname(file), specifier);
      if (path === app) {
        if (
          specifier.startsWith('core-ui/') ||
          target.startsWith(resolve(root, 'design-system') + sep)
        ) {
          check(file, 'Utiliser le point d’entrée core-ui');
        }
      } else if (specifier.startsWith('.') || /^core-ui(?:\/|$)/.test(specifier)) {
        const to = layer(target);
        if (from !== to && !allowed[from]?.includes(to)) {
          check(file, 'Dépendance interdite vers ' + specifier);
        }
      }
    }
  }
}

if (violations.length) {
  console.error(violations.join('\n'));
  process.exitCode = 1;
} else {
  console.log('CoRe UI — dépendances entre niveaux conformes.');
}
