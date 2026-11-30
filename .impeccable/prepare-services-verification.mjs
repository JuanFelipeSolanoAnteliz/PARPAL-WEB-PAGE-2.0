import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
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
`;
await writeFile('.impeccable/check-services-pages.mjs',prefix.replace('45000','90000')+body);
