U('16-6',(D,F,H)=>{
const Y='#ffd21f',BL='#2352c8',RE='#c62f2f',pct=v=>Math.round(v*100)+'%';
/* 第 1 頁 */
D.askN=ask('最少幾題保證猜到',{q:'$1$ 到 $100$ 的數，最少幾個是非題可以保證猜到？',o:['7 題','10 題','50 題'],a:0,ms:3500,v:'0 0 330 150',
 d:t=>{const S=[100,50,25,13,7,4,2,1],n=Math.floor(t*7.99);let h='';S.forEach((v,i)=>{const x=14+i*39;if(t>0&&i<=n){h+=rc(x,118-v,30,v,i==n?Y:'b','n')+tx([x+15,110-v],String(v),10)}else h+=rc(x,108,30,10,'l','n');h+=tx([x+15,130],String(i),9,'m')});return h+tx([165,144],'問了幾題（上面是最多剩幾個）',10,'m')},r:'每題砍一半：$100\\to50\\to25\\to13\\to7\\to4\\to2\\to1$，七題保證。'});
const bar=(lo,hi,y,secret,ask)=>{const X=v=>15+(v-.5)*3;let h=rc(X(1)-1.5,y,300,18,'l','n')+rc(X(lo)-1.5,y,(hi-lo+1)*3,18,'b','n');if(ask!=null)h+=ln([X(ask)+1.5,y-6],[X(ask)+1.5,y+24],Y,3);if(secret!=null)h+=cr([X(secret),y+9],5,'r','k',.8);return h};
D.game=dm('電腦藏一個數，你來問',{v:'0 0 330 110',s:{x:73,lo:1,hi:100,n:0,m:50,msg:'還沒問'},sl:[['m','問：大於這個數嗎？',1,99,1,v=>String(v)]],
 b:[['問',s=>{const yes=s.x>s.m,before=s.hi-s.lo+1;if(yes)s.lo=Math.max(s.lo,s.m+1);else s.hi=Math.min(s.hi,s.m);s.n++;s.msg=(yes?'是':'不是')+'，刪掉 '+(before-(s.hi-s.lo+1))+' 個。'},'pri',s=>s.lo==s.hi],['換一個數',s=>{s.x=rint(1,100);s.lo=1;s.hi=100;s.n=0;s.m=50;s.msg='換了新的數。'}]],
 d:s=>bar(s.lo,s.hi,42,s.lo==s.hi?s.x:null,s.lo==s.hi?null:s.m)+tx([15,20],'1',10,'m','start')+tx([315,20],'100',10,'m','end')+tx([165,82],s.lo==s.hi?'猜到了：'+s.x:'剩下 '+s.lo+' 到 '+s.hi,12),
 i:s=>[['問了',s.n+' 題'],['剩下',(s.hi-s.lo+1)+' 個'],['回答',s.msg]],note:'藍色是還可能的範圍。黃線放在正中間，最壞的情形才最好。'});
F.game=dfig(D.game,{});
const PATH=(x)=>{let lo=1,hi=100;const S=[[lo,hi,null]];while(lo<hi){const m=Math.floor((lo+hi)/2);S[S.length-1][2]=m;if(x>m)lo=m+1;else hi=m;S.push([lo,hi,null])}return S};
const P73=PATH(73);
const halveFig=u=>{const k=Math.min(P73.length-1,Math.floor(u));let h='';for(let i=0;i<=k;i++){const[lo,hi,m]=P73[i];h+=bar(lo,hi,12+i*26,i==k&&lo==hi?73:null,lo<hi?m:null)}for(let i=k+1;i<P73.length;i++)h+=rc(16.5-3,12+i*26,300,18,'n','l',1)+tx([165,21+i*26],'問完第 '+i+' 題，剩下哪一段？',11,'m');return h};
D.halve=dm('找 73：每次砍一半',{v:'0 0 330 230',s:{u:0},loop:['u',0,9.5,1.2],d:s=>halveFig(s.u),i:s=>{const[lo,hi]=P73[Math.min(7,Math.floor(s.u))];return[['問了',Math.min(7,Math.floor(s.u))+' 題'],['剩下',(hi-lo+1)+' 個']]},note:'一列是問一題。黃線是問的位置，藍色長度每列大約減半。'});
F.halve=dfig(D.halve,{u:7});
/* 分岔樹 */
const treeFig=(n,u)=>{const W=318;let h='';for(let l=1;l<=n;l++){const m=1<<l;for(let i=0;i<m;i++){const p=[6+W*(i+.5)/m,14+l*30];h+=ln([6+W*((i>>1)+.5)/(m/2),14+(l-1)*30],p,'l',1.2)+cr(p,l==n?Math.min(3.5,150/m):3,'l')}}for(let l=0;l<=n;l++){const m=1<<l;for(let i=0;i<m;i++){const p=[6+W*(i+.5)/m,14+l*30];if(l&&l<=u)h+=ln([6+W*((i>>1)+.5)/(m/2),14+(l-1)*30],p,i%2?'o':'b',1.4);if(l<=u)h+=cr(p,l==n?Math.min(4,150/m):4,'k')}}return h+tx([165,14+n*30+18],Math.min(n,Math.floor(u))+' 題：'+(1<<Math.min(n,Math.floor(u)))+' 條路',11)};
D.tree=dm('一題一層，路加倍',{v:'0 0 330 176',s:{u:0},loop:['u',0,7,1],d:s=>treeFig(4,s.u),i:s=>[['題數',String(Math.min(4,Math.floor(s.u)))],['路數',String(1<<Math.min(4,Math.floor(s.u)))]],note:'藍線是答「是」，橘線是答「否」。每多一層，終點數乘 $2$。'});
F.tree=dfig(D.tree,{u:3});
D.prN=pr('練習：需要幾題',()=>{const N=rint(5,2000);let n=0;while((1<<n)<N)n++;return{q:`要分辨 $${N}$ 種東西，至少幾個是非題？`,a:n,s:`$2^{${n-1}}=${1<<(n-1)}<${N}\\le2^{${n}}=${1<<n}$，故 $${n}$ 題。`}});
/* 兩種問法賽跑 */
const race=(x,u)=>{const k=Math.min(Math.min(99,x),Math.floor(u*3.2)),m=Math.min(PATH(x).length-1,Math.floor(u*3.2/4));let h=tx([15,14],'一個一個問',11,'k','start')+bar(Math.min(100,k+1),100,24,x,null)+tx([15,74],'對半問',11,'k','start');const[lo,hi]=PATH(x)[m];return h+bar(lo,hi,84,x,null)};
D.race=dm('兩種問法，誰先猜到',{v:'0 0 330 112',s:{u:0,x:73},sl:[['x','藏的數',1,100,1,v=>String(v)]],loop:['u',0,34,3],d:s=>race(s.x,s.u),i:s=>[['一個一個問',Math.min(Math.min(99,s.x),Math.floor(s.u*3.2))+' 題'],['對半問',Math.min(PATH(s.x).length-1,Math.floor(s.u*.8))+' 題']],note:'紅點是藏的數。上面的藍色一格一格縮，下面一次縮一半。換一個藏的數試試。'});
F.race=dfig(D.race,{u:6});
/* 找故障 */
const findFig=u=>{const X=i=>13+i*4.8;let lo=1,hi=64,k=Math.min(6,Math.floor(u)),x=45,m=null;const h0=[];for(let i=0;i<k;i++){m=(lo+hi)>>1;if(x>m)lo=m+1;else hi=m}let h='';for(let i=1;i<=64;i++)h+=rc(X(i)-4.8,40,4,20,i>=lo&&i<=hi?'b':'l','n');const mm=(lo+hi)>>1;if(lo<hi)h+=ln([X(mm)-.4,26],[X(mm)-.4,74],Y,3)+tx([X(mm),18],'量這裡',10);else h+=cr([X(lo)-2.8,50],9,'n','r',2)+tx([X(lo),24],'第 '+lo+' 段壞了',11,'r');return h+tx([165,92],'量了 '+k+' 次，剩 '+(hi-lo+1)+' 段',11)};
D.find=dm('在 64 段線路上找斷點',{v:'0 0 330 104',s:{u:0},loop:['u',0,8,.9],d:s=>findFig(s.u),note:'每量一次，藍色（可能壞掉的段）就少一半。'});
F.find=dfig(D.find,{u:2});
/* 帶傘資料 */
const DAYS=[[1,1,1,1],[1,1,0,1],[1,1,0,1],[0,1,1,1],[0,1,0,0],[0,1,0,0],[1,0,1,0],[0,0,1,0]],QN=['天空陰','預報高','地面濕'];
const stat=(S,q)=>{const g=[S.filter(d=>d[q]),S.filter(d=>!d[q])],c=g.map(a=>[a.filter(d=>d[3]).length,a.length]);const err=c.reduce((a,[y,n])=>a+Math.min(y,n-y),0),sc=c.reduce((a,[y,n])=>a+(n?y*(n-y)/n:0),0)/S.length;return{g,c,err,sc}};
const dayDot=(p,d,lab)=>cr(p,9,d[3]?'b':'#fff','k',1)+tx(p,String(d.i||''),9,d[3]?'#fff':'k');
DAYS.forEach((d,i)=>d.i=i+1);
const splitFig=(S,q,t=1)=>{const z=stat(S,q);let h=tx([165,12],'問：'+QN[q]+'嗎？',12);h+=rc(10,62,150,62,'f','b',1)+rc(170,62,150,62,'f','b',1)+tx([85,54],'是',11)+tx([245,54],'否',11);
 S.forEach((d,i)=>{const a=[165-S.length*13+i*26+13,32],g=z.g.findIndex(x=>x.includes(d)),j=z.g[g].indexOf(d),b=[(g?170:10)+22+(j%4)*34,80+Math.floor(j/4)*26],u=Math.min(1,t);h+=dayDot([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],d)});
 if(t>=1)z.c.forEach(([y,n],g)=>h+=tx([g?245:85,136],y+' 雨 '+(n-y)+' 晴',10));return h+cr([106,152],6,'b','k',1)+tx([116,152],'下雨',10,'k','start')+cr([186,152],6,'#fff','k',1)+tx([196,152],'沒下雨',10,'k','start')};
D.split=dm('選一個問題，看怎麼分',{v:'0 0 330 164',s:{q:0,t:0},ch:[['q',QN]],play:['t',0,1,.7],ed:s=>{s.t=0},d:s=>splitFig(DAYS,s.q,s.t),note:'按播放，看 $8$ 天（圓中是日期）跑進兩邊。哪一題分得最單純？'});
F.split=dfig(D.split,{t:1,q:1});
const Xp=p=>45+p*250,Ym=m=>130-m*400;
const parab=p=>{let h=ln([45,130],[305,130],'m',1.2)+ln([45,130],[45,20],'m',1.2)+pt(Array.from({length:101},(_,i)=>[Xp(i/100),Ym(i/100*(1-i/100))]),'b',2.5);[0,.5,1].forEach(v=>h+=tx([Xp(v),142],v==.5?'0.5':String(v),10,'m'));h+=tx([38,Ym(.25)],'0.25',9,'m','end')+ln([45,Ym(.25)],[Xp(.5),Ym(.25)],'l',1,DS)+cr([Xp(p),Ym(p*(1-p))],6,Y,'k',1);
 for(let i=0;i<20;i++)h+=cr([Xp(0)+i*13+6,158],5,i<Math.round(p*20)?'b':'#fff','k',.8);return h+tx([170,12],'混亂程度 m＝p(1−p)',11)+tx([320,130],'p',11,'k','end')};
D.parab=dm('比例和混亂程度',{v:'0 0 330 170',s:{p:5},loop:['p',0,100,16],sl:[['p','下雨比例',0,100,5,v=>Math.round(v)+'%']],d:s=>parab(Math.min(100,s.p)/100),i:s=>{const p=Math.min(100,s.p)/100;return[['p',fx(p,2)],['m',fx(p*(1-p),2)]]},note:'下面 $20$ 顆代表一組資料。全藍或全白時 $m=0$，各半時最高。'});
F.parab=dfig(D.parab,{p:75});
D.prM=pr('練習：混亂程度',()=>{const n=pick([4,5,8,10]),y=rint(1,n-1),v=y*(n-y)/(n*n);return{q:`一組 $${n}$ 筆有 $${y}$ 筆下雨。$m=p(1-p)$ 是多少？可以填分數。`,a:v,tol:.0006,as:`\\dfrac{${y*(n-y)}}{${n*n}}`,s:`$p=\\dfrac{${y}}{${n}}$，$m=\\dfrac{${y}}{${n}}\\times\\dfrac{${n-y}}{${n}}=\\dfrac{${y*(n-y)}}{${n*n}}$。`}});
const SC=['3/16','1/6','1/4'];
const threeFig=u=>{let h='';[0,1,2].forEach(q=>{const y=20+q*44,z=stat(DAYS,q),f=Math.max(0,Math.min(1,u-q));h+=tx([8,y+14],QN[q],11,'k','start')+rc(70,y+4,220*z.sc*4*f/1.0*1,20,q==1&&u>=3.3?Y:'b','n');if(f>=1)h+=tx([70+220*z.sc*4+8,y+14],SC[q],11,'k','start');z.g.forEach((g,k)=>g.forEach((d,j)=>{if(f>0)h+=cr([74+k*110+j*13,y+32],5,d[3]?'b':'#fff','k',.8)}))});return h+tx([165,154],u>=3.3?'分數最小：預報高':'長條愈短愈好',11)};
D.three=dm('三個問題比分數',{v:'0 0 330 164',s:{t:0},loop:['t',0,5,.8],d:s=>threeFig(s.t),note:'長條是分數。下面的圓點是兩組的天氣，左邊「是」、右邊「否」。'});
F.three=dfig(D.three,{t:4});
/* 決策樹 */
const node=(x,y,s,c='f',w=66)=>rc(x-w/2,y-11,w,22,c,'k',1)+tx([x,y],s,10.5);
const dtree=(hi)=>{const E=(a,b,l,on)=>ln(a,b,on?Y:'m',on?5:1.4)+tx([(a[0]+b[0])/2+(b[0]<a[0]?-9:9),(a[1]+b[1])/2],l,10);const on=k=>hi>=k;
 return E([200,20],[80,72],'否',0)+E([200,20],[232,72],'是',on(1))+E([232,72],[130,124],'是',0)+E([232,72],[262,124],'否',on(2))+E([262,124],[200,178],'是',0)+E([262,124],[290,178],'否',on(3))+node(200,20,'預報高？',on(0)?'#ffe98a':'f')+node(80,72,'不帶傘','#fff')+node(232,72,'天空陰？',on(1)?'#ffe98a':'f')+node(130,124,'帶傘','#d9e4fb')+node(262,124,'地面濕？',on(2)?'#ffe98a':'f')+node(200,178,'帶傘','#d9e4fb')+node(290,178,'不帶傘',on(3)?'#ffe98a':'#fff',60)};
F.treeFig=()=>svg('0 0 330 195',dtree(-1),'帶傘決策樹');
D.walk=dm('新的一天走下樹',{v:'0 0 330 195',s:{t:0},loop:['t',0,5,.9],d:s=>dtree(Math.min(3,Math.floor(s.t))),i:s=>[['今天','預報高、天空不陰、地面乾'],['走到',['第一題','第二題','第三題','終點：不帶傘'][Math.min(3,Math.floor(s.t))]]],note:'黃色是走過的路。每個岔口只看那一題的答案。'});
F.walk=dfig(D.walk,{t:3});
/* 模擬資料與樹 */
const RN=s=>{const f=()=>(s=(s*16807)%2147483647)/2147483647;return f};
const gen=(seed,n,noise)=>{const r=RN(seed);for(let i=0;i<20;i++)r();return Array.from({length:n},()=>{const x=r()*10,y=r()*10;let l=y>.5*x+2.5?1:0;if(r()<noise)l=1-l;return[x,y,l]})};
const grow=(S,d,pickF)=>{const n1=S.filter(p=>p[2]).length;if(!d||!n1||n1==S.length)return{l:n1*2>=S.length?1:0};let best=null;for(const f of pickF?pickF():[0,1]){const v=[...new Set(S.map(p=>p[f]))].sort((a,b)=>a-b);for(let i=1;i<v.length;i++){const c=(v[i-1]+v[i])/2;let a=0,an=0;for(const p of S)if(p[f]<c){a++;an+=p[2]}const b=S.length-a,bn=n1-an,sc=a*(an/a)*(1-an/a)+b*(bn/b)*(1-bn/b);if(!best||sc<best.sc)best={sc,f,c}}}
 if(!best)return{l:n1*2>=S.length?1:0};return{f:best.f,c:best.c,L:grow(S.filter(p=>p[best.f]<best.c),d-1,pickF),R:grow(S.filter(p=>p[best.f]>=best.c),d-1,pickF)}};
const pred=(t,p)=>t.l!==undefined?t.l:pred(p[t.f]<t.c?t.L:t.R,p);
const TR=gen(1,40,.2),TE=gen(101,1000,0);
const acc=(fn,S)=>S.filter(p=>fn(p)==p[2]).length/S.length;
const DEP=[1,2,3,4,6].map(d=>{const t=grow(TR,d);return{t,a:acc(p=>pred(t,p),TR),b:acc(p=>pred(t,p),TE)}});
const G2=(x,y)=>[20+x*17,190-y*17];
const region=(fn)=>{let h='';const n=34;for(let j=0;j<n;j++){let i=0;while(i<n){const v=fn([(i+.5)*10/n,(j+.5)*10/n]);let k=i+1;while(k<n&&fn([(k+.5)*10/n,(j+.5)*10/n])==v)k++;h+=rc(20+i*5,190-(j+1)*5,(k-i)*5+.3,5.3,v?'#d9e4fb':'#fdeacb','n');i=k}}return h+TR.map(p=>cr(G2(p[0],p[1]),3.6,p[2]?'b':'o','k',.6)).join('')};
const depthFig=i=>{const z=DEP[i];let h=region(p=>pred(z.t,p))+ln(G2(0,2.5),G2(10,7.5),'k',1.5,DS);[['看過的',z.a],['沒看過',z.b]].forEach(([n,v],k)=>{const x=220+k*54;h+=rc(x,180-v*140,34,v*140,k?'g':'p','n')+tx([x+17,172-v*140],pct(v),10)+tx([x+17,192],n,10)});return h};
D.depth=dm('樹的層數愈多愈好嗎',{v:'0 0 330 204',s:{d:0},sl:[['d','層數上限',0,4,1,v=>[1,2,3,4,6][v]+' 層']],d:s=>depthFig(s.d),i:s=>[['看過的正確率',pct(DEP[s.d].a)],['沒看過的正確率',pct(DEP[s.d].b)]],note:'虛線是真正的分界。看層數多時，樹為個別的點圍出小塊。'});
F.depth=dfig(D.depth,{d:4});
/* 改一筆 */
const flipFig=c=>{const S=DAYS.map((d,i)=>{const e=[...d];e.i=d.i;if(c&&i==3)e[3]=0;return e});const z=[0,1,2].map(q=>stat(S,q).sc),b=z.indexOf(Math.min(...z));let h='';S.forEach((d,i)=>h+=dayDot([38+i*36,22],d));if(c)h+=cr([38+3*36,22],13,'n','r',2.2);[0,1,2].forEach(q=>{const y=52+q*30;h+=tx([8,y+9],QN[q],11,'k','start')+rc(70,y,z[q]*900,18,q==b?Y:'b',q==b?'k':'n')});return h+tx([165,152],'第一題：'+QN[b],12)};
D.flip=dm('只改第 4 天',{v:'0 0 330 166',s:{c:0},ch:[['c',['原來的資料','第 4 天改成沒下雨']]],d:s=>flipFig(s.c),note:'長條是分數，黃色是最小的那題。只改一個圓點，第一題就換了。'});
F.flip=dfig(D.flip,{c:1});
/* 三棵樹的 8 種情形 */
const C3=[[1,1,1],[1,1,0],[1,0,1],[0,1,1],[1,0,0],[0,1,0],[0,0,1],[0,0,0]];
const cubeFig=(u,p)=>{let h='';C3.forEach((c,i)=>{const x=6+(i%4)*81,y=8+Math.floor(i/4)*68,n=c[0]+c[1]+c[2],w=p**n*(1-p)**(3-n),on=u>i;h+=rc(x,y,75,60,on&&n>=2?'#d9e4fb':'#fff','m',1);c.forEach((v,k)=>h+=PX.tree(x+15+k*22,y+28,26)+cr([x+15+k*22,y+36],6,on?(v?'b':'r'):'l','k',.6));if(on)h+=tx([x+37,y+51],fx(w,3),10)});const M=3*p*p-2*p**3;return h+tx([165,150],u>8?'藍框相加＝'+fx(M,3):'藍球：這棵答對',12)};
D.cube=dm('三棵樹的八種結果',{v:'0 0 330 162',s:{u:0,p:60},sl:[['p','每棵答對率',10,90,5,v=>v+'%']],loop:['u',0,11,1.6],d:s=>cubeFig(s.u,s.p/100),note:'藍框是「至少兩棵對」。框內的數是那一種情形的機率。'});
F.cube=dfig(D.cube,{u:10});
const comb=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v*=(n-k+i)/i;return v};
const maj=(p,n)=>{let s=0;for(let k=(n+1)/2;k<=n;k++)s+=comb(n,k)*p**k*(1-p)**(n-k);return s};
const CX=p=>40+p*260,CY=v=>150-v*130;
const axes=()=>ln([40,150],[305,150],'m',1.2)+ln([40,150],[40,14],'m',1.2)+[0,.5,1].map(v=>tx([CX(v),162],String(v),10,'m')+tx([34,CY(v)],String(v),10,'m','end')).join('')+tx([320,150],'p',11,'k','end');
const curveFig=p=>axes()+ln([CX(0),CY(0)],[CX(1),CY(1)],'m',1.5,DS)+pt(Array.from({length:101},(_,i)=>[CX(i/100),CY(maj(i/100,3))]),'b',2.5)+ln([CX(p),CY(p)],[CX(p),CY(maj(p,3))],maj(p,3)>p?'g':'r',4)+cr([CX(p),CY(p)],4,'m')+cr([CX(p),CY(maj(p,3))],5,'b','k',.8)+tx([120,30],'藍：三棵多數決',10,'b')+tx([120,46],'虛線：一棵',10,'m');
D.curve=dm('多數決和一棵比',{v:'0 0 330 170',s:{p:60},loop:['p',0,100,14],sl:[['p','每棵答對率',0,100,1,v=>Math.round(v)+'%']],d:s=>curveFig(Math.min(100,s.p)/100),i:s=>{const p=Math.min(100,Math.round(s.p))/100;return[['一棵',pct(p)],['三棵多數決',pct(maj(p,3))]]},note:'看兩點之間的線段：$p>0.5$ 時是綠色（變好），$p<0.5$ 時是紅色（變差）。'});
F.curve=dfig(D.curve,{p:75});
D.prMaj=pr('練習：三棵多數決',()=>{const k=rint(1,9),p=k/10,v=3*p*p-2*p**3;return{q:`每棵答對率 $${p}$、互相獨立。三棵多數決答對率是多少？四捨五入到小數第三位。`,a:v,tol:.0006,as:fx(v,3),s:`$3\\times${p}^2-2\\times${p}^3\\approx${fx(v,3)}$。`}});
/* 101 棵 */
const CROWD=(()=>{const r=RN(12);for(let i=0;i<20;i++)r();return Array.from({length:101},()=>r()<.6?1:0)})();
const crowdFig=m=>{let h='',g=0;for(let i=0;i<101;i++){const x=12+(i%17)*19,y=14+Math.floor(i/17)*19;if(i<m){g+=CROWD[i]}h+=cr([x,y],7,i<m?(CROWD[i]?'b':'r'):'l','n')}h+=rc(12,136,306,14,'l','n')+(m?rc(12,136,306*g/m,14,'b','n'):'')+ln([165,130],[165,156],'k',2);return h+tx([165,170],m?'前 '+m+' 棵：對 '+g+'、錯 '+(m-g)+'，多數'+(g*2>m?'對':g*2<m?'錯':'平手'):'每個圓是一棵樹',11)};
D.crowd=dm('一百零一棵樹逐一表態',{v:'0 0 330 180',s:{t:0},loop:['t',0,130,18],d:s=>crowdFig(Math.min(101,Math.floor(s.t))),note:'藍色答對、紅色答錯（這是一次示例）。看下面藍色比例有沒有超過中線。'});
F.crowd=dfig(D.crowd,{t:101});
const NS=Array.from({length:51},(_,i)=>2*i+1),M6=NS.map(n=>maj(.6,n)),M4=NS.map(n=>maj(.4,n));
const lowFig=u=>{const X=i=>40+i*5.2,k=Math.min(50,Math.floor(u));let h=(k<50?[.6,.4].map(v=>ln([X(k),CY(v)],[292,CY(v)],'l',1.5,DS)+tx([300,CY(v)],'？',15,'m')).join(''):'')+tx([306,CY(.5)],'一半',11,'m')+ln([40,150],[305,150],'m',1.2)+ln([40,150],[40,14],'m',1.2)+[0,.5,1].map(v=>tx([34,CY(v)],String(v),10,'m','end')).join('')+ln([40,CY(.5)],[300,CY(.5)],'l',1,DS)+[1,51,101].map(n=>tx([X((n-1)/2),162],String(n),10,'m')).join('');
 h+=pt(M6.slice(0,k+1).map((v,i)=>[X(i),CY(v)]),'b',2.5)+pt(M4.slice(0,k+1).map((v,i)=>[X(i),CY(v)]),'r',2.5)+cr([X(k),CY(M6[k])],4.5,'b')+cr([X(k),CY(M4[k])],4.5,'r');return h+tx([150,32],'每棵 60%',11,'b')+tx([150,138],'每棵 40%',11,'r')+tx([312,134],'棵數',9,'m','end')};
D.low=dm('棵數增加，往哪邊走',{v:'0 0 330 170',s:{t:0},loop:['t',0,62,9],d:s=>lowFig(s.t),i:s=>{const k=Math.min(50,Math.floor(s.t));return[['棵數',String(2*k+1)],['每棵 60%',pct(M6[k])],['每棵 40%',pct(M4[k])]]},note:'藍線往上靠近 $1$，紅線往下靠近 $0$。分界是一半。'});
F.low=dfig(D.low,{t:50});
/* 一起錯 */
const corrFig=c=>{const A=c*.6+(1-c)*maj(.6,101);let h='';for(let i=0;i<10;i++){const x=20+i*31,same=i<Math.round(c*10);h+=PX.tree(x,58,same?38:30+(i*7%13))+cr([x,72],6,same?'o':'b','k',.6)}h+=rc(20,100,290,22,'l','n')+rc(20,100,290*A,22,'b','n')+ln([20+290*.6,94],[20+290*.6,128],'r',2.5);return h+tx([20+290*.6,140],'一棵 60%',10,'r')+tx([165,90],'橘色：抄同一份',10,'m')+tx([165,158],'多數決答對 '+pct(A),12)};
D.corr=dm('樹愈像，幫助愈小',{v:'0 0 330 170',s:{c:0},loop:['c',0,120,18],sl:[['c','相似程度 c',0,100,10,v=>fx(Math.min(100,v)/100,1)]],d:s=>corrFig(Math.min(100,s.c)/100),note:'$c$ 愈大，藍色長條愈退回紅線，也就是只剩一棵樹的水準。'});
F.corr=dfig(D.corr,{c:50});
/* 抽資料 */
D.boot=dm('抽完放回，抽八次',{v:'0 0 330 130',s:{c:[0,0,0,0,0,0,0,0],n:0},b:[['抽一次',s=>{s.c=[...s.c];s.c[rint(0,7)]++;s.n++},'pri',s=>s.n>=8],['抽完 8 次',s=>{s.c=[...s.c];while(s.n<8){s.c[rint(0,7)]++;s.n++}}],['重來',s=>{s.c=[0,0,0,0,0,0,0,0];s.n=0}]],
 d:s=>s.c.map((v,i)=>{const x=27+i*39;let h=cr([x,104],13,v?'b':(s.n>=8?'#fff':'l'),s.n>=8&&!v?'r':'k',s.n>=8&&!v?2.5:1)+tx([x,104],String(i+1),11,v?'#fff':'k');for(let k=0;k<v;k++)h+=rc(x-11,82-k*11,22,9,Y,'k',.6);return h}).join('')+tx([165,126],'黃色方塊：被抽到幾次',10,'m'),
 i:s=>[['抽了',s.n+' 次'],['還沒抽到',s.c.filter(v=>!v).length+' 筆']],note:'抽滿 $8$ 次，看有幾筆一次也沒被抽到（紅圈）。多做幾輪。'});
F.boot=dfig(D.boot,{c:[2,1,0,1,3,0,1,0],n:8});
/* 森林 */
const FOR=(()=>{const r=RN(10);for(let i=0;i<20;i++)r();const T=Array.from({length:101},()=>{const B=Array.from({length:40},()=>TR[Math.floor(r()*40)]);return grow(B,9,()=>[r()<.5?0:1])});const Ns=[1,5,11,25,51,101];const n=34;const cell=Array.from({length:n*n},(_,i)=>[((i%n)+.5)*10/n,(Math.floor(i/n)+.5)*10/n]);const vote=N=>p=>T.slice(0,N).reduce((a,t)=>a+pred(t,p),0)*2>N?1:0;return Ns.map(N=>{const f=vote(N),m=new Map(cell.map(p=>[p[0].toFixed(3)+','+p[1].toFixed(3),f(p)]));return{N,a:acc(f,TE),map:m}})})();
const forestFig=k=>{const z=FOR[k];let h=region(p=>z.map.get(p[0].toFixed(3)+','+p[1].toFixed(3)))+ln(G2(0,2.5),G2(10,7.5),'k',1.5,DS);h+=tx([262,70],z.N+' 棵樹',13)+rc(222,100,80,14,'l','n')+rc(222,100,80*z.a,14,'g','n')+tx([262,132],'沒看過的 '+pct(z.a),11);return h};
D.forest=dm('樹一棵一棵加上去',{v:'0 0 330 200',s:{k:0},loop:['k',0,7,.9],sl:[['k','棵數',0,5,1,v=>[1,5,11,25,51,101][Math.min(5,Math.floor(v))]+' 棵']],d:s=>forestFig(Math.min(5,Math.floor(s.k))),note:'$1$ 棵是其中一棵隨機的樹。虛線是真正的分界。看分區怎麼從一塊塊的碎形變得貼近虛線。'});
F.forest=dfig(D.forest,{k:5});
/* 照片疊圖：三棵樹各猜一次，再看多數 */
D.phForest=pho('ph-16-6-forest','三棵樹各猜一次',{o:t=>{let h='';[[235,240,'下雨'],[540,260,'沒下雨'],[680,210,'下雨']].forEach(([x,y,s],i)=>{if(t>i*.25+.02)h+=cr([x,y],62,s=='下雨'?'b':'#fff','k',4)+ht([x,y+13],s,34,'k')});if(t>.85)h+=ht([450,610],'多數決：下雨（2 比 1）',52,'r');return h},note:'三個圓是三棵樹各自的猜測。多數決只看哪一種比較多。這裡用真的樹比喻決策樹。'});
/* 動手前的空白版 */
F.threeQ=()=>{let h=tx([108,14],'答「是」',12)+tx([228,14],'答「否」',12)+tx([302,14],'分數',12);[0,1,2].forEach(q=>{const y=48+q*46,z=stat(DAYS,q);h+=ln([8,y+23],[322,y+23],'l',1)+tx([8,y],QN[q],13,'k','start');z.g.forEach((g,k)=>g.forEach((d,j)=>{h+=cr([(k?198:80)+j*18,y],7.5,d[3]?'b':'#fff','k',1)}));h+=tx([302,y],'？',16,'m')});return svg('0 0 330 190',h+cr([96,178],6,'b','k',1)+tx([107,178],'下雨',11,'k','start')+cr([186,178],6,'#fff','k',1)+tx([197,178],'沒下雨',11,'k','start'),'三個問題分出的兩組')};
F.treeQ=()=>svg('0 0 330 140',ln([165,26],[85,96],'m',1.4)+ln([165,26],[245,96],'m',1.4)+tx([112,58],'否',13)+tx([218,58],'是',13)+node(165,24,'預報高？','#ffe98a',90)+node(85,106,'？','#fff')+node(245,106,'？','#fff'),'決策樹：只畫出第一題');

});
