(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=n=>Math.round(n).toLocaleString('en-US'),sum=(a,f)=>a.reduce((t,x)=>t+f(x),0);
const one=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
let D=window.SAMPLE,source='sample';

/* ---------- icons ---------- */
const P={ // stroke icons
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.600 10.800c.7.600 1.100 1.300 1.100 2.200h5c0-.9.4-1.600 1.100-2.200A6 6 0 0 0 12 3z"/>',
 drop:'<path d="M12 3.500s6 6.200 6 10.500a6 6 0 0 1-12 0c0-4.300 6-10.500 6-10.500z"/>',
 sprout:'<path d="M12 21v-9M12 13c0-4-2.500-6-7-6 0 4 2.500 6 7 6zM12 11c0-4 2.500-6 7-6 0 4-2.500 6-7 6z"/>',
 tank:'<ellipse cx="12" cy="6" rx="7" ry="2.700"/><path d="M5 6v12c0 1.500 3.100 2.700 7 2.700s7-1.200 7-2.700V6M5 12c0 1.500 3.100 2.700 7 2.700s7-1.200 7-2.700"/>',
 bolt:'<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',next:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 5-7 7 7 7"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>',
 folder:'<path d="M3.500 7a2 2 0 0 1 2-2h4l2 2.500h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2zM3.500 10.500h17"/>',
 alert:'<path d="M12 4 3 19.500h18zM12 10v4.500M12 17v.2"/>',check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',trend:'<path d="m4 16 5-5 4 3.500L20 7"/>'};
const ic=(n,w=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const F={ // filled sidebar icons
 cube:'<path d="M12 1.800 3.200 6.600 12 11.400l8.800-4.800zM2.500 8.400v8.900l8.500 4.700v-8.900zM21.500 8.400v8.900L13 22v-8.900z"/>',
 home:'<path d="M12 2.800 3 10.500V20a1.500 1.500 0 0 0 1.500 1.500H9.500V15h5v6.500h5A1.500 1.500 0 0 0 21 20v-9.500z"/>',
 coin:'<path fill-rule="evenodd" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 3.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM4.500 10.800v2.400h2v-2.400zm13 0v2.400h2v-2.400z"/>',
 pie:'<path d="M11 3a9.500 9.500 0 1 0 9.500 10H11z"/><path d="M13.500 2.500V10.500H21.500A8 8 0 0 0 13.500 2.500z"/>',
 board:'<rect x="2.500" y="3" width="5" height="18" rx="1.500"/><rect x="9.500" y="3" width="5" height="10" rx="1.500"/><rect x="16.500" y="3" width="5" height="18" rx="1.500"/>',
 bolt:'<path d="M14 2 4 14h6.500L9 22 20 9.500h-6.500z"/>',
 bulb:'<path d="M12 2a7 7 0 0 0-4 12.700c.6.500 1 1.300 1 2.300h6c0-1 .4-1.800 1-2.300A7 7 0 0 0 12 2zM9 18.500h6V20a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2z"/>',
 leaf:'<path d="M20.500 3C10 3 4 7.500 4 14c0 1.300.3 2.500.8 3.500L3 21l1.800.8 1.700-2.900c1 .5 2.300.8 3.500.8C17 19.700 20.500 13 20.500 3z"/>',
 tank:'<path d="M12 2.500c-4.500 0-8 1.300-8 3.200v12.600c0 1.900 3.500 3.200 8 3.200s8-1.300 8-3.200V5.700c0-1.900-3.500-3.200-8-3.200z"/>',
 pump:'<path fill-rule="evenodd" d="M11 4a8 8 0 1 0 8 8V9h3V4zm0 4.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z"/>',
 bell:'<path d="M12 2.500a6.500 6.500 0 0 0-6.500 6.500c0 5-2 6.500-2 8h17c0-1.500-2-3-2-8A6.500 6.500 0 0 0 12 2.500zM9.500 19a2.500 2.500 0 0 0 5 0z"/>',
 alert:'<path fill-rule="evenodd" d="M12 2.500 1.500 21h21zM11 9h2v6h-2zm0 7.500h2v2h-2z"/>',
 cal:'<path fill-rule="evenodd" d="M7 2h2v2h6V2h2v2h2.500A1.500 1.500 0 0 1 21 5.500v14a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 19.500v-14A1.500 1.500 0 0 1 4.500 4H7zM5 9v10h14V9z"/>',
 gear:'<path fill-rule="evenodd" d="m10 2-.5 2.700-1.700 1L5.200 4.700l-2 3.500 2.100 1.800v2l-2.100 1.800 2 3.500 2.600-1 1.700 1L10 22h4l.5-2.700 1.700-1 2.600 1 2-3.500-2.100-1.800v-2l2.100-1.800-2-3.500-2.600 1-1.700-1L14 2zm2 6.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7z"/>',
 star:'<path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.100L12 17.900l-6.300 3.600 1.500-7.100L1.800 9.500 9 8.700z"/>',
 pin:'<path fill-rule="evenodd" d="M12 1a8 8 0 0 0-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 0 0-8-8zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>'};
const fi=n=>`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${F[n]}</svg>`;
const st=(k,t)=>`<span class="s ${k}">${ic(k==='ok'?'check':'alert',2.400)}${esc(t)}</span>`;

/* ---------- local additions (crew assignment, issues, planned work) ---------- */
const today=new Date();today.setHours(0,0,0,0);
const dayKey=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const KEY='gizazoo.local.'+dayKey(today);
let L={alarms:{},issues:[],plan:[],log:[]};
try{L=Object.assign(L,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch{}};
const stamp=()=>D.asOf;
const addLog=t=>{L.log.unshift([stamp(),t]);keep()};

/* ---------- calculated readings ---------- */
const mins=t=>{const[a,b]=t.split(':').map(Number);return a*60+b};
const openFor=a=>Math.max(0,mins(stamp())-mins(a.opened));
const dur=m=>m<60?m+' min':`${Math.floor(m/60)} h ${m%60} min`;
const alarms=()=>[...D.alarms,...L.issues].map(a=>({...a,...(L.alarms[a.id]||{})}));
const criticals=()=>alarms().filter(a=>a.sev==='critical');
function M(){
 const z=D.zones,sch=sum(z,x=>x.circuits),on=sum(z,x=>x.on),due=z.filter(x=>x.irrTarget>0),miss=due.filter(x=>!x.watered);
 const low=[...D.tanks].sort((a,b)=>a.level-b.level)[0];
 const h=i=>[0,1,2,3,4,5].map(i);
 return {sch,on,failed:sch-on,failZones:z.filter(x=>x.on<x.circuits),lightPct:sch?on/sch*100:0,
  due,miss,irrPct:due.length?(due.length-miss.length)/due.length*100:0,irrUsed:sum(z,x=>x.irrUsed),irrTarget:sum(z,x=>x.irrTarget),
  low,water:sum(z,x=>x.water+x.irrUsed),pumpsOn:D.pumps.filter(p=>p.state==='Running').length,
  kwh:sum(z,x=>x.kwh),kw:sum(z,x=>x.kw),
  H:{lighting:h(i=>sum(z,x=>x.hist.on[i])/sch*100),irrigation:h(i=>due.filter(x=>x.hist.irr[i]>0).length/due.length*100),water:D.tankLows,electricity:h(i=>sum(z,x=>x.hist.kwh[i]))}};
}
const CFG={
 lighting:{name:'Outdoor Lighting',icon:'bulb',unit:'%',trend:'Circuits confirmed on'},
 irrigation:{name:'Irrigation',icon:'sprout',unit:'%',trend:'Zones watered'},
 water:{name:'Water Supply',icon:'tank',unit:'%',trend:'Lowest tank level'},
 electricity:{name:'Electricity',icon:'bolt',unit:' kWh',trend:'Energy used'}};
const nowVal=(m,k)=>({lighting:m.lightPct,irrigation:m.irrPct,water:m.low.level,electricity:m.kwh})[k];

/* ---------- horizontal fit: columns keep their order and share any extra width ---------- */
let K=1;
const X=n=>`calc(var(--l) + ${n-310}px*var(--k))`,WX=n=>`calc(${n}px*var(--k))`;

/* ---------- charts ---------- */
function smooth(p){let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const m=(p[i][0]+p[i+1][0])/2;d+=`C${m} ${p[i][1]} ${m} ${p[i+1][1]} ${p[i+1][0]} ${p[i+1][1]}`}return d}
function spark(v,w,h,c){const lo=Math.min(...v),hi=Math.max(...v),r=hi-lo||1;const p=v.map((y,i)=>[2+i*(w-4)/(v.length-1),h-3-(y-lo)/r*(h-6)]);
 return `<svg class="sp" width="${w}" height="${h}" aria-hidden="true"><path d="${smooth(p)}" fill="none" class="ln" pathLength="1" style="stroke:${c}" stroke-width="2.600" stroke-linecap="round"/></svg>`}
const dayNames=[...Array(7)].map((_,i)=>{const d=new Date(today);d.setDate(d.getDate()-6+i);return i===6?'Today':d.toLocaleDateString('en-GB',{weekday:'short'})});
function line(v,unit,w,h,label){
 let lo=Math.min(...v),hi=Math.max(...v);const pct=unit==='%';let pad=(hi-lo)*.25||Math.max(1,hi*.1);lo=Math.max(0,lo-pad);hi=pct?Math.min(100,hi+pad):hi+pad;if(hi<=lo)hi=lo+1;
 const L0=pct?44:58,X=i=>L0+i*(w-L0-34)/6,Y=y=>h-34-(y-lo)/(hi-lo)*(h-66),p=v.map((y,i)=>[X(i),Y(y)]);
 const grid=[lo,(lo+hi)/2,hi].map(g=>`<line x1="${L0}" x2="${w-10}" y1="${Y(g)}" y2="${Y(g)}" style="stroke:var(--rule)"/><text x="${L0-9}" y="${Y(g)+4}" text-anchor="end">${nf(g)}${pct?'%':''}</text>`).join('');
 const e=p[6];
 return `<svg width="${w}" height="${h}" role="img" aria-label="${esc(label)}, last 7 days: ${v.map((y,i)=>dayNames[i]+' '+nf(y)+unit).join(', ')}">${grid}
 <path d="${smooth(p)}" fill="none" class="ln" pathLength="1" style="stroke:var(--line2)" stroke-width="3" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="6" style="fill:var(--line2);stroke:var(--ring)" stroke-width="2.500"/>
 <text x="${e[0]+22}" y="${e[1]-14}" text-anchor="end" style="font-weight:640;fill:var(--ink);font-size:15px">${nf(v[6])}${unit}</text>
 ${dayNames.map((n,i)=>`<text x="${X(i)}" y="${h-8}" text-anchor="middle">${n}</text><rect data-tip="${n}: ${nf(v[i])}${unit}" x="${X(i)-(w-L0)/14}" y="0" width="${(w-L0)/7}" height="${h}" fill="transparent"/>`).join('')}</svg>`;
}

/* ---------- schedule ---------- */
const COL={irrigation:'var(--line2)',lighting:'#f09a1a',maintenance:'var(--violet)'};
function eventsFor(d){
 const off=Math.round((d-today)/864e5);
 return [...D.plan.filter(e=>e.day==='all'||e.day===off||(e.day==='later'&&off!==0)||(e.day===0&&off===0)),...L.plan.filter(e=>e.date===dayKey(d))]
  .filter((e,i,a)=>a.indexOf(e)===i).sort((a,b)=>mins(a.time)-mins(b.time)).map(e=>({...e,past:off<0||(off===0&&mins(e.time)<=mins(stamp()))}));
}
const upcoming=d=>eventsFor(d).filter(e=>!e.past);
function three(d){const all=upcoming(d),pick=[];['irrigation','lighting','maintenance'].forEach(t=>{const e=all.find(x=>x.type===t);if(e)pick.push(e)});
 all.forEach(e=>{if(pick.length<3&&!pick.includes(e))pick.push(e)});return pick.sort((a,b)=>mins(a.time)-mins(b.time))}
let sel=today;

/* ---------- sidebar ---------- */
const NAV=[['MAIN',154],['overview','Overview','home',189],['twin','3D Twin','cube',223],['analytics','Analytics','pie',257],['zones','Zones','board',291],
['POWER',328],['electricity','Electricity','bolt',361],['lighting','Lighting','bulb',395],
['WATER',432],['irrigation','Irrigation','leaf',465],['water','Water Supply','tank',499],['pumps','Pumps','pump',533],
['OPERATIONS',570],['alarms','Alarms','alert',603],['schedule','Schedule','cal',637],['finance','Finance','coin',671],['settings','Settings','gear',705]];
function side(){
 const m=M(),r=route(),cur=r==='tanks'?'water':r;
 const badge={lighting:m.failed,electricity:D.outages.length};
 $('#side').innerHTML=`<div class="in">
 <button class="a logo" data-go="overview" aria-label="Giza Zoo, go to overview"><svg width="45" height="45" viewBox="0 0 45 45"><path d="M13.500 30.500 20 15.500M21.500 30.500l5-11.500q1.500-3.300 4.800-3.300h1.200" stroke="#5f0b23" stroke-width="4.600" fill="none"/></svg></button>
 <div class="t hid" style="left:65px;top:31px;font-size:20px;font-weight:640;letter-spacing:-.01em">Giza Zoo</div><div class="t hid" style="left:66px;top:57px;font-size:14px;color:#ecd6d8">Utilities Dashboard</div>
 <button class="a" id="ask" aria-label="Search zones, equipment and alarms"><span class="a orb"></span><span class="t hid" style="left:59px;top:14px;font-size:16.500px;color:#e4cdd0"><b style="color:#fff;font-weight:500">Ask</b> or search...</span><span class="a kbd hid">⌘K</span></button>
 <div id="ind" style="top:${tabTop(r)-17}px"></div>
 ${NAV.map(n=>n.length===2?`<div class="t grp" style="top:${n[1]-6}px">${n[0]}</div>`:`<button class="nav" style="top:${n[3]-17}px" data-go="${n[0]}" ${cur===n[0]?'aria-current="page"':''} title="${n[1]}">${fi(n[2])}<span>${n[1]}</span>${badge[n[0]]?`<i class="bd" aria-label="${badge[n[0]]} faults">${badge[n[0]]}</i>`:''}${n[0]==='pumps'&&m.pumpsOn<D.pumps.length?`<i class="bd star" title="Pump fault">${fi('star')}</i>`:''}</button>`).join('')}
 <div class="a" style="left:20px;top:786px;width:215px;height:1px;background:rgba(255,255,255,.38)"></div>
 <button class="nav" style="top:798px" data-act="notes">${fi('bell')}<span style="left:53px">Notifications</span><i class="bd" style="right:17px">${alarms().length}</i></button>
 <div class="a av" style="left:12px;top:847px;width:42px;height:42px;border-width:1.500px;background-image:url(assets/profile.jpg)"></div>
 <div class="t hid" style="left:65px;top:849px;font-size:16.500px;font-weight:500">Giza Zoo</div><div class="t hid" style="left:65px;top:871px;font-size:14px;color:#dcc0c3">Utilities control room</div>
 <div class="a brands"><img src="assets/logos/schneider-electric-white.png" alt="Schneider Electric"><img src="assets/logos/aveva-white.png" alt="AVEVA"></div></div>`;
}

/* ---------- overview ---------- */
const WORDS=['No','One','Two','Three','Four','Five','Six','Seven','Eight','Nine'];
const srcLabel=()=>source==='sample'?`Sample data · ${stamp()}`:source==='live'?`Live data · ${stamp()}`:`Feed lost · last reading ${stamp()}`;
const greet=()=>{const h=mins(stamp())/60;return h<12?'Good morning':h<18?'Good afternoon':'Good evening'};
const topbar=(title,crumb,sub)=>`<h1 class="t" style="left:var(--l);top:44px">${esc(title)}</h1>
 <div class="t crumb" style="left:calc(var(--l) + 1px);top:109px"><span>${esc(crumb)}</span><svg width="9" height="13" viewBox="0 0 9 13" fill="none" stroke="currentColor" stroke-width="2.200"><path d="m1.500 1.500 5.500 5-5.500 5"/></svg><span>${esc(sub)}</span></div>
 <button class="pill glass" style="right:223px;top:80px;width:158px;height:50px" data-act="log">${ic('clock').replace('<svg','<svg width="19" height="19"')}Activity log</button>
 <button class="pill black" style="right:14px;top:80px;width:196px;height:50px" data-act="issue">${ic('plus').replace('<svg','<svg width="19" height="19"')}Log an issue</button>`;
function overview(){
 const m=M(),cr=criticals(),a=cr[0],used=a?openFor(a):0,pct=a?Math.min(100,Math.round(used/a.target*100)):0;
 const R=122,C=2*Math.PI*R,ang=pct/100*2*Math.PI-Math.PI/2;
 const busy=new Set(cr.flatMap(x=>x.crew)).size;
 const hero=`<section class="card hero" aria-label="Critical utility alarms">
 <div class="a tag"><i></i>Critical Utility Alarms · ${one(busy,'responder')}</div>
 <h2 class="a">${cr.length<10?WORDS[cr.length]:cr.length} <em>critical</em> ${cr.length===1?'alarm needs':cr.length?'alarms need':'alarms are'} ${cr.length?'action now':'active'}</h2>
 <p class="a">${a?`Top priority: ${esc(a.title)}, ${esc(a.place)}. ${esc(a.note)}`:'All utility systems are free of critical alarms.'}</p>
 <div class="a st" style="left:35px"><b>${cr.length}</b><span>Critical</span></div>
 <div class="a st" style="left:155px"><b>${a?dur(used):'–'}</b><span>Time open</span></div>
 <div class="a st" style="left:285px"><b>${a?esc(a.status):'–'}</b><span>Response status</span></div>
 <button class="pill white" style="left:36px;top:339px;width:160px;height:48px" data-go="alarms">View alarms ${ic('next',2.600).replace('<svg','<svg width="17" height="17"')}</button>
 <button class="pill out" style="left:208px;top:340px;width:172px;height:47px" data-act="assign" ${a?`data-id="${a.id}"`:'disabled'}>${ic('plus').replace('<svg','<svg width="18" height="18"')}Assign crew</button>
 <svg class="a" style="right:30px;top:75px" width="268" height="268" role="img" aria-label="${pct}% of the ${a?a.target:0} minute response time used"><circle cx="134" cy="134" r="${R}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="16"/>
 <circle class="arc" cx="134" cy="134" r="${R}" fill="none" stroke="#fbf6f6" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" style="--c:${C}" transform="rotate(-90 134 134)" ${pct?'':'visibility="hidden"'}/>
 <circle cx="${134+R*Math.cos(ang)}" cy="${134+R*Math.sin(ang)}" r="5.500" fill="#6d1730" stroke="#fff" stroke-width="2.200"/></svg>
 <div class="t ringt" style="top:163px;font-size:58px;font-weight:500;letter-spacing:-.035em">${pct}%</div>
 <div class="t ringt" style="top:230px;font-size:15px;color:#f6dfe3">Response time used</div>
 <div class="t ringt" style="top:253px;font-size:15px;font-weight:640">${a?`${used} of ${a.target} min`:'–'}</div>
 </section>`;
 const kpi=(i,k,x,val,chip,bad,title,sub,sw)=>`<button class="card kpi ${k==='water'?'dark':''}" style="left:${X(x)};background-image:url(assets/kpi${i}.jpg)" data-go="${k}" aria-label="${esc(`${CFG[k].name}: ${val}, ${chip}, ${sub}. Open details`)}">
 <span class="a disc">${ic(CFG[k].icon)}</span><span class="a chip ${bad?'bad':'good'}">${esc(chip)}</span><span class="t num">${val}</span><span class="t kt">${title}</span><span class="t ks">${esc(sub)}</span>${spark([...m.H[k],nowVal(m,k)],sw,36,k==='water'?'#fff':bad?'var(--spark)':'var(--ink)')}</button>`;
 const kpis=kpi(1,'lighting',310,Math.round(m.lightPct)+'%',m.failed?m.failed+' failed':'All on',m.failed>0,'Outdoor Lighting',m.failed?m.failZones.map(z=>z.name).slice(0,2).join(', ')+(m.failZones.length>2?` +${m.failZones.length-2}`:''):`${m.on} of ${m.sch} circuits`,84)
 +kpi(2,'irrigation',642,Math.round(m.irrPct)+'%',m.miss.length?m.miss.length+' missed':'None missed',m.miss.length>0,'Irrigation · today',`${nf(m.irrUsed)} of ${nf(m.irrTarget)} m³ target`,84)
 +kpi(3,'water',973,Math.round(m.low.level)+'%',`${m.pumpsOn}/${D.pumps.length} pumps on`,m.pumpsOn<D.pumps.length,'Water Supply',`${m.low.name} · ${nf(m.water)} m³ used`,72)
 +kpi(4,'electricity',1306,nf(m.kwh)+' kWh',D.outages.length?one(D.outages.length,'outage'):'No outages',D.outages.length>0,'Electricity · today',`${nf(m.kw)} kW demand now`,60);
 const tl=[['folder','Browse zones','data-go="zones"'],['bolt','Active outages: '+D.outages.length,'data-go="electricity"'],['cal','Plan maintenance','data-act="plan"'],
  ['tank','Tanks and pumps','data-go="tanks"'],['trend','Compare trends','data-go="analytics"'],['alert',one(alarms().length,'open fault'),'data-go="alarms"']];
 const tiles=tl.map((t,i)=>`<button class="card tile" ${t[2]} style="left:${X([310,751,1193][i%3])};top:${i<3?852:933}px;background-image:url(assets/tile${i%3+1}.jpg)"><span class="a disc">${ic(t[0])}</span><span class="t">${t[1]}</span></button>`).join('');
 $('#overview').innerHTML=topbar(greet()+', Giza Zoo',srcLabel(),`${one(alarms().length,'thing')} ${alarms().length===1?'needs':'need'} your attention`)+hero+`<section class="card cal" id="cal" aria-label="Schedule"></section>`+kpis+tiles;
 calendar();
}
function calendar(){
 const mon=new Date(today);mon.setDate(mon.getDate()-(mon.getDay()+6)%7);
 const list=three(sel),n=upcoming(sel).length;
 $('#cal').innerHTML=`<div class="t" style="left:24px;top:24px;font-size:60px;font-weight:640;letter-spacing:-.045em;color:var(--date);line-height:56px">${String(sel.getDate()).padStart(2,'0')}</div>
 <div class="t" style="left:113px;top:30px;font-size:21px;font-weight:640;letter-spacing:-.02em">${sel.toLocaleDateString('en-GB',{weekday:'long'})}</div>
 <div class="t" style="left:113px;top:58px;font-size:15px;color:var(--soft)">${sel.toLocaleDateString('en-GB',{month:'long',year:'numeric'})} · ${n} upcoming</div>
 <button class="a disc" style="right:24px;top:29px;width:42px;height:42px" data-go="schedule" aria-label="Open full schedule">${ic('cal').replace('<svg','<svg width="21" height="21"')}</button>
 <div class="a week">${[...Array(7)].map((_,i)=>{const d=new Date(mon);d.setDate(d.getDate()+i);const has=upcoming(d).some(e=>e.type==='maintenance');
  return `<button class="day" style="left:${1.34+i*14.02}%" data-day="${+d}" aria-pressed="${+d===+sel}" aria-label="${d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}${has?', planned maintenance':''}"><small>${'MTWTFSS'[i]}</small><b>${d.getDate()}</b><i${has?'':' style="visibility:hidden"'}></i></button>`}).join('')}</div>
 ${list.map((e,i)=>`<button class="a ev" style="top:${181+i*68}px" data-go="schedule"><span class="t" style="left:11px;top:21px;font-size:16px;font-weight:640;letter-spacing:-.02em">${e.time}</span><u style="background:${COL[e.type]}"></u><span class="t" style="left:87px;top:12px;font-size:16px;font-weight:640;letter-spacing:-.018em">${esc(e.title)}</span>${fi('pin')}<span class="t" style="left:103px;top:33px;font-size:13.500px;color:var(--soft)">${esc(e.place)}</span>${i===0&&+sel===+today?'<span class="a rem">Next</span>':''}</button>`).join('')||'<p class="a note" style="left:24px;top:190px">Nothing is planned for the rest of this day.</p>'}`;
}

/* ---------- detail views ---------- */
let zoneSel=null;
const box=(x,y,w,h,html,c='gl')=>`<section class="card pad ${c}" style="left:${X(x)};top:${y}px;width:${WX(w)};height:${h}px">${html}</section>`;
const stats=a=>a.map((s,i)=>`<div class="card stat ${i%2?'gl2':'gl'}" style="left:${X(310+i*330)};width:${WX(316)}"><b>${s[0]}</b><span>${esc(s[1])}</span></div>`).join('');
const pct=(v,mk)=>`<span class="bar"><i style="width:${Math.max(0,Math.min(100,v))}%"></i>${mk!=null?`<u style="left:${mk}%"></u>`:''}</span>`;
const faultList=(f,max)=>f.length?f.slice(0,max).map(a=>`<button class="fault" data-go="alarms"><b>${esc(a.title)}</b><span>${esc(a.place)} · open ${dur(openFor(a))} · ${esc(a.status)}</span></button>`).join('')+(f.length>max?`<button class="fault" data-go="alarms"><b>${f.length-max} more</b></button>`:''):`<p class="note" style="padding-top:8px">${st('ok','No open faults')}</p>`;
function utility(r){
 const k=(r==='tanks'||r==='pumps')?'water':r,m=M(),z=D.zones.find(x=>x.id===zoneSel),c=CFG[k];
 const S={lighting:[[Math.round(m.lightPct)+'%','Scheduled circuits confirmed on'],[`${m.on} of ${m.sch}`,'Circuits on'],[m.failed,'Failed circuits'],[m.failZones.length,'Zones affected']],
 irrigation:[[Math.round(m.irrPct)+'%','Scheduled zones watered today'],[`${m.due.length-m.miss.length} of ${m.due.length}`,'Zones watered'],[`${nf(m.irrUsed)} m³`,`Used, target ${nf(m.irrTarget)} m³`],[m.miss.length,'Missed: '+(m.miss.map(x=>x.name).slice(0,2).join(', ')||'none')]],
 water:[[m.low.level+'%','Lowest tank: '+m.low.name],[nf(m.water)+' m³','Total water used today'],[`${m.pumpsOn} of ${D.pumps.length}`,'Pumps running'],[D.tanks.filter(t=>t.level<t.min).length,'Tanks below minimum']],
 electricity:[[nf(m.kwh)+' kWh','Energy used today'],[nf(m.kw)+' kW','Current demand'],[D.outages.length,'Active outages'],[nf(m.kwh/D.zones.length)+' kWh','Average per zone']]}[k];
 const T={lighting:[['Scheduled','On','Failed'],x=>[x.circuits,x.on,x.circuits-x.on],x=>x.on<x.circuits?['no','Fault']:['ok','On']],
 irrigation:[['Target m³','Used m³','Difference'],x=>[x.irrTarget,x.irrUsed,x.irrUsed-x.irrTarget],x=>x.watered?['ok','Watered']:['no','Missed']],
 water:[['Irrigation m³','Other use m³','Total m³'],x=>[x.irrUsed,x.water,x.irrUsed+x.water],x=>alarms().some(a=>a.zone===x.id&&a.sys==='water')?['no','Alarm']:['ok','Normal']],
 electricity:[['Energy kWh','Demand kW','Share'],x=>[nf(x.kwh),x.kw,(x.kwh/m.kwh*100).toFixed(1)+'%'],x=>D.outages.some(o=>o.zone===x.id)?['no','Outage']:['ok','Supplied']]}[k];
 let table,head='Zones';
 if(r==='tanks')table=`<table><thead><tr><th>Tank</th><th>Level and minimum</th><th class="r">Volume m³</th><th>Feeds</th><th>Status</th></tr></thead><tbody>${D.tanks.map(t=>`<tr><td><b style="font-weight:640">${esc(t.name)}</b></td><td>${pct(t.level,t.min)} &nbsp;${t.level}%</td><td class="r">${nf(t.level/100*t.capacity)} / ${t.capacity}</td><td style="white-space:normal;height:62px;font-size:14px">${esc(t.feeds)}</td><td>${t.level<t.min?st('no','Low'):st('ok','Normal')}</td></tr>`).join('')}</tbody></table>`;
 else if(r==='pumps')table=`<table><thead><tr><th>Pump</th><th>Fills</th><th class="r">Flow m³/h</th><th class="r">Pressure bar</th><th>Status</th></tr></thead><tbody>${D.pumps.map(p=>`<tr><td style="height:56px"><b style="font-weight:640">${esc(p.id)}</b></td><td>${esc(p.tank)}</td><td class="r">${p.flow}</td><td class="r">${p.bar.toFixed(1)}</td><td>${p.state==='Running'?st('ok',p.state):st('no',p.state)}</td></tr>`).join('')}</tbody></table>`;
 else table=`<table><thead><tr><th>Zone</th>${T[0].map(h=>`<th class="r">${h}</th>`).join('')}<th>Status</th></tr></thead><tbody>${D.zones.map(x=>`<tr class="go ${x.id===zoneSel?'sel':''}" data-zone="${x.id}"><td><button aria-pressed="${x.id===zoneSel}">${esc(x.name)}</button></td>${T[1](x).map(v=>`<td class="r">${v}</td>`).join('')}<td>${st(...T[2](x))}</td></tr>`).join('')}</tbody></table>`;
 const seg=k==='water'?`<div class="seg">${[['water','Zones'],['tanks','Tanks'],['pumps','Pumps']].map(s=>`<button data-go="${s[0]}" aria-pressed="${r===s[0]}">${s[1]}</button>`).join('')}</div>`:`<span class="note">Select a zone to see its trend and faults</span>`;
 const v=z?{lighting:[...z.hist.on.map(o=>o/z.circuits*100),z.on/z.circuits*100],irrigation:[...z.hist.irr,z.irrUsed],water:[...z.hist.water,z.water+z.irrUsed],electricity:[...z.hist.kwh,z.kwh]}[k]:[...m.H[k],nowVal(m,k)];
 const unit=z?{lighting:'%',irrigation:' m³',water:' m³',electricity:' kWh'}[k]:c.unit,lab=z?{lighting:'Circuits on',irrigation:'Irrigation used',water:'Water used',electricity:'Energy used'}[k]:c.trend;
 const f=alarms().filter(a=>a.sys===k&&(!z||a.zone===z.id));
 return topbar(c.name,srcLabel(),z?z.name:'All zones')+stats(S)
 +box(310,280,770,717,`<div class="hd"><h3>${r==='tanks'?'Tanks':r==='pumps'?'Pumps':head}</h3>${seg}</div>${table}${r==='tanks'?'<p class="note" style="margin-top:16px">The upright mark on each bar is the minimum level.</p>':''}`)
 +box(1096,280,520,380,`<div class="hd"><h3>${esc(z?z.name+': ':'')}${lab}, 7 days</h3>${z?'<button class="mini-btn sec" data-zone="">All zones</button>':''}</div><div class="chart">${line(v,unit,Math.floor(520*K)-52,284,lab)}</div>`,'gl2')
 +box(1096,676,520,321,`<div class="hd"><h3>Faults${z?' in '+esc(z.name):''}</h3></div>${faultList(f,3)}`,'gl');
}
/* ---------- finance: money is always units x rate, so it agrees with the utility pages ---------- */
const egp=v=>{const a=Math.abs(v),s=v<0?'-':'';return s+'EGP '+(a>=1e6?(a/1e6).toFixed(2)+' M':a>=1e4?Math.round(a/1e3)+' K':a>=100?nf(a):a.toFixed(2))};
const signed=v=>(v>0?'+':'')+v.toFixed(1)+'%';
function money(){const f=D.finance,m=f.mtd,r=f.rates,dim=new Date(today.getFullYear(),today.getMonth()+1,0).getDate(),el=Math.max(.05,today.getDate()-1+mins(stamp())/1440);
 const day=today.getDate(),H=k=>[0,1,2,3,4,5].reduce((t,i)=>t+sum(D.zones,z=>z.hist[k][i]),0)/6; // average of the last six full days
 const rows=[['Electricity',m.kwh*r.electricity,f.budget.electricity,H('kwh')*r.electricity],['Water',m.m3*r.water,f.budget.water,H('water')*r.water],['Repairs and parts',m.repairs,f.budget.repairs,m.repairs/el]];
 rows.push(['Total',sum(rows,x=>x[1]),sum(rows,x=>x[2]),sum(rows,x=>x[3])]);
 const lines=rows.map(([name,spent,budget,daily])=>{const toDate=budget*day/dim;return{name,spent,budget,toDate,gap:(spent/toDate-1)*100,forecast:spent+daily*(dim-day)}}),util=lines[3];
 const opCost=m.otherCosts+util.spent;
 return{f,lines,util,opCost,surplus:m.revenue-opCost,zones:D.zones.map(z=>({z,cost:z.kwh*r.electricity+(z.water+z.irrUsed)*r.water})).sort((a,b)=>b.cost-a.cost)}}
function costBars(ms,w,h){const top=Math.max(...ms.flatMap(m=>[m.cost,m.budget]))*1.14,L0=46,step=(w-L0-6)/ms.length,bw=Math.min(46,step*.56),Y=v=>h-30-v/top*(h-42),tick=[0,.5,1].map(t=>t*Math.floor(top/2e5)*2e5);
 return `<svg width="${w}" height="${h}" role="img" aria-label="Utility cost and budget by month: ${ms.map(m=>`${m.month}${m.forecast?' forecast':''} ${egp(m.cost)}, budget ${egp(m.budget)}`).join('; ')}">${tick.map(t=>`<line x1="${L0}" x2="${w-6}" y1="${Y(t)}" y2="${Y(t)}" style="stroke:var(--rule)"/><text x="${L0-8}" y="${Y(t)+4}" text-anchor="end">${(t/1e6).toFixed(1)}</text>`).join('')}
 ${ms.map((m,i)=>{const c=L0+step*(i+.5),x=c-bw/2,y=Y(m.cost),b=Y(0);return `<path d="M${x} ${b}V${y+4}q0-4 4-4h${bw-8}q4 0 4 4V${b}z" style="fill:var(--line2)${m.forecast?';fill-opacity:.32;stroke:var(--line2);stroke-width:1.500;stroke-dasharray:4 3':''}"/><line x1="${c-bw/2-7}" x2="${c+bw/2+7}" y1="${Y(m.budget)}" y2="${Y(m.budget)}" style="stroke:var(--ink)" stroke-width="2.500"/><text x="${c}" y="${h-9}" text-anchor="middle">${esc(m.month)}</text><rect data-tip="${esc(m.month)}${m.forecast?' forecast':''}: ${egp(m.cost)}, budget ${egp(m.budget)}" x="${c-step/2}" y="0" width="${step}" height="${h}" fill="transparent"/>`}).join('')}</svg>`}
function finance(){
 if(!D.finance)return topbar('Finance',srcLabel(),'Month to date')+box(310,161,1306,200,'<div class="hd"><h3>No finance data in the live feed</h3></div><p class="note">Add the finance field to the feed to fill this page. Its format is in js/data.js.</p>');
 const {f,lines,util,opCost,surplus,zones}=money(),m=f.mtd,v=f.visitors||1,over=util.forecast-util.budget,B='style="font-weight:640"';
 const per=[['Revenue',m.revenue,f.targets.revenue,1],['Operating cost',opCost,f.targets.opCost,-1],['Utility cost',util.spent,f.targets.utility,-1]];
 const name={electricity:'Electricity',water:'Water'},max=zones[0].cost;
 const ms=[...f.months,{month:today.toLocaleDateString('en-GB',{month:'short'}),cost:util.forecast,budget:util.budget,forecast:true}];
 return topbar('Finance',srcLabel(),today.toLocaleDateString('en-GB',{month:'long',year:'numeric'})+', month to date')
 +stats([[egp(m.revenue),`Revenue, ${nf(v)} visitors`],[egp(surplus),`Operating surplus, ${(surplus/m.revenue*100).toFixed(1)}% margin`],[egp(util.spent),`Utility cost, ${(util.spent/opCost*100).toFixed(1)}% of operating cost`],[egp(util.forecast),`Month-end forecast, ${egp(Math.abs(over))} ${over>0?'over':'under'}`]])
 +box(310,280,770,380,`<div class="hd"><h3>Utility cost against budget</h3><span class="note">Budget is for the month up to and including today</span></div><table><thead><tr><th>Cost</th><th class="r">Spent</th><th class="r">Budget</th><th class="r">Difference</th><th class="r">Month-end forecast</th><th>Status</th></tr></thead><tbody>${lines.map(l=>`<tr><td><b ${B}>${l.name}</b></td><td class="r">${egp(l.spent)}</td><td class="r">${egp(l.toDate)}</td><td class="r">${signed(l.gap)}</td><td class="r">${egp(l.forecast)}</td><td>${l.gap>0?st('no','Over'):st('ok','Within')}</td></tr>`).join('')}</tbody></table><p class="note" style="margin-top:auto">Rates used: EGP ${f.rates.electricity.toFixed(2)} per kWh and EGP ${f.rates.water.toFixed(2)} per m³${source==='sample'?'. Placeholders until the real bill rates are entered.':'.'}</p>`)
 +box(1096,280,520,380,`<div class="hd"><h3>Utility cost by month, EGP million</h3></div><div class="note" style="display:flex;gap:18px"><span class="s"><i style="width:12px;height:12px;border-radius:3px;background:var(--line2)"></i>Cost</span><span class="s"><i style="width:12px;height:12px;border-radius:3px;border:1.500px dashed var(--line2)"></i>Forecast</span><span class="s"><i style="width:16px;height:2.500px;background:var(--ink)"></i>Budget</span></div><div class="chart">${costBars(ms,Math.floor(520*K)-52,258)}</div>`,'gl2')
 +box(310,676,440,321,`<div class="hd"><h3>Per visitor</h3><span class="note">EGP</span></div><table><thead><tr><th>Measure</th><th class="r">Actual</th><th class="r">Target</th><th>Status</th></tr></thead><tbody>${per.map(p=>{const a=p[1]/v,ok=(a-p[2])*p[3]>=0;return `<tr><td style="height:50px"><b ${B}>${p[0]}</b></td><td class="r">${a.toFixed(2)}</td><td class="r">${p[2].toFixed(2)}</td><td>${ok?st('ok','On target'):st('no',p[3]>0?'Below':'Above')}</td></tr>`}).join('')}</tbody></table>`)
 +box(766,676,392,321,`<div class="hd"><h3>Costliest zones today</h3></div><table><tbody>${zones.slice(0,5).map(({z,cost})=>`<tr><td><button data-go="electricity" data-pick="${z.id}">${esc(z.name)}</button></td><td>${`<span class="bar" style="width:${Math.round(90*K)}px"><i style="width:${cost/max*100}%"></i></span>`}</td><td class="r">EGP ${nf(cost)}</td></tr>`).join('')}</tbody></table>`,'gl2')
 +box(1174,676,442,321,`<div class="hd"><h3>Utility bills</h3><span class="note">${egp(sum(f.bills.filter(b=>!b.paid),b=>b.billed*f.rates[b.type]))} unpaid</span></div><table class="tight"><thead><tr><th>Bill</th><th class="r">Amount</th><th class="r" title="Units billed compared with our own meters">Against meter</th><th>Status</th></tr></thead><tbody>${f.bills.slice(0,4).map(b=>{const g=(b.billed/b.metered-1)*100,[y,mo,d]=b.due.split('-').map(Number),due=new Date(y,mo-1,d);
  return `<tr><td><b ${B}>${name[b.type]}</b> ${esc(b.month)}</td><td class="r">${egp(b.billed*f.rates[b.type])}</td><td class="r">${signed(g)}</td><td>${b.paid?st('ok','Paid'):due<today?st('no','Overdue'):Math.abs(g)>5?st('am','Check'):`Due ${due.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}`}</td></tr>`}).join('')}</tbody></table>`);
}
/* 3D twin: one frame, kept alive so the camera position survives tab changes and refreshes */
function twinData(){const m=M(),bad=m.failZones,good=D.zones.filter(z=>z.on>=z.circuits),names=a=>a.map(z=>z.name).join(', ');
 const crit=criticals().some(a=>a.sys==='water');
 const assets={
  'L-01':{status:'Normal',reading:`${sum(good,z=>z.on)} of ${sum(good,z=>z.circuits)} circuits on across ${one(good.length,'zone')}`},
  'L-02':bad.length?{status:'Alarm',reading:`${m.failed} failed: ${names(bad)}`}:{status:'Normal',reading:'No failed circuits'},
  'I-01':m.miss.length?{status:'Warning',reading:`${m.due.length-m.miss.length} of ${m.due.length} zones watered. Missed: ${names(m.miss)}`}:{status:'Normal',reading:`All ${m.due.length} zones watered`},
  'W-01':{status:crit?'Alarm':m.pumpsOn<D.pumps.length||m.low.level<m.low.min?'Warning':'Normal',reading:`${m.low.name} at ${m.low.level}%. ${m.pumpsOn} of ${D.pumps.length} pumps on`},
  'E-01':{status:D.outages.length?'Alarm':'Normal',reading:`${nf(m.kw)} kW demand, ${nf(m.kwh)} kWh today. ${D.outages.length?one(D.outages.length,'outage'):'No outages'}`}};
 if(source!=='sample')for(const id of ['I-02','W-02','E-02'])assets[id]={status:'No reading',reading:'Orman Garden is not in the live feed'};
 return {assets,kpis:{lighting:Math.round(m.lightPct)+'%',irrigation:Math.round(m.irrPct)+'%',water:m.low.level+'%',electricity:nf(m.kwh)+' kWh'}}}
let twinZone=null;
const twinZones=()=>D.zones.map(z=>({id:z.id,name:z.name,pos:z.pos||ZONE_POS[z.id],alert:alarms().some(a=>a.zone===z.id)})).filter(z=>z.pos);
addEventListener('message',e=>{const f=$('#twin iframe');if(!f||e.source!==f.contentWindow||e.data?.type!=='gizazoo-zone')return;
 twinZone=D.zones.some(z=>z.id===e.data.id)?e.data.id:null;if(route()==='twin'){render();$('#main').classList.remove('swap');void $('#main').offsetWidth;$('#main').classList.add('swap')}});
const twinSend=()=>{const f=$('#twin iframe');if(f&&f.dataset.ready)f.contentWindow.postMessage({type:'gizazoo',theme:document.documentElement.dataset.theme,telemetry:twinData(),zones:twinZones(),zone:twinZone},'*')};
function twinFrame(on){const h=$('#twin');h.hidden=!on;if(!on)return;
 if(!h.firstChild){const f=document.createElement('iframe');f.title='Interactive 3D model of Giza Zoo and Orman Garden';f.allowTransparency=true;f.src='assets/twin/index.html?embed=1';
  f.addEventListener('load',()=>{f.dataset.ready='1';twinSend();h.classList.add('ready')});h.append(f)}
 else twinSend()}
new MutationObserver(twinSend).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

const VIEWS={
 twin(){const m=M(),z=D.zones.find(x=>x.id===twinZone),zf=z?alarms().filter(a=>a.zone===z.id):[],r=z?[['lighting',`${z.on} of ${z.circuits}`,z.on<z.circuits?z.circuits-z.on+' failed':'All on',z.on<z.circuits,'Lighting circuits on'],['irrigation',z.irrUsed+' m³',z.watered?'Watered':'Missed',!z.watered,`Irrigation, target ${z.irrTarget} m³`],['water',nf(z.water+z.irrUsed)+' m³',zf.some(a=>a.sys==='water')?'Alarm':'Normal',zf.some(a=>a.sys==='water'),'Water used today'],['electricity',nf(z.kwh)+' kWh',D.outages.some(o=>o.zone===z.id)?'Outage':z.kw+' kW now',D.outages.some(o=>o.zone===z.id),'Energy used today']]:[['lighting',Math.round(m.lightPct)+'%',m.failed?m.failed+' failed':'All on',m.failed],['irrigation',Math.round(m.irrPct)+'%',m.miss.length?m.miss.length+' missed':'None missed',m.miss.length],['water',m.low.level+'%',m.low.name,m.low.level<m.low.min],['electricity',nf(m.kwh)+' kWh',D.outages.length?one(D.outages.length,'outage'):'No outages',D.outages.length]];
  return topbar('3D Twin',srcLabel(),z?z.name:'Giza Zoo and Orman Garden')+box(310,161,1000,836,'<p class="note" id="twinWait">Loading 3D model</p>')
  +r.map((x,i)=>`<button class="card twk ${i%2?'gl2':'gl'}" data-go="${x[0]}" ${z?`data-pick="${z.id}"`:''} style="left:${X(1326)};top:${161+i*169}px;width:${WX(290)}"><span class="a disc">${ic(CFG[x[0]].icon)}</span><span class="a chip ${x[3]?'bad':'good'}">${esc(x[2])}</span><b>${x[1]}</b><span class="t">${esc(x[4]||CFG[x[0]].name)}</span></button>`).join('')
  +(z?`<section class="card gl twn" style="left:${X(1326)};top:837px;width:${WX(290)};height:160px"><p class="note"><b class="twz">${esc(z.name)}</b><span>${zf.length?esc(zf[0].title)+(zf.length>1?`, and ${zf.length-1} more`:''):'No open faults'}</span></p><button class="mini-btn" data-twz>Show all zones</button></section>`:`<section class="card gl twn" style="left:${X(1326)};top:837px;width:${WX(290)};height:160px"><p class="note"><b>Click any zone</b> to see its KPIs. Zone borders and pins are approximate. Orman Garden pins use the model's own sample readings.</p></section>`)},
 finance,lighting:utility,irrigation:utility,water:utility,tanks:utility,pumps:utility,electricity:utility,
 analytics(){const m=M();return topbar('Analytics',srcLabel(),'Last 7 days')+Object.keys(CFG).map((k,i)=>box(310+i%2*661,161+(i>>1)*424,645,412,`<div class="hd"><h3>${CFG[k].name}: ${CFG[k].trend.toLowerCase()}</h3><button class="mini-btn sec" data-go="${k}">Open</button></div><div class="chart">${line([...m.H[k],nowVal(m,k)],CFG[k].unit,Math.floor(645*K)-52,316,CFG[k].trend)}</div>`,i%2?'gl2':'gl')).join('')},
 zones(){return topbar('Zones',srcLabel(),one(D.zones.length,'zone'))+box(310,161,1306,836,`<div class="hd"><h3>All utilities by zone</h3><span class="note">Select a reading to open that utility for the zone</span></div>
 <table><thead><tr><th>Zone</th><th>Lighting circuits</th><th>Irrigation</th><th class="r">Water used</th><th class="r">Energy today</th><th class="r">Demand</th><th class="r">Open faults</th></tr></thead><tbody>${D.zones.map(z=>{const n=alarms().filter(a=>a.zone===z.id).length,b=(k,h)=>`<button style="font-weight:500" data-go="${k}" data-pick="${z.id}">${h}</button>`;
 return `<tr><td style="height:50px"><b style="font-weight:640">${esc(z.name)}</b></td><td>${b('lighting',st(z.on<z.circuits?'no':'ok',`${z.on} of ${z.circuits} on`))}</td><td>${b('irrigation',st(z.watered?'ok':'no',z.watered?`${z.irrUsed} of ${z.irrTarget} m³`:'Missed'))}</td><td class="r">${b('water',nf(z.water+z.irrUsed)+' m³')}</td><td class="r">${b('electricity',nf(z.kwh)+' kWh')}</td><td class="r">${z.kw} kW</td><td class="r">${n||'None'}</td></tr>`}).join('')}</tbody></table>`)},
 alarms(){const a=alarms();return topbar('Alarms',srcLabel(),`${criticals().length} critical, ${a.length-criticals().length} warnings`)+box(310,161,1306,836,`<div class="hd"><h3>Active alarms by priority</h3></div><div style="overflow:auto"><table><thead><tr><th>Priority</th><th>Issue</th><th>Location</th><th class="r">Time open</th><th>Response</th><th></th></tr></thead><tbody>${[...criticals(),...a.filter(x=>x.sev!=='critical')].map(x=>`<tr><td style="height:92px">${st(x.sev==='critical'?'no':'am',x.sev==='critical'?'Critical':'Warning')}</td><td style="white-space:normal;max-width:430px"><b style="font-weight:640;font-size:16px">${esc(x.title)}</b><br><span class="note">${esc(x.note)}</span></td><td>${esc(x.place)}</td><td class="r">${dur(openFor(x))}</td><td><b style="font-weight:640">${esc(x.status)}</b><br><span class="note">${esc(x.crew.join(', ')||'No crew yet')}</span></td><td class="r"><button class="mini-btn" data-act="assign" data-id="${esc(x.id)}">Assign crew</button></td></tr>`).join('')}</tbody></table></div>`)},
 schedule(){const days=[...Array(7)].map((_,i)=>{const d=new Date(today);d.setDate(d.getDate()+i);return d});
 return topbar('Schedule',srcLabel(),'Next 7 days')+box(310,161,1306,836,`<div class="hd"><h3>Irrigation, lighting and maintenance</h3><button class="mini-btn" data-act="plan">Plan maintenance</button></div>
 <div style="display:flex;gap:18px;margin-bottom:16px" class="note">${Object.keys(COL).map(k=>`<span class="s"><i style="width:5px;height:16px;border-radius:3px;background:${COL[k]}"></i>${k[0].toUpperCase()+k.slice(1)}</span>`).join('')}</div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:10px;flex:1;min-height:0">${days.map((d,i)=>`<div style="background:var(--well);border-radius:20px;padding:14px 10px;overflow:auto"><b style="font-weight:640;display:block;margin:0 4px 12px">${i?d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):'Today'}</b>${upcoming(d).map(e=>`<div style="background:var(--well2);border-radius:13px;padding:9px 9px 9px 13px;margin-bottom:8px;border-left:4px solid ${COL[e.type]};font-size:14px"><span style="font-weight:640">${e.time}</span><br>${esc(e.title)}<br><span class="note" style="font-size:13px">${esc(e.place)}</span></div>`).join('')}</div>`).join('')}</div>`)},
 settings(){const ok=source==='live';return topbar('Settings',srcLabel(),'Data source')+box(310,161,645,836,`<div class="hd"><h3>Data source</h3></div><p style="font-size:22px;font-weight:640;letter-spacing:-.02em;margin:6px 0 10px">${ok?'Live feed connected':source==='stale'?'Live feed lost':'Sample data'}</p><p class="note">${ok?'Readings refresh every '+CONFIG.refreshSeconds+' seconds.':source==='stale'?'The dashboard is showing the last reading it received.':'No live feed is connected. Zones, readings, alarms, crew and schedules are examples, not measurements from Giza Zoo.'}</p>
 <h3 style="margin-top:28px">Connect a live feed</h3><p class="note" style="margin-top:8px">Set <b>liveUrl</b> in config.js to an address that returns JSON with the fields below. If the feed cannot be read, the dashboard keeps showing sample data and says so.</p>
 <table style="margin-top:14px"><tbody>${[['zones','Circuits, irrigation, water, energy, history'],['tanks','Level, minimum, capacity'],['pumps','State, flow, pressure'],['outages','Zone and start time'],['alarms','Priority, place, opened, status, crew'],['plan','Irrigation, lighting and maintenance times'],['finance','Optional: rates, budget, revenue, bills'],['asOf','Time of the reading, HH:MM']].map(r=>`<tr><td><b style="font-weight:640">${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`)
 +box(971,161,645,300,`<div class="hd"><h3>Intro video</h3></div><p class="note">The intro loops each time the dashboard is opened, until you select Enter dashboard. Moving between views never restarts it.</p><div class="row"><button class="mini-btn" data-act="replay">Play intro now</button></div>`,'gl2')
 +box(971,477,645,520,`<div class="hd"><h3>Saved on this computer</h3></div><p class="note">Crew assignments, logged issues and planned maintenance are kept in this browser for today only. They are not sent to any control system.</p><div class="row"><button class="mini-btn sec" data-act="clear">Clear saved entries</button></div>`)}
};

/* ---------- dialogs ---------- */
const dlg=$('#dlg');
const open=(title,html)=>{dlg.innerHTML=`<h3 id="dlgT">${title}</h3><button class="x" data-act="close" aria-label="Close">${ic('x').replace('<svg','<svg width="18" height="18"')}</button>${html}`;if(!dlg.open)dlg.showModal()};
const opts=(a,s)=>a.map(o=>`<option ${o===s?'selected':''}>${esc(o)}</option>`).join('');
const ACT={
 close(){dlg.close()},
 log(){open('Activity log',`<div class="list">${[...L.log,...D.log].map(l=>`<div class="li"><time>${l[0]}</time><span>${esc(l[1])}</span></div>`).join('')}</div>`)},
 notes(){open('Notifications',`<div class="list">${alarms().map(a=>`<button class="li" data-go="alarms"><time>${a.opened}</time><span><b style="font-weight:640">${esc(a.title)}</b><br><span class="note">${esc(a.place)}</span></span><small>${a.sev==='critical'?'Critical':'Warning'}</small></button>`).join('')}</div>`)},
 assign(b){const a=alarms().find(x=>x.id===b.dataset.id);if(!a)return;
  open('Assign crew',`<p class="note" style="margin-top:6px">${esc(a.title)}, ${esc(a.place)}</p><form data-form="assign" data-id="${esc(a.id)}"><label>Crew member<select name="crew">${opts(D.crew,a.crew[0])}</select></label><label>Response status<select name="status">${opts([...new Set([a.status,'Assigned','En route','On site','Repair in progress'])],a.status)}</select></label><div class="row"><button class="mini-btn">Save assignment</button></div></form>`)},
 issue(){open('Log an issue',`<form data-form="issue"><label>What is wrong?<input name="title" required maxlength="60" placeholder="Leaking valve near the path"></label><label>Zone<select name="zone">${opts(D.zones.map(z=>z.name))}</select></label><label>Utility<select name="sys">${opts(Object.values(CFG).map(c=>c.name))}</select></label><label>Priority<select name="sev"><option>Warning</option><option>Critical</option></select></label><div class="row"><button class="mini-btn">Log issue</button></div></form>`)},
 plan(){const max=new Date(today);max.setDate(max.getDate()+6);const f=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  open('Plan maintenance',`<form data-form="plan"><label>Work<input name="title" required maxlength="26" placeholder="Valve service"></label><label>Zone<select name="place">${opts(D.zones.map(z=>z.name))}</select></label><label>Date<input type="date" name="date" required value="${f(today)}" min="${f(today)}" max="${f(max)}"></label><label>Time<input type="time" name="time" required value="21:00"></label><div class="row"><button class="mini-btn">Add to schedule</button></div></form>`)},
 clear(){L={alarms:{},issues:[],plan:[],log:[]};keep();render()},
 replay(){dlg.open&&dlg.close();location.hash='#/overview';playIntro()}
};
function search(){open('Search',`<input id="q" type="text" placeholder="Zone, tank, pump or alarm" aria-label="Search" autocomplete="off"><div class="list" id="res"></div>`);const q=$('#q');q.oninput=results;results();q.focus()}
function results(){const q=$('#q').value.trim().toLowerCase();
 const all=[...alarms().map(a=>[a.title,'Alarm','alarms']),...Object.keys(CFG).map(k=>[CFG[k].name,'Utility',k]),...D.zones.map(z=>[z.name,'Zone','lighting',z.id]),...D.tanks.map(t=>[t.name,'Tank','tanks']),...D.pumps.map(p=>['Pump '+p.id,'Pump','pumps']),['3D Twin','View','twin'],['Finance: costs, budget and bills','View','finance'],['Schedule','View','schedule'],['Analytics','View','analytics'],['Settings','View','settings']];
 const r=all.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(q)).slice(0,8);
 $('#res').innerHTML=r.map(x=>`<button class="li" data-go="${x[2]}" ${x[3]?`data-pick="${x[3]}"`:''}><span>${esc(x[0])}</span><small>${x[1]}</small></button>`).join('')||'<p class="note" style="padding:10px 8px">No match. Try a zone name such as Hippo Pool.</p>'}
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();const v=Object.fromEntries(new FormData(f)),k=f.dataset.form;
 if(k==='assign'){const a=alarms().find(x=>x.id===f.dataset.id);L.alarms[a.id]={crew:[v.crew,...a.crew.filter(c=>c!==v.crew)].slice(0,2),status:v.status};addLog(`${v.crew} assigned to ${a.title}`)}
 if(k==='issue'){const z=D.zones.find(x=>x.name===v.zone);L.issues.push({id:'U'+Date.now(),sev:v.sev.toLowerCase(),sys:Object.keys(CFG).find(c=>CFG[c].name===v.sys),title:v.title,place:z.name,zone:z.id,opened:stamp(),target:60,status:'Not assigned',crew:[],note:'Logged by hand.'});addLog(`Issue logged at ${z.name}: ${v.title}`)}
 if(k==='plan'){const[y,m,d]=v.date.split('-').map(Number);const dt=new Date(y,m-1,d);L.plan.push({date:dayKey(dt),time:v.time,type:'maintenance',title:v.title,place:v.place});sel=dt;addLog(`Maintenance planned: ${v.title}, ${v.place}`)}
 dlg.close();render()});

/* ---------- routing and events ---------- */
const route=()=>{const r=location.hash.replace(/^#\/?/,'');return VIEWS[r]?r:'overview'};
let last=null,goT;
const calm=matchMedia('(prefers-reduced-motion:reduce)'),WET=['water','tanks','pumps'];
const tabTop=r=>(NAV.find(n=>n[0]===(r==='tanks'?'water':r))||[])[3];
/* tab change: the old view leaves, the new cards rise in order, and the white sidebar marker slides across */
function leave(r,o,d){const g=$('#ghost'),m=$('#main');g.replaceChildren();m.classList.remove('go','sub');
 if(last===null||last===r||calm.matches||introOn())return;
 const sub=WET.includes(last)&&WET.includes(r);
 if(!sub){g.append(...(last==='overview'?o:d).childNodes);$$('[id]',g).forEach(e=>e.removeAttribute('id'))}
 m.style.setProperty('--dir',tabTop(r)>=tabTop(last)?1:-1);void m.offsetWidth;m.classList.add(sub?'sub':'go');
 clearTimeout(goT);goT=setTimeout(()=>{g.replaceChildren();m.classList.remove('go','sub')},1100)}
function arrive(r){if(last===null||last===r||calm.matches||introOn())return;
 $$('#overview .card,#detail .card').forEach((c,i)=>c.style.setProperty('--i',Math.min(i,10)));
 const y=tabTop(last)-tabTop(r),k=$('.nav[aria-current]');if(!y||!k)return;
 $('#ind').animate([{transform:`translateY(${y}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,.9,.25,1)'});
 k.animate([{color:'#fff'},{color:'#fff',offset:.3},{color:'#0d0a0b'}],{duration:300})}
function render(){const r=route(),o=$('#overview'),d=$('#detail');leave(r,o,d);side();
 o.hidden=r!=='overview';d.hidden=r==='overview';
 if(r==='overview'){overview();d.innerHTML=''}else{o.innerHTML='';d.innerHTML=VIEWS[r](r)}
 twinFrame(r==='twin');
 arrive(r);
 last=r;$('#tip').hidden=true;document.title=(r==='overview'?'':$('#detail h1').textContent+' · ')+'Giza Zoo Utilities Dashboard'}
document.addEventListener('click',e=>{
 if(e.target===dlg)return dlg.close();
 const b=e.target.closest('[data-go],[data-act],[data-day],[data-zone],[data-twz],#ask,#collapse');if(!b)return;
 if(b.id==='ask')return search();
 if(b.id==='collapse'){const c=document.body.classList.toggle('mini');b.setAttribute('aria-expanded',!c);b.setAttribute('aria-label',c?'Expand sidebar':'Collapse sidebar');document.body.classList.add('sizing');fit();setTimeout(()=>document.body.classList.remove('sizing'),450);return}
 if(b.dataset.day){sel=new Date(+b.dataset.day);calendar();$(`[data-day="${+sel}"]`)?.focus({preventScroll:true});return}
 if(b.dataset.twz!==undefined){twinZone=null;render();return}
 if(b.dataset.zone!==undefined){const id=b.dataset.zone;zoneSel=zoneSel===id?null:id||null;render();if(id)$(`tr[data-zone="${id}"] button`)?.focus({preventScroll:true});return}
 if(b.dataset.act)return ACT[b.dataset.act]?.(b);
 zoneSel=b.dataset.pick||null;if(dlg.open)dlg.close();const h='#/'+b.dataset.go;if(location.hash===h)render();else location.hash=h;
});
addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!document.body.classList.contains('intro-on'))search()}if((e.key==='Escape'||e.key==='Enter')&&introOn()){e.preventDefault();endIntro()}});
const tip=$('#tip');
const showTip=e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.hidden=true;return}const r=t.getBoundingClientRect();tip.textContent=t.dataset.tip;tip.style.left=Math.max(110,Math.min(innerWidth-110,r.left+r.width/2))+'px';tip.style.top=Math.max(50,t.tagName==='rect'?r.top+30:r.top)+'px';tip.hidden=false};
document.addEventListener('pointerover',showTip);document.addEventListener('focusin',showTip);

