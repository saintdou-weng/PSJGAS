(()=>{'use strict';
if(window.VRTPsjHouse||location.pathname.toLowerCase().split('/')[1]!=='psjgas')return;
window.VRTPsjHouse={mount(host,groups,open,platform,T){
const title=T('歐式鄉村小屋','European cottage','ផ្ទះអឺរ៉ុប');
const sh=host.shadowRoot||host.attachShadow({mode:'open'});
sh.innerHTML=`<style>
:host{display:block;min-width:0}
:host([hidden]){display:none!important}
*{box-sizing:border-box}
.shell{border:1px solid #9fae9f;border-radius:13px;overflow:hidden;background:#e5e8de;color:#2d413a;font:13px system-ui,sans-serif}
.bar,.links{display:flex;gap:5px;flex-wrap:wrap;align-items:center;padding:8px;background:#f5f4ec}
.bar strong{font-size:15px;margin-right:auto}
.bar button,.bar select,.links button{font:inherit;border:1px solid #aabbb2;border-radius:7px;padding:7px 9px;background:#fff;color:#304c43;cursor:pointer}
.bar button[aria-pressed=true],.links button[aria-pressed=true]{background:#35675d;color:white}
.view{position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 40%,#faf8ef,#c9d3c5)}
.view canvas{display:block;width:100%;height:clamp(330px,100vw,540px);touch-action:none}
.note{padding:6px 9px;font-size:11px;background:#f5f4ec}
.sub{border-top:1px solid #cbd0c6}
.sub[hidden]{display:none}
.shell{background:#132328;border:1px solid #485956;border-radius:16px}
.bar,.links,.note{background:#132328;color:#f2f1df}
.bar{gap:6px;padding:9px;justify-content:center}
.bar strong{flex:1;font-size:14px}
.bar button,.bar select,.links button{background:#20373c;border-color:#40565b;color:#f6f9f4;min-height:39px;font-weight:600;padding:6px 9px}
.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,135px),1fr))}
.groups{grid-template-columns:repeat(3,minmax(0,1fr))}
.links button{font-size:12px;overflow-wrap:anywhere;line-height:1.35}
.links button[aria-pressed=true],.bar button[aria-pressed=true]{background:#f3cf88;color:#1d2b2f}
.bar button:active,.links button:active{transform:translateY(1px)}
.note{color:#c3d5d7;padding-bottom:12px}
.view canvas{height:clamp(300px,min(94vw,54svh),590px)}
.view{background:#0e1924}
.zoom{display:flex;gap:5px;align-items:center}
.zoom span{width:46px;text-align:center;font-size:12px}
.sub{background:#1c3035;border:0}
.shell.wide{position:fixed;inset:0;z-index:2147483645;overflow:auto;border:0;border-radius:0;padding:env(safe-area-inset-top) 0 78px}
.wide canvas{height:65svh}
.shell{container-type:inline-size}
@container(max-width:510px){.bar strong{flex:1 1 78px}
.bar button,.bar select{font-size:12px}
.links button{padding:6px 2px}
.groups{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container(min-width:800px){.groups{grid-template-columns:repeat(6,minmax(0,1fr))}
}
.sub button{background:#ecf3ee;color:#172d30}
.bar button{min-width:36px}
.shell{--edge:#40565b;--accent:#f3cf88;--surface:#20373c;--base:#132328}
.shell.hr{--edge:#756156;--accent:#f0cdac;--surface:#483832;--base:#302621}
.shell.erp{--edge:#39647c;--accent:#80e0db;--surface:#173847;--base:#102530}
.shell,.shell .bar,.shell .links{background:var(--base);border-color:var(--edge)}
.bar{padding:6px 7px;gap:5px}.bar+.bar{padding-top:0}
.bar button,.bar select,.links button{border-color:var(--edge);background:var(--surface);padding:5px 6px;min-height:37px}
.bar button[aria-pressed=true]{background:var(--accent)}
.links{padding:7px;gap:5px}.links[hidden],.note{display:none}
.links button{font-size:13px;padding:5px 2px;min-height:40px;line-height:1.3}
.links button:hover,.bar button:hover{border-color:var(--accent)}
.shell .view canvas{height:100%;width:100%}
.view{height:30svh}
.shell.wide{padding:env(safe-area-inset-top) 0 0}
.sub{grid-template-columns:repeat(var(--cols,2),minmax(0,1fr))}
.sub button{color:#fff;font-size:12px;padding:5px}
.pager{grid-column:1/-1;display:flex;align-items:center;gap:6px;color:var(--accent);font-size:12px}
.pager strong{flex:1;text-align:center}
.pager button{min-width:35px;min-height:34px;color:var(--accent)}
.short .bar{padding:3px}.short .bar button,.short .bar select,.short .links button{min-height:31px;padding:3px}
.short .links{padding:4px;gap:3px}
.tiny .bar+.bar{display:none}
@container(max-width:350px){.bar strong{font-size:12px;flex:1 1 50px}.bar select,.bar button{padding:4px;min-width:31px}.links button{font-size:12px}}
.shell.row{display:grid;grid-template-columns:minmax(0,1fr) auto}@container(min-width:580px){.view,.links{grid-column:1/-1}.bar+.bar{padding-top:6px}.bar{min-width:0}}
.bar select[data-a=layout]{max-width:112px;width:99px;font-size:12px;color:var(--accent);padding:4px}
@container(max-width:370px){
 .bar+.bar{gap:3px;flex-wrap:nowrap;padding-inline:3px}
 .bar+.bar button{min-width:30px;padding:4px}
 .zoom{gap:3px}.zoom span{width:37px}
 .bar select[data-a=layout]{width:84px;min-width:53px;flex-shrink:1}
}
@container(max-width:308px){
 .bar+.bar button{min-width:26px;padding:3px}
 .bar select[data-a=layout]{width:77px}
 .zoom span{width:32px;font-size:10px}
}
.shell .view>.groups{position:absolute;inset:0;display:block;padding:0;border:0;pointer-events:none;background:transparent}
.shell .view>.groups[hidden]{display:none}
.shell .view>.groups button{
 position:absolute;left:0;top:0;border-radius:10px;pointer-events:auto;
 line-height:1.2;font-size:12px;min-height:33px;padding:4px 6px;white-space:normal;
 background:color-mix(in srgb,var(--base) 89%,transparent);border:1px solid #ffffffa8;
 color:white;box-shadow:0 2px 6px #0003;touch-action:manipulation;max-width:30%;
}
.shell .view>.groups button:is(:focus-visible,:hover){background:var(--surface);outline:2px solid var(--accent);z-index:3}
.shell .view>.groups button:active{background:var(--accent);color:var(--base)}
.view svg{position:absolute;inset:0;pointer-events:none;width:100%;height:100%;overflow:hidden}
.view svg line,.view svg circle{stroke:var(--base);stroke-width:1.4;fill:var(--accent)}
.view svg line{stroke-opacity:.8}
.shell:not([data-place=pin]) .view svg{display:none}
@container(min-width:600px){.shell .view>.groups button{min-height:38px;font-size:14px;padding:5px 12px}}
@container(max-width:308px){.shell .view>.groups button{font-size:11px;padding:3px}}
.tiny.row .bar+.bar{display:flex}
@container(min-width:580px) and (max-width:700px){
 .bar select[data-a=layout]{width:82px}
 .bar strong{font-size:12px}
 .bar button,.bar select{font-size:12px;padding-inline:4px;min-width:30px}
 .zoom span{width:34px}
}
.tiny:not(.row) .bar+.bar{display:flex}
.tiny:not(.row) .bar:first-child strong,.tiny:not(.row) [data-a=direction],.tiny:not(.row) .zoom{display:none}

.shell{position:relative}
.shell.wide{position:fixed}
.bar button[data-a=speed]{color:var(--accent)}
.bar button[data-a=speed][aria-expanded=true]{color:var(--base);background:var(--accent)}
.pacePanel{position:absolute;z-index:8;top:46px;right:6px;width:min(322px,calc(100% - 12px));max-height:calc(100% - 51px);overflow:auto;overscroll-behavior:contain;border-radius:14px;padding:10px 12px;background:var(--base);color:#f7faf9;border:1px solid var(--edge);box-shadow:0 12px 32px #0005;touch-action:pan-y}
.pacePanel[hidden]{display:none}
.paceHead,.paceFoot,.paceBody label{display:flex;align-items:center;justify-content:space-between;gap:8px}
.paceHead strong{font-size:15px;color:var(--accent)}
.paceBody label{min-height:44px;font-size:13px;border-bottom:1px solid var(--edge)}
.paceBody label span{width:29%;overflow-wrap:anywhere}
.paceBody b{min-width:42px;text-align:right;color:var(--accent);font-variant-numeric:tabular-nums}
.paceBody input{width:35%;margin:0;flex:auto;min-width:55px;height:38px;cursor:pointer;accent-color:var(--accent);touch-action:none}
.pacePanel button{color:#fff;cursor:pointer;font:inherit;font-size:13px;border-radius:8px;background:var(--surface);border:1px solid var(--edge);padding:6px 10px;min-height:34px}
.pacePanel [data-a=paceClose]{font:21px/1 system-ui;min-width:36px;padding:4px}
.pacePanel [data-a=paceDone]{background:var(--accent);color:var(--base);font-weight:700;min-width:70px}
.paceFoot{padding-top:9px}
@container(max-width:400px){
 .bar:first-child{gap:4px;padding-inline:5px;flex-wrap:nowrap}
 .bar:first-child strong{font-size:12px;flex:1 1 55px;min-width:0;line-height:1.12}
 .bar:first-child button,.bar:first-child select{font-size:12px;padding:4px;min-width:30px}
}
@container(max-width:314px){
 .bar:first-child{gap:3px;padding-inline:3px}
 .bar:first-child button,.bar:first-child select{padding:3px;min-width:27px}
 .bar:first-child strong{font-size:11px}
}
@container(min-width:580px) and (max-width:735px){
 .row .bar:first-child{flex-wrap:nowrap;padding-inline:4px;gap:3px}
 .row .bar:first-child strong{min-width:0;line-height:1.1}
 .row .bar+.bar{padding-inline:3px;gap:3px}
 .row .bar button,.row .bar select{min-width:26px;padding-inline:4px}
}
@container(min-width:540px){
 .pacePanel{width:min(530px,calc(100% - 12px))}
 .paceBody{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}
 .paceBody label{min-height:36px}
 .paceBody input{height:32px}
 .paceHead{height:30px}
 .paceFoot{padding-top:6px}
}
.tiny .pacePanel{top:3px;max-height:calc(100% - 6px)}
.timetable{min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px;margin-top:3px}
.timetable select{background:var(--surface);border:1px solid var(--edge);border-radius:8px;color:white;padding:5px 8px;max-width:67%;min-height:35px;font:inherit}
.timetable option{background:#26383a;color:white}
.paceHint{font-size:11px;opacity:.82;margin-top:3px;line-height:1.3}
@container(min-width:540px){.timetable{min-height:32px}.timetable select{min-height:30px}.paceFoot{padding-top:4px}}
@container(max-width:349px){
 .pacePanel{top:4px;max-height:calc(100% - 8px);padding:7px 9px}
 .paceBody label{min-height:39px}
}
@container(min-width:540px){
 .tiny .pacePanel{padding:6px 10px;width:calc(100% - 12px)}
 .tiny .paceHead{height:28px}
 .tiny .paceHint{display:none}
 .tiny .paceFoot{position:absolute;right:10px;bottom:6px;padding:0}
 .tiny .paceBody label{min-height:34px}
 .tiny .timetable{max-width:50%}
}
@media(max-height:490px){.short .pacePanel{top:3px;max-height:calc(100% - 6px)}}
</style>

<div class="shell">
<div class="bar"><strong></strong><button data-a="garden"></button><select data-a="light"><option value="0"></option><option value="1"></option><option value="2"></option></select><button type="button" data-a="speed" aria-expanded="false"></button><button data-a="lamp">☀</button><button data-a="wide">⛶</button></div>
<div class="bar"><select data-a="layout"></select><button data-a="direction"></button><button data-a="motion"></button>
<div class="zoom"><button data-a="minus">−</button><span data-a="zoom">100%</span><button data-a="plus">＋</button><button data-a="reset">1:1</button></div></div>
<div class="view" data-noswipe="1"><canvas data-noswipe="1"></canvas></div>
<div class="links groups"></div>
<div class="links sub" hidden></div>
<div class="pacePanel" id="pacePanel" role="group" aria-labelledby="speedTitle" hidden data-noswipe="1">
<div class="paceHead"><strong id="speedTitle"></strong><button data-a="paceClose" type="button">×</button></div>
<div class="paceBody"></div>
<div class="paceFoot"><button type="button" data-a="paceReset"></button><button type="button" data-a="paceDone"></button></div>
</div>
<div class="note"></div></div>`;
const q=s=>sh.querySelector(s),ctrl=n=>q('[data-a="'+n+'"]');let C=q('canvas');q('strong').textContent=title;host.dataset.cottage='5.1';C.setAttribute('aria-label',title);
[['日景','Day','ថ្ងៃ'],['夕陽','Dusk','ល្ងាច'],['夜景','Night','យប់']].forEach((v,i)=>ctrl('light').options[i].textContent=T(...v));
const key='psj_house_v1_'+platform;let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch(_){}
let garden=false;let direction=saved.direction===-1?-1:1,lamps=saved.lamps!==false;let yaw=.48,pitch=.49,zoom=1,light=[0,1,2].includes(saved.light)?saved.light:0,motion=saved.motion!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches,dead=false,visible=true,raf=0,last=0,time=0,W=1,H=1,scale=1,focus=-1,dirty=true,drag=new Map(),pinch=0;
// Each platform keeps the controls in its own house preference object.
const tea=platform==='psjhr',rail=platform==='psjgas'
const rates=[
 ['people',55,T(tea?'散步與輪替':'人物與輪替','People & turns','មនុស្ស និងវេន')],
 ['travel',45,rail?T('火車','Train','រថភ្លើង'):tea?T('機車','Motorbike','ម៉ូតូ'):T('汽車','Cars','រថយន្ត')],
 ...(tea?[['cycle',45,T('腳踏車','Bicycle','កង់')]]:[]),
 ['spin',45,T('房屋旋轉','Rotation','បង្វិលផ្ទះ')]
]
const pace={}
const speedButton=ctrl('speed'), speedBox=q('.pacePanel')
speedButton.textContent=T('速度','Speed','ល្បឿន')
speedButton.setAttribute('aria-controls','pacePanel')
function revealPace(on){
 speedButton.setAttribute('aria-expanded',String(on))
 speedBox.hidden=!on
 if(on){speedBox.scrollTop=0;speedBox.querySelector('input').focus({preventScroll:true})}
}
const speedTitle=q('.paceHead strong')
speedTitle.textContent=T('動態速度','Animation speed','ល្បឿនចលនា')
ctrl('paceClose').setAttribute('aria-label',T('關閉','Close','បិទ'))
ctrl('paceReset').textContent=T('恢復慢速預設','Slow defaults','លំនាំដើម')
ctrl('paceDone').textContent=T('完成','Done','រួចរាល់')
const speedInputs=rates.map(([name,base,caption])=>{
 const label=document.createElement('label'),title=document.createElement('span')
 const slider=document.createElement('input'),readout=document.createElement('b')
 title.textContent=caption
 Object.assign(slider,{type:'range',min:name==='spin'?0:20,max:100,step:5})
 slider.dataset.speed=name
 slider.setAttribute('aria-label',caption)
 function refresh(v){
  slider.value=String(v)
  pace[name]=Number(slider.value)
  readout.textContent=pace[name]===0?T('關閉','Off','បិទ'):slider.value+'%'
  slider.setAttribute('aria-valuetext',readout.textContent)
 }
 const prior=saved.pace?.[name]
 refresh(Number.isFinite(prior)&&prior>=Number(slider.min)&&prior<=100?prior:base)
 slider.oninput=()=>refresh(slider.value)
 slider.onchange=()=>{refresh(slider.value);saveHouse()}
 label.append(title,slider,readout)
 q('.paceBody').append(label)
 return ()=>refresh(base)
})
function saveHouse(){
 try{localStorage.setItem(key,JSON.stringify({motion,light,direction,lamps,layout,pace,interval}))}catch(_){}
}
function finishPace(){saveHouse();revealPace(false);speedButton.focus({preventScroll:true})}
speedButton.onclick=()=>speedBox.hidden?revealPace(true):finishPace()
ctrl('paceClose').onclick=ctrl('paceDone').onclick=finishPace
ctrl('paceReset').onclick=()=>{speedInputs.forEach(reset=>reset());freq.value='mix';freq.onchange()}
sh.addEventListener('keydown',e=>{if(e.key==='Escape'&&!speedBox.hidden){e.stopPropagation();finishPace()}})
sh.addEventListener('pointerdown',e=>{if(!speedBox.hidden&&!speedBox.contains(e.target)&&e.target!==speedButton){saveHouse();revealPace(false)}})
// Route phase is measured in laps. Only the first and last tenth are eased.
let activeSeconds=0,roundNo=0
const rand=(a,b)=>a+(b-a)*Math.random(), choose=xs=>xs[Math.floor(Math.random()*xs.length)]
const intervals=['mix','short','ten','hour','half','day']
let interval=intervals.includes(saved.interval)?saved.interval:'mix'
const hours={hour:1,half:12,day:24}
const journeys=[]
function plan(j){
 if(j.onFoot)return
 const n=interval==='short'?choose([3,4]):interval==='ten'?10:choose([3,4,4,5,6,7,8,9,10])
 j.goal=hours[interval]?Infinity:Math.max(n,Math.ceil(j.u+.001))
}
function journey(){
 const j={u:0,pos:0,goal:0,started:activeSeconds,arrived:false}
 journeys.push(j);plan(j);return j
}
function leave(j){
 j.u=j.pos=0;j.arrived=false;j.started=activeSeconds
 plan(j)
}
function move(j,dt){
 if(j.arrived)return
 if(!Number.isFinite(j.goal)&&activeSeconds-j.started>=hours[interval]*3600)j.goal=Math.ceil(j.u+.001)
 const a=.1
 j.u=Math.min(j.goal+a,j.u+dt)
 j.pos=j.u<a?j.u*j.u/(2*a):j.u>j.goal?j.goal-(j.goal+a-j.u)**2/(2*a):j.u-a*.5
 if(j.u>=j.goal+a){j.pos=j.goal;j.arrived=true}
}
function advance(dt){
 const step=dt*pace.people/100,travel=dt*pace.travel/100
 activeSeconds+=dt;time+=step
 if(!garden)yaw+=direction*dt*pace.spin/100*Math.PI*2/(rail?41.1:tea?60:54)
 if(rail)advanceGarden(step,travel)
 else if(tea)advanceTea(step,travel,dt*pace.cycle/100)
 else advanceVilla(step,travel)
}
const timetable=document.createElement('label'),freq=document.createElement('select')
timetable.className='timetable'
const caption=T('停靠間隔','Stops','ចន្លោះពេលឈប់')
timetable.append(caption,freq)
freq.setAttribute('aria-label',caption)
const values=[T('隨機 3–10 圈','Random 3–10 laps','ចៃដន្យ 3–10 ជុំ'),T('3–4 圈','3–4 laps','3–4 ជុំ'),T('10 圈','10 laps','10 ជុំ'),T('1 小時','1 hour','1 ម៉ោង'),T('半天','12 hours','12 ម៉ោង'),T('一天','24 hours','24 ម៉ោង')]
intervals.forEach((v,i)=>freq.add(new Option(values[i],v)))
freq.value=interval
freq.onchange=()=>{
 interval=freq.value
 for(const j of journeys)if(!j.arrived&&j.u<j.goal)plan(j)
 saveHouse()
}
q('.paceBody').after(timetable)
const hint=document.createElement('div')
hint.className='paceHint'
hint.textContent=T('按播放時間計算，到站後隨機休息或換人。','Counts playing time. Stops may include a rest or a change.','គិតតាមពេលចាក់។ ឈប់សម្រាក ឬប្ដូរវេន។')
timetable.after(hint)
const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255),minus=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)},dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
let mesh=[];function tri(a,b,c,k){mesh.push({a,b,c,n:unit(cross(minus(b,a),minus(c,a))),k:rgb(k)})}function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
function box(x,y,z,w,h,d,k){let p=[[-w/2,-h/2,-d/2],[w/2,-h/2,-d/2],[w/2,-h/2,d/2],[-w/2,-h/2,d/2],[-w/2,h/2,-d/2],[w/2,h/2,-d/2],[w/2,h/2,d/2],[-w/2,h/2,d/2]].map(a=>[a[0]+x,a[1]+y,a[2]+z]);for(let f of [[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])quad(...f.map(i=>p[i]),k)}
function ell(x,y,z,rx,ry,rz,k,n=9,m=5){let p=(a,b)=>[x+rx*Math.sin(b)*Math.cos(a),y+ry*Math.cos(b),z+rz*Math.sin(b)*Math.sin(a)];for(let j=0;j<m;j++)for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,t=j*Math.PI/m,u=(j+1)*Math.PI/m;quad(p(a,t),p(b,t),p(b,u),p(a,u),k)}}
function cyl(x,y,z,r,h,k,r2=r,n=9){for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,p=[x+r*Math.cos(a),y-h/2,z+r*Math.sin(a)],q=[x+r*Math.cos(b),y-h/2,z+r*Math.sin(b)],u=[x+r2*Math.cos(a),y+h/2,z+r2*Math.sin(a)],v=[x+r2*Math.cos(b),y+h/2,z+r2*Math.sin(b)];quad(p,u,v,q,k);tri([x,y+h/2,z],v,u,k);tri([x,y-h/2,z],p,q,k)}}
let seed=138;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const pi=Math.PI, tau=2*pi, wood='623929', ivory='ffebc4', iron='2a383b', glow='ffda74';
const pick=a=>a[Math.floor(rnd()*a.length)];
function beam(x,z,X,Z,y,w,h,color){
 const length=Math.hypot(X-x,Z-z),dx=(Z-z)/length*w/2,dz=(x-X)/length*w/2;
 const p=[[x+dx,y,z+dz],[X+dx,y,Z+dz],[X-dx,y,Z-dz],[x-dx,y,z-dz]];
 const top=p.map(([x,y,z])=>[x,y+h,z]);
 quad(...top,color);
 for(let i=0;i<4;i++){let j=(i+1)%4;quad(p[i],p[j],top[j],top[i],color)}
}
function path(t){
 const a=t*tau, power=v=>Math.sign(v)*Math.sqrt(Math.abs(v));
 return [5.32*power(Math.cos(a)),5.32*power(Math.sin(a))]
}
// Sample the rounded loop by distance to keep the cars coupled at every bend.
let samples=[path(0)],distance=[0];
for(let i=1;i<=800;i++){
 let [x,z]=path(i/800),[a,b]=samples[i-1];
 samples.push([x,z]);distance.push(distance[i-1]+Math.hypot(x-a,z-b))
}
const loop=distance[800];
function track(s){
 s=(s%loop+loop)%loop;
 let lo=0,hi=800;
 while(hi-lo>1){let m=(hi+lo)>>1;if(distance[m]>s)hi=m;else lo=m}
 let [x,z]=samples[lo],[X,Z]=samples[hi],u=(s-distance[lo])/(distance[hi]-distance[lo]);
 return [x+(X-x)*u,z+(Z-z)*u,Math.atan2(Z-z,X-x)]
}
box(0,-.39,0,12.3,.57,12.3,'343941');
box(0,-.12,0,12.32,.05,12.32,'b39562');
box(0,-.05,0,12.26,.1,12.26,'849551');
for(let i=0;i<160;i++){
 let [x,z,a]=track(loop*i/160),[X,Z,b]=track(loop*(i+1)/160);
 function span(v,w,y,h,k){beam(x-Math.sin(a)*v,z+Math.cos(a)*v,X-Math.sin(b)*v,Z+Math.cos(b)*v,y,w,h,k)}
 span(0,.93,.005,.034,'6c655e');
 beam(x-Math.sin(a)*.38,z+Math.cos(a)*.38,x+Math.sin(a)*.38,z-Math.cos(a)*.38,.04,.108,.045,'51352e');
 for(let s of [-.22,.22])span(s,.057,.083,.06,'bec5c2')
}
function flowers(x,z,y=0){
 ell(x,y+.13,z,.21,.19,.2,pick(['426637','65843b','315b3e']),6,3);
 for(let j=0;j<4;j++)ell(x+rnd()*.25-.12,y+.25+rnd()*.08,z+rnd()*.24-.12,.064,.054,.062,pick(['ffeab0','f16553','da3f53','ed96bd','fdb645']),5,3)
}
for(let i=0;i<29;i++){
 let x=-3.64+i*.26;
 if(Math.abs(x+.45)>.72){
 box(x,.39,4.12,.148,.78,.085,'e7cc99');cyl(x,.82,4.12,.098,.1,ivory,.01,4);
 if(i%2===0)flowers(x,3.77)}
 if(i%2===0)flowers(x,-3.86)
}
for(let h of [.23,.59]){
 box(-2.4,h,4.095,2.65,.085,.09,wood);box(1.94,h,4.095,3.6,.085,.09,wood)
}
for(let i=0;i<14;i++){
 let z=-3.55+i*.52;
 for(let x of [-4.06,4.06]){box(x,.4,z,.1,.8,.1,ivory);if(i<13)for(let h of [.23,.61])box(x,h,z+.26,.075,.066,.52,wood)}
 flowers(-3.72,z)
}
for(let i=0;i<12;i++)for(let j=0;j<7;j++){
 let x=-.95+i*.405,z=1.43+j*.344
 if(i>3&&i<6&&j!==3&&j!==4)continue
 box(x,.035,z,.39,.068+rnd()*.014,.33,pick(['bcaa94','dbcbb0','b9afa4','d1bda3','ae9c84']))
}
for(let x of [-1.32,.43])for(let z of [3.54,1.67]){
 cyl(x,.47,z,.04,.94,iron);cyl(x,.95,z,.115,.1,iron);cyl(x,1.1,z,.084,.25,glow);cyl(x,1.28,z,.16,.13,iron,.01)
}
function sash(x,y,z,w,side=0){
 function part(offset,h,depth,width,height,thick,k){
 box(x+offset*(1-Math.abs(side))+side*depth,y+h,z+depth*(1-Math.abs(side))+offset*Math.abs(side),side?thick:width,height,side?width:thick,k)}
 part(0,0,0,w+.16,1.14,.12,wood);part(0,0,.067,w,1,.025,glow)
 for(let u of [-.5,0,.5])part(u*w,0,.1,.044,1.02,.046,ivory)
 for(let u of [-.21,.21])part(0,u,.1,w,.043,.04,ivory)
 part(0,-.59,.086,w+.31,.1,.28,ivory)
 if(!side){
 for(let sign of [-1,1]){
 let xx=sign*(w*.5+.19)
 part(xx,0,.04,.28,1.12,.09,'275650')
 for(let i=-3;i<=3;i++)part(xx,i*.13,.096,.23,.037,.044,'55897c')
 }
 part(0,-.68,.19,w+.09,.21,.28,wood)
 for(let i=-1;i<=1;i++)flowers(x+i*.29,z+.21,y-.68)
 }
}
function cottage(x,z,w,d,h,front){
 const wall='efd6ac',r=h+1.52
 box(x,h/2,z,w,h,d,wall)
 for(let i=0;i<3;i++)box(x,.1+i*.16,z,w+.09,.15,d+.09,['77655c','b2a18e','a99a80'][i])
 for(let y of [.51,1.98,h-.08])box(x,y,z,w+.16,.135,d+.16,wood)
 for(let a of [-1,1])for(let b of [-1,1])box(x+a*w/2,h/2,z+b*d/2,.17,h,.17,wood)
 const span=(front?w:d)/2+.3, length=(front?d:w)/2+.32
 const point=(u,v,y)=>front?[x+u,y,z+v]:[x+v,y,z+u]
 for(let sign of [-1,1]){
 let v=sign*(length-.21)
 tri(point(-span,v,h),point(0,v,r),point(span,v,h),wall)
 for(let j=-3;j<=3;j++){let hh=1.5-Math.abs(j)*.34;box(...point(j*span*.22,v,h+hh/2),front?.1:.14,hh,front?.14:.1,wood)}
 for(let j=0;j<13;j++){
 let u=sign*span*j/13,U=sign*span*(j+1)/13,y=r-j*1.52/13,Y=y-1.52/13
 const count=Math.ceil(length*6)
 for(let i=0;i<count;i++){
 let a=-length+i*2*length/count,b=a+2*length/count
 quad(point(u,a,y),point(U,a,Y),point(U,b,Y),point(u,b,y),pick(['a7452f','bf5435','ac432a','c05b3c','a64c38']))
 }
 quad(point(U,-length,Y),point(U,length,Y),point(U,length,Y-.065),point(U,-length,Y-.065),'642c22')
 }
 box(...point(sign*span,0,h-.055),front?.12:length*2,.15,front?length*2:.12,wood)
 }
 box(x,r,z,front?.17:length*2,.15,front?length*2:.17,'833524')
}
cottage(0,-1.03,6,4.2,3.64,false)
cottage(-2.01,.5,2.26,2.78,3.83,true)
for(let y of [1.24,2.89]){
 sash(-2.01,y,1.915,.88);sash(1.55,y,1.1,1.24)
 for(let side of [-1,1])for(let z of [-2.22,-.63])sash(side*3.02,y,z,.98,side)
}
sash(-.23,2.89,1.1,.88)
for(let x of [-2,0,2])for(let h of [1.24,2.89]){
 box(x,h,-3.18,1.24,1.15,.1,wood);box(x,h,-3.24,1.04,1,.04,glow)
 box(x,h,-3.28,.06,1,.04,ivory);box(x,h,-3.28,1.06,.05,.04,ivory)
}
for(let i=0;i<12;i++)box(1.76,4.45+i*.16,-1.67,.59,.154,.62,i%3?'a66145':'865039')
box(1.76,6.32,-1.67,.74,.16,.75,'544237')
for(let x of [1.58,1.93])cyl(x,6.54,-1.67,.135,.34,'854735')
box(-.36,.91,1.12,.93,1.81,.13,wood);box(-.36,.88,1.2,.77,1.67,.05,'153132')
for(let j=0;j<3;j++)box(-.36,.12+j*.07,1.67-j*.18,1.11,.095,.38,'c6ac91')
for(let x of [-.88,.24])box(x,1.06,1.85,.085,2.07,.085,wood)
box(-.32,2.12,1.52,1.56,.16,1.08,'743d2b')
for(let i=0;i<9;i++)box(-1+i*.17,2.22,1.52,.16,.07,1.1,'b55736')
for(let i=0;i<8;i++)flowers(-3+i*.245,2.37)
for(let i=0;i<8;i++)flowers(.8+i*.41,-3.56)
function seat(x,z){box(x,.32,z,.4,.085,.38,'8b5838');for(let a of [-.14,.14])for(let b of [-.12,.12])box(x+a,.18,z+b,.046,.36,.046,wood)}
cyl(2.56,.68,2.57,.6,.09,'aa6b42',.6,20);cyl(2.56,.34,2.57,.095,.68,iron)
seat(1.7,2.57);seat(3.42,2.57)
for(let x of [2.2,2.92]){cyl(x,.742,2.57,.158,.03,ivory);ell(x,.79,2.57,.087,.04,.074,'ad482e')}
cyl(2.56,.835,2.57,.06,.22,'267361')
for(let x of [3.27,3.81])for(let z of [.57,.99])box(x,.33,z,.05,.65,.05,iron)
box(3.54,.65,.78,.78,.25,.53,iron);box(3.54,.79,.78,.68,.03,.46,'ed5326')
for(let j=-4;j<=4;j++)box(3.54+j*.08,.84,.78,.03,.04,.5,'a3aaa6')
for(let j=-1;j<=1;j++)box(3.54+j*.22,.89,.78,.15,.06,.23,'874428')
// Slatted garden seating, place settings and low stone edging.
for(let a of [-1,1]){
 let x=2.56+.86*a
 for(let b of [-.145,.145])box(x+.185*a,.5,2.57+b,.04,.5,.042,wood)
 for(let h of [.675,.755])box(x+.185*a,h,2.57,.057,.054,.36,'b0794f')
 for(let b of [-.128,.128])box(2.56+.35*a,.761,2.57+.073+b*1.81,.156,.02,.026,'c1c5bf')
}
for(let i=0;i<11;i++)box(-3.18+i*.204,.089,2.67,.194,.166,.104,i%2?'a2917d':'b8a994')
for(let i=0;i<11;i++)box(-3.52,.097,-3.52+i*.544,.111,.192,.524,i%2?'baa998':'ad9883')
// A platform at the fence opening, directly opposite the first coach.
for(let j=0;j<21;j++)box(-2.44+j*.19,.127,4.608,.182,.231,.673,j%3?'bb8a56':'a97544')
box(-.54,.225,4.933,4.05,.066,.044,'ffd675')
for(let x of [-1.14,.31])box(x,.112,4.45,.051,.225,.378,iron)
box(-.404,.092,3.985,.992,.161,.419,'aa9482')
box(-.404,.171,4.211,.992,.133,.239,'bfaa8e')
for(let x of [-2.24,1.134]){
 cyl(x,.846,4.369,.039,1.232,iron)
 box(x,1.46,4.38,.255,.246,.18,glow)
 box(x,1.616,4.38,.336,.065,.278,iron)
}
box(-1.716,.484,4.393,.613,.093,.185,wood)
box(-1.716,.653,4.315,.613,.194,.054,wood)
for(let x of [-1.931,-1.5])box(x,.348,4.395,.052,.206,.164,iron)
const staticMesh=mesh
function model(build){mesh=[];build();return mesh}
const door=model(()=>{box(.375,.87,0,.75,1.67,.07,'386c65');box(.375,1.23,.05,.54,.64,.03,glow);box(.375,1.23,.08,.035,.64,.04,wood);ell(.69,.77,.08,.047,.047,.045,glow)})
const train=['9b2925','23585a','a64d2c'].map((color,i)=>model(()=>{
 box(0,.27,0,1.15,.14,.54,iron)
 for(let x of [-.39,0,.39])for(let z of [-.245,.245]){ell(x,.22,z,.151,.15,.056,'24232a',10,4);ell(x,.22,z*1.13,.086,.086,.035,'d79947',8,3)}
 const x=i?0:-.32,w=i?1.06:.46
 if(i===1){
  // Open observation carriage. Keep the platform side clear for the sliding gate.
  box(0,.341,0,1.09,.076,.585,'79492a')
  box(0,.571,-.274,1.075,.474,.057,color)
  box(0,.816,-.274,1.082,.042,.064,'d4a461')
  box(0,.681,-.137,.845,.072,.215,'bc7541')
  for(let sign of [-1,1]){
   box(sign*.511,.571,0,.054,.474,.557,color)
   box(sign*.389,.571,.269,.263,.474,.038,color)
   for(let side of [-1,1])cyl(sign*.489,.75,side*.235,.032,.759,'d4a461')
   box(sign*.49,1.149,0,.064,.051,.56,'d4a461')
  }
 }else if(i===2){
  box(0,.852,0,w,1.123,.54,color)
  box(0,1.445,0,1.175,.114,.684,'232939')
  box(0,1.358,0,1.085,.045,.585,'e1b96a')
  for(let side of [-1,1]){
   for(let pos of [-.344,0,.344])box(pos,1.067,side*.278,.241,.401,.026,glow)
   box(0,.64,side*.279,1.071,.052,.023,'d4a461')
  }
 }else{
  box(x,.76,0,w,.935,.56,color);box(x,1.273,0,w+.13,.113,.685,'232939')
  for(let side of [-1,1])box(x,.978,side*.292,.293,.331,.04,glow)
 }
 if(!i){ell(.22,.5,0,.47,.225,.237,iron);cyl(.42,.81,0,.11,.43,iron,.147);cyl(.42,1.03,0,.173,.082,'c2914a');ell(.64,.54,0,.084,.1,.095,glow);box(.61,.29,0,.16,.11,.62,color)}
}))
const steam=model(()=>ell(0,0,0,.052,.054,.052,'d9ccaa',5,3))
const smoke=model(()=>ell(0,0,0,.118,.095,.11,'d1c7b6',6,4))
// Each guest rotates through the grill, dining seats and indoor rest.
const wardrobe=[
 ['ca4935','ebb28b','4b3025','284255'],
 ['4879b4','aa6d4c','211c22','533c32'],
 ['e79d27','db9166','784227','354452'],
 ['287764','f3c8a3','cdc3af','604540'],
 ['11759c','e9b37d','372622','3e4359'],
 ['bc3056','b67950','2e2123','354651']
]
function limb(x,y,z,Y,Z,r,k){
 const n=6,l=Math.hypot(Y-y,Z-z)||1
 const ring=(a,h,v)=>[x+r*Math.cos(a),h+r*Math.sin(a)*(Z-z)/l,v-r*Math.sin(a)*(Y-y)/l]
 for(let i=0;i<n;i++){
 let a=i*tau/n,b=(i+1)*tau/n
 quad(ring(a,y,z),ring(b,y,z),ring(b,Y,Z),ring(a,Y,Z),k)
 }
}
const guests=wardrobe.map(([color,skin,hair,pants],id)=>Array.from({length:13},(_,p)=>model(()=>{
 const sit=p>=5&&p<9,grill=p>=9, h=(sit?.54:.71)+[.02,.055,-.02,0,.005,-.026][id]
 const swing=Math.sin((p-5)*pi/2)
 cyl(0,h,0,.132,.38,color,.153)
 cyl(0,h+.19,0,.069,.078,skin)
 ell(0,h+.33,0,.126,.15,.122,skin)
 ell(0,h+.415,-.022,.138,.105,.143,hair)
 for(let s of [-1,1])ell(s*.043,h+.34,.114,.013,.017,.01,'382f2c',5,3)
 if(id===0){cyl(0,h+.474,0,.144,.086,'b5302a');box(0,h+.448,.134,.18,.027,.125,'a12f23')}
 if(id===1){ell(0,h+.51,-.061,.08,.087,.077,hair);box(0,h+.14,.133,.185,.054,.035,ivory)}
 if(id===2){cyl(0,h+.459,0,.209,.035,'dcaf5d');cyl(0,h+.522,0,.129,.105,'f0cb7c',.096);ell(0,h+.24,-.137,.094,.193,.079,hair)}
 if(id===3){ell(0,h+.257,.068,.109,.095,.063,hair);box(0,h+.35,.122,.2,.034,.016,iron)}
 if(id>=4){
  box(0,h+.071,-.169,.229,.25,.123,id===4?'d08b32':'2d5148')
  if(id===4){cyl(0,h+.477,0,.154,.091,'135574');box(0,h+.449,.136,.181,.024,.116,'135574')}
  else ell(0,h+.343,-.155,.086,.128,.066,hair)
 }
 if(grill){box(0,h-.05,.134,.235,.41,.031,'f3e7cc');box(0,h-.137,.16,.18,.115,.02,'b59167')}
 for(let sign of [-1,1]){
 let x=sign*.073,v=sit?.205:grill?0:(p-2)*sign*.073
 if(sit)box(x,.432,.1,.109,.11,.28,pants)
 limb(x,sit?.43:h-.16,sit?.205:0,.127,v,.06,pants)
 box(x,.113,v+.045,.114,.09,.187,'322524')
 const right=sign===1,reach=(swing+1)/2
 let elbowY=h+(grill?.058:sit?.018:-.066),elbowZ=sit||grill?.145:-v*.63
 let handY=grill?h+.11+.078*reach:sit?h+.22+(right?.073*reach:0):h-.188
 let handZ=grill?.29:sit?.32-(right?.195*reach:0):.067-v
 limb(sign*.16,h+.13,0,elbowY,elbowZ,.061,color)
 limb(sign*.16,elbowY,elbowZ,handY,handZ,.043,skin)
 ell(sign*.16,handY,handZ,.048,.054,.046,skin,6,4)
 if(right&&grill){limb(.16,handY,handZ,.935,.52,.018,'b4b6af');box(.16,.935,.52,.128,.021,.129,'c6c9c9')}
 if(right&&sit&&p!==5)cyl(.16,handY+.042,handZ+.026,.047,.115,ivory)
 }
})))
const limit=v=>Math.max(0,Math.min(1,v))
const smooth=v=>(v=limit(v),v*v*(3-2*v))
const dwell=11.1
// Guests have the whole ride to eat. A short platform stop may leave the same pair aboard.
const express=journey()
let diner=4,mealLeft=rand(20,64),dinnerWalk=-1,insideBreak=0
let peopleTime=0,platformRest=rand(1.4,5.6),passengersStay=false,visits=0
function advanceGarden(step,travel){
 tend(step)
 if(peopleTime<dwell){peopleTime=Math.min(dwell,peopleTime+step);return}
 if(platformRest>0){platformRest-=step;return}
 // The other table guest goes indoors between courses, even on a very long trip.
 if(dinnerWalk>=0){
  dinnerWalk+=step
  if(dinnerWalk>=12+insideBreak){diner=9-diner;dinnerWalk=-1;mealLeft=rand(25,85)}
 }else if(!express.arrived&&(mealLeft-=step)<=0){
  dinnerWalk=0;insideBreak=rand(3,11)
 }
 peopleTime=Math.min(28,peopleTime+step)
 if(express.arrived){
  if(dinnerWalk>=0)return
  passengersStay=visits<2&&Math.random()<.27
  if(!passengersStay){roundNo++;peopleTime=0;visits=0}else visits++
  platformRest=rand(3,16)
  leave(express)
 }else move(express,travel/28)
}
// Each bed is reached on foot along the west side of the cottage.
const beds=[[-1.66,3.19,0],[-2.55,3.19,0],[-3.21,3.14,1.57],[-3.36,1.49,1.57],[-3.36,.27,1.57],[-3.36,-1.43,1.57],[-3.36,-2.6,1.57],[-3.34,-3.45,3.14],[-2.17,-3.49,3.14],[-.88,-3.49,3.14]]
let bed=0,nextBed=0,dir=1,prune=rand(3,7),stride=0
function tend(step){
 if(prune>0){
  prune-=step
  if(prune<=0){
   if(!bed||bed===beds.length-1)dir=bed?-1:1
   nextBed=bed+dir;stride=0
  }
 }else{
  const a=beds[bed],b=beds[nextBed]
  stride=Math.min(1,stride+step*.9/Math.hypot(a[0]-b[0],a[1]-b[1]))
  if(stride>=1){bed=nextBed;prune=Math.random()<.25?.33:rand(2.5,8)}
 }
}
const gardener=Array.from({length:16},(_,i)=>model(()=>{
 const trim=i>=8,wave=Math.sin(i*pi/4),lean=trim?.13:0
 for(const s of [-1,1]){
  const foot=trim?.054*s:.15*s*wave
  limb(s*.079,.49,0,.123,foot,.065,'325658')
  box(s*.079,.079,foot+.043,.122,.122,.208,'734729')
 }
 cyl(0,.66,lean*.45,.156,.399,'417457',.174)
 box(0,.62,.159+lean*.45,.238,.33,.047,'d79a46')
 box(0,.55,.19+lean*.45,.185,.092,.026,'936136')
 ell(0,.972,lean,.136,.153,.133,'cd8459')
 for(const s of [-1,1])ell(s*.051,.982,.119+lean,.014,.017,.015,'2b2922',5,3)
 cyl(0,1.088,lean,.246,.045,'f4c967')
 cyl(0,1.154,lean,.155,.117,'dba549',.122)
 cyl(0,1.121,lean,.155,.042,'785234')
 if(trim){
  const h=.422+.038*wave
  for(const s of [-1,1]){
   limb(s*.168,.772,.079,h,.274,.061,'82a655')
   ell(s*.142,h,.286,.066,.058,.061,'f9d896')
   beam(s*.14,.278,0,.417,h,.032,.041,'8b4b28')
   beam(0,.417,-s*(.06+.049*wave),.59,h,.03,.032,'ccd3cd')
  }
  cyl(0,h,.417,.039,.054,iron)
 }else for(const s of [-1,1])limb(s*.17,.77,0,.426,-s*wave*.12,.054,'86af58')
}))
function gardenVisit(list){
 const [x,z,a]=beds[bed]
 if(prune>0)list.push([gardener[8+Math.floor(time*6)%8],x,z,0,a])
 else{
  const [X,Z]=beds[nextBed]
  list.push([gardener[Math.floor(time*8)%8],x+(X-x)*stride,z+(Z-z)*stride,0,Math.atan2(x-X,Z-z)])
 }
}
const trainGate=model(()=>{
 box(0,.564,0,.51,.471,.039,'1c4846')
 box(0,.804,0,.516,.042,.056,'d4a461')
})
// Two guests arrive together. The outgoing pair boards only when the platform is clear.
// Waypoints use world x, z and foot elevation. Follow arc distance at a steady pace.
function along(path,u){
 const lengths=path.slice(1).map(([x,z],i)=>Math.hypot(x-path[i][0],z-path[i][1]))
 const distance=Math.min(1,Math.max(0,u))*lengths.reduce((a,b)=>a+b,0)
 let j=0,left=distance
 while(j+1<lengths.length&&left>lengths[j])left-=lengths[j++]
 const [x,z,y=0]=path[j],[X,Z,Y=0]=path[j+1],k=left/(lengths[j]||1)
 return [x+(X-x)*k,z+(Z-z)*k,y+(Y-y)*k,Math.atan2(x-X,Z-z),distance]
}
let pins=[]
function mark(n,x,z,y){pins[n]=[x,y,z]}

