import {readFile,mkdir,writeFile,access} from 'node:fs/promises';
const {services}=JSON.parse(await readFile('docs/framer-services-source.json','utf8'));
await mkdir('public/assets/images/services/catalog',{recursive:true});
for(const service of services){
 const ref=typeof service.image==='string'?service.image:service.image.src;
 const asset=ref.split(',')[1].split('?')[0];
 const dest=`public/assets/images/services/catalog/${service.id}.${asset.split('.').at(-1)}`;
 try{await access(dest);continue;}catch{}
 const response=await fetch(`https://framerusercontent.com/images/${asset}?scale-down-to=1024`);
 if(!response.ok||!response.headers.get('content-type')?.startsWith('image/'))throw Error(`Image download failed: ${service.title}`);
 await writeFile(dest,Buffer.from(await response.arrayBuffer()));
 console.log(service.title);
}
