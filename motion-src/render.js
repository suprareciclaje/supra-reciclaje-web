// usage: node render.js page.html W H out.mp4 [fps] | node render.js page.html W H --stills t1,t2,...
const {chromium}=require('playwright');const {execFileSync}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{const [page_,W,H,out,fpsArg]=process.argv.slice(2);const w=+W,h=+H;
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});
const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await page.goto('file://'+path.resolve(page_));await page.evaluate(()=>window.__ready);
const stage=await page.$('#stage');
if(out==='--stills'){const ts=fpsArg.split(',').map(Number);const base=path.basename(page_,'.html');
 for(const t of ts){await page.evaluate(t=>render(t),t);await stage.screenshot({path:`stills/${base}-${t}.png`});}
 console.log('stills done',errs);await browser.close();return;}
const fps=+(fpsArg||30);const dur=await page.evaluate(()=>window.DURATION);const n=Math.round(dur*fps);
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'frames-'));
for(let i=0;i<n;i++){await page.evaluate(t=>render(t),i/fps);await stage.screenshot({path:`${dir}/f${String(i).padStart(5,'0')}.png`});}
await browser.close();
execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(fps),'-i',`${dir}/f%05d.png`,'-c:v','libx264','-pix_fmt','yuv420p','-crf','23','-preset','slow','-movflags','+faststart','-an',out]);
fs.rmSync(dir,{recursive:true});console.log('wrote',out,n,'frames',errs);})();
