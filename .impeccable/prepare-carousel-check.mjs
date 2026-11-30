import {readFile,writeFile} from 'node:fs/promises';
const old=await readFile('.impeccable/verify-services.mjs','utf8');
const prefix=old.slice(0,old.indexOf(" for(const lang of ['en','es'])"));
const body=`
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
`;
await writeFile('.impeccable/check-service-carousels.mjs',prefix.replace('45000','90000')+body);