/* ---------- fit to screen ---------- */
let fitT;
function fit(){const f=Math.min(innerWidth/1630,innerHeight/1014),s=Math.max(f,.5),g=$('#stage');
 const w=Math.max(1630,innerWidth/s),l=document.body.classList.contains('mini')?115:310,k=(w-14-l)/1306,R=document.documentElement.style;
 g.style.transform=`scale(${s})`;g.style.width=w+'px';R.setProperty('--l',l+'px');R.setProperty('--k',k);
 if(Math.abs(k-K)>.001){K=k;clearTimeout(fitT);if(last!==null)fitT=setTimeout(render,420)} // redraw charts at the new width
 document.documentElement.style.setProperty('--hh',Math.ceil(innerHeight/s)+'px');document.documentElement.style.setProperty('--s',Math.max(s,.72));
 document.body.classList.toggle('scrolls',f<.5);$('#wrap').style.cssText=f<.5?`position:absolute;inset:auto;width:${1630*s}px;height:${Math.max(1014*s,innerHeight)}px`:''}
addEventListener('resize',fit);

/* ---------- intro: loops until Enter, which opens the dashboard on Enter ---------- */
const intro=$('#intro'),vid=$('#introV'),introOn=()=>document.body.classList.contains('intro-on');
function endIntro(){if(!introOn())return;vid.pause();
 document.body.classList.remove('intro-on');intro.classList.add('out');intro.inert=true;$('#stage').inert=false;$('#main').focus({preventScroll:true});
 setTimeout(()=>$('#overview').classList.remove('wait'),500);setTimeout(()=>{if(!introOn())intro.style.visibility='hidden'},1150)}
