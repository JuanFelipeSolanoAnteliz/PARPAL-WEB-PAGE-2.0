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

 for(const lang of ['en','es']) {
  for(const width of [1440,768,390,320]) {
   await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
   await run('Page.navigate',{url:'http://127.0.0.1:4175/'+lang+'/services.html'});await sleep(200);
   await evaluate('document.fonts.ready.then(()=>true)');
   assert(await evaluate('document.querySelectorAll(".area-link").length===3 && !document.querySelector(".area-item details,details.area-item")'),'Area links');
   assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Overview overflow '+width);
   const links=await evaluate('[...document.querySelectorAll(".area-link")].map(a=>a.href)');
   for(let i=0;i<30;i++){
    await run('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
    await run('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});await sleep(30);
    const f=await evaluate('(()=>{const a=document.activeElement,r=a.getBoundingClientRect(),s=getComputedStyle(a);return {tag:a.tagName,text:a.textContent.trim(),visible:r.bottom>0&&r.top<innerHeight&&s.visibility!=="hidden",ring:parseFloat(s.outlineWidth)>0,last:a.closest(".footer-bottom")!==null};})()');
    if(f.tag==='BODY')break;
    assert(f.visible && f.ring,'Keyboard focus '+lang+' '+width+' '+JSON.stringify(f));
    if(f.last)break;
   }
   if(width===1440||width===390){await evaluate('scrollTo(0,0)');const shot=await run('Page.captureScreenshot',{format:'png',captureBeyondViewport:true});await writeFile(path.join(dir,lang+'-overview-'+width+'.png'),Buffer.from(shot.data,'base64'));}
   for(const url of links){await run('Page.navigate',{url});await sleep(120);assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Area page overflow');assert(await evaluate('document.querySelectorAll("h1").length===1 && !!document.querySelector(".area-page-hero a")'),'Area detail navigation');}
  }
 }
 await run('Page.navigate',{url:'http://127.0.0.1:4175/en/oil-and-gas.html'});await sleep(200);
 await evaluate('(()=>{const v=document.querySelector("video");v.muted=true;return v.play().then(()=>true);})()');
 const {result:{targetId:second}}=await send('Target.createTarget',{url:'http://127.0.0.1:4175/en/design.html'});
 const {result:{sessionId:secondSession}}=await send('Target.attachToTarget',{targetId:second,flatten:true});
 await sleep(300);
 const secondPlay=await send('Runtime.evaluate',{expression:'(()=>{const v=document.querySelector("video");v.muted=true;return v.play().then(()=>true);})()',awaitPromise:true,returnByValue:true},secondSession);
 assert(!secondPlay.result.exceptionDetails,'Second video play');await sleep(200);
 assert(await evaluate('document.querySelector("video").paused'),'Cross-tab playback arbitration');
 await send('Target.closeTarget',{targetId:second});
 await run('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await evaluate('scrollTo(0,0)');
 const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,'area-detail.png'),Buffer.from(shot.data,'base64'));
 console.log('PASS: EN/ES, fixed three-area links, all three detail pages, 320/390/768/1440px, full Tab focus visibility, cross-tab video pauses previous player.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}
