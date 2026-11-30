import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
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
`;
await writeFile('.impeccable/check-area-intro.mjs',prefix.replace('45000','90000')+body);
