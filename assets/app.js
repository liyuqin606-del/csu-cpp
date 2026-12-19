'use strict';
const $=id=>document.getElementById(id);
const assets=Object.fromEntries(["figures/cf7ef19c081f.png","figures/f403b7ad5cdd.png","figures/410a0408750e.png","figures/35cf6d634e07.png","figures/e82e7ae24b2c.png","figures/b52f6428d60d.png","figures/e515fbe7cba7.png","figures/a0915afb180f.png","figures/ef2e8c613054.png","figures/ea1461abdb06.png","figures/60a7ab4149b1.png","figures/f623074adc05.png","figures/3108c0846651.png","figures/73cd8b83fd70.png","figures/d38f64680474.png","figures/92f6d29caff1.png","figures/671e92f2b46c.png","figures/460f43278acc.png","figures/d79042a78d3c.png","figures/01787ae92314.png","figures/1fd8f612593c.png","figures/159cc70b3558.png","figures/ac99e462b3d0.png","figures/35679397621d.png","figures/29435292bfb1.png","figures/effc4e13694d.png","figures/5e853f8eb362.png","figures/cef55c7d8690.png","figures/b5728029115d.png","figures/5ddb9e82a853.png","figures/a8c935e203f4.png","figures/3d3a12db8ffb.png","figures/19c0b02af8fe.png","figures/c955ae58fb20.png","figures/f75f7cbc84ad.png","figures/631aed80155c.png","figures/247cab12424a.png","figures/1b15214731a2.png","figures/36758d3a9f19.png","figures/9c6febdbae6c.png","figures/6499cd4ae9af.png","figures/cc7bebf82870.png","figures/f7783160a0e5.png","figures/09e4fbe6d529.png","figures/f1e71cefa79e.png","figures/d8a731c0ec6d.png","figures/e484fa8f1d52.png","figures/f85005212af8.png","figures/318f9c54a2ef.png","figures/031e14750617.png","figures/7877f3907aa1.png","figures/626b57e2e639.png","figures/5089bdabc7b0.png","figures/4bbc0f6d8816.png","figures/b58cc59e600c.png","figures/0814659cc8bc.png","figures/43ea4da9abca.png","figures/a38bbfff32cf.png","figures/988dee0ff2c4.png","figures/cb2c33a0c2bb.png","figures/ce977eb13928.png","figures/61e437e9dc8d.png","figures/6258cf2fb2ab.png","figures/3f7b196fff4d.png","figures/52d7e7db998d.png","figures/c638362d1e18.png","figures/11c5694eb9e8.png","figures/26a8680578ca.png","figures/6dfebc5d9e93.png","figures/082a89704afc.png","figures/a1fc86bc79b0.png","figures/b85097adfac8.png","figures/070b17c61dc4.png","figures/33a861e72ed8.png","figures/325770391deb.png","figures/c945749817dc.png","figures/1c40f689d676.png","figures/892902e92ed5.png","figures/a7c90f7beeb2.png","figures/e09e563e761f.png","figures/039a0bfd6bea.png","figures/753adbab8ecd.png","figures/f6ee8dfa448d.png","figures/f39ba2b4f789.png","figures/dbf3c611df61.png","figures/79499b03744d.png","figures/086c0ca65d49.png","figures/2998aa2997f3.png","figures/92dd0ee84ef0.png","figures/0ef7b9500526.png","figures/79ffab33c9d0.png","figures/e3837e698157.png","figures/5e6c68ff8cdc.png","figures/20d496c5d61f.png","figures/5c4c2dcee783.png","figures/38062c25e25a.png"].map(path=>[path,path]));
const {ch,qs,cov,migrate}=JSON.parse($('data').textContent), bank=new Map(qs.map(q=>[q.id,q]));
const chapters=ch.map((s,c)=>qs.filter(q=>q.c===c)), pos=new Map(chapters.flatMap(list=>list.map((q,n)=>[q.id,n+1])));
const cn='一 二 三 四 五 六 七 八 九 十 十一 十二 十三'.split(' '), types={选:'单选题',判:'判断题',填:'填空题',读:'程序阅读',编:'编程题'},orders=['顺序练习','随机练习','只练未做','订正与答疑'],KEY='csu_cpp_union_v1';
const dict={
 search:'M20.5 20.5L16 16M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0',
 gear:'M3 7h5m4 0h9M3 17h10m4 0h4M8 4v6h4V4H8Zm5 10v6h4v-6h-4Z',
 next:'M3 12h17m-7-7 7 7-7 7',prev:'M21 12H4m7-7-7 7 7 7',
 down:'m5 9 7 7 7-7',left:'m15 5-7 7 7 7',right:'m9 5 7 7-7 7',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1m-1 7h1m-1 7h1',
 card:'M4 3.5h16v17H4zM9.3 4v16M14.7 4v16M4 9h16M4 14.7h16',
 book:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5Z',
 eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 close:'m5 5 14 14M5 19 19 5',ok:'m4 12 5 5 11-11',retry:'M3 4v6h6M3.8 10a8.6 8.6 0 1 1 1.5 8',
 shuffle:'M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c1 0 2-1 3-2m5-8c1-1.5 2-2 4-2h3m-3-3 3 3-3 3',
 pen:'M3 21l4-1 13-13-3-3L4 17l-1 4Zm11-14 3 3'
};
const svg=(k,n=19,fill=false)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+dict[k]+'"/></svg>';
function escapeHTML(x){return String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const esc=escapeHTML;
const btn=(act,label,cls='',extra='')=>'<button type="button" class="'+cls+'" data-act="'+act+'" '+extra+'>'+label+'</button>';
const num=n=>String(n).padStart(2,'0');
const icon=(act,k,text,cls='',n=19)=>btn(act,svg(k,n),cls,'title="'+text+'" aria-label="'+text+'"');
const item=(act,label,extra='',active=false)=>btn(act,label+(extra?'<small>'+extra+'</small>':''),'item'+(active?' active':''));
const bySource=(a,b)=>Number(a.c>=10)-Number(b.c>=10);
const SPECIAL=-5, specialTypes=['判','填','读'];
const specialQuestions=qs.filter(q=>specialTypes.includes(q.t))
 .sort((a,b)=>bySource(a,b)||specialTypes.indexOf(a.t)-specialTypes.indexOf(b.t));
const mainQuestions=specialQuestions.filter(q=>q.c<10);
const mainCount=mainQuestions.length;
const specialTitle='判断 · 填空 · 程序阅读';
function region(c){
 if(c===SPECIAL)return state.newOnly?mainQuestions:specialQuestions;
 if(c===-1)return qs;
 if(c===-2)return qs.filter(q=>q.c<10);
 if(c===-3)return qs.filter(q=>q.c>=10);
 if(c===-4)return qs.filter(q=>q.exam).sort((a,b)=>bySource(a,b)||a.exam-b.exam);
 return chapters[c];
}
const chapterName=c=>c===SPECIAL?specialTitle:({'-1':'全部章节','-2':'新题库','-3':'旧库补充','-4':'模拟卷同题'}[c]||ch[c])
const examName=q=>q.exam?cov[q.exam-1].topic+' '+num(cov[q.exam-1].no):''
function migrateOld(o){
 if(!o||o.union||o.version!==1||!Array.isArray(o.star)||!o.marks)return o;
 const n=base();n.wrongStars=0;n.size=o.size;n.c=0;
 for(let [i,[id,perm]] of Object.entries(migrate)){
  if(o.star.includes(+i)&&!n.star.includes(id))n.star.push(id);
  const q=bank.get(id),m=o.marks[i],prev=n.marks[id];
  const convert=arr=>(arr||[]).map(v=>perm&&/^[A-D]$/.test(v)?perm[v.charCodeAt(0)-65]:v);
  if(o.draft?.[i]&&!n.draft[id])n.draft[id]=o.draft[i];
  if(!m)continue;
  const v=convert(m.v),wrong=convert(m.wrong);
  const pending=Boolean(m.pending||prev?.pending);
  let r=prev?.pending&&!m.pending?prev:{...m,v,wrong};
  if(prev&&!r.wrong?.length)r={...r,wrong:prev.wrong};
  n.marks[id]={...r,n:m.n+(prev?.n||0),w:m.w+(prev?.w||0),pending,carried:true};
 }
 for(let id of Object.values(o.at||{})){
  const q=bank.get(migrate[id]?.[0]);if(q)n.at[q.c]=q.id
 }
 return n;
}
function directory(){
 const entry=c=>{
  let list=region(c),done=list.filter(q=>rec(q.id)).length;
  let name=c===SPECIAL?specialTitle:c<0?({'-1':'全部章节','-2':'只练新库','-3':'只练旧库补充','-4':'模拟卷同题'})[c]:'<b>'+num(c<10?c+1:c-9)+'</b>'+ch[c];
  return item('chapter:'+c,name,done+' / '+list.length,state.c===c)
 };
 open('章节目录',[-1,-2,-3].map(entry).join('')+'<h3>专项题集'+(state.newOnly?' · 只刷新库':'')+'</h3>'+entry(SPECIAL)+'<h3>新库　·　'+region(-2).length+' 题</h3>'+ch.slice(0,10).map((_,i)=>entry(i)).join('')+'<h3>旧库补充　·　'+region(-3).length+' 题</h3>'+ch.slice(10).map((_,i)=>entry(i+10)).join(''));
}
const origin=q=>q.c<10?'新库':'旧库补充';
function locationLine(q){
 const text=origin(q)+'　'+q.key;
 return '<div class="locator">'+btn('sources',esc(text)+(q.aliases.length?'　＋':''),'srcLink','title="查看题号与来源"')+(q.exam?btn('coverage','模拟卷 · '+examName(q),'examTag'):'')+'</div>'
}
function sources(){
 const q=curr();
 open('题号与来源','<h3>'+origin(q)+'　'+esc(q.key)+'</h3><p>'+ch[q.c]+'　·　章内第 '+pos.get(q.id)+' 题</p>'+
 (q.aliases.length?'<p>合并编号　'+esc(q.aliases.join('、'))+'</p>':'')+
 (q.legacy.length?'<p>原网站位置　'+esc(q.legacy.join('、'))+'</p>':'')+
 '<p>'+(q.c>=10?'这道题来自原网站，仅在补充部分出现。':'题干和选项以新库为主。订正题会在作答后显示原答案或题面校订说明。')+'</p>'+
 (q.exam?btn('coverage','模拟卷对照 · '+examName(q),'btn'):''));
}
function picture(path,alt){
 const url=assets[path];
 if(!url)return '';
 return btn('zoom:'+path,'<img src="'+url+'" alt="'+alt+'" decoding="async"><small>点击放大</small>','qimg','aria-label="放大'+alt+'"')
}
function zoom(path){
 if(!assets[path])return;
 open('原图', '<div class="zoomWrap"><img alt="题库原图" src="'+assets[path]+'"></div><p>点击图片可切换原始尺寸与适应窗口。</p>');
 d.classList.add('wide');$('panel').querySelector('img').onclick=e=>e.target.classList.toggle('full')
}
function figBody(q){
 return q.fig?(q.hasText?'<details class="original"><summary>查看题库配图</summary>'+picture(q.fig,'程序配图')+'</details>':picture(q.fig,'程序配图')):''
}
function covLine(x,side){
 const k=x[side],name=side==='j'?'新库':'原网站',q=bank.get(k.target);
 const txt={A:'同题',B:'变式',R:'仅相关','-':'未找到','?':'待核'}[k.type];
 return '<div class="matchRef"><span>'+name+' · '+txt+'</span>'+(q?btn('target:'+q.id,esc(k.caption)+(k.ref!==q.key?' → '+esc(q.key):'')+' ↗','action'):'')+'</div>'
}
function coverage(){
 const all=cov.map(x=>{
  const label={A:'同题',B:'变式',R:'仅相关','-':'未找到','?':'待核'}[x.kind];
  return '<details class="comparison" data-kind="'+x.kind+'" data-j="'+x.j.type+'" data-w="'+x.w.type+'"><summary><small>'+x.topic+' '+num(x.no)+'</small><span>'+esc(x.title)+'</span><em>'+label+'</em></summary><div class="compareBody">'+covLine(x,'j')+covLine(x,'w')+'<p>'+inline(x.why)+'</p>'+
  (x.src?'<div class="facsimile"><b>'+esc(x.src)+'</b>'+blocks([x.stem,x.code?[x.code]:null,x.tail].filter(Boolean))+x.opts.map((v,i)=>'<p>'+String.fromCharCode(65+i)+'　'+inline(v,true)+'</p>').join('')+(x.note?'<p class="muted">'+esc(x.note)+'</p>':'')+'</div>':'')+'</div></details>'
 }).join('');
 open('模拟卷对照','<p>2026 秋 · 48 张照片中有一张考试说明。判断第 1 题缺图，按 47 道统计。</p><h3>同题 29 / 47　·　61.7%</h3><p>新库 26 道，原网站 8 道，两边重合 5 道。同题允许微调措辞、选项排序或头文件写法。其余 6 道变式、10 道仅相关和 2 道未找到，均未计入同题。</p><p>选择 3 / 20　填空 9 / 9　判断 13 / 13　问答 4 / 4　编程 0 / 1</p><div class="row">'+btn('chapter:-4','练习这 29 道','btn red')+'<select id="compFilter" aria-label="筛选对照题"><option value="all">全部对照</option><option value="A">同题 · 29</option><option value="j">新库同题 · 26</option><option value="w">原网站同题 · 8</option><option value="B">变式 · 6</option><option value="missing">未直接覆盖 · 18</option><option value="weak">仅相关或未找到 · 12</option></select></div><p>点题名可展开照片文字与差异，点编号可进入对应练习。对照表按原卷顺序排列。</p>'+all);
 d.classList.add('report');
 $('compFilter').onchange=e=>{let v=e.target.value;document.querySelectorAll('.comparison').forEach(el=>{
  const k=el.dataset.kind;el.hidden=!(v==='all'||v===k||el.dataset[v]==='A'||v==='missing'&&'BR-'.includes(k)||v==='weak'&&'R-'.includes(k));
 })}
}

const allowedTypes=['',...Object.keys(types)];
const typeChoices=c=>c===SPECIAL?['',...specialTypes]:allowedTypes;
const base=()=>({version:1,union:1,wrongStars:1,newOnly:false,marks:{},star:[],c:0,t:'',order:0,at:{},size:1,session:null,draft:{}});
let state=base(),mode=0,ids=[],index=0,page=0,retry=false,feedback=null,ended=false,toastTimer,restore=null,freshIds=new Set();
// Each book keeps its own position and filters. Marks, drafts and stars share the same question IDs.
function readView(obj){
 const c=Number.isInteger(obj.c)&&obj.c>=SPECIAL&&obj.c<ch.length?obj.c:0;
 const t=typeChoices(c).includes(obj.t)?obj.t:'';
 const order=Number.isInteger(obj.order)&&orders[obj.order]?obj.order:0;
 const s=obj.session;
 let session=null;
 if(Array.isArray(s?.ids)&&s.ids.length<=qs.length&&s.ids.every(id=>bank.has(id))){
  session={ids:s.ids,index:Number.isInteger(s.index)?s.index:0,fresh:Array.isArray(s.fresh)?s.fresh.filter(id=>bank.has(id)):[]};
 }
 return {c,t,order,session};
}
function bookView(special){
 if((state.c===SPECIAL)===special)return;
 const next=state.other||readView({c:special?SPECIAL:0});
 state.other=readView(state);
 Object.assign(state,next);
}
function showBook(special){
 bookView(special);
 mode=0;start(state.at[state.c],true);window.scrollTo(0,0);
}
const specialRoutes=['#special','#special-new'];
function syncRoute(){
 const hash=state.c===SPECIAL?(state.newOnly?'#special-new':'#special'):'';
 if(location.hash!==hash&&(!location.hash||specialRoutes.includes(location.hash))){
  try{history.replaceState(null,'',location.href.split('#')[0]+hash)}catch{}
 }
}
function openRoute(){
 if(specialRoutes.includes(location.hash)){
  bookView(true);
  if(location.hash==='#special-new'&&!state.newOnly){
   state.newOnly=true;state.t='';state.order=0;state.session=null;
  }
 }else if(!location.hash&&location.protocol!=='file:')bookView(false);
 mode=0;start(state.at[state.c],true);
}
function toggleNewOnly(){
 if(mode||state.c!==SPECIAL)return;
 const current=ids[index];
 state.newOnly=!state.newOnly;
 start(current);
}
function sane(obj){
 obj=migrateOld(obj);
 if(!obj||obj.version!==1||!obj.marks||!Array.isArray(obj.star))throw Error();
 const out=base();out.star=[...new Set(obj.star.filter(id=>bank.has(id)))];
 out.newOnly=obj.newOnly===true;
 for(const q of qs){
  let id=q.id,m=obj.marks[id];
  if(m){
   if(![true,false].includes(m.ok)||!Array.isArray(m.v)||m.v.some(x=>typeof x!=='string')||!Number.isSafeInteger(m.w)||m.w<0||!Number.isSafeInteger(m.n)||m.n<1)throw Error();
   out.marks[id]={ok:m.ok,v:m.v,w:m.w,n:m.n,pending:!!m.pending,wrong:Array.isArray(m.wrong)?m.wrong.map(String):[],self:!!m.self,carried:!!(m.carried||q.revised&&!m.self&&automatic(q,m.v)!==m.ok)};
  }
  if(!obj.wrongStars&&m?.pending&&!out.star.includes(id))out.star.push(id);
  if(Array.isArray(obj.draft?.[id]))out.draft[id]=obj.draft[id].map(String);
 }
 Object.assign(out,readView(obj));
 if(obj.other&&typeof obj.other==='object'){
  const other=readView(obj.other);
  if((out.c===SPECIAL)!==(other.c===SPECIAL))out.other=other;
 }
 if([.9,1,1.14,1.28].includes(obj.size))out.size=obj.size;
 for(let i=SPECIAL;i<ch.length;i++)if(bank.has(obj.at?.[i]))out.at[i]=obj.at[i];
 return out;
}
try{const raw=localStorage.getItem(KEY)||localStorage.getItem('csu_cpp_workbook_01');if(raw)state=sane(JSON.parse(raw))}catch(e){$('notice').hidden=false}
function save(){
 if(mode===0){state.session={ids,index,fresh:[...freshIds]};if(ids[index])state.at[state.c]=ids[index]}
 try{localStorage.setItem(KEY,JSON.stringify(state))}catch{$('notice').hidden=false}
}
const rec=id=>state.marks[id],pending=id=>!!rec(id)?.pending,star=id=>state.star.includes(id);
const curr=()=>bank.get(ids[index]);
const pool=()=>mode===0?region(state.c).filter(q=>(!state.t||q.t===state.t)&&(state.order!==2||!rec(q.id))&&(state.order!==3||q.old||q.diff||q.edited)):qs.filter(q=>mode===1?pending(q.id):star(q.id));
function shuffle(arr){for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}arr.sort((a,b)=>bySource(bank.get(a),bank.get(b)))}
function start(prefer,restoreSession=false,redo=false){
 syncRoute();
 ids=pool().map(q=>q.id);
 if(state.order===1&&!mode)shuffle(ids);
 freshIds=new Set(mode===1 || !mode&&state.order===1 || redo ?ids:[]);
 if(restoreSession&&!mode&&state.session?.ids.length){
  let s=state.session;
  const valid=new Set(region(state.c).map(q=>q.id));if(s.ids.every(id=>{let q=bank.get(id);return valid.has(id)&&(!state.t||q.t===state.t)&&(state.order!==3||q.old||q.diff||q.edited)})){
   ids=s.ids;prefer=ids[s.index];freshIds=new Set(s.fresh||[]);
  }
 }
 let n=ids.indexOf(prefer);
 go(n<0?0:n,redo||mode===1,false);
}
function go(n,fresh=false,scroll=true){
 if(n<0||n>=ids.length&&ids.length)return;
 index=n;page=Math.floor(n/25);ended=false;feedback=null;if(fresh&&ids[n])freshIds.add(ids[n]);retry=freshIds.has(ids[n]);save();render();
 if(scroll)window.scrollTo(0,0)
}
function switchMode(m){
 if(m===0&&state.c===SPECIAL){showBook(false);return}
 if(mode===m&&m===0&&!ended){act('chapter');return}
 mode=m;start(null,m===0);window.scrollTo(0,0)
}
function pickChapter(c){
 if(c===SPECIAL&&state.c!==SPECIAL){showBook(true);return}
 bookView(c===SPECIAL);
 mode=0;state.c=c;state.t='';state.order=0;start(state.at[c]);window.scrollTo(0,0);
}
function selectType(t){if(!typeChoices(state.c).includes(t))return;state.t=t;start();window.scrollTo(0,0)}
function selectOrder(n){state.order=n;start(undefined,false,n===3);window.scrollTo(0,0)}

