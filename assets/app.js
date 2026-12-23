'use strict';
const $=id=>document.getElementById(id);
const assets=Object.fromEntries(["figures/cf7ef19c081f.png","figures/f403b7ad5cdd.png","figures/410a0408750e.png","figures/35cf6d634e07.png","figures/e82e7ae24b2c.png","figures/b52f6428d60d.png","figures/e515fbe7cba7.png","figures/a0915afb180f.png","figures/ef2e8c613054.png","figures/ea1461abdb06.png","figures/60a7ab4149b1.png","figures/f623074adc05.png","figures/3108c0846651.png","figures/73cd8b83fd70.png","figures/d38f64680474.png","figures/92f6d29caff1.png","figures/671e92f2b46c.png","figures/460f43278acc.png","figures/d79042a78d3c.png","figures/01787ae92314.png","figures/1fd8f612593c.png","figures/159cc70b3558.png","figures/ac99e462b3d0.png","figures/35679397621d.png","figures/29435292bfb1.png","figures/effc4e13694d.png","figures/5e853f8eb362.png","figures/cef55c7d8690.png","figures/b5728029115d.png","figures/5ddb9e82a853.png","figures/a8c935e203f4.png","figures/3d3a12db8ffb.png","figures/19c0b02af8fe.png","figures/c955ae58fb20.png","figures/f75f7cbc84ad.png","figures/631aed80155c.png","figures/247cab12424a.png","figures/1b15214731a2.png","figures/36758d3a9f19.png","figures/9c6febdbae6c.png","figures/6499cd4ae9af.png","figures/cc7bebf82870.png","figures/f7783160a0e5.png","figures/09e4fbe6d529.png","figures/f1e71cefa79e.png","figures/d8a731c0ec6d.png","figures/e484fa8f1d52.png","figures/f85005212af8.png","figures/318f9c54a2ef.png","figures/031e14750617.png","figures/7877f3907aa1.png","figures/626b57e2e639.png","figures/5089bdabc7b0.png","figures/4bbc0f6d8816.png","figures/b58cc59e600c.png","figures/0814659cc8bc.png","figures/43ea4da9abca.png","figures/a38bbfff32cf.png","figures/988dee0ff2c4.png","figures/cb2c33a0c2bb.png","figures/ce977eb13928.png","figures/61e437e9dc8d.png","figures/6258cf2fb2ab.png","figures/3f7b196fff4d.png","figures/52d7e7db998d.png","figures/c638362d1e18.png","figures/11c5694eb9e8.png","figures/26a8680578ca.png","figures/6dfebc5d9e93.png","figures/082a89704afc.png","figures/a1fc86bc79b0.png","figures/b85097adfac8.png","figures/070b17c61dc4.png","figures/33a861e72ed8.png","figures/325770391deb.png","figures/c945749817dc.png","figures/1c40f689d676.png","figures/892902e92ed5.png","figures/a7c90f7beeb2.png","figures/e09e563e761f.png","figures/039a0bfd6bea.png","figures/753adbab8ecd.png","figures/f6ee8dfa448d.png","figures/f39ba2b4f789.png","figures/dbf3c611df61.png","figures/79499b03744d.png","figures/086c0ca65d49.png","figures/2998aa2997f3.png","figures/92dd0ee84ef0.png","figures/0ef7b9500526.png","figures/79ffab33c9d0.png","figures/e3837e698157.png","figures/5e6c68ff8cdc.png","figures/20d496c5d61f.png","figures/5c4c2dcee783.png","figures/38062c25e25a.png"].map(path=>[path,path]));
const {ch,qs,cov,migrate}=JSON.parse($('data').textContent), bank=new Map(qs.map(q=>[q.id,q]));
const chapters=ch.map((s,c)=>qs.filter(q=>q.c===c)), pos=new Map(chapters.flatMap(list=>list.map((q,n)=>[q.id,n+1])));
const cn='一 二 三 四 五 六 七 八 九 十 十一 十二 十三'.split(' '), types={选:'单选题',判:'判断题',填:'填空题',读:'程序阅读',编:'编程题'},orders=['顺序练习','随机练习','只练未做','订正与答疑'],KEY='csu_cpp_union_v1';
const dict={
 history:'M3 4v5h5M3 9a9 9 0 1 1 0 6M12 7v5l3 2',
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
const focusChapters=[0,1,2,3,5]; // New bank, zero-based.
const inFocus=q=>focusChapters.includes(q.c);
const focusQuestions=qs.filter(inFocus),focusSpecial=mainQuestions.filter(inFocus);
const focusLabel='只练 1、2、3、4、6 章';
function activeRegion(){
 if(state.focusOnly)return state.c===SPECIAL?focusSpecial:focusQuestions;
 return region(state.c);
}
function focused(){return mode===1?state.wrongFocus:mode===2?state.starFocus:state.focusOnly}
function region(c){
 if(c===PHOTO)return photoQuestions;
 if(c===SPECIAL)return state.newOnly?mainQuestions:specialQuestions;
 if(c===-1)return qs;
 if(c===-2)return qs.filter(q=>q.c<10);
 if(c===-3)return qs.filter(q=>q.c>=10);
 if(c===-4)return qs.filter(q=>q.exam).sort((a,b)=>bySource(a,b)||a.exam-b.exam);
 return chapters[c];
}
const chapterName=c=>c===PHOTO?'模拟原卷':c===SPECIAL?specialTitle:({'-1':'全部章节','-2':'新题库','-3':'旧库补充','-4':'模拟卷同题'}[c]||ch[c])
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
 const specialFocus=(state.c===SPECIAL?state:state.other)?.focusOnly;
 const entry=c=>{
  let list=c===SPECIAL&&specialFocus?focusSpecial:region(c),done=list.filter(q=>rec(q.id)).length;
  let name=c===SPECIAL?specialTitle:c<0?({'-1':'全部章节','-2':'只练新库','-3':'只练旧库补充','-4':'模拟卷同题'})[c]:'<b>'+num(c<10?c+1:c-9)+'</b>'+ch[c];
  return item('chapter:'+c,name,done+' / '+list.length,state.c===c&&(!state.focusOnly||c===SPECIAL))
 };
 const focus=item('focusBook',focusLabel,focusQuestions.filter(q=>rec(q.id)).length+' / '+focusQuestions.length,state.focusOnly&&state.c!==SPECIAL);
 open('章节目录',entry(-1)+entry(-2)+focus+entry(-3)+'<h3>专项题集'+(specialFocus?' · 重点五章':state.newOnly?' · 只刷新库':'')+'</h3>'+entry(SPECIAL)+'<h3>新库　·　'+region(-2).length+' 题</h3>'+ch.slice(0,10).map((_,i)=>entry(i)).join('')+'<h3>旧库补充　·　'+region(-3).length+' 题</h3>'+ch.slice(10).map((_,i)=>entry(i+10)).join(''));
}
const origin=q=>q.photo?'模拟原卷':q.c<10?'新库':'旧库补充';
function locationLine(q){
 const text=origin(q)+'　'+q.key;
 return '<div class="locator">'+btn('sources',esc(text)+(q.aliases.length?'　＋':''),'srcLink','title="查看题号与来源"')+(q.exam?btn('coverage','模拟卷 · '+examName(q),'examTag'):'')+'</div>'
}
function sources(){
 const q=curr();
 if(q.photo){open('题号与来源','<p>2026 秋模拟卷 · 第 '+q.photo+' 题</p><p>'+esc(cov[q.photo-1].title)+'</p>'+btn('mockPick:2','原卷重做','btn'));return}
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
 open('模拟卷对照','<p>2026 秋 · 48 张照片中有一张考试说明。判断第 1 题缺图，按 47 道统计。</p><h3>同题 29 / 47　·　61.7%</h3><p>新库 26 道，原网站 8 道，两边重合 5 道。同题允许微调措辞、选项排序或头文件写法。其余 6 道变式、10 道仅相关和 2 道未找到，均未计入同题。</p><p>选择 3 / 20　填空 9 / 9　判断 13 / 13　问答 4 / 4　编程 0 / 1</p><div class="row">'+btn('mockPick:2','原卷重做','btn red')+btn('chapter:-4','练习这 29 道','btn')+'<select id="compFilter" aria-label="筛选对照题"><option value="all">全部对照</option><option value="A">同题 · 29</option><option value="j">新库同题 · 26</option><option value="w">原网站同题 · 8</option><option value="B">变式 · 6</option><option value="missing">未直接覆盖 · 18</option><option value="weak">仅相关或未找到 · 12</option></select></div><p>点题名可展开照片文字与差异，点编号可进入对应练习。对照表按原卷顺序排列。</p>'+all);
 d.classList.add('report');
 $('compFilter').onchange=e=>{let v=e.target.value;document.querySelectorAll('.comparison').forEach(el=>{
  const k=el.dataset.kind;el.hidden=!(v==='all'||v===k||el.dataset[v]==='A'||v==='missing'&&'BR-'.includes(k)||v==='weak'&&'R-'.includes(k));
 })}
}

