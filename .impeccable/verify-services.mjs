import {spawn} from 'node:child_process';
import {readFile, mkdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
const dir=path.resolve('.impeccable/shots/services-interactions');
await mkdir(dir,{recursive:true});
const profile=path.join(dir,`chrome-${Date.now()}`);
const browser=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new',`--user-data-dir=${profile}`,'--remote-debugging-port=0','--no-first-run','--no-default-browser-check','about:blank'],{windowsHide:true,stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
const guard=setTimeout(()=>{browser.kill();process.exit(1);},45000);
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
 for(const lang of ['en','es']){
  await run('Page.navigate',{url:`http://127.0.0.1:4173/${lang}/services.html`});
  await sleep(300);
  await evaluate('document.fonts.ready.then(()=>true)');
  assert(await evaluate('document.querySelectorAll(".area-item").length===3'),'Three areas missing');
  for(const width of [1440,1024,768,390,320]){
   await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
   assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),`${lang} overflow at ${width}`);
   for(let i=0;i<3;i++){
    await evaluate(`document.querySelectorAll('.area-item > summary')[${i}].focus()`);
    await run('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
    await run('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await sleep(60);
    assert(await evaluate(`document.querySelectorAll('.area-item')[${i}].open`),`${lang} keyboard open ${i}; focus: ${await evaluate('document.activeElement.outerHTML.slice(0,100)')}`);
    assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),`${lang} expanded overflow at ${width}`);
    await run('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
    await run('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await sleep(60);
    assert(await evaluate(`!document.querySelectorAll('.area-item')[${i}].open`),`${lang} keyboard close ${i}`);
   }
  }
 }
 await run('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
 await run('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await evaluate('document.querySelector(".area-item").open=true;document.querySelector(".area-item").scrollIntoView();');
 await sleep(100);
 const shot=await run('Page.captureScreenshot',{format:'png'});
 await writeFile(path.join(dir,'expanded-keyboard.png'),Buffer.from(shot.data,'base64'));
 console.log('PASS: EN/ES, 3 areas, 320/390/768/1024/1440px, no horizontal overflow, all disclosures open and close with Enter. Reduced-motion screenshot saved.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}

