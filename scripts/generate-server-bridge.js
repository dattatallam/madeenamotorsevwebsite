import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const outFile = resolve(process.cwd(), 'dist/server/server.js');
const content = `import server from './_ssr/ssr.mjs';
export default server;\n`;

await writeFile(outFile, content, 'utf8');
console.log('Created dist/server/server.js');
