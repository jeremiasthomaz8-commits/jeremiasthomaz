import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const directory=process.argv[2];
if(!directory) throw new Error('Informe a pasta que contém as seis imagens PNG.');

const cases=[
  {source:'01.png',name:'design-360',lossless:false},
  {source:'02.png',name:'leatto',lossless:true},
  {source:'03.png',name:'sajotur',lossless:true},
  {source:'04.png',name:'konekta',lossless:true},
  {source:'05.png',name:'naturalle',lossless:false},
  {source:'06.png',name:'mes-portal',lossless:false},
];

await mkdir('public/images',{recursive:true});
await Promise.all(cases.map(async item=>{
  const source=resolve(directory,item.source);
  const destination=resolve('public/images',`${item.name}.webp`);
  const info=await sharp(source).webp({quality:94,effort:6,lossless:item.lossless}).toFile(destination);
  console.log(`${item.source} → ${item.name}.webp: ${info.width}×${info.height}, ${info.size} bytes`);
}));
