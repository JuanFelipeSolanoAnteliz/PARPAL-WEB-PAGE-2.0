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

 for(const lang of ['en','es'])for(const [area,count] of [['oil-and-gas',6],['industrial',3],['design',4]])for(const width of [1440,768,390,320]){
  await run('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<600});
  await run('Page.navigate',{url:'http://127.0.0.1:4175/'+lang+'/'+area+'.html'});await sleep(160);
  await evaluate('document.fonts.ready.then(()=>true)');
  assert(await evaluate('document.querySelectorAll(".catalog-service").length')===count,'Membership '+lang+' '+area);
  assert(await evaluate('document.documentElement.scrollWidth<=innerWidth'),'Page overflow '+width);
  await evaluate('document.querySelector("[data-carousel-track]").focus();document.querySelector("[data-carousel-track]").scrollIntoView();');
  await sleep(150);
  assert(await evaluate('document.querySelector("[data-carousel-prev]").disabled'),'Initial previous');
  await run('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await run('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});await sleep(200);
  assert(await evaluate('document.querySelector("[data-carousel-track]").scrollLeft>0'),'ArrowRight');
  await run('Input.dispatchKeyEvent',{type:'keyDown',key:'End',code:'End',windowsVirtualKeyCode:35});
  await run('Input.dispatchKeyEvent',{type:'keyUp',key:'End',code:'End',windowsVirtualKeyCode:35});await sleep(200);
  assert(await evaluate('document.querySelector("[data-carousel-next]").disabled'),'Final next');
  await evaluate('document.querySelector("[data-carousel-prev]").click()');await sleep(650);
  assert(await evaluate('!document.querySelector("[data-carousel-next]").disabled'),'Previous button');
  await evaluate('document.querySelector("[data-carousel-track]").scrollTo({left:0,behavior:"instant"});document.querySelectorAll(".catalog-service img").forEach(i=>i.loading="eager");');
  assert(await evaluate('Promise.all([...document.querySelectorAll(".catalog-service img")].map(i=>i.decode().then(()=>true).catch(()=>false))).then(a=>a.every(Boolean))'),'Image load');
  if(lang==='en' && (width===1440||width===390)){
   await evaluate('document.querySelector(".area-services").scrollIntoView();document.activeElement.blur()');await sleep(200);
   const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,area+'-carousel-'+width+'.png'),Buffer.from(shot.data,'base64'));
  }
 }
 console.log('PASS: 6 Oil & Gas / 3 Industrial / 4 Design, EN/ES, 320/390/768/1440px, images loaded, no page overflow, keyboard and previous/next bounds.');
} finally {clearTimeout(guard);ws?.close();browser.kill();}