const allowedTypes=['',...Object.keys(types)];
const typeChoices=c=>c===SPECIAL?['',...specialTypes]:allowedTypes;
const base=()=>({version:1,union:1,wrongStars:1,newOnly:false,focusOnly:false,wrongFocus:false,starFocus:false,mock:null,mockHistory:[],marks:{},star:[],autoStars:[],c:0,t:'',order:0,at:{},size:1,session:null,draft:{}});
let state=base(),mode=0,ids=[],index=0,page=0,retry=false,feedback=null,ended=false,toastTimer,restore=null,freshIds=new Set();
// An answer may still be visible after its question has left the review list.
let removed=null;
// Random papers use the main bank. The separate photo paper preserves the source order.
const MOCK=3, MOCK_TIME=90*60*1000;
const mockParts=[
 {t:'选',name:'单选题',start:0,n:20,unit:1.5,total:30},
 {t:'填',name:'填空题',start:20,n:9,unit:2.5,total:30},
 {t:'判',name:'判断题',start:29,n:14,unit:1,total:14},
 {t:'读',name:'问答题',start:43,n:4,unit:4,total:16},
 {t:'编',name:'编程题',start:47,n:1,unit:10,total:10}
];
const mockPart=i=>mockParts.find(p=>p.start<=i&&i<p.start+p.n);
// Rebuild the photographed paper from the transcriptions in the comparison
// table. Keep its option order and its answers separate from the merged bank.
const originalChoices=[
 [1,'C','有穷性要求算法经过有限步就结束。','数据的存储方式会影响访问代价。','空间复杂度描述所占存储空间，指令条数不能直接代替它。','“有限个步骤之后终止”正是有穷性。','第三项已经给出正确定义。'],
 [2,'D','从 case 1 进入后顺序执行，直到第一个 break。','输出 1 后还没有 break。','在输出 2 之前已输出 1。','已经匹配 case 1，不会走到 default。','两次输出之间没有分隔符。照片中的 case2 等连写会成为普通标号，输入 1 时仍顺序执行到 break。'],
 [3,'A','循环一直读到字符串末尾，每个小写字母都转换为大写。','两个单词全部大写，逗号保持原样。','小写字母满足 if 条件，不能原样保留。','大写字母不变，程序也没有输出空格。','字符加上大写 A 与小写 a 的差值，转换方向是小写到大写。'],
 [3,'D','在同一组声明中，某个形参有默认实参后，后续普通形参也要有默认实参。','两个参数都有默认值，可以省略两个。','两个都没有默认值，调用时传入两个即可。','只为末尾的 y 设默认值符合规则。','x 已经给出默认值，后面的 y 却没有。这里按单独的函数原型判断。'],
 [6,'B','按原题意将 clsaa 读作 class 并补上类定义的分号。每创建一个对象输出一个 1。','只算了 b 的两个元素，漏掉 a。','a 创建一个，b[2] 创建两个，合计三个。','p 是指针数组，声明它不会额外构造一个对象。','p 的两个元素只保存地址，不会创建两个 MyClass 对象。'],
 [4,'A','按教材运行环境假定 strcpy 已声明。每行能装 6 个字符，包含末尾的空字符。','两行分别存放 zhang 和 san，输出时中间还插入了一个空格。','第二行也会被输出。','第一行未被第二次复制覆盖。','两个字符串都能放下。用标准 C++ 复现时要补上 <cstring> 并使用 int main()。'],
 [4,'A','本题讨论普通对象指针的直接初始化。','非零整数 5 不能隐式转换为普通对象指针。','整数字面量 0 是空指针常量。','NULL 可用作空指针常量。','取类型相容的对象地址即可初始化指针。'],
 [1,'A','本题采用常规控制台程序的运行环境，程序入口为 main。','如果只有一个普通函数且没有 main，程序就缺少入口。','数据类型和存储类别都是语言支持的基本机制。','预处理可用于宏、文件包含及条件编译。','C++ 同时支持结构化和面向对象的程序设计。'],
 [1,'D','标识符可含字母、数字和下划线，首字符不能是数字。','加号是运算符。','井号不能用在普通标识符中。','第一位是数字。','以字母开头，数字和末尾的下划线均合法。'],
 [2,'B','循环先判断 n>7，进入后先递减再输出。','第一次打印以前已经减了 1。','每轮开始为 10、9、8，输出依次为 9、8、7，每个数后有逗号。','初始的 10 不会被打印。','n 为 7 时条件已为假，不再进入循环。'],
 [4,'C','按命题意图取 j 为能使长度为正的整型常量表达式。原图没有给出 j 的定义。','两个长度分别为 40 和 20，均为正常量。','若 j 满足上述条件则合法。若它未声明或为运行期变量，本项也有问题，可在交卷后复核。','原图宏包含等号和分号，展开后成为 int m[= 20;]，语法错误。','省略长度时由四个初值推得长度为 4。'],
 [8,'D','虚继承的 virtual 在冒号后的基类列表中。','virtual 不放在派生类名之前。','class 前面不能这样放 virtual。','virtual 要放在基类名之前。','virtual public A 或 public virtual A 都可以。'],
 [7,'B','原图的题干写 --x/y，选项却均用一个减号。严格按前置自减应写 operator/(operator--(x),y)，四项均不完全正确。这里按两次非成员调用的命题意图暂取 B，可手动复核。','内部通过 x 调用成员函数，与友元函数形式不符。','两层都采用非成员调用，参数次序也正确。把内层改为 operator--(x) 才符合题干。','两层都写成了成员调用。','外层是成员调用，且把 y 放在了被除数位置。'],
 [4,'C','按题意辨认程序运行过程中可能出现的非法内存访问。','数组较短本身并不出错，关键看是否越过边界。','硬件条件描述过于笼统，并未指出具体的代码错误。','越界访问属于未定义行为，可能引发运行异常，也可能没有明显报错。','缺少必要声明通常会在编译阶段暴露。'],
 [4,'A','第一次输出 i 后，*q=i 把 j 也改成 8。随后 q 和 p 都指向 i。','四次解引用读到的依次都是 8。','最后的 p=q 没有让 p 指回原来值为 9 的变量。','第二次输出前 j 已被改写。','最后两次用的是同一个地址，读出的值相同。'],
 [3,'D','函数划分应让各模块职责清楚，减少对共享状态的依赖。','职责单一的函数便于单独测试和修改。','接口确定后不同函数可以分工实现。','通用函数能在多处调用。','滥用全局变量会增加隐式依赖，使不同模块互相影响。'],
 [8,'D','题目要找错误的描述。注意区分基类子对象中存在的成员和派生类可以直接访问的成员。','派生类可以继续被继承，除非声明为 final。','派生类的定义以已有基类为前提。','按题意使用 class 时默认私有继承，struct 则默认公有继承。','基类的私有数据也存在于基类子对象中，只是派生类不能直接访问。'],
 [6,'C','封装把数据和操作组织在一起，通过对外接口控制访问。','对象之间可以通过公开接口交互。','封装不限制信息只能单向传递。','外部调用接口即可，内部实现细节受到保护。','封装的作用之一正是防止任意干预内部状态。'],
 [1,'A','按题意作为函数内的普通变量名判断。','下划线可以开头，后面可以是数字。此类名字不宜用于全局命名空间。','波浪号不能用作普通标识符的一部分。','case 是保留关键字。','标识符不能以数字开头。'],
 [1,'B','浮点字面量的类型由后缀决定。','没有后缀，类型为 double。','f 或 F 后缀指定 float。','L 后缀指定 long double。','E2 表示十进制指数，未加类型后缀仍为 double。']
];
const originalProgram=[
 '#include <iostream>','using namespace std;','int main() {','    int n;','    cin >> n;',
 '    double a = 1, b = 1, s = 0;','    for (int i = 0; i < n; ++i) {',
 '        s += a / b;','        double next = a + b;','        a = b;','        b = next;',
 '    }','    cout << "s=" << s << endl;','    return 0;','}'
].join('\n');
const PHOTO=-6;
function photoQuestion(x){
 const n=x.n;
 if(n===30)return null;
 const t=mockPart(n-1).t;
 let c,a,why,notice='';
 if(t==='选'){
  const [chapter,letter,...notes]=originalChoices[n-1];c=chapter-1;a=[letter];why=notes;
  if(n===5)notice='原图有拼写和分号笔误，请按正常的类定义作答。';
  if(n===11)notice='按 j 是使数组长度为正的整型常量表达式作答。';
  if(n===13)notice='原图题干和选项的减号数量不一致。按两个友元函数的调用形式选择，交卷后可复核。';
 }else if(t==='编'){
  c=1;a=[originalProgram];notice='照片未包含工程模板。在作答区写出求和代码或完整程序即可。';
  why=['把首项 1 写成 1/1。每轮先累加 a/b，再把分子、分母更新为 b 和 a+b。用 double 做除法，避免整数相除丢掉小数。输入 5 和 10 时，默认六位有效数字分别得到 s=3.39167 和 s=6.47991。'];
 }else{
  const link=x.j.type==='A'?x.j:x.w;
  if(link.type!=='A')throw Error('缺少同题校验 '+n);
  const match=bank.get(link.target);
  c=n===36?0:match.c;a=match.a.slice();why=match.why.slice();
  if(n===45)a=a[0].split('\n');
 }
 let slot=0;
 const mark=s=>t==='填'?s.replace(/_{4,}/g,()=>'__'+(++slot)+'__'):s;
 const b=[mark(x.stem),x.code?[mark(x.code)]:null,mark(x.tail)].filter(Boolean);
 if(t==='填'&&slot!==a.length)throw Error('原卷空数不一致 '+n);
 if(notice)b.push(notice);
 return {id:800000+n,photo:n,key:'原卷 '+num(n),c,t,a,why,b,o:x.opts.map(s=>[s]),aliases:[],legacy:[]};
}
const photoSlots=cov.map(photoQuestion),photoQuestions=photoSlots.filter(Boolean);
for(const q of photoQuestions){bank.set(q.id,q);pos.set(q.id,q.photo)}
const reviewQuestions=[...qs,...photoQuestions];

