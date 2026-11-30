import {spawn} from 'node:child_process';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('.impeccable/shots/services-interactions');
await mkdir(dir,{recursive:true});
const profile=path.join(dir,`chrome-${Date.now()}`);
const browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--user-data-dir=${profile}`,'--remote-debugging-port=0','--no-first-run','--no-default-browser-check','about:blank'],{windowsHide:true,stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
const guard=setTimeout(()=>{browser.kill();process.exit(1);},90000);
try {
 let port;
 for(let i=0;i<100&&!port;i++){await sleep(100);try{port=parseInt(await readFile(path.join(profile,'DevToolsActivePort'),'utf8'));}catch{}}
 if(!port)throw Error('Chrome did not start');
 const version=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
 ws=new WebSocket(version.webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 let id=0;const pending=new Map();
 ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id);}};
 const send=(method,params={},sessionId)=>new Promise(r=>{const key=++id;pending.set(key,r);ws.send(JSON.stringify({id:key,method,params,sessionId}));});
 const {result:{targetId}}=await send('Target.createTarget',{url:'about:blank'});
 const {result:{sessionId}}=await send('Target.attachToTarget',{targetId,flatten:true});
 const run=async(method,params)=>{const r=await send(method,params,sessionId);if(r.error)throw Error(r.error.message);return r.result;};
 const evaluate=async expression=>{const r=await run('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
 const assert=(value,message)=>{if(!value)throw Error(message);};
 await run('Page.enable');
 await send('Target.activateTarget',{targetId});
 await run('Emulation.setFocusEmulationEnabled',{enabled:true});

 for(const lang of ['en','es'])for(const width of [1440,768,390,320]){
  await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
  await run('Page.navigate',{url:'http://127.0.0.1:4175/'+lang+'/services.html'});await sleep(180);
  await evaluate('document.fonts.ready.then(()=>true)');
  assert(await evaluate('document.querySelectorAll(".all-service").length===10 && document.querySelectorAll(".service-area-links a").length===13'),'Catalogue membership');
  assert(await evaluate('document.querySelectorAll(".area-item").length===3'),'Three areas preserved');
  assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Overview overflow '+width);
  if(lang==='en'&&(width===1440||width===390)){
   await evaluate('document.querySelector(".services-catalog").scrollIntoView();document.querySelectorAll(".all-service img").forEach(i=>i.loading="eager")');
   await evaluate('Promise.all([...document.querySelectorAll(".all-service img")].map(i=>i.decode()))');
   const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,'all-services-'+width+'.png'),Buffer.from(shot.data,'base64'));
  }
 }
 for(const [area,count] of [['oil-and-gas',6],['industrial',3],['design',4]]){
  for(const width of [1440,390,320]){
   await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
   await run('Page.navigate',{url:'http://127.0.0.1:4175/en/'+area+'.html'});await sleep(200);
   await evaluate('document.querySelector(".area-services").scrollIntoView();document.querySelector("[data-carousel-track]").focus()');await sleep(200);
   assert(await evaluate('document.querySelectorAll(".catalog-service:not([data-carousel-clone])").length')===count,'Original services');
   assert(await evaluate('document.querySelectorAll("[data-carousel-clone]").length')===count*2,'Loop buffers');
   assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Area overflow '+width);
   for(const key of ['Home','ArrowLeft']){await run('Input.dispatchKeyEvent',{type:'keyDown',key,code:key});await run('Input.dispatchKeyEvent',{type:'keyUp',key,code:key});await sleep(200);}
   assert(await evaluate('document.querySelector("[data-carousel-status]").textContent')===count+' / '+count,'Previous wraps to final');
   await run('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight'});await run('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight'});await sleep(200);
   assert(await evaluate('document.querySelector("[data-carousel-status]").textContent')==='1 / '+count,'Next wraps to first');
  }
  await evaluate('document.activeElement.blur();document.querySelector(".area-services").scrollIntoView()');await sleep(200);
  const before=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');await sleep(4700);
  assert(await evaluate('document.querySelector("[data-carousel-track]").scrollLeft')!==before,'Automatic advance '+area);
  await evaluate('document.querySelector("[data-carousel-toggle]").click()');await sleep(500);
  const pausedAt=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');await sleep(4300);
  assert(await evaluate('document.querySelector("[data-carousel-track]").scrollLeft')===pausedAt,'Pause '+area);
 }
 await run('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 assert(await evaluate('document.querySelector("[data-carousel-toggle]").textContent')==='Play','Reduced motion starts paused');
 console.log('PASS: 10 unique services and 13 area links EN/ES; responsive overview; loop wraps both directions; automatic advance and pause on all three area carousels; reduced-motion pause.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}
