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

 for(const lang of ['en','es'])for(const area of ['oil-and-gas','industrial','design'])for(const width of [1440,390,320]){
  await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
  await run('Page.navigate',{url:'http://127.0.0.1:4175/'+lang+'/'+area+'.html'});await sleep(200);
  await evaluate('document.querySelector(".area-services").scrollIntoView();document.querySelector("[data-carousel-track]").focus()');await sleep(100);
  assert(await evaluate('!document.querySelector("[data-carousel-toggle]")'),'No pause/play');
  const box=await evaluate('(()=>{const r=document.querySelector("[data-carousel-track]").getBoundingClientRect();return {x:r.left+50,y:Math.max(10,r.top+80)};})()');
  await run('Input.dispatchMouseEvent',{type:'mouseMoved',x:box.x,y:box.y});
  const before=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');await sleep(350);
  const after=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');
  assert(after>before+4,'Continuous with hover/focus '+lang+' '+area+' '+width+' '+before+' '+after);
  assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'No overflow');
  await evaluate('(()=>{const r=document.querySelector("[data-carousel-scrubber]");r.value=700;r.dispatchEvent(new Event("input"));})()');
  const forward=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');
  await evaluate('(()=>{const r=document.querySelector("[data-carousel-scrubber]");r.value=200;r.dispatchEvent(new Event("input"));})()');
  assert(await evaluate('document.querySelector("[data-carousel-track]").scrollLeft')<forward,'Mobile scrub backward');
  const endPosition=await evaluate('(()=>{const t=document.querySelector("[data-carousel-track]"),s=[...t.querySelectorAll(":scope > .catalog-service:not([data-carousel-clone])")],step=s[1].offsetLeft-s[0].offsetLeft,cycle=s.length*step;t.scrollLeft=2*cycle-4;return cycle;})()');await sleep(400);
  const wrapped=await evaluate('document.querySelector("[data-carousel-track]").scrollLeft');
  assert(wrapped>=endPosition && wrapped<endPosition+40,'Seamless wrap');
  if(lang==='en' && area==='industrial' && width!==320){
   await evaluate('document.querySelector(".area-services").scrollIntoView();document.querySelectorAll(".catalog-service img").forEach(i=>i.loading="eager")');
   await evaluate('Promise.all([...document.querySelectorAll(".catalog-service img")].map(i=>i.decode()))');
   const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,'continuous-'+width+'.png'),Buffer.from(shot.data,'base64'));
  }
 }
 console.log('PASS: continuous motion under hover and keyboard focus, no pause/play, backward mobile scrub, seamless wrap, EN/ES three areas at 320/390/1440px.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}