const mockNames={standard:'常规模考',focus:'五章强化',original:'原卷重做'};
const mockKinds=Object.keys(mockNames);
const isOriginal=m=>m?.kind==='original';
const mockSize=m=>isOriginal(m)?47:48;
const mockMax=m=>isOriginal(m)?99:100;
const mockQuestion=(paper,i)=>bank.get(paper.ids[i]);
const mockFull=(paper,i)=>!paper.ids[i]?0:mockPart(i).unit*(mockPart(i).t==='填'?mockQuestion(paper,i).a.length:1);
const mockStarted=(paper,i)=>paper.v[i].some(x=>x.trim());
const mockDone=(paper,i)=>!!paper.ids[i]&&paper.v[i].every(x=>x.trim());
const mockSolved=(paper,i)=>!!paper.ids[i]&&paper.scores[i]===mockFull(paper,i);
const mockCount=paper=>paper.ids.filter((_,i)=>mockDone(paper,i)).length;
const mockRemaining=paper=>Math.max(0,Math.min(MOCK_TIME,paper.start+MOCK_TIME-Date.now()));
const mockTime=ms=>num(Math.floor(ms/60000))+':'+num(Math.floor(ms/1000)%60);
const mockDate=ms=>{const dt=new Date(ms);return (dt.getMonth()+1)+' 月 '+dt.getDate()+' 日　'+num(dt.getHours())+':'+num(dt.getMinutes())};
// The last paper keeps the original backup format. Earlier submissions are stored once.
const mockPapers=(s=state)=>s.mock?.end?[s.mock,...s.mockHistory]:s.mockHistory;
function loadPapers(out,obj){
 out.mock=cleanMock(obj.mock);
 const seen=new Set([out.mock?.start]);
 if(Array.isArray(obj.mockHistory))for(const raw of obj.mockHistory){
  const m=cleanMock(raw);
  if(!m?.end||seen.has(m.start))continue;
  seen.add(m.start);out.mockHistory.push(m)
 }
 if(!out.mock&&out.mockHistory.length)out.mock=out.mockHistory.shift()
}
// null follows the current paper, "history" lists submissions, a start time selects a saved paper.
let mockReview=-1,mockView=null;
const mockRoute=/^#mock(?:\/(?:(history)(?:\/(\d+)(?:\/(\d+))?)?|(standard|focus|original)))?$/;
const mockPaper=()=>mockView===null?state.mock:mockView==='history'?null:mockPapers().find(m=>m.start===mockView);
const mockKind=()=>mockKinds.includes(mockView)?mockView:mockPaper()?.kind||state.mock?.kind||'standard';
const mockHash=()=>mockKinds.includes(mockView)?'#mock/'+mockView:mockView===null?'#mock':'#mock/history'+(mockView==='history'?'':'/'+mockView+(mockReview>=0?'/'+(mockReview+1):''));
function mockOrdinal(m){
 const papers=mockPapers();
 return papers.length-papers.indexOf(m)
}
const mockRunning=()=>!!state.mock&&!state.mock.end;
const mockTaking=()=>mode===MOCK&&mockView===null&&mockRunning();
const mockFocus=focusChapters;
// Question 48 requires implementing an algorithm. Check the starter and solution
// as well as the prompt. This selection applies to new draws, never saved papers.
const mockAlgorithmKeys=new Set([
 // Sequences, series and iterative simulation
 '02-083','02-087','02-090','02-091','02-093','02-097','02-104','02-105','02-108',
 // Enumeration, divisibility and constrained integer solutions
 '02-082','02-088','02-089','02-094','02-098','02-100','02-101','02-102','02-103',
 // Digit operations, extrema and frequency counts
 '02-084','02-092','02-106','02-110','03-274'
]);
const mockPlan='前 47 题共 90 分。第 1、2、3、4、6 章出 35 题，合计 67.5 分（75%）。';
const mockFinalPlan='第 48 题单独计 10 分，从 '+mockAlgorithmKeys.size+' 道无需使用指针的算法题中抽取。';
const mockPhotoPlan='按 2026 秋模拟卷的照片还原，题号和选项顺序固定。第 30 题缺图，自动跳过，按 47 题、99 分计。';
const focusPlan='4 道程序阅读全部出自重点五章。其余章节只出 3 道概念单选、6 道文字填空、3 道判断。';
// Audited main-bank question numbers. No tracing, code completion or numeric blanks.
const outsideChoice=new Set([
 '05-006','05-008','05-009','05-012','05-015','05-017','05-021',
 '07-001','07-002','07-003','07-004','07-005','07-008','07-009','07-010','07-013','07-014','07-017','07-018',
 '08-001','08-002',
 '09-001','09-002','09-003','09-004','09-005','09-006','09-007','09-008','09-009','09-010','09-011','09-012','09-013','09-014','09-015','09-016','09-017',
 '10-003','10-004','10-005','10-006','10-007','10-008','10-009','10-013','10-014','10-015','10-016','10-017','10-018','10-021','10-025','10-026','10-027','10-029','10-032'
]);
const outsideText=new Set([
 '05-057','05-058','05-061','05-076','05-077','05-079',
 '07-027','07-030','07-032','07-033','07-034','07-035','07-036','07-037','07-038','07-039',
 '08-032','08-033','08-034','08-035','08-036','08-037','08-038','08-039','08-040','08-041','08-045','08-046','08-047','08-048','08-049','08-050','08-051','08-052','08-053',
 '09-025','09-026','09-027','09-028','09-029','09-031','09-032','09-033','09-034','09-035','09-036','09-042','09-043','09-044','09-045','09-046','09-047',
 '10-076','10-077','10-078','10-079','10-088','10-089','10-090','10-099','10-100'
]);
function outsideConcept(q){
 if(q.t==='选')return outsideChoice.has(q.key);
 if(q.t==='填')return outsideText.has(q.key);
 return q.t==='判'&&q.b.every(v=>typeof v==='string')&&!q.fig&&!/^10-(04[4-7]|06[89])$/.test(q.key)
}
function newPaper(kind,questions){
 return {kind,start:Date.now(),end:0,at:0,ids:questions.map(q=>q?.id??0),v:questions.map(q=>q?q.a.map(()=>''):[]),flag:questions.map(()=>false)}
}
function drawMock(previous=[],kind='standard'){
 if(kind==='original')return newPaper(kind,photoSlots);
 const used=new Set(previous),focused=kind==='focus';
 const pool=qs.filter(q=>q.c<10&&!used.has(q.id)&&(q.t!=='编'||mockAlgorithmKeys.has(q.key))&&
  (!focused||inFocus(q)||outsideConcept(q)));
 function mix(arr){
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  return arr
 }
 function take(t,focusCount,otherCount,blanks=1){
  const items=mix(pool.filter(q=>q.t===t&&q.a.length===blanks));
  const focus=items.filter(q=>mockFocus.includes(q.c)),other=items.filter(q=>!mockFocus.includes(q.c));
  if(focus.length<focusCount||other.length<otherCount)throw Error('题量不足');
  // Reserve one choice from each focus chapter, then fill the remaining slots at random.
  if(t==='选'){
   const first=new Set(mockFocus.map(c=>focus.find(q=>q.c===c)));
   if(first.has(undefined))throw Error('重点章节缺少单选题');
   return mix([...first,...focus.filter(q=>!first.has(q)).slice(0,focusCount-first.size),...other.slice(0,otherCount)])
  }
  return mix([...focus.slice(0,focusCount),...other.slice(0,otherCount)])
 }
 // Both random plans allocate exactly 67.5 of the first 90 points to the five chapters.
 // Standard: 17*1.5 + 10*2.5 + 9 + 2*4. Focus: 17*1.5 + 6*2.5 + 11 + 4*4.
 const picked=[...take('选',17,3),...mix([...take('填',focused?0:4,focused?6:2),...take('填',3,0,2)]),
  ...take('判',focused?11:9,focused?3:5),...take('读',focused?4:2,focused?0:2),...take('编',1,0)];
 return newPaper(kind,picked)
}
function cleanMock(m){
 if(!m)return null;
 const kind=m.kind??'standard';
 if(!mockKinds.includes(kind))return null;
 const photo=kind==='original';
 const valid=Array.isArray(m.ids)&&m.ids.length===48&&new Set(m.ids).size===48&&
   Array.isArray(m.v)&&m.v.length===48&&Array.isArray(m.flag)&&m.flag.length===48&&
   Number.isSafeInteger(m.at)&&m.at>=0&&m.at<48&&Number.isSafeInteger(m.start)&&m.start>0&&m.start<=8640000000000000-MOCK_TIME&&
   Number.isSafeInteger(m.end)&&(!m.end||(m.end>=m.start&&m.end<=m.start+MOCK_TIME))&&
   m.ids.every((id,i)=>{
    const q=bank.get(id),a=m.v[i];
    if(photo&&i===29)return id===0&&m.at!==i&&m.flag[i]===false&&Array.isArray(a)&&a.length===0;
    return q&&(photo?id===photoSlots[i].id:!q.photo&&q.c<10)&&q.t===mockPart(i).t&&typeof m.flag[i]==='boolean'&&Array.isArray(a)&&a.length===q.a.length&&a.every(s=>typeof s==='string')&&
     (q.t!=='选'||['','A','B','C','D'].includes(a[0]))&&(q.t!=='判'||['','正确','错误'].includes(a[0]))
   })&&m.v.slice(20,29).flat().length===12;
 if(!valid)return null;
 const {start,end,at,ids,v,flag}=m, out={kind,start,end,at,ids,v,flag};
 if(end){
  if(!Array.isArray(m.scores)||m.scores.length!==48||!m.scores.every((s,i)=>s===null?i===47&&mockStarted(m,i):Number.isFinite(s)&&s>=0&&s<=mockFull(m,i)&&Number.isInteger(i===47?s:s/mockPart(i).unit)))return null;
  out.scores=m.scores;
  out.manual=ids.map((_,i)=>m.manual?.[i]===true)
 }
 return out
}
function enterMock(view=null,question=-1){
 close();mode=MOCK;
 if(mockRunning()&&mockKinds.includes(view)){view=null;toast('已有试卷在计时，交卷后可换卷。')}
 mockView=view;
 if(typeof view==='number'&&!mockPaper())mockView='history';
 mockReview=mockPaper()?.end&&Number.isInteger(question)&&question>=0&&question<48&&mockPaper().ids[question]?question:-1;
 if(!expireMock())render();
 window.scrollTo(0,0)
}
function mockNew(){
 const prev=state.mock;
 if(prev&&!prev.end)return;
 const paper=drawMock(prev?.ids,mockKind());
 const seen=new Set(mockPapers().map(m=>m.start));
 while(seen.has(paper.start))paper.start++;
 if(prev)state.mockHistory.unshift(prev);
 state.mock=paper;
 mockView=null;mockReview=-1;save();render();window.scrollTo(0,0)
}
function mockRecord(paper,i,adjust=false){
 const id=paper.ids[i],v=paper.v[i],s=paper.scores[i],old=rec(id);
 if(!mockStarted(paper,i)||s===null)return;
 const ok=mockSolved(paper,i),self=paper.manual[i];
 if(adjust&&old?.paper===paper.start){
  const w=Math.max(0,old.w+Number(!ok)-Number(!old.ok));
  state.marks[id]={...old,ok,self,w,pending:!ok,wrong:ok?(w?old.wrong:[]):[...v]};
 }else if(!adjust||!old){
  state.marks[id]={v:[...v],ok,w:(old?.w||0)+Number(!ok),n:(old?.n||0)+1,self,wrong:ok?(old?.wrong||[]):[...v],pending:!ok,paper:paper.start};
 }else return;
 syncMistake(id,ok)
}
function mockAuto(q,v){
 if(q.t==='填')return q.a.map((a,i)=>v[i].trim()!==''&&automatic({...q,a:[a]},[v[i]]));
 return [automatic(q,v)]
}
function mockSubmit(timeout=false){
 const paper=state.mock;if(!paper||paper.end)return;
 const deadline=paper.start+MOCK_TIME;
 paper.end=timeout?deadline:Math.min(deadline,Math.max(paper.start,Date.now()));
 paper.manual=paper.ids.map(()=>false);
 paper.scores=paper.ids.map((id,i)=>{
  const q=bank.get(id);
  if(!mockStarted(paper,i))return 0;
  if(q.t==='编')return null;
  return mockAuto(q,paper.v[i]).filter(Boolean).length*mockPart(i).unit
 });
 paper.ids.forEach((_,i)=>mockRecord(paper,i));
 save();
 if(mode===MOCK&&mockView===null){mockReview=-1;close();render();window.scrollTo(0,0)}
 else{
  if(mode===MOCK)render();else refreshReview();
  toast('模考已到时，已自动交卷。进入模考可查看成绩。')
 }
}
function expireMock(){
 const m=state.mock;
 if(!m||m.end||mockRemaining(m)>0)return false;
 mockSubmit(true);return true
}
function mockTick(){
 const m=state.mock;
 if(!m||m.end||expireMock())return;
 const left=mockRemaining(m);
 for(const el of document.querySelectorAll('[data-mock-clock]')){
  const value=mockTime(1000*Math.ceil(left/1000));
  if(el.textContent!==value)el.textContent=value;
  el.classList.toggle('wrong',left<=300000)
 }
}
function mockGrade(i,s){
 const m=mockPaper();
 if(!m?.end||!mockStarted(m,i)||!Number.isFinite(s)||s<0||s>mockFull(m,i))return;
 if(!Number.isInteger(i===47?s:s/mockPart(i).unit))return;
 const wasPending=m.scores[i]===null;
 m.manual[i]=true;m.scores[i]=s;
 // A late correction must not replace a later practice answer or add another attempt.
 const last=rec(m.ids[i]);
 if(!last||last.paper===m.start||(m===state.mock&&wasPending))mockRecord(m,i,!wasPending);
 save();
 if(i===47){mockReview=-1;render();window.scrollTo(0,0)}
 else{render();$('mockGrade')?.scrollIntoView({block:'nearest'})}
 toast('已更新第 '+mockOrdinal(m)+' 次模考成绩')
}
function mockOpenSubmit(){
 const m=state.mock;if(!m||m.end)return;
 const missing=m.ids.map((_,i)=>i).filter(i=>m.ids[i]&&!mockDone(m,i));
 const flagged=m.flag.filter(Boolean).length;
 open('确认交卷','<p>已完成 '+mockCount(m)+' / '+mockSize(m)+' 题，标记 '+flagged+' 题。'+(missing.length?'未完成的题目还有 '+missing.length+' 道，未答部分按零分计算。':'所有题目均已填写。')+'</p>'+
 (missing.length?'<div class="grid examGrid">'+missing.map(i=>btn('mockGo:'+i,num(i+1),'cell')).join('')+'</div>':'')+
 '<p>交卷后不能修改作答。'+(isOriginal(m)?'第 30 题缺图，不计分。其余题目可复核，':'填空和程序阅读可以复核，')+'编程题对照参考实现自评。</p><div class="row">'+btn('close','继续检查','btn')+btn('mockSubmit','确认交卷','btn red')+'</div>')
}
function mockGoto(i,direction=1){
 const m=mockPaper();
 if(!m||i<0||i>=m.ids.length)return;
 if(!m.ids[i])i+=direction;
 if(!m.ids[i])return;
 if(m.end)mockReview=i;
 else{m.at=i;save()}
 render();window.scrollTo(0,0)
}
function mockInput(){
 const m=mockPaper();
 if(!m||m.end||expireMock())return;
 m.v[m.at]=values();save();mockRefreshSheet()
}
function mockChoose(j){
 const m=mockPaper();
 if(!m||m.end||expireMock())return;
 const t=mockPart(m.at).t;
 const picked=(t==='选'?['A','B','C','D']:t==='判'?['正确','错误']:[])[j];if(!picked)return;
 m.v[m.at]=[picked];save();
 document.querySelectorAll('.mockChoices button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===j)));
 mockRefreshSheet()
}
function mockKey(e){
 const m=mockPaper(),k=e.key;
 if(!m||(!m.end&&expireMock())||(m.end&&mockReview<0))return;
 const i=m.end?mockReview:m.at;
 if(e.target.matches('input,textarea,select')){
  if(k==='Enter'&&!m.end&&(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey)){
   e.preventDefault();
   const next=[...document.querySelectorAll('.codeinput')].find(el=>el!==e.target&&!el.value.trim());
   if(next)next.focus();else if(i<47)mockGoto(i+1);else mockOpenSubmit()
  }
  return
 }
 if(e.ctrlKey||e.metaKey||e.target.closest('pre'))return;
 if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();mockGoto(i+(k==='ArrowLeft'?-1:1),k==='ArrowLeft'?-1:1)}
 else if(!m.end&&/^[a-d1-4]$/i.test(k))mockChoose(/[1-4]/.test(k)?Number(k)-1:'ABCD'.indexOf(k.toUpperCase()))
 else if(k==='Enter'&&!e.target.closest('button,summary')){
  e.preventDefault();if(i<47)mockGoto(i+1);else if(m.end)act('mockReport');else mockOpenSubmit()
 }
}
function mockTable(m,kind){
 const photo=kind==='original';
 const rows=mockParts.map((p,k)=>{
  const count=photo&&p.t==='判'?13:p.n,total=photo&&p.t==='判'?13:p.total;
  const points=m?m.scores.slice(p.start,p.start+p.n).reduce((s,n)=>s+(n||0),0):0;
  const text=p.t==='读'?'问答题<span>程序阅读</span>':p.t==='编'&&!m?'编程题<span>'+(photo?'数列求和':'基础算法')+'</span>':p.name;
  const label=m?btn('mockGo:'+p.start,text+svg('right',14),'mockLink'):text;
  return '<tr><th scope="row"><em>'+cn[k]+'</em>'+label+'</th><td>'+count+'</td><td>'+
  (m?(p.t==='编'&&m.scores[47]===null?'<span class="accent">待自评</span>':points):(p.t==='填'?'每空 ':'每题 ')+p.unit)+'</td><td>'+total+'</td></tr>'
 }).join('');
 return '<table class="mockTable"><thead><tr><th>题型</th><th>题数</th><th>'+(m?'得分':'计分')+'</th><th>分值</th></tr></thead><tbody>'+rows+'</tbody><tfoot><tr><th>合计</th><td>'+(photo?47:48)+'</td><td>'+(m?mockTotal(m):'—')+'</td><td>'+(photo?99:100)+'</td></tr></tfoot></table>'
}
const mockTotal=m=>m.scores.reduce((s,n)=>s+(n||0),0);
function mockHistoryPage(){
 const papers=mockPapers(),count=papers.length;
 const graded=papers.filter(m=>m.scores[47]!==null);
 const percent=graded.some(isOriginal);
 const final=graded.map(m=>100*mockTotal(m)/mockMax(m)),unit=percent?'%':' 分';
 const avg=final.length?(final.reduce((a,b)=>a+b,0)/final.length).toFixed(1):'';
 document.title='模考历史记录 · C++ 习题集';
 $('hero').className='hero mockHero';
 $('hero').innerHTML='<div class="kicker">限时模考 · 历次试卷</div><h1>历史记录</h1><div class="mockMeta">共 '+count+' 次'+
  (final.length?'　·　最高 '+Number(Math.max(...final).toFixed(1))+unit+'　·　平均 '+avg+unit:'')+'</div>';
 const rows=papers.map((m,i)=>{
  const pending=m.scores[47]===null;
  const time=new Date(m.end);
  const stamp=time.getFullYear()+'.'+num(time.getMonth()+1)+'.'+num(time.getDate())+'　'+num(time.getHours())+':'+num(time.getMinutes());
  const detail=(m.end-m.start===MOCK_TIME?'到时交卷 90:00':'用时 '+mockTime(m.end-m.start))+'　·　已答 '+mockCount(m)+' / '+mockSize(m);
  return '<li>'+btn('mockOpen:'+m.start,
   '<span class="attemptNo">第 '+(count-i)+' 次<small>'+mockNames[m.kind]+'</small></span>'+
   '<span class="attemptWhen"><time datetime="'+time.toISOString()+'">'+stamp+'</time><small>'+detail+'</small></span>'+
   '<span class="attemptScore"><strong>'+mockTotal(m)+'</strong> / '+mockMax(m)+(pending?'<small>编程待自评</small>':'')+'</span>'+
   '<span class="attemptView"><span>回看试卷</span>'+svg('right',17)+'</span>','attempt')+'</li>'
 }).join('');
 const controls=mockRunning()?btn('mock','继续模考'+svg('next',16),'btn red'):
  count?btn('mock','最近成绩','btn')+btn('mockAgain','再考一套'+svg('next',16),'btn red'):btn('mockNew','开始模考'+svg('next',16),'btn red');
 $('body').innerHTML='<section class="historyPage"><div class="historyHead"><h2>历次试卷</h2><div>'+controls+'</div></div>'+
  (mockRunning()?'<p class="examFoot">本次模考还在计时，剩余 <time data-mock-clock>'+mockTime(mockRemaining(state.mock))+'</time>。交卷后会自动加入记录。</p>':'')+
  (count?'<ol class="attempts" reversed>'+rows+'</ol>':'<p class="historyEmpty">还没有交卷记录。交卷后，可以在这里回看成绩、原卷和逐题详解。</p>')+
  '<p class="examFoot">'+(final.length<count?'编程题待自评的试卷显示暂时得分，不计入最高分和平均分。<br>':'')+
  (percent?'原卷满分 99 分，平均和最高成绩按得分率计算。<br>':'')+'记录保存在当前浏览器中。换设备或清理浏览数据前，请在'+btn('settings','设置与备份','action')+'中导出记录。</p></section>'
}
function mockSheet(m){
 const review=!!m.end;
 const grid=m.ids.map((id,i)=>{
  if(!id)return '<button type="button" class="cell unavailable" title="第 30 题缺图，不计分" aria-label="第 30 题缺图，不计分" disabled>30</button>';
  const status=review?(m.scores[i]===null?'wait':!mockStarted(m,i)?'':mockSolved(m,i)?'ok':'bad'):(mockDone(m,i)?'done':mockStarted(m,i)?'some':'');
  const cur=(review?mockReview:m.at)===i;
  const label='第 '+(i+1)+' 题，'+({wait:'待自评',ok:'答对',bad:'有错',done:'已答',some:'未答完'}[status]||'未答')+(m.flag[i]?'，已标记':'');
  return btn('mockGo:'+i,num(i+1),'cell '+status+(cur?' curr':'')+(m.flag[i]?' star':''),'aria-label="'+label+'"'+(cur?' aria-current="step"':''))
 }).join('');
 const count=mockCount(m);
 return '<div class="sideHead row"><h2>答题卡</h2><span>已答 <b>'+count+'</b> / '+mockSize(m)+'</span></div><div class="track"><i style="width:'+count/mockSize(m)*100+'%"></i></div><div class="grid examGrid">'+grid+'</div>'+
 '<div class="legend">'+(review?'<span class="good"><i></i>答对</span><span class="bad"><i></i>有错</span>':'<span class="good"><i></i>已答</span><span class="some"><i></i>未答完</span>')+'<span><i></i>未答</span><span class="flagged"><i></i>标记</span></div>'+
 (isOriginal(m)?'<p class="examFoot">第 30 题缺图，已跳过。</p>':'')+
 (review?btn('mockReport','查看成绩','btn sheetBottom'):btn('mockCheck','检查并交卷','btn sheetBottom'))
}
function mockRefreshSheet(){
 const m=state.mock;
 if($('aside'))$('aside').innerHTML=mockSheet(m);
 if($('mockCount'))$('mockCount').textContent=mockCount(m)+' / '+mockSize(m);
}
function mockPicker(kind,report){
 if(mockRunning())return '';
 return '<div class="paperPicker" role="group" aria-label="选择试卷">'+
  mockKinds.map((k,i)=>btn('mockPick:'+i,mockNames[k],'paperOption','aria-pressed="'+(!report&&kind===k)+'"')).join('')+'</div>'
}
function mockInfo(kind){
 if(kind==='original')return '<p>'+mockPhotoPlan+'</p><p>参考答案按原题推导，可在交卷后复核。编程题按照片中的数列求和要求作答。</p>';
 return '<p>'+mockPlan+'</p><p>'+(kind==='focus'?focusPlan:'程序阅读从重点五章、其余五章各抽 2 题。')+'</p><p>'+mockFinalPlan+'</p>'
}
function mockCover(m){
 const report=!!m?.end,kind=mockKind(),photo=kind==='original',max=photo?99:100,size=photo?47:48;
 document.title=(report?'模考成绩':mockNames[kind])+' · C++ 习题集';
 $('hero').className='hero mockHero';
 const pendingCode=report&&m.scores[47]===null;
 const title=report?(pendingCode?'当前得分':'模考成绩')+' <span class="examScore">'+mockTotal(m)+'</span><small> / '+max+'</small>':'限时模考';
 const detail=report?(m.end-m.start>=MOCK_TIME?'到时交卷':'已交卷')+'　·　用时 '+mockTime(m.end-m.start)+'　·　已答 '+mockCount(m)+' / '+size:'90 分钟　·　'+size+' 题　·　满分 '+max+' 分';
 $('hero').innerHTML='<div class="kicker">'+mockNames[kind]+' · '+(photo?'2026 秋':'新题库')+'</div><h1>'+title+'</h1><div class="mockMeta">'+detail+'</div>';
 const historyLink=btn('mockHistory',svg('history',17)+(typeof mockView==='number'?'返回记录':'历史记录'),'historyLink');
 let right='';
 if(!report){
  right='<div class="reportHead"><h2>考前须知</h2>'+historyLink+'</div>'+mockInfo(kind)+
  '<p>编程题交卷后自评。刷新或暂离仍计时，90 分钟到时自动交卷。</p>'+
  btn('mockNew',photo?'开始原卷'+svg('next',17):'开始模考'+svg('next',17),'btn red mockPrimary');
 }else{
  const wrong=m.ids.map((_,i)=>i).filter(i=>mockStarted(m,i)&&m.scores[i]!==null&&!mockSolved(m,i));
  const missed=m.ids.findIndex((id,i)=>id&&!mockDone(m,i));
  const flagged=m.flag.indexOf(true);
  right='<div class="reportHead"><h2>试卷复盘</h2>'+historyLink+'</div><div class="mockDate">第 '+mockOrdinal(m)+' 次　·　'+mockDate(m.end)+'</div>'+
  (pendingCode?'<p>编程题待自评，暂未计入总分。</p>'+btn('mockGo:47','评阅编程题'+svg('next',16),'btn red mockPrimary'):'')+
  '<div class="reviewLinks">'+btn('mockGo:0','逐题看详解'+svg('right',15))+
  (wrong.length?btn('mockGo:'+wrong[0],'查看错题 · '+wrong.length+svg('right',15)):'')+
  (missed>=0?btn('mockGo:'+missed,'未完成 · '+(size-mockCount(m))+svg('right',15)):'')+
  (flagged>=0?btn('mockGo:'+flagged,'已标记 · '+m.flag.filter(Boolean).length+svg('right',15)):'')+
  '</div><p>答错自动收藏并记入错题本。未作答的题计零分，不记入错题本。</p>'+
  (mockRunning()?btn('mock','继续模考'+svg('next',16),'btn mockPrimary red'):btn('mockAgain',(photo?'再做原卷':'再考一套')+svg('next',16),'btn mockPrimary'+(pendingCode?'':' red')));
 }
 $('body').innerHTML=mockPicker(kind,report)+'<div class="layout mockCover"><article><h2>'+(report?'分项成绩':'试卷结构')+'</h2>'+mockTable(report?m:null,kind)+
 '<p class="examFoot">'+(report?(photo?'第 30 题缺图，不计分。点击题型可逐题复核。':'点击题型可逐题复核。填空和程序阅读支持改判。'):(photo?'原卷保留原题号和题面笔误。':'从新库抽题，题目不重复。')+'填空共 12 空，每空 2.5 分。')+'</p></article><aside>'+right+'</aside></div>'
}
function mockReviewBox(m,i,q){
 const full=mockFull(m,i),s=m.scores[i];
 const desc=s===null?'待自评':!mockStarted(m,i)?'未作答':mockSolved(m,i)?'回答正确':s>0?'部分得分':'回答错误';
 const control=q.photo||q.t==='填'||q.t==='读'||q.t==='编';
 const choices='选判'.includes(q.t);
 const picked=choices&&mockStarted(m,i)?'<span>你的作答　'+esc(m.v[i][0])+'</span>':'';
 const intro='<div class="resultBand"><b class="'+(s===null?'accent':mockSolved(m,i)?'right':'wrong')+'">'+desc+'</b><span>'+(s===null?'—':s)+' / '+full+' 分</span>'+picked+'</div>';
 let body=choices?choice(q,{v:m.v[i]}):'<h3 class="ownTitle">你的作答</h3>'+
  (q.t==='编'&&mockStarted(m,i)?codeblock(m.v[i][0]):'<div class="answerText ownAnswer">'+m.v[i].map((v,k)=>(q.a.length>1?num(k+1)+'　':'')+esc(v||'未填')).join('\n')+'</div>');
 if(q.t==='填'&&q.a.length>1&&!m.manual[i]){
  body+='<div class="blankResult">'+mockAuto(q,m.v[i]).map((ok,k)=>'<span class="'+(ok?'right':'wrong')+'">第 '+(k+1)+' 空 '+(ok?'✓':'×')+'</span>').join('')+'</div>'
 }
 body+=intro+answer(q,{v:m.v[i],ok:mockSolved(m,i),exam:true});
 if(control&&mockStarted(m,i)){
  const program=q.t==='编',step=program?1:mockPart(i).unit;
  const bounds=Array.from({length:full/step+1},(_,k)=>'<option value="'+k*step+'"'+(s===k*step?' selected':'')+'>'+k*step+' 分</option>').join('');
  const prompt=program?'编程自评':'复核得分';
  body+='<div id="mockGrade"><label for="examPoints">'+prompt+'</label><select id="examPoints">'+(s===null?'<option value="" selected disabled>选择分数</option>':'')+bounds+'</select>'+btn('mockGrade','确认分数','btn')+'<small>'+(program?'请对照参考实现评估正确性，满分 10 分。':'等价写法可调整得分。')+'</small></div>'
 }
 return body
}
function mockRender(){
 if(mockView==='history'){mockHistoryPage();return}
 const m=mockPaper(),taking=mockTaking();
 if(!m||(!taking&&mockReview<0)){mockCover(m);return}
 const i=taking?m.at:mockReview,q=mockQuestion(m,i),part=mockPart(i),object='选判'.includes(q.t),marked=m.flag[i];
 const qsTitle=part.t==='读'?'问答 · 程序阅读':part.name;
 document.title=(taking?'限时模考':'试卷复盘')+' · '+(isOriginal(m)?'原卷第 '+(i+1)+' 题':(i+1)+' / 48')+' · C++ 习题集';
 if(taking){
  if(mockRemaining(m)<=0){mockSubmit(true);return}
  $('examBar').innerHTML=btn('mockLeave','暂离','quiet')+'<span class="timeLabel">剩余时间</span><time data-mock-clock role="timer" aria-label="剩余时间"></time>'+btn('mockCheck','交卷','btn red');
  mockTick()
 }
 $('hero').className='hero mockCondensed';
 const caption=taking?mockNames[m.kind]+(isOriginal(m)?' · 2026 秋':' · 新题库'):btn('mockHistory',svg('left',14)+'历史记录','backHistory')+' · 第 '+mockOrdinal(m)+' 次';
 $('hero').innerHTML='<div class="kicker">'+caption+'</div><h1>'+cn[mockParts.indexOf(part)]+'、'+qsTitle+'</h1>'+
  '<div class="mockSections">'+mockParts.map((p,k)=>btn('mockGo:'+p.start,({选:'单选',填:'填空',判:'判断',读:'问答',编:'编程'})[p.t],p===part?'here':'',p===part?'aria-current="true"':'')).join('')+'</div>';
 const actions=taking?btn('mockFlag',svg('book',16,marked)+(marked?'已标记':'标记'),marked?'flagOn':'','aria-pressed="'+marked+'"'):btn('mockReport','成绩单','action');
 const stem='<div class="stem">'+blocks(q.b)+figBody(q)+'</div>';
 const top='<div class="qtop"><div class="num">'+(isOriginal(m)?'<span class="type">原卷</span><strong>'+num(i+1)+'</strong>':'<strong>'+num(i+1)+'</strong><em>/</em>48')+'<i class="pipe"></i><span class="type">'+mockFull(m,i)+' 分</span></div><div class="row">'+actions+btn('mockSheet',svg('card',16)+'答题卡','mobile')+'</div></div>';
 let content='';
 if(taking){
  if(object){
   content='<div class="options mockChoices">'+(q.t==='判'?['正确','错误']:['A','B','C','D']).map((v,j)=>btn('mockChoose:'+j,'<span class="letter">'+String.fromCharCode(65+j)+'</span><div class="optText">'+(q.t==='判'?v:blocks(q.o[j],true))+'</div>','option','aria-pressed="'+(m.v[i][0]===v)+'"')).join('')+'</div>'
  }else content=textInput(q,null,m.v[i]);
 }else content=mockReviewBox(m,i,q);
 const prev=isOriginal(m)&&i===30?28:i-1;
 const last=i===47,hasMore=last&&!taking?'mockReport':last?'mockCheck':'mockGo:'+(i+1);
 const nextWrong=!taking?m.ids.findIndex((_,j)=>j>i&&mockStarted(m,j)&&m.scores[j]!==null&&!mockSolved(m,j)):-1;
 const mid=taking?'<span class="examProgress" id="mockCount">'+mockCount(m)+' / '+mockSize(m)+'</span>':nextWrong>=0?btn('mockGo:'+nextWrong,'下一错题','quiet'):'';
 const nav='<div class="navRow">'+btn('mockGo:'+prev,svg('prev',16)+'上一题','btn',i?'':'disabled')+mid+btn(hasMore,(last?taking?'交卷':'成绩单':'下一题')+svg('next',16),'btn red')+'</div>';
 $('body').innerHTML='<div class="layout mockLayout"><article>'+top+(taking?'':'<div class="locator">'+esc(q.key)+'　'+esc(ch[q.c])+(marked?'　·　已标记':'')+'</div>')+stem+content+nav+
 (taking?'<div class="keytips">'+(object?'<span><kbd>A</kbd>–<kbd>'+(q.t==='判'?'B':'D')+'</kbd> 选择或改答</span>':'')+'<span><kbd>←</kbd><kbd>→</kbd> 切题</span><span>本机自动保存</span></div>':'')+'</article><aside id="aside">'+mockSheet(m)+'</aside></div>'
}
function mockAct(a,k){
 if(a==='mock'){enterMock();return}
 if(a==='mockPick'&&mockKinds[k]){enterMock(mockKinds[k]);return}
 if(mode!==MOCK||expireMock())return;
 const m=mockPaper();
 switch(a){
  case 'mockHistory':enterMock('history');break;
  case 'mockOpen':enterMock(k);break;
  case 'mockNew':mockNew();break;
  case 'mockAgain':{
   const kind=mockKind();
   open(mockNames[kind],mockInfo(kind)+'<p>限时 90 分钟。已交卷的成绩和答卷保留在历史记录中。</p><div class="row">'+btn('close','取消','btn')+btn('mockNew','开始新试卷','btn red')+'</div>');break
  }
  case 'mockGo':mockGoto(k);break;
  case 'mockSheet':open('题目导航',mockSheet(m));break;
  case 'mockChoose':mockChoose(k);break;
  case 'mockFlag':m.flag[m.at]=!m.flag[m.at];save();render();break;
  case 'mockLeave':open('暂离模考','<p>作答已保存在当前浏览器。暂离后倒计时继续，回到「模考」即可接着答题。时间到后自动交卷。</p><div class="row">'+btn('close','继续答题','btn')+(state.mockHistory.length?btn('mockHistory','历史记录','btn'):'')+btn('mockExit','暂离模考','btn red')+'</div>');break;
  case 'mockExit':mode=0;start(state.at[state.c],true);window.scrollTo(0,0);break;
  case 'mockCheck':mockOpenSubmit();break;
  case 'mockSubmit':mockSubmit();break;
  case 'mockReport':mockReview=-1;render();window.scrollTo(0,0);break;
  case 'mockGrade':{const val=$('examPoints').value;if(!val)return toast('请先选择分数');mockGrade(mockReview,Number(val));break}
 }
}

