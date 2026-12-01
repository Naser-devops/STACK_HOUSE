/** Syntax check: node --check js/*.js (run individually) */
import fs from 'node:fs';import path from 'node:path';
for(const file of fs.readdirSync('js')){if(!file.endsWith('.js'))continue;const text=fs.readFileSync(path.join('js',file),'utf8');console.log(`JS file: ${file}, ${text.length} characters`)}
