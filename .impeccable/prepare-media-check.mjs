import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
 await run('Page.navigate',{url:'http://127.0.0.1:4173/en/services.html'});
 await sleep(400);
 for(const slug of ['oil-and-gas','design']) {
  const data=await evaluate(\`new Promise((resolve,reject)=>{const v=document.createElement('video');v.muted=true;v.preload='auto';v.src='../assets/videos/areas/\${slug}.mp4';v.onloadeddata=()=>{const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);resolve(c.toDataURL('image/jpeg',.9));v.removeAttribute('src');v.load();};v.onerror=()=>reject(Error('Video decode failed'));})\`);
  await writeFile('public/assets/images/areas/'+slug+'-frame-1.jpg',Buffer.from(data.split(',')[1],'base64'));
  console.log('Saved first frame: '+slug);
 }
} finally {clearTimeout(guard);ws?.close();browser.kill();}
`;
await writeFile('.impeccable/extract-video-frames.mjs',prefix+body);