// Each book keeps its own position and filters. Marks, drafts and stars share the same question IDs.
function readView(obj){
 const c=Number.isInteger(obj.c)&&obj.c>=PHOTO&&obj.c<ch.length?obj.c:0;
 const t=typeChoices(c).includes(obj.t)?obj.t:'';
 const order=Number.isInteger(obj.order)&&orders[obj.order]?obj.order:0;
 const s=obj.session;
 let session=null;
 if(Array.isArray(s?.ids)&&s.ids.length<=qs.length&&s.ids.every(id=>bank.has(id))){
  session={ids:s.ids,index:Number.isInteger(s.index)?s.index:0,fresh:Array.isArray(s.fresh)?s.fresh.filter(id=>bank.has(id)):[]};
 }
 return {c,t,order,session,focusOnly:obj.focusOnly===true};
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
const bookRoutes=['#special','#special-new','#special-focus','#focus'];
function syncRoute(){
 const hash=mode===MOCK?mockHash():state.c===SPECIAL?(state.focusOnly?'#special-focus':state.newOnly?'#special-new':'#special'):state.focusOnly?'#focus':'';
 if(location.hash!==hash&&(!location.hash||mockRoute.test(location.hash)||bookRoutes.includes(location.hash))){
  try{history.replaceState(null,'',location.href.split('#')[0]+hash)}catch{}
 }
}
function openRoute(){
 const route=location.hash.match(mockRoute);
 if(route){enterMock(route[2]?Number(route[2]):route[1]||route[4]||null,Number(route[3])-1);return}
 if(bookRoutes.includes(location.hash)){
  bookView(location.hash!=='#focus');
  const focus=location.hash.endsWith('focus'),only=location.hash==='#special-new';
  if(state.focusOnly!==focus||(!focus&&state.newOnly!==only)){
   state.focusOnly=focus;
   if(!focus)state.newOnly=only;
   state.t='';state.order=0;state.session=null;
  }
 }else if(!location.hash&&location.protocol!=='file:')bookView(false);
 mode=0;start(state.at[state.c],true);
}
function toggleNewOnly(){
 if(mode||state.c!==SPECIAL)return;
 const current=ids[index];
 state.newOnly=!(state.newOnly||state.focusOnly);
 state.focusOnly=false;
 start(current);
}
function toggleFocus(){
 if(mode===MOCK)return;
 const key=mode===1?'wrongFocus':mode===2?'starFocus':'focusOnly';
 state[key]=!state[key];
 const returnToBook=!mode&&!state.focusOnly;
 start(returnToBook?state.at[state.c]:currentId());
}
function sane(obj){
 obj=migrateOld(obj);
 if(!obj||obj.version!==1||!obj.marks||!Array.isArray(obj.star))throw Error();
 const out=base();loadPapers(out,obj);out.star=[...new Set(obj.star.filter(id=>bank.has(id)))];
 // Older bookmarks have no provenance. Treat them as manual to avoid losing them.
 if(Array.isArray(obj.autoStars))out.autoStars=out.star.filter(id=>obj.autoStars.includes(id));
 out.newOnly=obj.newOnly===true;
 out.wrongFocus=obj.wrongFocus===true;out.starFocus=obj.starFocus===true;
 for(const q of reviewQuestions){
  let id=q.id,m=obj.marks[id];
  if(m){
   if(![true,false].includes(m.ok)||!Array.isArray(m.v)||m.v.some(x=>typeof x!=='string')||!Number.isSafeInteger(m.w)||m.w<0||!Number.isSafeInteger(m.n)||m.n<1)throw Error();
   out.marks[id]={paper:Number.isSafeInteger(m.paper)?m.paper:undefined,ok:m.ok,v:m.v,w:m.w,n:m.n,pending:!!m.pending,wrong:Array.isArray(m.wrong)?m.wrong.map(String):[],self:!!m.self,carried:!!(m.carried||q.revised&&!m.self&&automatic(q,m.v)!==m.ok)};
  }
  if(!obj.wrongStars&&m?.pending&&!out.star.includes(id)){out.star.push(id);out.autoStars.push(id)}
  if(Array.isArray(obj.draft?.[id]))out.draft[id]=obj.draft[id].map(String);
 }
 Object.assign(out,readView(obj));
 if(obj.other&&typeof obj.other==='object'){
  const other=readView(obj.other);
  if((out.c===SPECIAL)!==(other.c===SPECIAL))out.other=other;
 }
 if([.9,1,1.14,1.28].includes(obj.size))out.size=obj.size;
 for(let i=PHOTO;i<ch.length;i++)if(bank.has(obj.at?.[i]))out.at[i]=obj.at[i];
 return out;
}
try{const raw=localStorage.getItem(KEY)||localStorage.getItem('csu_cpp_workbook_01');if(raw)state=sane(JSON.parse(raw))}catch(e){$('notice').hidden=false}
function save(){
 if(mode===0){state.session={ids,index,fresh:[...freshIds]};if(!state.focusOnly&&ids[index])state.at[state.c]=ids[index]}
 try{localStorage.setItem(KEY,JSON.stringify(state))}catch{$('notice').hidden=false}
}
const rec=id=>state.marks[id],pending=id=>!!rec(id)?.pending,star=id=>state.star.includes(id);
const currentId=()=>removed??ids[index],curr=()=>bank.get(currentId());
const inReview=id=>mode===1?pending(id):star(id);
const pool=()=>mode===0?activeRegion().filter(q=>(!state.t||q.t===state.t)&&(state.order!==2||!rec(q.id))&&(state.order!==3||q.old||q.diff||q.edited)):reviewQuestions.filter(q=>(!focused()||inFocus(q))&&inReview(q.id));
function shuffle(arr){for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}arr.sort((a,b)=>bySource(bank.get(a),bank.get(b)))}
function start(prefer,restoreSession=false,redo=false){
 syncRoute();
 ids=pool().map(q=>q.id);
 if(state.order===1&&!mode)shuffle(ids);
 freshIds=new Set(mode===1 || !mode&&state.order===1 || redo ?ids:[]);
 if(restoreSession&&!mode&&state.session?.ids.length){
  let s=state.session;
  const valid=new Set(activeRegion().map(q=>q.id));if(s.ids.every(id=>{let q=bank.get(id);return valid.has(id)&&(!state.t||q.t===state.t)&&(state.order!==3||q.old||q.diff||q.edited)})){
   ids=s.ids;prefer=ids[s.index];freshIds=new Set(s.fresh||[]);
  }
 }
 let n=ids.indexOf(prefer);
 go(n<0?0:n,redo||mode===1,false);
}
function go(n,fresh=false,scroll=true){
 if(n<0||n>=ids.length&&ids.length)return;
 removed=null;index=n;page=Math.floor(n/25);ended=false;feedback=null;if(fresh&&ids[n])freshIds.add(ids[n]);retry=freshIds.has(ids[n]);save();render();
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
 mode=0;if(c!==SPECIAL)state.focusOnly=false;state.c=c;state.t='';state.order=0;start(state.at[c]);window.scrollTo(0,0);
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
 const tabs=[[0,'刷题'],[SPECIAL,'专项<span>题集</span>'],[MOCK,'模考'],[1,'错题本<sup></sup>'],[2,'收藏夹']];
 if(!$('nav').children.length){
 $('nav').innerHTML=tabs.map(([i,label])=>btn(i===SPECIAL?'special':i===MOCK?'mock':'mode:'+i,label,active===i?'on':'',
  (active===i?'aria-current="page" ':'')+(i===SPECIAL?'aria-label="专项题集" title="'+specialTitle+'"':''))).join('');
 $('tools').innerHTML=btn('search',svg('search',20)+'<span>搜题</span>','','aria-label="搜索题库" title="搜索题库 (⌘K)"')+'<i></i>'+icon('settings','gear','设置与备份','',21);
 $('closer').innerHTML=svg('close');
 }
 const taking=mockTaking();
 document.body.classList.toggle('sitting',!!taking);
 $('examBar').hidden=!taking;
 $('mainGlass').hidden=!!taking;
 if(!taking)$('examBar').innerHTML='';
 document.body.classList.toggle('reviewing',mode===MOCK&&!!mockPaper()?.end&&mockReview>=0);
 for(const [i,button] of Array.from($('nav').children).entries()){
  const current=tabs[i][0]===active;
  button.classList.toggle('on',current);
  if(current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  if(tabs[i][0]===MOCK){
   const openPaper=!!state.mock&&!state.mock.end;
   button.classList.toggle('running',openPaper);
   button.title=openPaper?'继续模考，倒计时仍在进行':'新库限时模考'
  }
 }
 const counter=$('nav').querySelector('sup');counter.textContent=w||'';counter.hidden=!w;
}
function heading(){
 const special=!mode&&state.c===SPECIAL,on=focused(),c=state.c;
 let h=mode===1?'错题本':mode===2?'收藏夹':on&&!special?'重点五章':chapterName(c);
 let kicker=mode?'复习手记':c<0?({'-1':'新库在前 · 旧库补充在后','-2':'主库 · 十章','-3':'旧库独有 · 十三章','-4':'2026 秋 · 新库优先','-6':'2026 秋 · 原卷复习'})[c]:c<10?'新库 · 第'+cn[c]+'章':'旧库补充 · 第'+cn[c-10]+'章';
 if(special)kicker='专项题集 · 新库 '+mainCount+(state.newOnly?' 题':' · 旧库补充 '+(specialQuestions.length-mainCount));
 if(on&&!mode)kicker=(special?'专项 · 重点五章':'新题库')+' · '+activeRegion().length+' 题';
 const pipe='<i class="pipe"></i>';
 const scope=(action,label,checked,hint)=>btn(action,label,'scopeToggle','role="checkbox" aria-checked="'+checked+'" title="'+hint+'"');
 const toggles=(special?scope('newOnly','只刷新库',state.newOnly||on,'只练新库的 '+mainCount+' 道专项题')+pipe:'')+
  scope('focusOnly',focusLabel,on,'仅限新题库第 1、2、3、4、6 章');
 const tools=mode?'<span class="muted">'+(mode===1?'待复习 ':'已收藏 ')+ids.length+' 题</span>'+pipe+
  btn('shuffle',svg('shuffle',17)+'乱序重练')+(mode===1?pipe+btn('history','历史错题'):''):
  btn('order',svg(state.order===1?'shuffle':'list',17)+orders[state.order]+svg('down',14))+pipe+
  btn('type',(types[state.t]||'全部题型')+svg('down',14))+pipe+btn('coverage','原卷对照','examLink')+pipe+'<a class="speedLink" href="speed/" aria-label="程序题速背" title="新题库 60 道程序阅读与填空"><span>程序题</span>速背</a>';
 $('hero').className='hero practiceHero'+(h.length>=6?' long':'')+(special?' special':'');
 $('hero').innerHTML='<div class="kicker">'+kicker+'</div><h1>'+(mode?h:btn('chapter',h+svg('down',21),'','title="切换章节" aria-label="'+h+'，切换章节"'))+
  '</h1><div class="practiceTools"><div class="filters">'+tools+'</div><div class="scopeBar">'+toggles+'</div></div>';
}
function palettePage(){return Math.floor(Math.max(0,Math.min(index,ids.length-1))/25)}
function palette(){
 if(!ids.length)return '<div class="sideHead row"><h2>答题卡</h2></div><p class="muted">'+(mode===1?'本组错题已清空':'本组暂无收藏')+'</p>';
 let correct=0,wrong=0;
 for(let id of ids){let m=rec(id);if(m&&!freshIds.has(id))m.ok?correct++:wrong++}
 const done=correct+wrong,total=ids.length,from=page*25;
 return '<div class="sideHead row"><h2>答题卡</h2><span>已答 <b>'+done+'</b> / '+total+'</span></div><div class="track"><i style="width:'+100*done/total+'%"></i></div><div class="grid">'+
 ids.slice(from,from+25).map((id,i)=>{
 const curr=removed===null&&i+from===index&&!ended,m=freshIds.has(id)?null:rec(id);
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
function currentResult(){return feedback||(retry?null:rec(currentId()))}
function choice(q,res){
 let choices=q.t==='判'?['正确','错误']:['A','B','C','D'];
 return '<div class="options">'+choices.map((v,i)=>{
 let status=res?(v===q.a[0]?'yes':v===res.v[0]?'no':''):'';
 let label=q.t==='判'?v:blocks(q.o[i],true);
 return btn('choose:'+i,'<span class="letter">'+String.fromCharCode(i+65)+'</span><div class="optText">'+label+'</div>'+(status?'<span class="check">'+svg(status==='yes'?'ok':'close',22)+'</span>':''),'option '+status,res?'disabled':'')
 }).join('')+'</div>';
}
function textInput(q,res,draft=state.draft[q.id]){
 let vals=res?.v||draft||[],dis=res?' disabled':'';
 return '<div class="textAnswer">'+(q.t==='填'||q.photo===45?q.a.map((a,i)=>'<label><span>'+num(i+1)+'</span><input type="text" class="codeinput" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="第 '+(i+1)+' 空" placeholder="填写答案" value="'+esc(vals[i]||'')+'"'+dis+'></label>').join(''):'<textarea class="codeinput" autocapitalize="off" spellcheck="false" aria-label="作答区" rows="'+(q.t==='编'?10:3)+'" placeholder="'+(q.t==='读'?'写出程序运行结果':'在这里写下你的 C++ 代码，或在本地 IDE 中练习')+'"'+dis+'>'+esc(vals[0]||'')+'</textarea>')+'</div>'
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
 const reviewing=mode===MOCK&&mockPaper()?.end&&mockReview>=0;
 const q=reviewing?mockQuestion(mockPaper(),mockReview):curr();if(q?.t!=='编'||(!reviewing&&!currentResult()))return;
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
 let result=res.exam?'参考与详解':peek?'查看答案':res.ok?'回答正确':'回答错误',tone=peek||res.exam?'':res.ok?'right':'wrong';
 let a='<div id="answer" class="feedback" role="status"><div class="row"><h3 class="'+tone+'">'+(peek||res.exam?'':svg(res.ok?'ok':'close'))+result+'</h3>'+
 (objective?'<span>'+(q.photo?'参考答案':q.revised?'订正答案':q.c<10?'主库答案':'参考答案')+'　<b class="right">'+esc(q.a[0])+'</b></span>':'<span class="muted">'+(q.t==='编'?'参考实现':'参考答案')+'</span>')+'</div>';
 if(q.t==='编'){
  a+=explanation(q,res)+'<div class="row impl"><span>C++17</span>'+btn('copyProgram','复制代码','action')+'</div>'+codeblock(q.a[0]);
  if(q.ansfig)a+='<details class="original"><summary>对照原题参考图（可能有误）</summary>'+picture(q.ansfig,'原题参考图')+'</details>';
 }else if(!objective)a+='<div class="answerText">'+q.a.map((s,i)=>(q.a.length>1?num(i+1)+'　':'')+inline(s)).join('\n')+'</div>';
 if(res.carried)a+='<p class="reason">保留上次作答的历史判定。重新作答时按当前参考答案判分。</p>';
 if(q.diff&&!q.revised&&!q.edited)a+='<p class="source accent">两库答案或表述有差异，按新库判分。</p>';
 if(q.e&&q.t!=='编'&&!q.revised)a+='<details class="original"><summary>原题库备注</summary><p class="reason">'+inline(q.e)+'</p></details>';
 if(q.edited)a+='<div class="source">已校订题面</div>';
 if(q.old)a+='<div class="source"><span class="accent">已订正</span>　原答案　'+esc(q.old)+'</div>';
 if(res.exam)return a+'</div>'+(q.t==='编'?'':explanation(q,res));
 if(!peek){
  if(res.ok&&rec(q.id)?.wrong?.some(Boolean)){
   a+='<details class="oldAnswer"><summary>上次错答</summary><div class="answerText">'+esc(rec(q.id).wrong.join('　'))+'</div></details>';
  }
  if(!res.ok&&rec(q.id)?.pending)a+='<span class="muted">已记入错题本'+(star(q.id)?'，已收藏':'')+'</span>　';
  if(!rec(q.id)?.pending&&rec(q.id)?.w>0)a+='<span class="muted">已移出错题本，可在历史错题中回看</span>　';
  if(!objective||q.c<10||res.carried||q.revised)a+=btn('override',res.ok?'改判为错':'改判为对','action');
 }else{
  a+='<div class="judge">'+btn('fail','记入错题本','btn')+(!objective?btn('pass','我答对了','btn right'):'')+'</div>';
 }
 return a+'</div>'+(q.t==='编'?'':explanation(q,res))
}
function navRow(q,res){
 const text=!('选判'.includes(q.t)),submit=text&&!res&&q.t!=='编';
 let next=submit?'提交答案':q.t==='编'&&!res?'对照答案':removed!==null?(ids.length?'继续复习':'完成复习'):index===ids.length-1?'完成练习':'下一题';
 let middle=res?btn('retry',svg('retry',17)+'重新作答','quiet'):q.t==='编'?btn('skip','跳过本题','quiet'):btn('peek',svg('eye',18)+'查看答案','quiet');
 return '<div class="navRow">'+btn('prev',svg('prev',18)+'上一题','btn',index===0?'disabled':'')+middle+btn(submit?'submit':q.t==='编'&&!res?'peek':'next',next+svg('next',18),'btn red')+'</div>';
}
function render(){
 if(mode===MOCK){
  if(typeof mockView==='number'&&!mockPaper()){mockView='history';mockReview=-1}
  syncRoute()
 }
 document.documentElement.style.setProperty('--fs',state.size);
 navigation();
 if(mode===MOCK){mockRender();return}
 heading();
 if(ended||(!ids.length&&removed===null)){empty();return}
 let q=curr(),res=currentResult(),sel='选判'.includes(q.t),m=rec(q.id);
 const position=removed===null?'<strong>'+num(index+1)+'</strong><em>/</em>'+ids.length:'<span class="reviewLeft" role="status">剩余 '+ids.length+' 题</span>';
 document.title=(!mode&&state.c===SPECIAL?'专项题集':chapterName(q.c))+' · '+(removed===null?(index+1)+' / '+ids.length:'剩余 '+ids.length+' 题')+' · C++ 习题集';
 const suffix=mode||state.focusOnly||state.c<0?'<span>'+ch[q.c]+'　'+num(pos.get(q.id))+'</span>':'';
 let extra=(!sel&&!res&&q.t!=='编'?btn('skip','跳过本题','action'):'')+suffix+(m?.w?'<span>累计答错 '+m.w+' 次</span>':'')+((m?.w)?btn('pending',pending(q.id)?'标为已掌握':'放回错题本','action'):'');
 if(mode===2&&!m?.w)extra=suffix;
 const label='单选题 判断题'.includes(types[q.t])?'<span><kbd>A</kbd>–<kbd>'+(q.t==='判'?'B':'D')+'</kbd> 选择</span>':'';
 $('body').innerHTML='<div class="layout"><article><div class="qtop"><div class="num">'+position+'<i class="pipe"></i><span class="type">'+types[q.t]+'</span></div><div class="row">'+btn('star',svg('book',18,star(q.id))+'<span>'+(star(q.id)?'已收藏':'收藏')+'</span>','mark'+(star(q.id)?' bookmarked':''),'aria-label="收藏题目" aria-pressed="'+star(q.id)+'"')+btn('palette',svg('card',17)+'答题卡','mobile')+'</div></div>'+locationLine(q)+'<div class="stem">'+blocks(q.b)+figBody(q)+'</div>'+(sel?choice(q,res):textInput(q,res))+answer(q,res)+navRow(q,res)+'<div id="extra">'+extra+'</div><div class="keytips">'+label+'<span><kbd>←</kbd><kbd>→</kbd> 切题</span><span><kbd>Enter</kbd> '+(res?'下一题':sel||q.t==='编'?'查看答案':q.t==='读'?'配合 ⌘ / Ctrl 提交':'提交')+'</span></div></article><aside id="aside">'+palette()+'</aside></div>'
}
function empty(){
 const misses=ids.filter(id=>!rec(id)||freshIds.has(id)),correct=ids.filter(id=>rec(id)?.ok&&!freshIds.has(id)),bad=ids.filter(id=>rec(id)&&!rec(id).ok&&!freshIds.has(id));
 const filtered=mode&&focused()&&!ids.length;
 const title=ended?'本组练习结束':filtered?(mode===1?'五章内暂无待复习的错题':'五章内暂无收藏'):mode===1?'暂无待复习的错题':mode===2?'还没有收藏题目':'本组暂无题目';
 let info=ended?'答对 '+correct.length+' 题，答错 '+bad.length+' 题，未答 '+misses.length+' 题。':mode===1?'答错的题会自动收录在这里。复习答对后，可以在历史错题中找到它。':mode===2?'答错时会自动收藏，也可以点击题目右上角的书签手动收藏。':'试试其他题型或练习顺序。';
 if(filtered)info='取消五章筛选可以查看其他章节。';
 document.title=title+' · C++ 习题集';
 let a=ended&&misses.length?btn('jump:'+ids.indexOf(misses[0]),'回到未答题','btn'):'';
 if(ended&&bad.some(pending))a+=btn('wrongset','重练本组错题','btn');
 if(ended)a+=btn('restart','再练一次','btn');
 if(mode===1)a+=btn('history','历史错题','btn');
 if(!mode&&state.focusOnly)a+=btn('focusOnly','取消五章筛选','btn red');
 else if(!mode&&ended&&state.c>=0&&state.c<ch.length-1)a+=btn('chapter:'+(state.c+1),state.c===9?'进入旧库补充':'下一章','btn red');
 else if(state.c===SPECIAL)a+=btn(mode?'special':'chapter:'+SPECIAL,mode?'返回专项题集':'回到题集','btn red');
 else a+=btn(mode?'mode:0':'chapter:'+state.c,mode?'返回刷题':'回到本章','btn red');
 $('body').innerHTML='<section class="empty"><h2>'+title+'</h2><p>'+info+'</p>'+a+'</section>';
}
function values(){return Array.from(document.querySelectorAll('.codeinput'),node=>node.value)}
function syncMistake(id,ok){
 if(!ok){
  if(!star(id)){state.star.push(id);state.autoStars.push(id)}
 }else if(state.autoStars.includes(id)){
  state.star=state.star.filter(x=>x!==id);
  state.autoStars=state.autoStars.filter(x=>x!==id);
 }
}
// Keep the explanation on screen without leaving a stale cell in the navigation.
function updateReview(){
 if(mode!==1&&mode!==2)return;
 const id=currentId();
 if(removed===null&&!inReview(id)){
  removed=id;ids.splice(index,1);freshIds.delete(id);
 }else if(removed!==null&&inReview(id)){
  ids.splice(index,0,id);removed=null;
 }
 page=palettePage();
}
// A second tab or a timed submission can also change the active review list.
function refreshReview(){
 if(mode!==1&&mode!==2){navigation();return}
 const id=currentId(),valid=new Set(pool().map(q=>q.id));
 const next=ids.filter(x=>valid.delete(x));
 if(removed!==null&&valid.delete(removed)){next.splice(Math.min(index,next.length),0,removed);removed=null}
 if(mode===1)for(const x of valid)freshIds.add(x);
 next.push(...valid);
 if(next.length===ids.length&&next.every((x,i)=>x===ids[i])){navigation();return}
 const before=ids.slice(0,index);
 ids=next;freshIds=new Set(ids.filter(x=>freshIds.has(x)));
 if(ids.includes(id))index=ids.indexOf(id);
 else{
  index=before.filter(inReview).length;
  if(removed===null){
   if(index>=ids.length)index=0;
   feedback=null;retry=freshIds.has(ids[index]);
  }
 }
 ended=false;page=palettePage();render();
 if(d.open&&$('dlgtitle').textContent==='题目导航')$('panel').innerHTML=palette()
}
function commit(ok,v,self=false,old=rec(currentId())){
 const id=currentId();
 syncMistake(id,ok);
 state.marks[id]={v,ok,n:(old?.n||0)+1,w:(old?.w||0)+(ok?0:1),pending:!ok,wrong:ok?(old?.wrong||[]):v,self};
 delete state.draft[id];freshIds.delete(id);feedback={...rec(id),previous:old||null};retry=false;updateReview();save();render();reveal()
}
function reveal(){
 let el=$('answer');if(!el)return;
 let a=el.getBoundingClientRect(),b=document.querySelector('.navRow').getBoundingClientRect();
 const top=document.querySelector('header').offsetHeight+12;
 if(a.top<top||b.bottom>innerHeight-10){
  window.scrollBy(0,a.top<top?a.top-top:Math.min(a.top-top,b.bottom-innerHeight+26))
 }
}
function override(){
 const r=currentResult(),id=currentId();
 if(!r||r.peek)return;
 if(feedback&&'previous' in feedback){commit(!r.ok,r.v,true,feedback.previous);return}
 const m=rec(id);m.ok=!m.ok;m.pending=!m.ok;m.self=true;
 syncMistake(id,m.ok);
 m.w=Math.max(0,m.w+(m.ok?-1:1));if(!m.ok)m.wrong=[...m.v];else if(m.w===0)m.wrong=[];
 feedback=null;updateReview();save();render()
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
 if(q.photo===45)return q.a.every((a,i)=>v[i]?.replace(/\s/g,'')===a);
 if(q.photo===46)return v[0]?.replace(/\s/g,'')==='k=30';
 const fill=q.t==='填';
 return q.a.every((a,i)=>{
  if(!v[i])return false;
  const alternatives=fill||q.key==='04-266'?(a==='| 或 按位或'?['|','按位或','或']:a.split(/\s*或\s*/).filter(Boolean)):[a];
  if(q.photo===26)alternatives.push(...(i?['return n*n*n+f(n-1)']:['1==n','n<=1']));
  if(q.photo===27)alternatives.push('std::hex');
  if(q.photo===28&&i===1)alternatives.push('Person::B','m.B');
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
 if(removed!==null){
  if(n<0&&index===0)return;
  const to=n<0?index-1:index<ids.length?index:0;
  go(to,mode===1);return
 }
 let next=index+n;
 if(next===ids.length){ended=true;render();window.scrollTo(0,0)}
 else if(next>=0)go(next,mode===1&&pending(ids[next]))
}
function target(id){
 const q=bank.get(id);if(!q)return;
 if(!mode&&(state.c===SPECIAL||state.focusOnly)&&activeRegion().includes(q)){
  if(ids.includes(id))go(ids.indexOf(id));else{state.t='';state.order=0;start(id)}
  window.scrollTo(0,0);return
 }
 bookView(false);
 mode=0;state.focusOnly=false;state.c=q.photo?PHOTO:q.c;state.t='';state.order=0;start(id);window.scrollTo(0,0)
}
function searchBox(history=false){
 open(history?'历史错题':'搜索题库','<div class="searchbar"><input type="search" id="query" placeholder="输入题号、题干、代码或章节名" autocomplete="off" aria-label="搜索关键词"></div><div class="results" id="results"></div>');
 const list=history?reviewQuestions.filter(q=>rec(q.id)?.w).sort((a,b)=>rec(b.id).w-rec(a.id).w):qs;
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
 open('设置与备份','<h3>题目字号</h3><div class="row">'+[.9,1,1.14,1.28].map((s,i)=>btn('size:'+s,['稍小','标准','大号','特大'][i],'btn'+(state.size===s?' chosen':''))).join('')+'</div><h3>学习记录</h3><p>全书已答 '+qs.filter(q=>rec(q.id)).length+' / '+qs.length+' 题，已收藏 '+state.star.length+' 题，模考已交卷 '+mockPapers().length+' 次。备份包含历次模考成绩和完整作答。进度、错题和收藏只保存在当前浏览器中。换设备或从离线版迁移时，请先在原版本导出记录，再在这里恢复备份。</p><div class="row">'+btn('export','导出记录','btn')+btn('import','恢复备份','btn')+'</div><h3>练习方式</h3><p>日常练习中，选择题和判断题点击即判。随机模考只抽新库，原卷重做按照片顺序出题。交卷后统一评阅。填空、程序阅读按文本比对，等价写法可自行改判。编程练习对照参考实现自评，不执行代码。查看答案不会算作答错。答错会同时记入错题本和收藏夹。答对后会移出待复习名单，并取消这次错答产生的自动收藏。手动收藏和旧版已有收藏会保留。历史错题可随时回看。</p><p>按 A–D 或 1–4 选择，方向键切题，Enter 查看答案或进入下一题。多行作答时按 ⌘ / Ctrl + Enter 提交。</p><h3>合并与来源</h3><p>新库优先。主库来自《题库记录.json》，1,354 条合并为 1,306 道，分 10 章。旧网站仅在后面补入 763 道，共 2,069 道。相同题目沿用新库选项顺序。已订正的题目按修订答案判分，原答案在题后列出。题号旁的 ＋ 可查看合并前编号，搜索支持原编号。</p><p>兼容原网站和合并版导出的练习备份。恢复时会替换当前浏览器内的练习记录。主库的部分答案与原网站存在差异，题后有说明，也可以手动改判。提交或查看答案后可读详解，点击详解标题可收起。编程题可复制参考代码，原图保留作对照。</p><div class="row">'+btn('corrections','订正与答疑','btn')+btn('coverage','模拟卷对照','btn')+'</div><p class="note">西文优先使用 Palatino，中文使用思源宋体子集，代码使用 Menlo 等等宽字体。</p>')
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
  open('确认恢复','<p>备份中有 '+Object.keys(restore.marks).length+' 条答题记录、'+restore.star.length+' 道收藏题、'+mockPapers(restore).length+' 份已交卷的模考试卷。恢复会替换当前浏览器里的练习记录、模考进度和全部历史记录。</p><div class="row">'+btn('export','先导出现有记录','btn')+btn('restore','确认恢复','btn red')+'</div>')
 }catch{restore=null;open('无法读取备份','<p>请选择本习题集导出的 JSON 文件。现有记录没有变化。</p>'+btn('settings','返回设置','btn'))}
});
document.addEventListener('input',e=>{if(e.target.matches('.codeinput')){if(mode===MOCK){mockInput();return}state.draft[currentId()]=values();save()}});
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}});
function act(cmd){
 const [a,arg]=cmd.split(':'),k=Number(arg);
 if(d.open&&!['page','size','export','import','more','settings'].includes(a))close();
 if(a.startsWith('mock')){mockAct(a,k);return}
 switch(a){
 case 'mode':switchMode(k);break;
 case 'special':if(!mode&&state.c===SPECIAL&&!ended)act('type');else showBook(true);break;
 case 'newOnly':toggleNewOnly();break;
 case 'focusOnly':toggleFocus();break;
 case 'focusBook':bookView(false);mode=0;state.focusOnly=true;state.t='';state.order=0;start();window.scrollTo(0,0);break;
 case 'settings':settings();break;
 case 'sources':sources();break;
 case 'zoom':zoom(arg);break;
 case 'coverage':coverage();break;
 case 'size':state.size=k;save();render();settings();break;
 case 'export':exportData();break;
 case 'import':$('upload').click();break;
 case 'restore':if(restore){state=restore;mode=0;start(null,true);expireMock();restore=null;toast('备份已恢复')}break;
 case 'corrections':bookView(false);mode=0;state.focusOnly=false;state.c=-1;state.t='';selectOrder(3);break;
 case 'search':case 'history':searchBox(a==='history');break;
 case 'target':target(k);break;
 case 'chapter':
  if(arg!==undefined){pickChapter(k);break}
  directory();break;
 case 'type':
  if(arg!==undefined){selectType(arg);break}
  {let list=activeRegion();
  open(state.focusOnly?'重点五章 · 选择题型':state.c===SPECIAL?(state.newOnly?'专项题集 · 只刷新库':'专项题集'):'选择题型',typeChoices(state.c).map(t=>{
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
 case 'palette':page=palettePage();open('题目导航',palette());break;
 case 'star':{
  const id=currentId(),was=star(id);
  state.autoStars=state.autoStars.filter(x=>x!==id);
  state.star=was?state.star.filter(x=>x!==id):[...state.star,id];
  updateReview();save();
  if(mode===2&&was){step(1);return}
  render();break
 }
 case 'pending':{
  const id=currentId(),m=rec(id);if(!m)return;
  m.pending=!m.pending;syncMistake(id,!m.pending);updateReview();save();
  if(removed!==null&&!m.pending)step(1);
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
 case 'retry':
  delete state.draft[currentId()];
  if(removed===null)go(index,true,false);
  else{retry=true;feedback=null;save();render()}
  document.querySelector('.codeinput')?.focus();break;
 case 'restart':freshIds=new Set(ids);go(0,true);break;
 case 'wrongset':mode=1;state.wrongFocus=state.focusOnly;ids=ids.filter(id=>pending(id)&&!freshIds.has(id));freshIds=new Set(ids);go(0,true);break
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('button[data-act]');if(b&&!b.disabled)act(b.dataset.act)});
document.addEventListener('keydown',e=>{
 if(d.open||e.isComposing||e.altKey||e.repeat)return;
 if(mockTaking()){mockKey(e);return}
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchBox();return}
 if(mode===MOCK){mockKey(e);return}
 if((!ids.length&&removed===null)||ended)return;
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
 if(mockRoute.test(location.hash)||bookRoutes.includes(location.hash)||!location.hash){close();openRoute();window.scrollTo(0,0)}
});
openRoute();
// Keep a paper opened in another tab from being replaced by stale practice data.
window.addEventListener('storage',e=>{
 if(e.key!==KEY||!e.newValue)return;
 try{
  const next=sane(JSON.parse(e.newValue)),before=state.mock;
  const reviewChanged=JSON.stringify(state.star)!==JSON.stringify(next.star)||JSON.stringify(state.marks)!==JSON.stringify(next.marks);
  if(!next.mock&&!before&&!reviewChanged){state.autoStars=next.autoStars;return}
  const newPaper=before?.start!==next.mock?.start||before?.end!==next.mock?.end;
  const changed=mockView===null?JSON.stringify(before)!==JSON.stringify(next.mock):
   newPaper||JSON.stringify(state.mockHistory)!==JSON.stringify(next.mockHistory)||
   (next.mock?.end&&JSON.stringify(before)!==JSON.stringify(next.mock));
  state.mock=next.mock;state.mockHistory=next.mockHistory;state.marks=next.marks;state.star=next.star;state.autoStars=next.autoStars;
  if(mode===MOCK&&changed){
   if(mockRunning()&&mockKinds.includes(mockView))mockView=null;
   if(mockView===null&&newPaper)mockReview=-1;
   close();render()
  }else if(mode!==MOCK&&reviewChanged)refreshReview()
 }catch{}
});
mockTick();
setInterval(mockTick,1000);
window.addEventListener('pageshow',mockTick);
document.addEventListener('visibilitychange',mockTick);

;/* Optical surfaces and interaction. No remote shaders, image assets or libraries. */
(() => {
  'use strict';
  const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const root=document.documentElement;
  const fine=matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const ease='cubic-bezier(.19,.83,.24,1)';
  const start=(el,keys,ms=420,wait=0)=>{
    if(!el||motion.matches||!el.animate)return;
    return el.animate(keys,{duration:ms,easing:ease,delay:wait,fill:'backwards'});
  };

  // Encode a rounded glass edge as a normal map. The interior has no distortion.
  // Only the narrow navigation and playback surfaces need a live backdrop sample.
  const ns='http://www.w3.org/2000/svg';
  function lensStrip(el,id){
    if(!window.SVGFEDisplacementMapElement||!window.ResizeObserver||
       !CSS.supports('backdrop-filter','url("#x") blur(4px)')||!window.chrome)return;
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('width',0);svg.setAttribute('height',0);
    svg.style.cssText='position:absolute;pointer-events:none;overflow:hidden';
    svg.setAttribute('aria-hidden','true');
    svg.innerHTML='<defs><filter id="bend-'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'+
      '<feImage result="normal" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="normal" scale="28" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
    document.body.append(svg);
    const texture=svg.querySelector('feImage');
    const c=document.createElement('canvas'),ctx=c.getContext('2d');
    if(!ctx)return;
    function rebuild(){
      const w=el.offsetWidth,h=el.offsetHeight;
      if(w<2||h<2||w===c.width&&h===c.height)return;
      c.width=w;c.height=h;
      const data=ctx.createImageData(w,h), r=h*.5;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const u=x+.5,v=y+.5;
        const nx=u-Math.min(w-r,Math.max(r,u)),ny=v-r;
        const len=Math.hypot(nx,ny)||1;
        const a=Math.max(0,Math.min(1,(len-.5*r)/(.5*r)));
        const amount=(a*a*(3-2*a))*108/len;
        const n=(x+y*w)*4;
        data.data[n]=128-nx*amount;data.data[n+1]=128-ny*amount;
        data.data[n+2]=128;data.data[n+3]=255;
      }
      ctx.putImageData(data,0,0);
      texture.setAttribute('href',c.toDataURL());
      el.style.setProperty('--rays','url("#bend-'+id+'")');
    }
    new ResizeObserver(rebuild).observe(el);
  }
  all('.navigation,.instrument,.readerbar nav.liquid').forEach(lensStrip);
  // Follow the light source smoothly. Drawing stops when the reflection settles.
  all('.liquid,.drop').forEach(el=>{
    let x=.26,y=.04,tx=x,ty=y,frame=0;
    function render(){
      frame=0;x+=.22*(tx-x);y+=.22*(ty-y);
      el.style.setProperty('--mx',(x*100).toFixed(2)+'%');
      el.style.setProperty('--my',(y*100).toFixed(2)+'%');
      if(Math.abs(x-tx)+Math.abs(y-ty)>.002&&!motion.matches)frame=requestAnimationFrame(render);
    }
    function track(u,v){
      tx=u;ty=v;
      if(!frame&&!motion.matches)frame=requestAnimationFrame(render);
    }
    el.addEventListener('pointermove',e=>{
      if(!fine.matches||motion.matches)return;
      const box=el.getBoundingClientRect();
      track((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
    });
    el.addEventListener('pointerleave',()=>track(.26,.04));
  });

  // A critically damped translation with a softer, coupled width response.
  // The selection stretches during travel and retains its velocity on reversal.
  function tracker(group){
    const shade=document.createElement('i');
    shade.className='meniscus';shade.setAttribute('aria-hidden','true');
    group.prepend(shade);
    const links=group.matches('.resources,.social'), toggle=group.matches('.order');
    const reader=true;
    let cursor=null,focus=null,active=null,frame=0,last=0,showing=false;
    const state=[0,0,0,0],delta=[0,0,0,0],goal=[0,0,0,0];
    function paint(){
      const [x,y,w,h]=state;
      const stretch=motion.matches?0:Math.min(Math.abs(delta[0])/2100,.18);
      shade.style.width=Math.max(1,w)+'px';shade.style.height=Math.max(1,h)+'px';
      shade.style.transform='translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0) scale('+(1+stretch)+','+(1-.43*stretch)+')';
    }
    function advance(now){
      const elapsed=Math.max(.001,((now-last)||16.67)/1000);
      const dt=Math.min(.031,elapsed);
      last=now;frame=0;
      let drift=0;
      for(let i=0;i<4;i++){
        const d=goal[i]-state[i];
        if(reader){
          // Use the elapsed time even when glass compositing skips frames.
          // Exact critically damped motion keeps velocity through reversals.
          const rate=i<2?26:30,decay=Math.exp(-rate*elapsed);
          const travel=(delta[i]-rate*d)*elapsed;
          state[i]=goal[i]+(travel-d)*decay;
          delta[i]=(delta[i]-rate*travel)*decay;
        }else{
          const k=i<2?355:452,b=i<2?29:31;
          delta[i]+=(k*d-b*delta[i])*dt;
          state[i]+=delta[i]*dt;
        }
        drift+=Math.abs(d)+Math.abs(delta[i])*.05;
      }
      paint();
      if(drift>.09&&!motion.matches)frame=requestAnimationFrame(advance);
      else {state.splice(0,4,...goal);delta.fill(0);paint()}
    }
    function update(snap=false){
      const next=toggle?group.querySelector('[aria-pressed=true]'):
        cursor||focus||group.querySelector('[aria-current]');
      if(!next||!next.getClientRects().length){
        shade.style.opacity='0';showing=false;shade.removeAttribute('data-on');active=null;return;
      }
      const base=group.getBoundingClientRect(), b=next.getBoundingClientRect();
      const pad=links?Math.min(10,innerWidth*.024):0;
      goal[0]=b.left+b.width*.5-base.left;goal[1]=b.top+b.height*.5-base.top;
      goal[2]=b.width+pad*2;goal[3]=b.height+(links?2:0);
      if(snap||!showing||motion.matches){
        delta.fill(0);state.splice(0,4,...goal);
        if(!motion.matches&&!reader){state[2]*=.78;state[3]*=.86}
        paint();
      }
      active=next;showing=true;
      shade.style.opacity='1';shade.dataset.on=next.id||next.hash||'';
      if(!snap&&!motion.matches&&!frame){last=performance.now();frame=requestAnimationFrame(advance)}
    }
    group.querySelectorAll('a,button').forEach(el=>{
      el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){cursor=el;update()}});
      el.addEventListener('pointerdown',()=>{cursor=el;update()});
      el.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){cursor=null;update()}});
      el.addEventListener('focus',()=>{if(el.matches(':focus-visible')){if(reader)cursor=null;focus=el;update()}});
      el.addEventListener('blur',()=>{focus=null;update()});
    });
    group.addEventListener('pointerleave',()=>{cursor=null;update()});
    group.addEventListener('pointercancel',()=>{cursor=null;update()});
    if(!links){
      new MutationObserver(changes=>{
        if(changes.some(c=>c.oldValue!==c.target.getAttribute(c.attributeName)))update();
      }).observe(group,{attributes:true,attributeOldValue:true,attributeFilter:['aria-current','aria-pressed'],subtree:true});
    }
    // Reflow is not a selection change. Re-align before paint, including history restores.
    const align=()=>update(reader);
    if('ResizeObserver'in window)new ResizeObserver(()=>{if(active||!links)align()}).observe(group);
    document.fonts.ready.then(align);
    window.addEventListener('resize',align,{passive:true});
    if(reader)window.addEventListener('pageshow',e=>{
      if(e.persisted){cursor=null;focus=group.querySelector('a:focus-visible');align()}
    });
    align();
  }
  all('.navigation').forEach(tracker);
})();

