// Local preview only. Not a production backend; serves public files only.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import { createReadStream } from 'node:fs';
const root=path.resolve('public');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.mp4':'video/mp4','.woff2':'font/woff2','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{try{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 let file=path.resolve(root,'.'+pathname);
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if((await stat(file)).isDirectory())file=path.join(file,'index.html');
 const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'};
 if(path.extname(file)==='.mp4'){
  const {size}=await stat(file);
  headers['Accept-Ranges']='bytes';
  if(req.headers.range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   const start=match ? (match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]))) : NaN;
   const end=match ? (match[1] && match[2] ? Math.min(Number(match[2]),size-1) : size-1) : NaN;
   if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=size){res.writeHead(416,{'Content-Range':`bytes */${size}`}).end();return;}
   res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});
   if(req.method==='HEAD'){res.end();return;}
   createReadStream(file,{start,end}).pipe(res);return;
  }
  res.writeHead(200,{...headers,'Content-Length':size});
  if(req.method==='HEAD'){res.end();return;}
  createReadStream(file).pipe(res);return;
 }
 res.writeHead(200,headers);res.end(await readFile(file));
}catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('404 — Page not found');}}).listen(Number(process.argv[2] || 4173),'127.0.0.1',()=>console.log(`PARPAL preview: http://127.0.0.1:${process.argv[2] || 4173}`));
