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

 await run('Page.navigate',{url:'http://127.0.0.1:4175/en/industrial.html'});await sleep(200);
 const data='data:video/mp4;base64,'+(await readFile('.impeccable/carousel-reference-recording.mp4')).toString('base64');
 await evaluate('window.refVideo=document.createElement("video");refVideo.muted=true;refVideo.src='+JSON.stringify(data)+';new Promise((r,j)=>{refVideo.onloadeddata=r;refVideo.onerror=j;}).then(()=>true)');
 const duration=await evaluate('refVideo.duration');console.log('Recording duration: '+duration);
 for(const t of [0,duration/2,Math.max(0,duration-1)]){
  const data=await evaluate('new Promise(r=>{refVideo.onseeked=()=>{const c=document.createElement("canvas");c.width=refVideo.videoWidth;c.height=refVideo.videoHeight;c.getContext("2d").drawImage(refVideo,0,0);r(c.toDataURL("image/jpeg",.85));};refVideo.currentTime='+Math.max(.001,t)+';})');
  await writeFile(path.join(dir,'recording-'+Math.round(t)+'.jpg'),Buffer.from(data.split(',')[1],'base64'));
 }
 await run('Page.navigate',{url:'https://juanfelipesolanoanteliz.github.io/VS-Projects/parpal-corre/'});await sleep(1800);
 console.log(await evaluate('[...document.querySelectorAll("script[src],link[rel=stylesheet]")].map(e=>e.src||e.href)'));
 const shot=await run('Page.captureScreenshot',{format:'png'});await writeFile(path.join(dir,'reference-site.png'),Buffer.from(shot.data,'base64'));
} finally {clearTimeout(guard);ws?.close();browser.kill();}
