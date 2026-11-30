import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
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
`;
await writeFile('.impeccable/run-reference-inspection.mjs',prefix.replace('45000','90000')+body);