let daylight=light===2?0:1
function instances(){
 const list=[[staticMesh,0,0,0,0]]
 const t=peopleTime,fraction=express.pos,round=roundNo
 const pair=r=>{let n=2*((r+4)%2);return Math.floor(r/2)%2?[n+1,n]:[n,n+1]}
 const arrival=pair(round),prior=pair(round-1),outgoing=pair(round+1)
 const active=daylight>0,gate=active?smooth(t/.47)*(1-smooth((t-10.44)/.49)):0
 pins=[[.18,5,-1],[-.36,1.6,1.32],[3.5,1.3,.96],[-1.92,2.56,1.9],[2.54,.86,2.57],[-.4,1,4.7]]
 for(let j=0;j<3;j++){
  let [x,z,a]=track(loop*(.25+fraction)+.398+(1-j)*1.32)
  list.push([train[j],x,z,.07,a])
  const c=Math.cos(a),s=Math.sin(a)
  if(j===1){
   list.push([trainGate,x-.443*gate*c-.296*s,z-.443*gate*s+.296*c,.07,a])
   mark(5,x,z,1.28)
   if(active)for(let i=0;i<2;i++){
    if(t<.5+1.34*i||t>=8.54+1.75*i){
     const id=t<3?arrival[i]:outgoing[i],dx=i?.258:-.258
     list.push([guests[id][5],x+dx*c+.094*s,z+dx*s-.094*c,.38,a])
    }
   }
  }
  if(!j)for(let k=0;k<3;k++){
   let f=(time*1.03+k/3)%1
   list.push([smoke,x+(.428-f*.357)*c,z+(.428-f*.357)*s,1.347+f*.613,a])
  }
 }
 for(let j=0;j<4;j++){
  let f=(time*.69+j*.25)%1
  list.push([smoke,1.59+f*.52,-1.67,6.78+f*.97,0])
 }
 let opening=0
 function walk(id,path,u){
  const [x,z,y,a,d]=along(path,u)
  if(x<.1&&z<1.99)opening=1
  if(id===arrival[1]||id>=4)mark(id>=4?4:2,x,z,y+1.22)
  list.push([guests[id][2+Math.round(Math.sin(d*10)*2)],x,z,y,a])
 }
 function work(id,i){
  const [x,z,a]=[[1.7,2.57,-pi/2],[3.51,1.21,pi],[3.42,2.57,pi/2]][i]
  list.push([guests[id][(i===1?9:5)+Math.floor(time*3+id)%4],x,z,0,a])
  if(i===2||i===1&&id===arrival[1])mark(i===1?2:4,x,z,i===1?1.22:1.07)
  if(i===1)for(let u=0;u<3;u++){
   const f=(time*.85+u/3)%1
   list.push([steam,3.52+.22*f,.76,1+f*.51,0])
  }
 }
 const station=i=>[[-.398+(i?-.258:.258),5.38,.38],[-.398+(i?-.097:.097),5.05,.36],[-.39,4.86,.18],[-.39,4.22,.17],[-.39,3.77,.011]]
 const incoming=[[...station(0),[-.39,3.11],[1.93,3.11],[1.93,2.8],[1.7,2.57]],
                 [...station(1),[-.39,3.51],[3.96,3.51],[3.96,1.27],[3.51,1.21]]]
 const leaving=[[[3.51,1.21],[3.08,1.67],[.79,1.67],[.79,3.04],[-.39,3.77,.011],...station(0).slice(0,-1).reverse()],
                [[1.7,2.57],[1.15,2.57],[1.15,3.24],[-.39,3.77,.011],...station(1).slice(0,-1).reverse()]]
 if(active){
  gardenVisit(list)
  for(let i=0;i<2;i++){
   const start=.5+i*1.34,finish=i?9.27:5.76,leave=i?5.25:2.18,end=8.54+i*1.75
   if(t<leave)work(prior[1-i],1-i)
   else if(t<end)walk(outgoing[i],leaving[i],(t-leave)/(end-leave))
   if(t>=finish)work(arrival[i],i)
   else if(t>=start)walk(arrival[i],incoming[i],(t-start)/(finish-start))
  }
  // Other diners swap via the house between train visits.
  const path=[[-.36,1.26,.23],[-.36,1.94,0],[-.36,3.41],[3.42,3.41],[3.42,2.57]]
  if(dinnerWalk<0)work(diner,2)
  else if(dinnerWalk<6)walk(diner,path.slice().reverse(),dinnerWalk/6)
  else if(dinnerWalk>=6+insideBreak)walk(9-diner,path,(dinnerWalk-6-insideBreak)/6)
 }
 list.push([door,-.735,1.25,0,opening*1.48])
 return list
}
// Vary the opening tableau without charging the time-based stop interval.
if(motion&&Math.random()<.65){
 const angle=yaw
 for(let n=Math.floor(rand(15,400));n>0;n--)advance(.2)
 yaw=angle;activeSeconds=0
 for(const j of journeys)j.started=0
}
let gl=null,ctx=null,prog=null,uniforms={},buffers=new Map();
try{gl=C.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});if(gl){const compile=(type,src)=>{let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};prog=gl.createProgram();gl.attachShader(prog,compile(gl.VERTEX_SHADER,'attribute vec3 p,n,k;uniform vec2 cam,fit,shift,rot;uniform vec3 target;uniform float elev,level;varying vec3 col,world,base;void main(){vec3 a=vec3(p.x*rot.x-p.z*rot.y,p.y,p.x*rot.y+p.z*rot.x)+vec3(shift.x,elev,shift.y);vec3 nn=vec3(n.x*rot.x-n.z*rot.y,n.y,n.x*rot.y+n.z*rot.x);world=a;a-=target;float u=a.x*cam.x-a.z*cam.y,v=a.x*cam.y+a.z*cam.x;float sy=(a.y-1.35)*cos(level)-v*sin(level);float depth=v*cos(level)+(a.y-1.35)*sin(level);gl_Position=vec4(u*fit.x,sy*fit.y,-depth/35.,1.);base=k;col=k*(.58+.45*max(0.,dot(nn,normalize(vec3(-.45,.85,.65))))); }'));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,`precision highp float;
varying vec3 col,world,base;
uniform vec3 tint;
uniform float lit;
void main(){
 vec2 p=world.xz;
 float grain=fract(sin(dot(floor((p+world.y*vec2(.41,.88))*36.),vec2(12.9898,78.233)))*43758.54);
 vec3 c=col*tint*(.93+.11*grain);
 if(world.y<.095){
   vec2 d=abs(p-vec2(.44,-1.5))-vec2(3.18,2.35);
   c*=.64+.36*smoothstep(-.15,.38,max(d.x,d.y));
   c*=.62+.38*smoothstep(.41,.82,length(p-vec2(2.72,2.45)));
   c*=.66+.34*smoothstep(.06,.35,length(vec2(abs(p.x-2.6)-.85,p.y-2.57)));
   c*=.72+.28*smoothstep(.24,.57,length(p-vec2(3.62,.72)));
   c*=.72+.28*smoothstep(0.,.31,min(abs(abs(p.x)-4.06),abs(p.y-4.12)));
   vec2 lamps=vec2(abs(abs(p.x+.445)-.875),abs(abs(p.y-2.605)-.935));
   c+=vec3(.48,.29,.08)*lit*(1.-smoothstep(0.,1.18,length(lamps)));
 }
 if(distance(base,vec3(1.,.855,.455))<.009)
    c=mix(vec3(.17,.3,.34)+.12*grain,vec3(1.,.73,.32)+.13*grain,lit);
 if(world.z>1.06&&world.z<1.22&&world.y<3.57){
   c+=lit*vec3(.24,.11,.02)*max(0.,1.-abs(world.x-1.55)*.7);
 }
 gl_FragColor=vec4(c,1.);
}`));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);for(let k of ['target','cam','fit','shift','rot','elev','level','tint','lit'])uniforms[k]=gl.getUniformLocation(prog,k);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0)}}
catch(e){gl=null;let nc=C.cloneNode();C.replaceWith(nc);C=nc}
if(!gl)ctx=C.getContext('2d',{willReadFrequently:true});
function draw(){if(!W||!H)return;scale=(garden?Math.min(W/7.55,H/5.4):Math.min(W/17.75,H/Math.max(12.5,17.6*Math.sin(pitch)+4*Math.cos(pitch))))*zoom;let tint=[[1,1,1],[1,.83,.64],[.42,.54,.73]][light],list=instances();
if(gl){gl.uniform3fv(uniforms.target,garden?[.93,-.52,3.17]:[0,0,0]);gl.viewport(0,0,C.width,C.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(uniforms.cam,Math.cos(yaw),Math.sin(yaw));gl.uniform2f(uniforms.fit,2*scale/W,2*scale/H);gl.uniform1f(uniforms.level,pitch);gl.uniform3fv(uniforms.tint,tint);gl.uniform1f(uniforms.lit,light&&lamps?1:0);for(let [m,x,z,y,r] of list){let b=buffers.get(m);if(!b){let data=[];for(let f of m)for(let p of [f.a,f.b,f.c])data.push(...p,...f.n,...f.k);b={buf:gl.createBuffer(),n:data.length/9};gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);buffers.set(m,b)}gl.bindBuffer(gl.ARRAY_BUFFER,b.buf);for(let [i,n] of ['p','n','k'].entries()){let loc=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,i*12)}gl.uniform2f(uniforms.shift,x,z);gl.uniform2f(uniforms.rot,Math.cos(r),Math.sin(r));gl.uniform1f(uniforms.elev,y);gl.drawArrays(gl.TRIANGLES,0,b.n)}}
// Keep full depth occlusion on phones where WebGL is unavailable.
// Rasterize directly into a capped colour/depth buffer instead of thousands of canvas paths.
else if(ctx){
 const w=C.width,h=C.height,d=w/W,sc=scale*d
 const pixels=ctx.createImageData(w,h)
 const rgba=new Uint32Array(pixels.data.buffer),depth=new Float32Array(w*h).fill(-Infinity)
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
 const sun=unit([-.45,.85,.65])
 for(let [m,x,z,y,r] of list){
  let c=Math.cos(r),s=Math.sin(r),a=c*cy-s*sy,b=s*cy+c*sy
  if(garden){x-=.93;z-=3.17;y+=.52}
  let u=x*cy-z*sy,v=x*sy+z*cy
  const cache=new Map()
  const pos=p=>{
   let hit=cache.get(p);if(hit)return hit
   let z0=v+b*p[0]+a*p[2],y0=y+p[1]-1.35
   let pt=[w*.5+sc*(u+a*p[0]-b*p[2]),h*.5-sc*(y0*cp-z0*sp),z0*cp+y0*sp]
   cache.set(p,pt);return pt
  }
  for(const f of m){
   const A=pos(f.a),B=pos(f.b),D=pos(f.c)
   let ax=A[0],ay=A[1],bx=B[0]-ax,by=B[1]-ay,dx=D[0]-ax,dy=D[1]-ay
   let det=bx*dy-by*dx
   if(Math.abs(det)<.01)continue
   let left=Math.max(0,Math.ceil(Math.min(ax,B[0],D[0]))),right=Math.min(w-1,Math.floor(Math.max(ax,B[0],D[0])))
   let top=Math.max(0,Math.ceil(Math.min(ay,B[1],D[1]))),bottom=Math.min(h-1,Math.floor(Math.max(ay,B[1],D[1])))
   if(left>right||top>bottom)continue
   let factor=255*(.58+.45*Math.max(0,dot(f.n,sun)))
   const k=f.k
   let color=k[0]===1&&Math.abs(k[1]-.855)<.002?(light&&lamps?0xff55c4ff:0xff624f39):
   (Math.min(255,k[0]*factor*tint[0])|Math.min(255,k[1]*factor*tint[1])<<8|Math.min(255,k[2]*factor*tint[2])<<16|0xff000000)
   for(let j=top;j<=bottom;j++)for(let i=left;i<=right;i++){
    let l=((i-ax)*dy-(j-ay)*dx)/det,t=(bx*(j-ay)-by*(i-ax))/det
    if(l<0||t<0||l+t>1)continue
    let index=j*w+i,near=A[2]+l*(B[2]-A[2])+t*(D[2]-A[2])
    if(near>depth[index]){depth[index]=near;rgba[index]=color}
   }
  }
 }
 ctx.putImageData(pixels,0,0)
}
locate();dirty=false}
function wake(){if(!dead&&visible&&!document.hidden&&!host.hidden&&host.isConnected&&!raf)raf=requestAnimationFrame(frame)}
function frame(t){raf=0;if(dead||!host.isConnected||host.hidden||document.hidden||!visible){last=0;return}let step=gl?33:140;if(!last||t-last>=step||dirty){let dt=last?Math.min(.22,(t-last)/1000):0;last=t;if(motion&&!drag.size){advance(dt);
 daylight=Math.max(0,Math.min(1,daylight+(light===2?-1:1)*dt/5))}draw()}if(motion&&!drag.size)wake()}