;// The rose unravels locally under the pointer. Sample the actual petal colours
// once, then only paint while the field is moving or returning to rest.
(() => {
  const rose=document.querySelector('.quantum-rose');
  if(!rose)return;
  const image=rose.querySelector('img');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const canvas=document.createElement('canvas');
  const width=400,height=356;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  canvas.hidden=true;
  rose.append(canvas);
  let dust,frame=0,previous=0,field=0,x=0,y=0,tx=0,ty=0,active=false;
  function sample(){
    const source=document.createElement('canvas');
    source.width=width;
    source.height=height;
    const read=source.getContext('2d');
    read.drawImage(image,0,0,width,height);
    let pixels;
    try{pixels=read.getImageData(0,0,width,height).data}
    catch{return []} // Local file policies may prevent pixel access.
    const points=[],count=rose.clientWidth>240?18500:5600;
    for(let i=0;i<count;i++){
      const u=Math.random()*width,v=Math.random()*height;
      const j=4*(Math.floor(v)*width+Math.floor(u));
      if(pixels[j+3]<Math.random()*255)continue;
      const size=Math.random();
      points.push({u,v,color:`rgb(${pixels[j]} ${pixels[j+1]} ${pixels[j+2]})`,
        size:(.4+1.45*size)*(count>5600?1:1.7),drift:Math.random()-.5,lift:Math.random()});
    }
    return points;
  }
  function paint(time){
    frame=0;
    const dt=Math.max(1,Math.min(48,time-previous));
    previous=time;
    const follow=1-Math.exp(-dt/90);
    x+=(tx-x)*follow;
    y+=(ty-y)*follow;
    field+=((active?1:0)-field)*(1-Math.exp(-dt/(active?175:250)));
    if(field<.005&&!active){reset();return}
    const radius=133*Math.sqrt(field);
    ctx.clearRect(0,0,width,height);
    ctx.drawImage(image,0,0,width,height);
    const mask=ctx.createRadialGradient(x,y,0,x,y,radius);
    mask.addColorStop(0,`rgba(0,0,0,${.93*field})`);
    mask.addColorStop(.48,`rgba(0,0,0,${.71*field})`);
    mask.addColorStop(1,'transparent');
    ctx.globalCompositeOperation='destination-out';
    ctx.fillStyle=mask;
    ctx.fillRect(0,0,width,height);
    ctx.globalCompositeOperation='source-over';
    for(const p of dust){
      const dx=p.u-x,dy=p.v-y,d=Math.sqrt(dx*dx+dy*dy);
      if(d>=radius)continue;
      const f=(1-d/radius)*field;
      const push=f*(12+65*p.lift)/(d+8);
      const u=p.u+push*dx+f*(22+p.drift*126);
      const v=p.v+push*dy-f*(14+54*p.lift+24*p.drift);
      const fade=Math.min(u,v,width-u,height-v)/30;
      if(fade<=0)continue;
      ctx.globalAlpha=Math.min(.93,f*2.1,fade);
      ctx.fillStyle=p.color;
      ctx.fillRect(u,v,p.size,p.size);
    }
    ctx.globalAlpha=1;
    canvas.hidden=false;
    if(!active||field<.999||Math.abs(tx-x)+Math.abs(ty-y)>.15)frame=requestAnimationFrame(paint);
  }
  let tap;
  function reset(){
    clearTimeout(tap);
    cancelAnimationFrame(frame);
    canvas.hidden=true;
    frame=field=0;
    active=false;
  }
  function observe(event){
    if(reduced.matches||!image.naturalWidth)return;
    if(event.pointerType==='touch'&&rose.closest('a'))return;
    clearTimeout(tap);
    const r=rose.getBoundingClientRect();
    tx=(event.clientX-r.left)*width/r.width;
    ty=(event.clientY-r.top)*height/r.height;
    if(!dust)dust=sample();
    if(!dust.length)return;
    if(canvas.hidden){
      x=tx;y=ty;
      const ratio=Math.min(2.25,r.width*devicePixelRatio/width);
      canvas.width=Math.round(width*ratio);
      canvas.height=Math.round(height*ratio);
      ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
    }
    active=true;
    if(!frame){previous=performance.now();frame=requestAnimationFrame(paint)}
  }
  function release(event){
    if(event?.pointerType==='touch'&&active){
      clearTimeout(tap);
      tap=setTimeout(release,420);
      return;
    }
    active=false;
    if(!frame&&field){previous=performance.now();frame=requestAnimationFrame(paint)}
  }
  rose.addEventListener('pointerenter',observe);
  rose.addEventListener('pointermove',observe);
  rose.addEventListener('pointerleave',release);
  rose.addEventListener('pointercancel',release);
  reduced.addEventListener('change',reset);
  addEventListener('pagehide',reset);
})();
