const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=process.env.PORT||5193;
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json'};
http.createServer((q,r)=>{
  let p;try{p=path.join(root,decodeURIComponent(q.url.split('?')[0]))}catch{r.writeHead(400);return r.end()}
  if(p!==root&&!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}
  if(p.endsWith(path.sep)||p===root)p=path.join(root,'index.html');
  fs.stat(p,(e,s)=>{
    if(e||!s.isFile()){r.writeHead(404);return r.end('Not found')}
    const h={'Content-Type':T[path.extname(p)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'};
    const m=/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');
    if(m){const a=+m[1],b=Math.min(m[2]?+m[2]:s.size-1,s.size-1);
      if(a>b){r.writeHead(416,{'Content-Range':'bytes */'+s.size});return r.end()}
      r.writeHead(206,{...h,'Content-Range':`bytes ${a}-${b}/${s.size}`,'Content-Length':b-a+1});return fs.createReadStream(p,{start:a,end:b}).pipe(r)}
    r.writeHead(200,{...h,'Content-Length':s.size});fs.createReadStream(p).pipe(r);
  });
}).listen(port,'127.0.0.1',()=>console.log('Giza Zoo Utilities Dashboard: http://localhost:'+port));
