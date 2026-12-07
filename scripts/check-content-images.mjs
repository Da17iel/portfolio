import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { isAbsolute, relative, resolve, sep } from 'node:path';

const projectsDirectory = resolve('src/content/projects');
const publicDirectory = resolve('public');
const projectFiles = readdirSync(projectsDirectory, { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => resolve(projectsDirectory, entry.name));

const errors = [];

for (const filePath of projectFiles) {
  const content = readFileSync(filePath, 'utf8');
  const relativeFilePath = relative(process.cwd(), filePath);
  const references = [];

  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (frontmatter) {
    for (const [index, line] of frontmatter[1].split(/\r?\n/).entries()) {
      const imageField = line.match(/^image:\s*(?:"([^"]*)"|'([^']*)'|([^#\s]+))\s*(?:#.*)?$/);
      if (imageField) {
        references.push({ url: imageField[1] ?? imageField[2] ?? imageField[3], line: index + 2 });
      }
    }
  }

  const markdownImagePattern = /!\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^)]*["'])?\s*\)/g;
  for (const match of content.matchAll(markdownImagePattern)) {
    const line = content.slice(0, match.index).split(/\r?\n/).length;
    references.push({ url: match[1] ?? match[2], line });
  }

  for (const reference of references) {
    if (!reference.url.startsWith('/') || reference.url.startsWith('//')) {
      continue;
    }

    let decodedPath;
    try {
      decodedPath = decodeURIComponent(reference.url.split(/[?#]/, 1)[0]);
    } catch (error) {
      if (!(error instanceof URIError)) {
        throw error;
      }
      errors.push(`${relativeFilePath}:${reference.line}: invalid image URL "${reference.url}"`);
      continue;
    }

    const assetPath = resolve(publicDirectory, `.${decodedPath}`);
    const relativeAssetPath = relative(publicDirectory, assetPath);
    if (relativeAssetPath === '..' || relativeAssetPath.startsWith(`..${sep}`) || isAbsolute(relativeAssetPath)) {
      errors.push(`${relativeFilePath}:${reference.line}: image URL points outside public: "${reference.url}"`);
    } else if (!existsSync(assetPath) || !statSync(assetPath).isFile()) {
      errors.push(`${relativeFilePath}:${reference.line}: image not found: "${reference.url}"`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Checked image references in ${projectFiles.length} project files.`);
}
