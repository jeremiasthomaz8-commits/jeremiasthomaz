import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Reuse the installed compiler so this check also runs on the project's Node 20 baseline.
const source=await readFile(new URL('../src/lib/glass-optics.ts',import.meta.url),'utf8');
const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2020}});
const {createLensMap,glassTone}=await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

for(const [w,h,r] of [[240,48,24],[1320,76,38],[52,52,26],[320,700,32]]){
  const map=createLensMap(w,h,r);
  assert.ok(map.width<=512&&map.height<=160,'Map texture budget');
  assert.equal(map.pixels.length,map.width*map.height*4);
  const center=(Math.floor(map.height/2)*map.width+Math.floor(map.width/2))*4;
  assert.equal(map.pixels[center],128,'No horizontal displacement under text');
  assert.equal(map.pixels[center+1],128,'No vertical displacement under text');
  let refraction=false;
  for(let y=0;y<map.height;y++)for(let x=0;x<map.width;x++){
    const i=(y*map.width+x)*4;
    const opposite=(y*map.width+(map.width-1-x))*4;
    assert.equal(map.pixels[i+3],255,'No undefined filter pixels');
    assert.ok(Math.abs(map.pixels[i]+map.pixels[opposite]-256)<=1,'Mirrored lens normals');
    if(Math.abs(map.pixels[i]-128)>20||Math.abs(map.pixels[i+1]-128)>20)refraction=true;
  }
  assert.ok(refraction,'Bevel contains actual displacement');
  const leftBevel=(Math.floor(map.height/2)*map.width+2)*4;
  assert.ok(map.pixels[leftBevel]>128,'Convex lens samples inward at its left edge');
}
assert.equal(glassTone(11,11,11),'dark');
assert.equal(glassTone(233,233,233),'light');
assert.equal(glassTone(255,69,0),'light');
console.log('Glass optics verified: neutral center, convex symmetric edges, opacity, texture limits and scene contrast.');