function resize(){let b=C.getBoundingClientRect();if(!b.width||!b.height)return;W=b.width;H=b.height;let d=gl?Math.min(devicePixelRatio||1,1.5):Math.min(1.2,730/Math.max(W,H));C.width=Math.round(W*d);C.height=Math.round(H*d);dirty=true;wake()}
function sync(){
 if(!motion)daylight=light===2?0:1;
 ctrl('garden').textContent=garden?T('全景','Home','ទិដ្ឋភាព'):T('庭院','Patio','ទីធ្លា');
 ctrl('garden').setAttribute('aria-pressed',String(garden));
 ctrl('direction').disabled=garden;ctrl('direction').style.opacity=garden?'.42':'1';
 ctrl('direction').textContent=direction===1?'↻':'↺';
 ctrl('direction').title=T('反向旋轉','Reverse orbit','ប្ដូរទិស');
 ctrl('light').setAttribute('aria-label',T('時段','Time of day','ពេលវេលា'));ctrl('lamp').title=T('夜間燈光','Night lights','ភ្លើងពេលយប់');
 ctrl('lamp').setAttribute('aria-pressed',String(lamps&&light!==0));
 ctrl('wide').title=T('放大檢視','Expand view','ពង្រីក');
 for(let n of ['direction','lamp','wide'])ctrl(n).setAttribute('aria-label',ctrl(n).title);
 ctrl('motion').textContent=motion?T('暫停','Pause','ផ្អាក'):T('播放','Play','លេង');ctrl('motion').setAttribute('aria-pressed',String(motion));ctrl('light').value=String(light);ctrl('zoom').textContent=Math.round(zoom*100)+'%';q('.view').style.background=['radial-gradient(ellipse,#c4d8ce,#759393)','radial-gradient(ellipse,#ecbc86,#55435a)','radial-gradient(ellipse,#253e53,#070d17)'][light];saveHouse();dirty=true;wake()}
