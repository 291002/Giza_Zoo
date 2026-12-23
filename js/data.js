/* SAMPLE DATA. Every reading here is invented for demonstration, not a Giza Zoo measurement.
   Totals and percentages are never typed in: app.js calculates them from these rows. */
(function(){
// id, zone, circuits scheduled, circuits on, irrigation target m3, irrigation used m3, watered, other water m3, kWh today, kW now
const Z=[
['gate','Main Gate',4,4,24,24,1,38,520,34],
['giraffe','Giraffe House',4,4,38,37,1,52,430,25],
['elephant','Elephant House',4,4,42,41,1,118,560,33],
['lion','Lion House',4,4,28,28,1,46,610,37],
['hippo','Hippo Pool',3,3,20,0,0,164,790,46],
['reptile','Reptile House',2,2,14,14,1,18,880,51],
['aviary','Aviary Walk',4,2,36,35,1,34,310,17],
['tea','Tea Island',4,4,44,43,1,62,640,41],
['bridge','Suspension Bridge',3,3,26,26,1,8,190,13],
['grotto','Royal Grotto',3,3,34,33,1,44,280,18],
['seal','Seal Pool',3,3,18,18,1,172,720,42],
['citadel','Citadel Hill',3,2,52,0,0,12,240,15],
['monkey','Monkey House',3,3,30,30,1,42,390,23],
['garden',"Children's Garden",4,4,54,53,1,48,280,17]];
/* Zone centres on the 3D twin: metres east and south of the model origin.
   APPROXIMATE: placed by hand to spread across the zoo, not surveyed. Edit these to move a zone. */
window.ZONE_POS={
 aviary:[25,-165],reptile:[140,-195],gate:[270,-165],
 monkey:[75,-50],lion:[195,-70],elephant:[285,30],
 giraffe:[105,60],hippo:[225,170],tea:[85,195],
 grotto:[-75,255],bridge:[-55,410],seal:[235,350],
 citadel:[80,355],garden:[165,495]};
window.SAMPLE={
 asOf:'17:40',
 zones:Z.map(z=>({id:z[0],name:z[1],circuits:z[2],on:z[3],irrTarget:z[4],irrUsed:z[5],watered:!!z[6],water:z[7],kwh:z[8],kw:z[9]})),
 tanks:[
  {id:'T1',name:'Main Tank',level:78,min:35,capacity:600,feeds:'Main Gate, Lion House, Giraffe House'},
  {id:'T2',name:'North Tank',level:64,min:35,capacity:450,feeds:'Aviary Walk, Monkey House, Reptile House'},
  {id:'T3',name:'Lake Tank',level:31,min:35,capacity:400,feeds:'Hippo Pool, Tea Island, Citadel Hill'},
  {id:'T4',name:'Garden Tank',level:71,min:35,capacity:300,feeds:"Children's Garden, Royal Grotto"}],
 pumps:[
  {id:'P-1',tank:'Main Tank',state:'Running',flow:42,bar:4.1},
  {id:'P-2',tank:'Main Tank',state:'Running',flow:40,bar:4.0},
  {id:'P-3',tank:'North Tank',state:'Running',flow:36,bar:3.8},
  {id:'P-4',tank:'Lake Tank',state:'Tripped',flow:0,bar:0},
  {id:'P-5',tank:'Lake Tank',state:'Running',flow:28,bar:2.9},
  {id:'P-6',tank:'Garden Tank',state:'Running',flow:31,bar:3.6}],
 outages:[],
 // critical alarms are listed in priority order; target = minutes allowed to restore
 alarms:[
  {id:'A1',sev:'critical',sys:'water',title:'Lake pump P-4 tripped',zone:'hippo',place:'Lake pump station',opened:'16:53',target:60,status:'On site',crew:['Pump technician','Electrician'],note:'Overload trip. Two irrigation runs were missed.'},
  {id:'A2',sev:'critical',sys:'water',title:'Lake Tank below minimum level',place:'Lake Tank',zone:'tea',opened:'17:14',target:60,status:'En route',crew:['Water operator','Shift supervisor'],note:'Level is 31%, minimum is 35%. One pump is filling the tank.'},
  {id:'A3',sev:'warning',sys:'lighting',title:'Circuits AV-2 and AV-4 did not switch on',place:'Aviary Walk',zone:'aviary',opened:'17:16',target:240,status:'Assigned',crew:['Lighting technician'],note:'Both circuits share one contactor.'},
  {id:'A4',sev:'warning',sys:'lighting',title:'Circuit CH-3 did not switch on',place:'Citadel Hill',zone:'citadel',opened:'17:16',target:240,status:'Not assigned',crew:[],note:'No feedback from the lighting controller.'},
  {id:'A5',sev:'warning',sys:'irrigation',title:'Irrigation run missed: 20 m³ short',place:'Hippo Pool',zone:'hippo',opened:'17:00',target:240,status:'Waiting for P-4',crew:[],note:'Rescheduled for 18:30 if P-4 is back.'},
  {id:'A6',sev:'warning',sys:'irrigation',title:'Irrigation run missed: 52 m³ short',place:'Citadel Hill',zone:'citadel',opened:'17:20',target:240,status:'Waiting for P-4',crew:[],note:'Rescheduled for 19:15 if P-4 is back.'}],
 crew:['Pump technician','Electrician','Water operator','Shift supervisor','Lighting technician','Irrigation technician'],
 // lowest tank level on each of the last six days, oldest first
 tankLows:[58,61,55,52,47,42],
 // repeats daily; day offset picks extra planned work
 plan:[
  {day:'all',time:'05:30',type:'lighting',title:'Lighting switches off',place:'All zones'},
  {day:'all',time:'06:00',type:'irrigation',title:'Morning irrigation run',place:'12 zones'},
  {day:0,time:'18:30',type:'irrigation',title:'Irrigation · Hippo Pool',place:'20 m³ · rescheduled'},
  {day:0,time:'22:00',type:'lighting',title:'Lights to night mode',place:'All zones'},
  {day:0,time:'23:00',type:'maintenance',title:'Pump P-4 inspection',place:'Lake pump station'},
  {day:0,time:'19:15',type:'irrigation',title:'Irrigation · Citadel Hill',place:'52 m³ · rescheduled'},
  {day:1,time:'10:00',type:'maintenance',title:'Contactor replacement',place:'Aviary Walk'},
  {day:2,time:'09:00',type:'maintenance',title:'Tank cleaning',place:'Garden Tank'},
  {day:4,time:'11:00',type:'maintenance',title:'Meter calibration',place:'Main substation'},
  {day:6,time:'08:30',type:'maintenance',title:'Valve service',place:"Children's Garden"},
  {day:'later',time:'17:15',type:'lighting',title:'Lighting switches on',place:'All zones'},
  {day:'later',time:'22:00',type:'lighting',title:'Lights to night mode',place:'All zones'}],
 log:[['17:28','Crew reached Lake pump station'],['17:16','3 lighting circuits failed to switch on'],['17:15','Evening lighting schedule started'],['17:14','Lake Tank fell below 35%'],['16:53','Pump P-4 tripped on overload'],['13:22','Feeder F-3 restored after 14 min outage'],['06:00','Morning irrigation run started'],['05:30','Lighting switched off']]
};
// last six days per zone, oldest first. Site history is the sum of these.
const failed=[{aviary:2,hippo:1,gate:1},{citadel:1,garden:1},{aviary:1},{aviary:2},{aviary:2,monkey:1},{citadel:1,aviary:1}];
const missed=[[],[],['tea'],[],[],['garden']];
const fw=[.94,.97,1.02,.99,1.05,1.01],fe=[.95,.97,1.01,1.03,.98,.96];
SAMPLE.zones.forEach(z=>{z.hist={
 on:failed.map(f=>z.circuits-(f[z.id]||0)),
 irr:missed.map(m=>m.includes(z.id)?0:z.irrTarget),
 water:fw.map((f,i)=>Math.round(z.water*f)+(missed[i].includes(z.id)?0:z.irrTarget)),
 kwh:fe.map(f=>Math.round(z.kwh*f))}});

/* FINANCE SAMPLE. Amounts in EGP, all invented. The two rates are placeholders: replace them with the rates on the real bills.
   Costs are never typed in: app.js multiplies units by rates. mtd = month to date, budget = whole month. */
const now=new Date(),day=now.getDate(),part=17.667/24,elapsed=day-1+part;
const avg=f=>[0,1,2,3,4,5].reduce((t,i)=>t+SAMPLE.zones.reduce((s,z)=>s+f(z.hist,i),0),0)/6;
const tot=f=>SAMPLE.zones.reduce((s,z)=>s+f(z),0);
const iso=n=>{const d=new Date(now.getFullYear(),now.getMonth(),day+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const mon=n=>new Date(now.getFullYear(),now.getMonth()+n,1).toLocaleDateString('en-GB',{month:'short'});
const rates={electricity:2.74,water:12},visitors=Math.round(5200*elapsed);
const bills=[
 {type:'electricity',month:mon(-1),billed:208400,metered:204900,due:iso(6),paid:false},
 {type:'water',month:mon(-1),billed:39600,metered:37100,due:iso(9),paid:false},
 {type:'electricity',month:mon(-2),billed:214900,metered:212800,due:iso(-24),paid:true},
 {type:'water',month:mon(-2),billed:38200,metered:37800,due:iso(-21),paid:true}];
SAMPLE.finance={rates,visitors,
 mtd:{kwh:Math.round(avg((h,i)=>h.kwh[i])*(day-1)+tot(z=>z.kwh)),m3:Math.round(avg((h,i)=>h.water[i])*(day-1)+tot(z=>z.water+z.irrUsed)),
  repairs:Math.round(6400*elapsed),revenue:Math.round(visitors*127),otherCosts:Math.round(498000*elapsed)},
 budget:{electricity:540000,water:460000,repairs:180000},
 targets:{revenue:130,opCost:105,utility:7.5}, // EGP per visitor
 months:[{month:mon(-5),cost:1304000,budget:1260000},{month:mon(-4),cost:1287000,budget:1260000},{month:mon(-3),cost:1216000,budget:1220000},
  {month:mon(-2),cost:bills[2].billed*rates.electricity+bills[3].billed*rates.water+171000,budget:1200000},
  {month:mon(-1),cost:bills[0].billed*rates.electricity+bills[1].billed*rates.water+188000,budget:1180000}],
 bills};
})();
