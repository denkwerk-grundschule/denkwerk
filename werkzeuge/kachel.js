// Kachelbild (1600 x 900) für die Canva-Website: Bildschirmfoto der App, darunter ein Titelband.
// Aufruf: node werkzeuge/kachel.js app.html "Titel" [vorher.js]
// vorher.js (optional): Skript, das vor dem Foto in der App läuft, z. B. um eine schöne Szene zu zeigen.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,datei,titel,vorher]=process.argv;
if(!datei||!titel){console.error('Aufruf: node werkzeuge/kachel.js app.html "Titel" [vorher.js]');process.exit(1)}
(async()=>{
 const b=await chromium.launch();
 try{
  const p=await b.newPage({viewport:{width:1200,height:540},deviceScaleFactor:4/3});
  await p.goto('file://'+path.resolve(datei));await p.waitForTimeout(600);
  if(vorher)await p.evaluate(`(async()=>{${fs.readFileSync(vorher,'utf8')}})()`);
  const bild=(await p.screenshot()).toString('base64');
  const k=await b.newPage({viewport:{width:1600,height:900}});
  await k.setContent(`<style>body{margin:0;background:#178532}img{display:block;width:1600px;height:720px}h1{margin:0;height:180px;display:grid;place-items:center;white-space:nowrap;color:#fff;font:700 120px Poppins,Lato,Carlito,Calibri,sans-serif}</style><img src="data:image/png;base64,${bild}"><h1><span></span></h1>`);
  await k.evaluate(t=>{const s=document.querySelector('span');s.textContent=t;const w=s.getBoundingClientRect().width;if(w>1480)s.style.fontSize=120*1480/w+'px'},titel);
  const ziel=path.join(__dirname,'..','kacheln',path.basename(datei,'.html')+'-kachel.png');
  await k.screenshot({path:ziel});console.log(ziel);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