// Use only the space between this site's header and bottom dock.
const shell=q('.shell'), menu=q('.groups'), sub=q('.sub'), view=q('.view');
let layout=['top','bottom','ring','pin'].includes(saved.layout)?saved.layout:'bottom'
const picker=ctrl('layout')
picker.setAttribute('aria-label',T('選單位置','Menu position','ទីតាំងម៉ឺនុយ'))
for(const [id,...names] of [
 ['bottom','選單下方','Below','ខាងក្រោម'],['top','選單上方','Above','ខាងលើ'],
 ['ring','房屋周圍','Around','ជុំវិញ'],['pin','屋與人物','On scene','លើឆាក']
])picker.add(new Option(T(...names),id))
picker.value=layout
picker.onchange=()=>{layout=picker.value;sync();fit()}
const ns='http://www.w3.org/2000/svg'
const points=document.createElementNS(ns,'svg')
points.setAttribute('aria-hidden','true')
view.append(points)
const guides=groups.map(()=>{
 let l=document.createElementNS(ns,'line'),p=document.createElementNS(ns,'circle')
 p.setAttribute('r',3.5)
 points.append(l,p)
 return [l,p]
})
let held=false
menu.addEventListener('pointerdown',()=>{held=true})
for(const e of ['pointerup','pointercancel','pointerleave'])menu.addEventListener(e,()=>{held=false})
function locate(){
 const mode=shell.dataset.place
 if(focus>=0||held||!['pin','ring'].includes(mode)||!W||!H)return
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch)
 const [ox,oy,oz]=garden?[.93,-.52,3.17]:[0,0,0]
 if(points.style.visibility==='hidden')points.style.visibility=''
 const buttons=[...menu.children],placed=[],pad=6
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 const sizes=buttons.map(b=>[b.offsetWidth,b.offsetHeight])
 const blocked=(x,y,w,h)=>placed.some(([a,b,c,d])=>x<a+c+4&&x+w+4>a&&y<b+d+4&&y+h+4>b)
 const rim=buttons.length===7?[[.5,0],[0,0],[1,0],[0,.54],[1,.54],[0,1],[1,1]]:[[0,0],[1,0],[0,.52],[1,.52],[0,1],[1,1]]
 for(let i=0;i<buttons.length;i++){
  const [w,h]=sizes[i],[a,b]=rim[i]||[.5,1]
  const [xx,yy,zz]=pins[i]||[0,2,0]
  const X=xx-ox,Z=zz-oz
  const px=W/2+scale*(X*cy-Z*sy),py=H/2+scale*((X*sy+Z*cy)*sp-(yy-oy-1.35)*cp)
  let x=pad+(W-2*pad-w)*a,y=pad+(H-2*pad-h)*b
  if(mode==='pin'){
   // Label the nearest free area, leaving a short leader to the projected 3D point.
   let best=Infinity
   const dx=px-W/2,dy=py-H/2
   const stretch=Math.min(1,Math.max(0,(W/H-1)*.45))
   const oxLabel=dx*.22+Math.tanh(dx/38)*(18+stretch*68)
   const oyLabel=(Math.tanh((dy+2)/23)*(h*.5+17)+dy*.24)*(1-stretch*.4)
   const centerX=clamp(px-w/2+oxLabel,pad,W-w-pad),centerY=clamp(py-h/2+oyLabel,pad,H-h-pad)
   function consider(u,v){
    u=clamp(u,pad,W-w-pad);v=clamp(v,pad,H-h-pad)
    const cost=(u-centerX)**2+(v-centerY)**2
    if(cost<best&&!blocked(u,v,w,h)){x=u;y=v;best=cost}
   }
   consider(centerX,centerY)
   if(best>0){
    for(const [l,t,bw,bh] of placed){
     consider(centerX,t-h-6);consider(centerX,t+bh+6)
     consider(l-w-6,centerY);consider(l+bw+6,centerY)
    }
    if(best===Infinity)for(let v=pad;v<=H-h;v+=6)for(let u=pad;u<=W-w;u+=10)consider(u,v)
    if(best===Infinity){
     // A short screen or long translation can exhaust the free points.
     buttons.forEach((el,j)=>{
      const [rw,rh]=sizes[j],[rx,ry]=rim[j]||[.5,1]
      const u=pad+(W-2*pad-rw)*rx,v=pad+(H-2*pad-rh)*ry
      el.style.transform='translate('+Math.round(u)+'px,'+Math.round(v)+'px)'
     })
     points.style.visibility='hidden'
     return
    }
   }
   const [line,dot]=guides[i]
   const sx=clamp(px,3,W-3),sz=clamp(py,3,H-3)
   line.setAttribute('x1',sx);line.setAttribute('y1',sz)
   line.setAttribute('x2',x+w/2);line.setAttribute('y2',y+h/2)
   dot.setAttribute('cx',sx);dot.setAttribute('cy',sz)
  }
  placed.push([x,y,w,h])
  buttons[i].style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'
 }
}

