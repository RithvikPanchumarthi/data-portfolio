import { writeFileSync } from 'node:fs';
import { createProfile, renderPublicFiles } from './seo-assets.mjs';

const publicDir = new URL('../public/', import.meta.url);
for (const [name, contents] of Object.entries(renderPublicFiles(createProfile()))) {
  writeFileSync(new URL(name, publicDir), contents);
}
console.log('Generated sitemap.xml, robots.txt, llms.txt, llms-full.txt and profile.json.');
