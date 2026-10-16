import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const root=resolve('out');
const html=await readFile(resolve(root,'index.html'),'utf8');
const failures=[];
const assets=new Set([...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map(m=>m[1]).filter(url=>url.startsWith('/')&&!url.startsWith('//')));
for(const url of assets){
  const path=resolve(root,decodeURIComponent(url.split('?')[0].slice(1)));
  try {if(!(await stat(path)).isFile())failures.push(`Missing file: ${url}`);}catch{failures.push(`Missing asset: ${url}`);}
}
for(const name of ['og-image.png','apple-touch-icon.png','favicon.png','sitemap.xml','robots.txt']){
  try{await stat(resolve(root,name));}catch{failures.push(`Missing publication file: ${name}`);}
}
for(const id of ['inicio','sobre','projetos','galeria','servicos','contato']){
  if(!html.includes(`id="${id}"`))failures.push(`Missing anchor: ${id}`);
}
if(!html.includes('lang="pt-BR"'))failures.push('Document language must be pt-BR.');
if((html.match(/<h1(?:\s|>)/g)||[]).length!==1)failures.push('Expected one primary heading.');
if(!html.includes('name="description"')||!html.includes('property="og:image"'))failures.push('Missing search/social metadata.');
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}
else console.log(`Static export verified: ${assets.size} local assets, six anchors, primary heading, pt-BR, social/search metadata and publication files.`);