let rolling=0;
const roll=()=>{const go=()=>{clearTimeout(rolling);rolling=0;if(!introOn()||document.hidden||!vid.paused||vid.ended)return;const p=vid.play();if(p)p.catch(()=>{})};
 if(vid.readyState>=4)return go();if(rolling)return; // start once enough is loaded to play without a stall
 vid.addEventListener('canplaythrough',go,{once:true});rolling=setTimeout(go,3000)}; // if autoplay is blocked the button still works
function playIntro(){document.body.classList.add('intro-on');intro.classList.remove('out');intro.inert=false;intro.style.visibility='';$('#stage').inert=true;$('#overview').classList.add('wait');
 if(vid.currentTime)vid.currentTime=0;if(!document.hidden)roll()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&introOn()&&vid.paused&&!vid.ended)roll()});
$('#enter').addEventListener('click',endIntro);

/* ---------- live feed ---------- */
const valid=d=>d&&/^\d\d:\d\d$/.test(d.asOf)&&['zones','tanks','pumps','outages','alarms','plan','crew','log','tankLows'].every(k=>Array.isArray(d[k]))&&d.zones.length&&d.tanks.length&&d.zones.every(z=>z.hist)&&d.alarms.every(a=>Array.isArray(a.crew));
async function poll(){try{const r=await fetch(CONFIG.liveUrl,{cache:'no-store'});if(!r.ok)throw Error(r.status);const d=await r.json();if(!valid(d))throw Error('Unexpected feed format');D=d;source='live'}
 catch(e){console.warn('Live feed unavailable:',e.message);if(source==='live')source='stale'}
 if(!dlg.open)render();setTimeout(poll,Math.max(5,CONFIG.refreshSeconds)*1000)}

$('#collapse').innerHTML=ic('back',3);
fit();render();playIntro();if(CONFIG.liveUrl)poll();
})();
