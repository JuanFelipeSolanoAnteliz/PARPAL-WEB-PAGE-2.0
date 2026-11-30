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

 for(const lang of ['en','es'])for(const area of ['oil-and-gas','industrial','design'])for(const width of [1440,1024,768,390,320]){
  await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
  await run('Page.navigate',{url:'http://127.0.0.1:4175/'+lang+'/'+area+'.html'});await sleep(150);
  await evaluate('document.fonts.ready.then(()=>true)');
  assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Overflow '+width);
  const metrics=await evaluate('(()=>{const h=document.querySelector("h1"),m=document.querySelector(".area-page-media"),p=document.querySelector(".area-page-lead"),b=document.querySelector(".area-breadcrumb");return {title:parseFloat(getComputedStyle(h).fontSize),mediaTop:m.getBoundingClientRect().top,aligned:Math.abs(h.getBoundingClientRect().left-m.getBoundingClientRect().left)<1&&Math.abs(b.getBoundingClientRect().left-m.getBoundingClientRect().left)<1&&Math.abs(p.getBoundingClientRect().left-m.getBoundingClientRect().left)<1};})()');
  assert(metrics.title<=54&&metrics.mediaTop<500&&metrics.aligned,'Intro hierarchy '+JSON.stringify(metrics));
  assert(await evaluate('document.querySelectorAll(".area-item").length===0 && !!document.querySelector("[data-service-carousel]")'),'Area carousel preserved');
  if(lang==='en'&&(width===1440||width===390)){
   await evaluate('Promise.all([...document.querySelectorAll(".area-page-intro img")].map(i=>i.decode()))');
   const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,area+'-intro-'+width+'.png'),Buffer.from(shot.data,'base64'));
  }
 }
 console.log('PASS: EN/ES all three areas, 320/390/768/1024/1440px, compact title, aligned single-column intro and media in first viewport, no overflow, carousels preserved.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}
