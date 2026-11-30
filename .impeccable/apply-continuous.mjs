import {readFile,writeFile} from 'node:fs/promises';
let js=await readFile('public/assets/js/main.js','utf8');
const from=js.indexOf("document.querySelectorAll('[data-service-carousel]')");
const end=js.indexOf("document.querySelectorAll('.service-item",from);
await writeFile('public/assets/js/main.js',js.slice(0,from)+await readFile('.impeccable/carousel-continuous.txt','utf8')+'\n\n'+js.slice(end));
let build=await readFile('scripts/build.mjs','utf8');
build=build.replace(/<button class="carousel-button carousel-toggle"[^]*?<\/button>/,'');
build=build.replace("</ul></section>`;};", "</ul><input class=\"carousel-scrubber\" type=\"range\" min=\"0\" max=\"1000\" value=\"0\" step=\"1\" data-carousel-scrubber aria-label=\"${lang==='es'?'Desplazarse por los servicios':'Scroll through services'}\" aria-controls=\"area-service-track\"></section>`;};");
await writeFile('scripts/build.mjs',build);
