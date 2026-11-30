import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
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
`;
await writeFile('.impeccable/check-continuous.mjs',prefix.replace('45000','90000')+body);
