import sharp from 'sharp';
await sharp('public/og-image.svg').png().toFile('public/og-image.png');
await sharp('public/favicon.svg',{density:192}).resize(64,64,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toFile('public/favicon.png');
await sharp('public/images/jeremias-symbol.svg',{density:192}).resize(148,148,{fit:'contain',background:'#0b0b0b'}).extend({top:16,bottom:16,left:16,right:16,background:'#0b0b0b'}).png().toFile('public/apple-touch-icon.png');
console.log('Social preview, favicon and touch icon generated.');
