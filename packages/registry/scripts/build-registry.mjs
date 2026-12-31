import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const regRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(regRoot, '..', '..');

const distFree = path.join(regRoot, 'dist', 'r');
const distPro = path.join(regRoot, 'dist', 'r', 'pro');
const docsFree = path.join(repoRoot, 'apps', 'docs', 'public', 'r');
const docsPro = path.join(repoRoot, 'apps', 'docs', 'public', 'r', 'pro');

for (const d of [distFree, distPro, docsFree, docsPro]) {
  fs.mkdirSync(d, { recursive: true });
}

function buildCatalog(manifestFile, outDirs) {
  const manifest = JSON.parse(fs.readFileSync(path.join(regRoot, manifestFile), 'utf8'));
  const indexItems = [];

  for (const item of manifest.items) {
    const builtFiles = (item.files || []).map(f => {
      const absPath = path.resolve(regRoot, f.path);
      const content = fs.readFileSync(absPath, 'utf8');
      return {
        path: f.target || f.path,
        type: f.type,
        target: f.target,
        content
      };
    });

    const registryItem = {
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      ...(item.dependencies ? { dependencies: item.dependencies } : {}),
      ...(item.registryDependencies ? { registryDependencies: item.registryDependencies } : {}),
      files: builtFiles
    };

    for (const dir of outDirs) {
      fs.writeFileSync(
        path.join(dir, `${item.name}.json`),
        JSON.stringify(registryItem, null, 2) + '\n'
      );
    }

    indexItems.push({
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
      dependencies: item.dependencies || [],
      registryDependencies: item.registryDependencies || []
    });
  }

  const indexPayload = {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: manifest.name,
    homepage: manifest.homepage,
    count: indexItems.length,
    items: indexItems
  };

  for (const dir of outDirs) {
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(indexPayload, null, 2) + '\n');
  }

  return indexItems.length;
}

const freeCount = buildCatalog('registry.json', [distFree, docsFree]);
const proCount = buildCatalog('registry-pro.json', [distPro, docsPro]);

console.log(`Built NFTR Registry successfully:`);
console.log(`- @nftr (Free): ${freeCount} items -> apps/docs/public/r/{name}.json`);
console.log(`- @nftr-pro (Pro): ${proCount} items -> apps/docs/public/r/pro/{name}.json`);