const tabs=host.parentElement.querySelector('.psjCosmicBar')
const version=tabs?.querySelector('.psj-cosmic-version')
const oldDisplay=version?.style.display
if(version)version.style.display='none'
let layoutId=0, pageNo=0, pageSize=6;
const viewport=window.visualViewport
const dock=document.querySelector('.mobile-nav')
const header=document.querySelector('header.topbar,header.top')
function fit(){
 layoutId=0
 if(dead||!host.isConnected||host.hidden||!host.offsetWidth)return
 const wide=shell.classList.contains('wide')
 const vh=viewport?.height||innerHeight
 let end=(viewport?.offsetTop||0)+vh-10
 if(!wide&&dock?.offsetHeight&&getComputedStyle(dock).position==='fixed')end=Math.min(end,dock.getBoundingClientRect().top-8)
 const start=wide?0:Math.max(host.getBoundingClientRect().top,(header?.getBoundingClientRect().bottom||0)+(tabs?.offsetHeight||0)+6)
 const room=Math.max(150,Math.floor(end-start))
 const width=shell.clientWidth
 shell.classList.toggle('row',width>=580)
 const short=room<390
 shell.classList.toggle('short',short)
 shell.classList.toggle('tiny',room<245)
 const cols=width>=820||short&&width>=600?groups.length:width>=530?4:3
 const twoRows=groups.length===7&&cols<=4
 menu.style.gridTemplateColumns='repeat('+(twoRows?12:cols)+',minmax(0,1fr))'
 Array.from(menu.children).forEach((el,i)=>el.style.gridColumn=twoRows?(i<3?'span 4':'span 3'):'')
 const subCols=width>=640?4:width>=480?3:2
 const newSize=subCols*(room>=490?4:room>=375?3:room>=285?2:1)
 if(pageSize!==newSize){pageNo=Math.floor(pageNo*pageSize/newSize);pageSize=newSize;if(focus>=0)renderItems()}
 sub.style.setProperty('--cols',subCols)
 const bars=[...sh.querySelectorAll('.bar')].map(b=>b.offsetHeight);const controls=width>=580?Math.max(...bars):bars[0]+bars[1]
 const floating=focus<0&&(layout==="ring"||layout==="pin")&&room-controls>(width>560?122:182)&&width>=260
 const mode=floating?layout:layout==="top"?"top":"bottom"
 shell.dataset.place=mode
 const parent=floating?view:shell
 if(!floating)for(const b of menu.children)b.style.removeProperty("transform")
 if(menu.parentElement!==parent||mode!==menu.dataset.last){
  if(floating)view.append(menu)
  else if(mode==='top')view.before(menu)
  else view.after(menu)
  menu.dataset.last=mode
 }
 const nav=floating?0:(focus<0?menu:sub).offsetHeight
 const available=room-controls-nav-3-Math.ceil(parseFloat(getComputedStyle(shell).paddingTop)||0)
 view.style.height=Math.max(0,Math.min(wide?room:Math.max(320,Math.min(width*1.02,590)),available))+'px'
 dirty=true;wake()
}
function schedule(){if(!dead&&!layoutId)layoutId=requestAnimationFrame(fit)}
const sizes=new ResizeObserver(schedule)
for(const e of [tabs,dock,header,menu,sub,...sh.querySelectorAll('.bar')])if(e)sizes.observe(e)
window.addEventListener('resize',schedule)
viewport?.addEventListener('resize',schedule)
const shortName=g=>g.name.replace(/^[◈👥🛡📋🏭📦⚙📊]\uFE0F?\s*/u,'')
function button(text,click){
 const el=document.createElement('button');el.type='button';el.textContent=text;el.onclick=click;return el
}
function renderItems(){
 const g=groups[focus],pages=Math.ceil(g.items.length/pageSize)
 sub.replaceChildren()
 const row=document.createElement('div');row.className='pager'
 const back=button('‹ '+T('分類','Back','ថយ'),()=>{focus=-1;sub.hidden=true;menu.hidden=false;fit()})
 const label=document.createElement('strong');label.textContent=shortName(g)
 row.append(back,label)
 if(pages>1){
  const change=inc=>{pageNo=(pageNo+pages+inc)%pages;renderItems();fit()}
  const prev=button('‹',()=>change(-1)),next=button('›',()=>change(1))
  prev.title=T('上一頁','Previous','មុន');next.title=T('下一頁','Next','បន្ទាប់')
  row.append(prev,(pageNo+1)+'/'+pages,next)
 }
 sub.append(row)
 for(const it of g.items.slice(pageNo*pageSize,(pageNo+1)*pageSize)){
  sub.append(button(it.name,()=>{expand(false);open(g.id,it.k)}))
 }
}
groups.forEach((g,i)=>menu.append(button(shortName(g),()=>{
 focus=i;pageNo=0;menu.hidden=true;sub.hidden=false;renderItems();fit()
})))
fit()
function expand(value){
 q('.shell').classList.toggle('wide',value);
 ctrl('wide').textContent=value?'×':'⛶';
 if(value&&host.requestFullscreen)host.requestFullscreen().catch(()=>{});
 if(!value&&document.fullscreenElement===host)document.exitFullscreen().catch(()=>{});
 requestAnimationFrame(()=>{if(!dead){fit();resize()}})
}
const exitWide=()=>{if(!document.fullscreenElement&&!dead)expand(false)};
document.addEventListener('fullscreenchange',exitWide);
ctrl('wide').onclick=()=>expand(!q('.shell').classList.contains('wide'));
ctrl('garden').onclick=()=>{garden=!garden;zoom=1;yaw=garden?.23:.48;pitch=garden?.65:.49;sync()};
ctrl('direction').onclick=()=>{direction*=-1;sync()};
ctrl('lamp').onclick=()=>{lamps=!lamps;if(light===0){light=2;lamps=true}sync()};
ctrl('motion').onclick=()=>{motion=!motion;last=0;sync()};ctrl('light').onchange=e=>{light=+e.target.value;sync()};ctrl('minus').onclick=()=>{zoom=Math.max(.65,zoom-.1);sync()};ctrl('plus').onclick=()=>{zoom=Math.min(2.65,zoom+.1);sync()};ctrl('reset').onclick=()=>{garden=false;zoom=1;yaw=.48;pitch=.49;sync()};

