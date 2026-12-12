import { readFileSync, readdirSync } from 'node:fs';
import { load } from 'js-yaml';
import ts from 'typescript';

const spec = load(readFileSync('openapi.yaml', 'utf8'));
const verbs = new Set(['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'HEAD', 'OPTIONS']);
const documented = new Set();
for (const [path, methods] of Object.entries(spec.paths)) {
  for (const key of Object.keys(methods)) {
    if (verbs.has(key.toUpperCase())) documented.add(key.toUpperCase() + ' ' + path);
  }
}

const implemented = new Set();
for (const file of readdirSync('app/api', { recursive: true })) {
  const name = file.replaceAll('\\', '/');
  if (!name.endsWith('/route.ts') || name === 'auth/[...nextauth]/route.ts') continue;
  const path = '/api/' + name.slice(0, -9).replace(/\[([^\]]+)\]/g, '{$1}');
  const source = ts.createSourceFile(file, readFileSync('app/api/' + file, 'utf8'), ts.ScriptTarget.Latest);
  for (const statement of source.statements) {
    if (!statement.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    const names = ts.isVariableStatement(statement)
      ? statement.declarationList.declarations.map(d => d.name.getText(source))
      : ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)
        ? statement.exportClause.elements.map(el => el.name.text)
        : [statement.name?.text];
    for (const verb of names) if (verbs.has(verb)) implemented.add(verb + ' ' + path);
  }
}
for (const [left, right, message] of [[implemented, documented, 'Missing documentation'], [documented, implemented, 'Missing handler']]) {
  for (const key of left) if (!right.has(key)) {
    console.error(message, key);
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log(implemented.size, 'API operations match OpenAPI.');
