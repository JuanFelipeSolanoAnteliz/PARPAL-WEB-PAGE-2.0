import {readFile,access} from 'node:fs/promises';
import path from 'node:path';
const files=['index', 'services', 'projects', 'careers','oil-and-gas','industrial','design'];
let checked=0;
for(const lang of ['en','es'])for(const page of files){const file=`public/${lang}/${page}.html`,html=await readFile(file,'utf8');if(!html.includes(`<html lang="${lang}">`))throw Error(`Language: ${file}`);if((html.match(/<h1[ >]/g)||[]).length!==1)throw Error(`Heading: ${file}`);for(const match of html.matchAll(/(?:src|href)="([^\"]+)"/g)){const url=match[1];if(/^(mailto:|https?:)/.test(url))continue;if(url.startsWith('#')){if(!html.includes(`id="${url.slice(1)}"`))throw Error(`Missing anchor ${url}`);continue;}await access(path.resolve(path.dirname(file),url.split('#')[0]));}checked++;}
console.log(`${checked} pages: local links, assets, anchors, language and primary headings passed.`);