C.addEventListener('pointerdown',e=>{drag.set(e.pointerId,[e.clientX,e.clientY]);try{C.setPointerCapture(e.pointerId)}catch(_){}if(drag.size===2){let [a,b]=[...drag.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}wake()});C.addEventListener('pointermove',e=>{if(!drag.has(e.pointerId))return;let a=drag.get(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY]);if(drag.size===2){let [u,v]=[...drag.values()],n=Math.hypot(u[0]-v[0],u[1]-v[1]);zoom=Math.max(.65,Math.min(2.65,zoom*n/Math.max(1,pinch)));pinch=n}else{yaw+=(e.clientX-a[0])*.009;pitch=Math.max(.25,Math.min(1.15,pitch+(e.clientY-a[1])*.006))}sync()});for(let e of ['pointerup','pointercancel','lostpointercapture'])C.addEventListener(e,x=>{drag.delete(x.pointerId);pinch=0;dirty=true;wake()});C.addEventListener('wheel',e=>{e.preventDefault();zoom=Math.max(.65,Math.min(2.65,zoom*Math.exp(-e.deltaY*.002)));sync()},{passive:false});
const ro=new ResizeObserver(resize);ro.observe(C);const io=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){dirty=true;wake()}else{cancelAnimationFrame(raf);raf=0;last=0}});io.observe(host);const vis=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0}else{dirty=true;wake()}};document.addEventListener('visibilitychange',vis);q('.note').textContent=T('拖曳旋轉、雙指縮放；點分類再進入原分頁。','Drag to orbit, pinch to zoom; select a group and open a page.','អូសដើម្បីបង្វិល និងជ្រើសមុខងារ។');
sync();resize();
return {stop(){if(version)version.style.display=oldDisplay;cancelAnimationFrame(layoutId);sizes.disconnect();window.removeEventListener('resize',schedule);viewport?.removeEventListener('resize',schedule);document.removeEventListener('fullscreenchange',exitWide);dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',vis);if(gl){for(let b of buffers.values())gl.deleteBuffer(b.buf);gl.deleteProgram(prog);gl.getExtension('WEBGL_lose_context')?.loseContext()}sh.replaceChildren()},resume(){last=0;dirty=true;fit();resize();wake()}};
}};
})();