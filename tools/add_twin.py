"""Prepare the 3D twin for the dashboard: python tools/add_twin.py "path to the twin .html"
The model and its code are kept as supplied. A matching style, a message link and a clickable zone layer are added."""
import sys, base64, pathlib
src=pathlib.Path(sys.argv[1]); out=pathlib.Path(__file__).resolve().parents[1]/"assets/twin/index.html"
# two one-line hooks, so the zone layer can use the model's own camera
HOOKS=[("for(const {label,x,z} of placeLabels) position(label,x,30,z);","for(const {label,x,z} of placeLabels) position(label,x,30,z);window.__zones?.place(position);"),
("  draw();\n  document.body.dataset.ready='true';","  window.__twin={scene,camera,schedule,canvas:renderer.domElement};\n  draw();\n  document.body.dataset.ready='true';")]
ADD='''<style>
@font-face{font-family:Inter;src:url(data:font/woff2;base64,FONT) format("woff2");font-weight:100 900}
:root{font-family:Inter,sans-serif;background:transparent;color-scheme:normal;--t:#0d0a0b;--m:#4b3a3b;--b:rgba(255,246,244,.72);--bl:rgba(255,255,255,.6);--pop:rgba(250,232,229,.95);--on:#8a0f2a}
:root[data-theme=dark]{color-scheme:dark;--t:#f8efef;--m:#d3bdc0;--b:rgba(60,36,45,.82);--bl:rgba(255,225,230,.2);--pop:rgba(52,31,39,.96);--on:#ab1c3e}
body[data-embed=true]{background:transparent;color:var(--t)}
[data-embed=true] .map{background:transparent}
[data-embed=true] .filters{left:22px;top:22px;gap:8px}[data-embed=true] .camera{right:22px;bottom:12px;gap:8px}
[data-embed=true] :is(.filters,.camera) button{padding:9px 15px;border-radius:14px;font-size:14px;font-weight:500;background:var(--b);border-color:var(--bl);color:var(--t)}
[data-embed=true] :is(.filters,.camera) button[aria-pressed=true]{background:var(--on);border-color:transparent;color:#fff}
[data-embed=true] button:focus-visible{outline-color:var(--on)}
[data-embed=true] .maplegend{left:24px;bottom:14px;font-size:14px;color:var(--t);text-shadow:none}[data-embed=true] .maplegend span{font-size:12.500px;color:var(--m)}
[data-embed=true] #map-detail{top:78px;right:22px;width:270px;padding:18px;border-radius:20px;background:var(--pop);border-color:var(--bl);box-shadow:0 14px 34px rgba(50,15,20,.25)}
[data-embed=true] #map-detail h3{font-size:16px}[data-embed=true] #map-detail p{font-size:14px;color:var(--m)}[data-embed=true] #map-detail .status{background:var(--on);color:#fff;font-size:12.500px;padding:4px 9px;border-radius:9px}
[data-embed=true] .pin{min-width:30px;height:30px;line-height:26px;font-size:13px}[data-embed=true] .place{font-size:13px}
[data-embed=true] .zn{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;white-space:nowrap;border:1.500px solid rgba(255,255,255,.35);border-radius:11px;padding:4px 9px;background:rgba(48,28,36,.8);color:#fff;font-size:12.500px;font-weight:560;line-height:16px;transition:background .15s}
[data-embed=true] .zn[data-alert=true]::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff5a78;margin-right:6px}
[data-embed=true] .zn:is(:hover,.hot){background:#7d1833;border-color:#fff}
[data-embed=true] .zn[aria-pressed=true]{background:#fff;color:#8a0f2a;border-color:#8a0f2a;z-index:3}[data-embed=true] .pin{z-index:2}
[data-embed=true] footer{background:transparent;border-color:var(--bl);color:var(--m);font-size:12px;padding:10px 24px}
</style>
<script>
addEventListener('message',e=>{if(e.source!==parent||!e.data||e.data.type!=='gizazoo')return;
 if(e.data.theme)document.documentElement.dataset.theme=e.data.theme==='dark'?'dark':'light';
 if(e.data.telemetry)window.GizaZooTwin.setTelemetry(e.data.telemetry);
 if(e.data.layer)window.GizaZooTwin.setLayer(e.data.layer);
 if(e.data.zones)window.__zones?.set(e.data.zones,e.data.zone)});

/* clickable zones: each point of the zoo belongs to the nearest zone centre */
(function(){const tw=window.__twin;if(!tw)return;
const Z=new Map(),zoo=ZOO_MAP.zoo,box=document.getElementById('anchors');let list=[],sel=null,hot=null,key='';
const clip=(poly,a,b)=>{const nx=b[0]-a[0],nz=b[1]-a[1],c=(b[0]**2-a[0]**2+b[1]**2-a[1]**2)/2,f=p=>p[0]*nx+p[1]*nz-c,o=[];
 poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],u=f(p),v=f(q);if(u<=0)o.push(p);if((u<0&&v>0)||(u>0&&v<0)){const t=u/(u-v);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o};
const inside=(x,z)=>{let y=false;for(let i=0,j=zoo.length-1;i<zoo.length;j=i++){const[a,b]=zoo[i],[c,d]=zoo[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)y=!y}return y};
function paint(){Z.forEach((o,id)=>{const s=id===sel,h=id===hot;o.fill.material.opacity=s?.5:h?.34:o.alert?.16:0;o.fill.material.color.set(s?0xc2244c:h?0xffffff:0xff4a6c);
 o.el.classList.toggle('hot',h);o.el.setAttribute('aria-pressed',String(s))});tw.schedule()}
const pick=id=>parent.postMessage({type:'gizazoo-zone',id:id===sel?null:id},'*');
function build(){Z.forEach(o=>{tw.scene.remove(o.fill,o.line);o.fill.geometry.dispose();o.line.geometry.dispose();o.el.remove()});Z.clear();
 for(const z of list){let c=zoo;for(const y of list)if(y!==z)c=clip(c,z.pos,y.pos);if(c.length<3)continue;
  const s=new T.Shape();c.forEach(([x,v],i)=>i?s.lineTo(x,-v):s.moveTo(x,-v));
  const fill=new T.Mesh(new T.ShapeGeometry(s).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));fill.position.y=2;
  const line=new T.LineLoop(new T.BufferGeometry().setFromPoints(c.map(([x,v])=>new T.Vector3(x,2.4,v))),new T.LineBasicMaterial({color:0xfff1e4,transparent:true,opacity:.6}));
  tw.scene.add(fill,line);const el=document.createElement('button');el.type='button';el.className='zn';el.textContent=z.name;el.dataset.zone=z.id;
  el.onclick=()=>pick(z.id);el.onpointerenter=()=>{hot=z.id;paint()};el.onpointerleave=()=>{hot=null;paint()};box.prepend(el);Z.set(z.id,{fill,line,el,pos:z.pos})}}
const px=(e,k)=>parseFloat(e.style[k])||0,TRY=[[0,0],[0,20],[0,-20],[0,30],[0,-30],[34,0],[-34,0],[44,18],[-44,18],[44,-18],[-44,-18],[60,0],[-60,0],[0,42],[0,-42]];
/* keep zone names clear of the utility pins and of each other */
window.__zones={place(f){const busy=[...box.querySelectorAll('.pin:not([hidden])')].map(e=>[px(e,'left'),px(e,'top'),17,17]);
  Z.forEach(o=>{f(o.el,o.pos[0],12,o.pos[1]);const x=px(o.el,'left'),y=px(o.el,'top'),w=(o.w||=o.el.offsetWidth)/2+2,h=14;let best=TRY[0],m=1e9;
   for(const c of TRY){let s=(Math.abs(c[0])+Math.abs(c[1]))*.5;for(const b of busy){const ox=w+b[2]-Math.abs(x+c[0]-b[0]),oy=h+b[3]-Math.abs(y+c[1]-b[1]);if(ox>0&&oy>0)s+=60+ox*oy}if(s<m){m=s;best=c}if(!best[0]&&!best[1]&&m===0)break}
   o.el.style.left=x+best[0]+'px';o.el.style.top=y+best[1]+'px';busy.push([x+best[0],y+best[1],w,h])})},
 set(zones,zone){list=zones;sel=zone||null;const k=JSON.stringify(zones.map(z=>[z.id,z.name,z.pos]));if(k!==key){key=k;build();document.querySelectorAll('.place').forEach(e=>{if(e.textContent==='Giza Zoo')e.hidden=true})}
  zones.forEach(z=>{const o=Z.get(z.id);if(o){o.alert=z.alert;o.el.dataset.alert=String(!!z.alert);o.w=0}});paint()}};
const ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),-2),v=new T.Vector3();
function at(e){ray.setFromCamera({x:e.offsetX/tw.canvas.clientWidth*2-1,y:1-e.offsetY/tw.canvas.clientHeight*2},tw.camera);
 if(!ray.ray.intersectPlane(ground,v)||!inside(v.x,v.z))return null;let b=null,m=1e9;Z.forEach((o,id)=>{const d=Math.hypot(v.x-o.pos[0],v.z-o.pos[1]);if(d<m){m=d;b=id}});return b}
let down=null;
tw.canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
tw.canvas.addEventListener('pointerup',e=>{const c=down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<5;down=null;if(c){const id=at(e);if(id)pick(id)}});
tw.canvas.addEventListener('pointermove',e=>{if(e.buttons)return;const h=at(e);tw.canvas.style.cursor=h?'pointer':'';if(h!==hot){hot=h;paint()}});
tw.canvas.addEventListener('pointerleave',()=>{if(hot){hot=null;paint()}});
})();
</script>
'''
font=base64.b64encode((out.parents[1]/'fonts/inter-latin-opsz-normal.woff2').read_bytes()).decode(); ADD=ADD.replace('FONT',font)
t=src.read_text(encoding='utf-8')
for a,b in HOOKS:
    assert t.count(a)==1,'The twin file changed, hook not found: '+a
    t=t.replace(a,b)
i=t.rindex('</body>')
out.parent.mkdir(exist_ok=True); out.write_text(t[:i]+ADD+t[i:],encoding='utf-8',newline=''); print(out,out.stat().st_size)