function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,2300)}
const d=$('dlg');
function close(){if(d.open)d.close()}
function open(title,html){
 d.classList.remove('wide','report');
 $('dlgtitle').textContent=title;$('panel').innerHTML=html;
 if(!d.open)d.showModal();$('panel').scrollTop=0
}
function navigation(){
 const w=Object.values(state.marks).filter(m=>m.pending).length;
 const active=mode?mode:state.c===SPECIAL?SPECIAL:0;
 const tabs=[[0,'刷题'],[SPECIAL,'专项<span>题集</span>'],[1,'错题本'+(w?'<sup>'+w+'</sup>':'')],[2,'收藏夹']];
 $('nav').innerHTML=tabs.map(([i,label])=>btn(i===SPECIAL?'special':'mode:'+i,label,active===i?'on':'',
  (active===i?'aria-current="page" ':'')+(i===SPECIAL?'aria-label="专项题集" title="'+specialTitle+'"':''))).join('');
 $('tools').innerHTML=btn('search',svg('search',20)+'<span>搜题</span>','','aria-label="搜索题库" title="搜索题库 (⌘K)"')+'<i></i>'+icon('settings','gear','设置与备份','',21);
 $('closer').innerHTML=svg('close');
}
function heading(){
 let c=state.c,h=mode===1?'错题本':mode===2?'收藏夹':chapterName(c);
 let kicker=mode?'复习手记':c<0?({'-1':'新库在前 · 旧库补充在后','-2':'主库 · 十章','-3':'旧库独有 · 十三章','-4':'2026 秋 · 新库优先'})[c]:c<10?'新库 · 第'+cn[c]+'章':'旧库补充 · 第'+cn[c-10]+'章';
 const special=!mode&&c===SPECIAL;
 if(special)kicker='专项题集 · 新库 '+mainCount+(state.newOnly?' 题':' · 旧库补充 '+(specialQuestions.length-mainCount));
 const scope=special?btn('newOnly','只刷新库','scopeToggle','role="checkbox" aria-checked="'+state.newOnly+'" title="仅练习新库的 '+mainCount+' 道专项题"')+'<i class="pipe"></i>':'';
 $('hero').className='hero'+(h.length>=6?' long':'')+(special?' special':'');
 $('hero').innerHTML='<div class="kicker">'+kicker+'</div><h1>'+(mode?h:btn('chapter',h+svg('down',21),'','title="切换章节" aria-label="'+h+'，切换章节"'))+'</h1><div class="filters">'+
 (mode?'<span class="muted">'+(mode===1?'待复习 '+Object.values(state.marks).filter(m=>m.pending).length+' 题':'已收藏 '+state.star.length+' 题')+'</span><i class="pipe"></i>'+btn('shuffle',svg('shuffle',17)+'乱序重练')+(mode===1?'<i class="pipe"></i>'+btn('history','历史错题'):''):
 btn('order',svg(state.order===1?'shuffle':'list',17)+orders[state.order]+svg('down',14))+'<i class="pipe"></i>'+btn('type',(types[state.t]||'全部题型')+svg('down',14))+'<i class="pipe"></i>'+scope+btn('coverage','模拟卷','examLink'))+'</div>'
}
function palette(){
 let correct=0,wrong=0;
 for(let id of ids){let m=rec(id);if(m&&!freshIds.has(id))m.ok?correct++:wrong++}
 const done=correct+wrong,total=ids.length,from=page*25;
 return '<div class="sideHead row"><h2>答题卡</h2><span>已答 <b>'+done+'</b> / '+total+'</span></div><div class="track"><i style="width:'+100*done/total+'%"></i></div><div class="grid">'+
 ids.slice(from,from+25).map((id,i)=>{
 const curr=i+from===index&&!ended,m=freshIds.has(id)?null:rec(id);
 return btn('jump:'+(i+from),num(i+from+1),'cell'+(curr?' curr':'')+(m?(m.ok?' ok':' bad'):'')+(star(id)?' star':''),'aria-label="第 '+(i+from+1)+' 题，'+(m?m.ok?'答对':'答错':'未答')+'"'+(curr?' aria-current="step"':''));
 }).join('')+'</div><div class="pagin">'+btn('page:-1',svg('left',16),'sq','aria-label="上一页" '+(page?'':'disabled'))+'<span>'+(page+1)+' &nbsp;/&nbsp; '+Math.ceil(total/25)+'</span>'+btn('page:1',svg('right',16),'sq','aria-label="下一页" '+(from+25<total?'':'disabled'))+'</div><div class="legend"><span class="good"><i></i>答对 <b>'+correct+'</b></span><span class="bad"><i></i>答错 <b>'+wrong+'</b></span><span><i></i>未答 <b>'+(total-done)+'</b></span></div>'
}
const tokenize=/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/.*|#\s*(?:include|define)|__\d__|\b(?:auto|int|float|char|long|double|short|void|bool|wchar_t|unsigned|signed|const|inline|while|do|for|if|else|break|continue|return|case|switch|default|struct|static|enum|union|class|new|delete|friend|typedef|virtual|this|private|public|protected|operator|override|template|typename|namespace|using|extern|true|false|nullptr)\b|\b(?:0x[\da-fA-F]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b)/g;
function highlight(s){if(/__\d__/.test(s))return s.split(/(__\d__)/g).map((p,i)=>i%2?blank(p[2]):highlight(p)).join('');return s.split(tokenize).map((w,i)=>{
 if(!(i%2))return esc(w);
 if(w.startsWith('__'))return blank(w[2]);
 let cls=w[0]==='/'?'cmt':w[0]==='#'?'macro':/^[0-9]/.test(w)?'lit':/^["']/.test(w)?'str':'kw';
 return '<span class="'+cls+'">'+esc(w)+'</span>'
}).join('')}
function blank(n){return '<span class="blank">'+n+'</span>'}
function codeblock(s){const lines=s.split('\n');return '<div class="snip"><pre tabindex="0">'+lines.map((l,i)=>lines.length>2?'<span class="line" data-n="'+(i+1)+'">'+highlight(l)+'</span>':highlight(l)).join(lines.length>2?'':'\n')+'</pre></div>'}
function inline(s,op=false){
 return s.split(/(__\d__)/g).map((part,i)=>i%2?blank(part[2]):inlineText(part,op)).join('')
}
function inlineText(s,op=false){
 return s.split(/(__\d__|【image(?:10|11)\.png】|C\+\+\d*|[a-zA-Z0-9~!#$%&*+\-./:<=>?@^_|\"'\\()[\]{}][\x20-\x7e]*?)(?=__\d__|[^\x20-\x7e]|$)/g).map((w,i)=>{
 if(!(i%2)||!w)return esc(w);
 if(/^__\d__$/.test(w))return blank(w[2]);
 if(w.startsWith('【image'))return '<img class="formula" src="'+(w.includes('10.')?'figures/8a4360d0a902.png':'figures/e4f097216db8.png')+'" alt="'+(w.includes('10.')?'关系 R、S 和 T 的数据':'程序结构图')+'">';
 if(/^C\+\+\d*\s*$|^ASCII$|^Visual C\+\+/.test(w))return esc(w);
 if(!op&&/^\d+\.?$/.test(w))return esc(w);
 if(w.trim()==='C++')return esc(w);
 return '<code>'+esc(w)+'</code>';
 }).join('')
}
function blocks(b,op=false){return b.map(v=>Array.isArray(v)?codeblock(v[0]):'<p>'+inline(v,op).replaceAll('\n','<br>')+'</p>').join('')}
function currentResult(){return feedback||(retry?null:rec(ids[index]))}
function choice(q,res){
 let choices=q.t==='判'?['正确','错误']:['A','B','C','D'];
 return '<div class="options">'+choices.map((v,i)=>{
 let status=res?(v===q.a[0]?'yes':v===res.v[0]?'no':''):'';
 let label=q.t==='判'?v:blocks(q.o[i],true);
 return btn('choose:'+i,'<span class="letter">'+String.fromCharCode(i+65)+'</span><div class="optText">'+label+'</div>'+(status?'<span class="check">'+svg(status==='yes'?'ok':'close',22)+'</span>':''),'option '+status,res?'disabled':'')
 }).join('')+'</div>';
}
function textInput(q,res){
 let vals=res?.v||state.draft[q.id]||[],dis=res?' disabled':'';
 return '<div class="textAnswer">'+(q.t==='填'?q.a.map((a,i)=>'<label><span>'+num(i+1)+'</span><input type="text" class="codeinput" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="第 '+(i+1)+' 空" placeholder="填写答案" value="'+esc(vals[i]||'')+'"'+dis+'></label>').join(''):'<textarea class="codeinput" autocapitalize="off" spellcheck="false" aria-label="作答区" rows="'+(q.t==='编'?10:3)+'" placeholder="'+(q.t==='读'?'写出程序运行结果':'在这里写下你的 C++ 代码，或在本地 IDE 中练习')+'"'+dis+'>'+esc(vals[0]||'')+'</textarea>')+'</div>'
}
function explanation(q,res){
 const [lead,...reasons]=q.why;
 const judgment=q.t==='判', labels=judgment?['正确','错误']:['A','B','C','D'];
 const title=({选:'逐项详解',判:'判断依据',读:'运行过程',编:'解题思路',填:'填空详解'})[q.t];
 const parts=reasons.map((reason,i)=>{
  const label=labels[i], correct=label===q.a[0], chosen=!res.peek&&res.v[0]===label;
  const opt=judgment?'':q.o[i].flat().join(' ').trim();
  const head=(opt&&opt.length<=85&&!opt.includes('\n')?'<span class="optionExcerpt">'+inline(opt,true)+'</span>':'');
  const flag=[correct?'参考答案':'',chosen?'你的选择':''].filter(Boolean).join(' · ');
  return '<li class="choiceNote'+(correct?' reference':chosen?' picked':'')+'"><b>'+esc(label)+'</b><div>'+
   (head||flag?'<div class="noteHead">'+head+(flag?'<small>'+flag+'</small>':'')+'</div>':'')+
   '<p>'+inline(reason)+'</p></div></li>'
 }).join('');
 return '<details open class="explanation'+(judgment?' judgment':'')+'"><summary>'+title+svg('down',16)+'</summary>'+
  (lead?'<p>'+inline(lead)+'</p>':'')+(parts?'<ol>'+parts+'</ol>':'')+'</details>'
}
async function copyProgram(){
 const q=curr();if(q?.t!=='编'||!currentResult())return;
 try{await navigator.clipboard.writeText(q.a[0]);toast('已复制参考代码')}
 catch{
  const pre=document.querySelector('#answer .snip pre');if(!pre)return;
  const range=document.createRange();range.selectNodeContents(pre);
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range);toast('代码已选中，请按 ⌘ / Ctrl + C 复制')
 }
}
function answer(q,res){
 if(!res)return '';
 const peek=res.peek,objective='选判'.includes(q.t);
 let result=peek?'查看答案':res.ok?'回答正确':'回答错误',tone=peek?'':res.ok?'right':'wrong';
 let a='<div id="answer" class="feedback" role="status"><div class="row"><h3 class="'+tone+'">'+(peek?'':svg(res.ok?'ok':'close'))+result+'</h3>'+
 (objective?'<span>'+(q.revised?'订正答案':q.c<10?'主库答案':'参考答案')+'　<b class="right">'+esc(q.a[0])+'</b></span>':'<span class="muted">'+(q.t==='编'?'参考实现':'参考答案')+'</span>')+'</div>';
 if(q.t==='编'){
  a+=explanation(q,res)+'<div class="row impl"><span>C++17</span>'+btn('copyProgram','复制代码','action')+'</div>'+codeblock(q.a[0]);
  if(q.ansfig)a+='<details class="original"><summary>对照原题参考图（可能有误）</summary>'+picture(q.ansfig,'原题参考图')+'</details>';
 }else if(!objective)a+='<div class="answerText">'+q.a.map((s,i)=>(q.a.length>1?num(i+1)+'　':'')+inline(s)).join('\n')+'</div>';
 if(res.carried)a+='<p class="reason">保留上次作答的历史判定。重新作答时按当前参考答案判分。</p>';
 if(q.diff&&!q.revised&&!q.edited)a+='<p class="source accent">两库答案或表述有差异，按新库判分。</p>';
 if(q.e&&q.t!=='编'&&!q.revised)a+='<details class="original"><summary>原题库备注</summary><p class="reason">'+inline(q.e)+'</p></details>';
 if(q.edited)a+='<div class="source">已校订题面</div>';
 if(q.old)a+='<div class="source"><span class="accent">已订正</span>　原答案　'+esc(q.old)+'</div>';
 if(!peek){
  if(res.ok&&rec(q.id)?.wrong?.some(Boolean)){
   a+='<details class="oldAnswer"><summary>上次错答</summary><div class="answerText">'+esc(rec(q.id).wrong.join('　'))+'</div></details>';
  }
  if(!res.ok&&rec(q.id)?.pending)a+='<span class="muted">已记入错题本'+(star(q.id)?'，已收藏':'')+'</span>　';
  if(!rec(q.id)?.pending&&rec(q.id)?.w>0)a+='<span class="muted">已掌握，保留在历史错题中</span>　';
  if(!objective||q.c<10||res.carried||q.revised)a+=btn('override',res.ok?'改判为错':'改判为对','action');
 }else{
  a+='<div class="judge">'+btn('fail','记入错题本','btn')+(!objective?btn('pass','我答对了','btn right'):'')+'</div>';
 }
 return a+'</div>'+(q.t==='编'?'':explanation(q,res))
}
function navRow(q,res){
 const text=!('选判'.includes(q.t)),submit=text&&!res&&q.t!=='编';
 let next=submit?'提交答案':q.t==='编'&&!res?'对照答案':index===ids.length-1?'完成练习':'下一题';
 let middle=res?btn('retry',svg('retry',17)+'重新作答','quiet'):q.t==='编'?btn('skip','跳过本题','quiet'):btn('peek',svg('eye',18)+'查看答案','quiet');
 return '<div class="navRow">'+btn('prev',svg('prev',18)+'上一题','btn',index===0?'disabled':'')+middle+btn(submit?'submit':q.t==='编'&&!res?'peek':'next',next+svg('next',18),'btn red')+'</div>';
}
function render(){
 document.documentElement.style.setProperty('--fs',state.size);
 navigation();heading();
 if(ended||!ids.length){empty();return}
 let q=curr(),res=currentResult(),sel='选判'.includes(q.t),m=rec(q.id);
 document.title=(!mode&&state.c===SPECIAL?'专项题集':chapterName(q.c))+' · '+(index+1)+' / '+ids.length+' · C++ 习题集';
 const suffix=mode||state.c<0?'<span>'+ch[q.c]+'　'+num(pos.get(q.id))+'</span>':'';
 let extra=(!sel&&!res&&q.t!=='编'?btn('skip','跳过本题','action'):'')+suffix+(m?.w?'<span>累计答错 '+m.w+' 次</span>':'')+((m?.w)?btn('pending',pending(q.id)?'标为已掌握':'放回错题本','action'):'');
 if(mode===2&&!m?.w)extra=suffix;
 const label='单选题 判断题'.includes(types[q.t])?'<span><kbd>A</kbd>–<kbd>'+(q.t==='判'?'B':'D')+'</kbd> 选择</span>':'';
 $('body').innerHTML='<div class="layout"><article><div class="qtop"><div class="num"><strong>'+num(index+1)+'</strong><em>/</em>'+ids.length+'<i class="pipe"></i><span class="type">'+types[q.t]+'</span></div><div class="row">'+btn('star',svg('book',18,star(q.id))+'<span>'+(star(q.id)?'已收藏':'收藏')+'</span>','mark'+(star(q.id)?' bookmarked':''),'aria-label="收藏题目" aria-pressed="'+star(q.id)+'"')+btn('palette',svg('card',17)+'答题卡','mobile')+'</div></div>'+locationLine(q)+'<div class="stem">'+blocks(q.b)+figBody(q)+'</div>'+(sel?choice(q,res):textInput(q,res))+answer(q,res)+navRow(q,res)+'<div id="extra">'+extra+'</div><div class="keytips">'+label+'<span><kbd>←</kbd><kbd>→</kbd> 切题</span><span><kbd>Enter</kbd> '+(res?'下一题':sel||q.t==='编'?'查看答案':q.t==='读'?'配合 ⌘ / Ctrl 提交':'提交')+'</span></div></article><aside id="aside">'+palette()+'</aside></div>'
}
function empty(){
 const misses=ids.filter(id=>!rec(id)||freshIds.has(id)),correct=ids.filter(id=>rec(id)?.ok&&!freshIds.has(id)),bad=ids.filter(id=>rec(id)&&!rec(id).ok&&!freshIds.has(id));
 const title=ended?'本组练习结束':mode===1?'暂无待复习的错题':mode===2?'还没有收藏题目':'本组暂无题目';
 let info=ended?'答对 '+correct.length+' 题，答错 '+bad.length+' 题，未答 '+misses.length+' 题。':mode===1?'答错的题会自动收录在这里。复习答对后，可以在历史错题中找到它。':mode===2?'答错时会自动收藏，也可以点击题目右上角的书签手动收藏。':'试试其他题型或练习顺序。';
 let a=ended&&misses.length?btn('jump:'+ids.indexOf(misses[0]),'回到未答题','btn'):'';
 if(ended&&bad.length)a+=btn('wrongset','重练本组错题','btn');
 if(ended)a+=btn('restart','再练一次','btn');
 if(mode===1)a+=btn('history','历史错题','btn');
 if(!mode&&ended&&state.c>=0&&state.c<ch.length-1)a+=btn('chapter:'+(state.c+1),state.c===9?'进入旧库补充':'下一章','btn red');
 else if(state.c===SPECIAL)a+=btn(mode?'special':'chapter:'+SPECIAL,mode?'返回专项题集':'回到题集','btn red');
 else a+=btn(mode?'mode:0':'chapter:'+state.c,mode?'返回刷题':'回到本章','btn red');
 $('body').innerHTML='<section class="empty"><h2>'+title+'</h2><p>'+info+'</p>'+a+'</section>';
}
function values(){return Array.from(document.querySelectorAll('.codeinput'),node=>node.value)}
function starMistake(id){if(!star(id))state.star.push(id)}
function commit(ok,v,self=false,old=rec(ids[index])){
 const id=ids[index],q=curr();
 if(!ok)starMistake(id);
 state.marks[id]={v,ok,n:(old?.n||0)+1,w:(old?.w||0)+(ok?0:1),pending:!ok,wrong:ok?(old?.wrong||[]):v,self};
 delete state.draft[id];freshIds.delete(id);feedback={...rec(id),previous:old||null};retry=false;save();render();reveal()
}
function reveal(){
 let el=$('answer');if(!el)return;
 let a=el.getBoundingClientRect(),b=document.querySelector('.navRow').getBoundingClientRect();
 if(a.top<0||b.bottom>innerHeight-10){
  window.scrollBy(0,Math.min(a.top-28,b.bottom-innerHeight+26))
 }
}
function override(){
 const r=currentResult(),id=ids[index];
 if(!r||r.peek)return;
 if(feedback&&'previous' in feedback){commit(!r.ok,r.v,true,feedback.previous);return}
 const m=rec(id);m.ok=!m.ok;m.pending=!m.ok;m.self=true;
 if(!m.ok)starMistake(id);
 m.w=Math.max(0,m.w+(m.ok?-1:1));if(!m.ok)m.wrong=[...m.v];else if(m.w===0)m.wrong=[];
 feedback=null;save();render()
}
function choose(i){
 let q=curr();if(!q||ended||!('选判'.includes(q.t))||currentResult())return;
 let v=(q.t==='判'?['正确','错误']:['A','B','C','D'])[i];if(v)commit(v===q.a[0],[v])
}
function peek(){
 if(currentResult())return;
 feedback={peek:true,v:values()};render();reveal()
}
function norm(s,fill){let x=s.normalize('NFKC').trim().replace(/\r/g,'');return fill?x.replace(/\s+/g,' ').replace(/\s*([,;()\[\]=+*/<>%&|!{}-])\s*/g,'$1').replace(/;$/,''):x.replace(/[ \t]+/g,' ').replace(/ *\n */g,' ')};
function automatic(q,v){
 if('选判'.includes(q.t))return q.a[0]===v[0];
 const fill=q.t==='填';
 return q.a.every((a,i)=>{
  if(!v[i])return false;
  const alternatives=fill||q.key==='04-266'?(a==='| 或 按位或'?['|','按位或','或']:a.split(/\s*或\s*/).filter(Boolean)):[a];
  return alternatives.some(k=>norm(k,fill)===norm(v[i],fill))
 })
}
function submit(){
 const q=curr(),v=values(),fill=q.t==='填';
 if(currentResult()||!v.length)return;
 const missing=v.findIndex(s=>!s.trim());
 if(missing>=0){document.querySelectorAll('.codeinput')[missing].focus();toast('请先填写答案，或直接查看参考答案');return}
 commit(automatic(q,v),v)
}
function step(n){
 let next=index+n;
 if(next===ids.length){ended=true;render();window.scrollTo(0,0)}
 else if(next>=0)go(next,mode===1&&pending(ids[next]))
}
function target(id){
 const q=bank.get(id);if(!q)return;
 if(!mode&&state.c===SPECIAL&&region(SPECIAL).includes(q)){
  if(ids.includes(id))go(ids.indexOf(id));else{state.t='';state.order=0;start(id)}
  window.scrollTo(0,0);return
 }
 bookView(false);
 mode=0;state.c=q.c;state.t='';state.order=0;start(id);window.scrollTo(0,0)
}
function searchBox(history=false){
 open(history?'历史错题':'搜索题库','<div class="searchbar"><input type="search" id="query" placeholder="输入题号、题干、代码或章节名" autocomplete="off" aria-label="搜索关键词"></div><div class="results" id="results"></div>');
 const list=history?qs.filter(q=>rec(q.id)?.w).sort((a,b)=>rec(b.id).w-rec(a.id).w):qs;
 function find(){
  let term=$('query').value.trim().toLowerCase().replace(/\s/g,'');
  const matches=list.filter(q=>!term||[q.key,...q.aliases,...q.legacy,origin(q),ch[q.c],examName(q),...q.b.flat(),...q.o.flat(2)].join(' ').toLowerCase().replace(/\s/g,'').includes(term));
  let shown=0;
  $('results').innerHTML='<p class="muted">'+(matches.length?'共 '+matches.length+' 题':history&&!list.length?'还没有历史错题。':'没有找到匹配题目。')+'</p><div id="matches"></div><div id="more"></div>';
  function more(){
   const part=matches.slice(shown,shown+40);
   $('matches').insertAdjacentHTML('beforeend',part.map(q=>{
    const m=rec(q.id),s=q.b.flat().join(' ').replace(/\s+/g,' ').replace(/【image\d+\.png】/g,'').replace(/__([1-9])__/g,'（$1）');
    let meta=origin(q)+'　'+q.key+'　'+ch[q.c]+'　'+types[q.t]+(q.old?'　已订正':q.edited?'　已校订':q.diff?'　有答疑':'')+(history?'　错 '+m.w+' 次　'+(m.pending?'待复习':'已掌握'):'');
    return btn('target:'+q.id,'<small>'+meta+'</small><p>'+esc(s.slice(0,100))+(s.length>100?'…':'')+'</p>','item')
   }).join(''));
   shown+=part.length;
   $('more').innerHTML=shown<matches.length?'<button class="item" id="morebtn">查看更多</button>':'';
   if($('morebtn'))$('morebtn').onclick=more;
  }
  more();$('panel').scrollTop=0
 }
 $('query').oninput=find;find();$('query').focus()
}
function settings(){
 open('设置与备份','<h3>题目字号</h3><div class="row">'+[.9,1,1.14,1.28].map((s,i)=>btn('size:'+s,['稍小','标准','大号','特大'][i],'btn'+(state.size===s?' chosen':''))).join('')+'</div><h3>学习记录</h3><p>全书已答 '+Object.keys(state.marks).length+' / '+qs.length+' 题，已收藏 '+state.star.length+' 题。进度、错题和收藏只保存在当前浏览器中。换设备或从离线版迁移时，请先在原版本导出记录，再在这里恢复备份。</p><div class="row">'+btn('export','导出记录','btn')+btn('import','恢复备份','btn')+'</div><h3>练习方式</h3><p>选择题和判断题点击即判。填空、程序阅读按文本比对，等价写法可自行改判。编程练习对照参考实现自评，不执行代码。查看答案不会算作答错。答错会同时记入错题本和收藏夹。复习答对后仍保留收藏，可点书签取消。</p><p>按 A–D 或 1–4 选择，方向键切题，Enter 查看答案或进入下一题。多行作答时按 ⌘ / Ctrl + Enter 提交。</p><h3>合并与来源</h3><p>新库优先。主库来自《题库记录.json》，1,354 条合并为 1,306 道，分 10 章。旧网站仅在后面补入 763 道，共 2,069 道。相同题目沿用新库选项顺序。已订正的题目按修订答案判分，原答案在题后列出。题号旁的 ＋ 可查看合并前编号，搜索支持原编号。</p><p>兼容原网站和合并版导出的练习备份。恢复时会替换当前浏览器内的练习记录。主库的部分答案与原网站存在差异，题后有说明，也可以手动改判。提交或查看答案后可读详解，点击详解标题可收起。编程题可复制参考代码，原图保留作对照。</p><div class="row">'+btn('corrections','订正与答疑','btn')+btn('coverage','模拟卷对照','btn')+'</div><p class="note">西文优先使用 Palatino，中文使用思源宋体子集，代码使用 Menlo 等等宽字体。</p>')
}
function exportData(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'})),a=document.createElement('a');
 a.href=url;a.download='中南C++合并版练习记录-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
$('upload').addEventListener('change',async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  if(f.size>15e6)throw Error();
  restore=sane(JSON.parse(await f.text()));
  open('确认恢复','<p>备份中有 '+Object.keys(restore.marks).length+' 条答题记录、'+restore.star.length+' 道收藏题。恢复后会替换这个浏览器里现有的学习记录。</p><div class="row">'+btn('export','先导出现有记录','btn')+btn('restore','确认恢复','btn red')+'</div>')
 }catch{restore=null;open('无法读取备份','<p>请选择本习题集导出的 JSON 文件。现有记录没有变化。</p>'+btn('settings','返回设置','btn'))}
});
document.addEventListener('input',e=>{if(e.target.matches('.codeinput')){state.draft[ids[index]]=values();save()}});
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function act(cmd){
 const [a,arg]=cmd.split(':'),k=Number(arg);
 if(d.open&&!['page','size','export','import','more','settings'].includes(a))close();
 switch(a){
 case 'mode':switchMode(k);break;
 case 'special':if(!mode&&state.c===SPECIAL&&!ended)act('type');else showBook(true);break;
 case 'newOnly':toggleNewOnly();break;
 case 'settings':settings();break;
 case 'sources':sources();break;
 case 'zoom':zoom(arg);break;
 case 'coverage':coverage();break;
 case 'size':state.size=k;save();render();settings();break;
 case 'export':exportData();break;
 case 'import':$('upload').click();break;
 case 'restore':if(restore){state=restore;mode=0;start(null,true);restore=null;toast('备份已恢复')}break;
 case 'corrections':bookView(false);mode=0;state.c=-1;state.t='';selectOrder(3);break;
 case 'search':case 'history':searchBox(a==='history');break;
 case 'target':target(k);break;
 case 'chapter':
  if(arg!==undefined){pickChapter(k);break}
  directory();break;
 case 'type':
  if(arg!==undefined){selectType(arg);break}
  {let list=region(state.c);
  open(state.c===SPECIAL?(state.newOnly?'专项题集 · 只刷新库':'专项题集'):'选择题型',typeChoices(state.c).map(t=>{
   const group=list.filter(q=>!t||q.t===t);
   const done=state.c===SPECIAL?'已答 '+group.filter(q=>rec(q.id)).length+' / ':'';
   return group.length?item('type:'+t,types[t]||'全部题型',done+group.length+' 题',state.t===t):''
  }).join(''))}break;
 case 'order':
  if(arg!==undefined){selectOrder(k);break}
  open('练习顺序',orders.map((s,n)=>item('order:'+n,s,['按题库顺序','分库打乱，新库优先','跳过已答题目','含订正或答案差异说明'][n],state.order===n)).join(''));break;
 case 'shuffle':ids=pool().map(q=>q.id);shuffle(ids);freshIds=new Set(ids);go(0,true);break;
 case 'jump':go(k,mode===1&&pending(ids[k]));break;
 case 'page':page+=k;if(d.open){$('panel').innerHTML=palette();$('aside').innerHTML=palette()}else $('aside').innerHTML=palette();break;
 case 'palette':page=Math.floor(index/25);open('题目导航',palette());break;
 case 'star':{
  const id=ids[index],was=star(id);
  state.star=was?state.star.filter(x=>x!==id):[...state.star,id];save();
  if(mode===2&&was){ids.splice(index,1);go(Math.max(0,Math.min(index,ids.length-1)));return}
  render();break
 }
 case 'pending':{
  let m=rec(ids[index]);if(!m)return;
  m.pending=!m.pending;if(m.pending)starMistake(ids[index]);save();
  if(mode===1&&!m.pending){ids.splice(index,1);go(Math.max(0,Math.min(index,ids.length-1)),true)}
  else render();break
 }
 case 'copyProgram':copyProgram();break;
 case 'choose':choose(k);break;
 case 'peek':peek();break;
 case 'submit':submit();break;
 case 'pass':case 'fail':commit(a==='pass',feedback.v,true);break;
 case 'override':override();break;
 case 'prev':step(-1);break;
 case 'next':case 'skip':step(1);break;
 case 'retry':delete state.draft[ids[index]];go(index,true,false);document.querySelector('.codeinput')?.focus();break;
 case 'restart':freshIds=new Set(ids);go(0,true);break;
 case 'wrongset':mode=1;ids=ids.filter(id=>rec(id)&&!rec(id).ok&&!freshIds.has(id));freshIds=new Set(ids);go(0,true);break
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-act]');if(b&&!b.disabled)act(b.dataset.act)});
document.addEventListener('keydown',e=>{
 if(d.open||e.isComposing||e.altKey||e.repeat)return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox();return}
 if(!ids.length||ended)return;
 const q=curr(),key=e.key;
 if(e.target.matches('textarea,input')){
  if(key==='Enter'&&(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey)){
   e.preventDefault();let next=[...document.querySelectorAll('input.codeinput')].find(n=>!n.value.trim()&&n!==e.target);
   if(next)next.focus();else act(q.t==='编'?'peek':'submit')
  }
  return
 }
 if(e.ctrlKey||e.metaKey)return;
 if(key==='ArrowLeft'||key==='ArrowRight'){
  if(e.target.closest('pre')&&e.target.scrollWidth>e.target.clientWidth)return;
  e.preventDefault();step(key==='ArrowLeft'?-1:1)
 }else if(/^[a-d1-4]$/i.test(key)){
  choose(/[1-4]/.test(key)?Number(key)-1:'ABCD'.indexOf(key.toUpperCase()))
 }else if(key==='Enter'&&!e.target.closest('button,summary')){
  e.preventDefault();act(currentResult()?'next':'读填'.includes(q.t)?'submit':'peek')
 }
});
window.addEventListener('hashchange',()=>{
 if(specialRoutes.includes(location.hash)||!location.hash){close();openRoute();window.scrollTo(0,0)}
});
openRoute();
