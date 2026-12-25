U('5-8',(D,F,H)=>{
const mean=a=>sumA(a)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(sumA(a.map(x=>(x-m)**2))/a.length)},med=a=>{const b=[...a].sort((x,y)=>x-y),n=b.length;return n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2},r2=v=>String(+(+v).toFixed(2)),r1=v=>String(+(+v).toFixed(1)),sg=v=>(Math.abs(v)<.005?'0':(v>0?'+':'−')+r2(Math.abs(v)));
/* 數線 */
const axis=(a,b,x0,x1,y,step,o={})=>{const X=v=>x0+(v-a)/(b-a)*(x1-x0);let s=ln([x0-8,y],[x1+8,y],'m',1.2);for(let v=Math.ceil(a/step-1e-9)*step;v<=b+1e-9;v+=step)s+=ln([X(v),y-3],[X(v),y+3],'m',1)+(o.lab===0?'':tx([X(v),y+11],o.f?o.f(v):r2(v),o.s||8,'m'));return{X,s}};
const stack=(v,X,y,c='b',r=4)=>{const n={};return v.map(x=>{const k=Math.round(X(x)/(r*1.6)),j=n[k]=(n[k]??-1)+1;return cr([X(x),y-r-2-j*(r*2+.6)],r,c)}).join('')};
const tri=(x,y,c='r')=>pg([[x,y],[x-6,y+10],[x+6,y+10]],c,'n');
/* 接直尺 */
const tOf=d=>Math.sqrt(2*d/980);
const rulerPic=(d,o={})=>{const x=o.x??40,top=14,k=5.2,y=top+d*k;let s=rc(x,top,30,31*k,'#fdf3e3','o',1.2);for(let i=0;i<=30;i++){const L=i%5?5:9;s+=ln([x+30-L,top+i*k],[x+30,top+i*k],'o',i%5?.6:1.1);if(i%5==0&&i<30)s+=tx([x+10,top+i*k+(i?0:5)],String(i),7.5,'k')}
 const hand=(yy,c,dash)=>rc(x-20,yy,18,12,c,'k',1,dash)+rc(x+32,yy,18,12,c,'k',1,dash);
 s+=hand(top,'n',DS);if(!o.blank){s+=hand(y,'#dfe8fb','')+arw([x+60,top],[x+60,y],'r',1.6)+ln([x+52,top],[x+68,top],'r',1)+ln([x+52,y],[x+68,y],'r',1)+tx([x+74,(top+y)/2],o.lab||'d',11,'r','start')}else s+=hand(top+17*k,'#dfe8fb','')+tx([x+58,top+17*k+6],'接住的位置',9,'k','start');
 return s+tx([x+72,top+1],'開始的位置',9,'m','start')};
F.ruler=()=>svg('0 0 210 186',rulerPic(17,{x:50}),'接直尺量反應時間');
H.ruler=()=>svg('0 0 210 186',rulerPic(17,{x:50,blank:1}),'接直尺的做法');
/* 螢幕反應時間 */
D.react=dm('螢幕反應時間測試',{v:'0 0 330 170',s:{ph:0,L:[],msg:'按「開始」，變綠色就按「按！」',id:0,t0:0},b:[['開始',(s,up)=>{s.ph=1;s.msg='';const id=++s.id;setTimeout(()=>{if(s.alive&&s.alive()&&s.id==id&&s.ph==1){s.ph=2;s.t0=performance.now();up()}},1500+Math.random()*2500)},'pri',s=>s.ph!=0],['按！',s=>{if(s.ph==1){s.msg='太早了，這次不算';s.id++}else if(s.ph==2){const ms=Math.round(performance.now()-s.t0);s.L.push(ms);if(s.L.length>10)s.L.shift();s.msg='這次 '+ms+' 毫秒'}s.ph=0},'',s=>s.ph==0],['清除紀錄',s=>{s.L=[];s.ph=0;s.id++;s.msg='按「開始」，變綠色就按「按！」'}]],d:s=>{const c=['#eef3fd','#f7dfc6','#bfe5cd'][s.ph];let o=rc(20,10,290,76,c,'k',1.2)+tx([165,48],s.ph==1?'等一下……':s.ph==2?'現在按！':s.msg,s.ph==2?22:13,'k');const A=axis(100,600,30,300,142,100);o+=A.s+stack(s.L.map(v=>Math.max(100,Math.min(600,v))),A.X,142,'b',3.5)+tx([315,160],'毫秒',8,'m','end');if(s.L.length){const x=A.X(Math.max(100,Math.min(600,mean(s.L))));o+=ln([x,100],[x,142],'r',1.2,DS)+tx([x,96],'平均',9,'r')}return o},i:s=>[['次數',String(s.L.length)],['平均',s.L.length?Math.round(mean(s.L))+' 毫秒':'尚無'],['標準差',s.L.length>1?Math.round(sd(s.L))+' 毫秒':'尚無']],note:'最多保留最近 10 次。螢幕與觸控本身有延遲，結果不能直接和接直尺的時間比較。'});
/* 拖曳資料點 */
const DOT0=[17,19,20,21,23];
const dotsPic=s=>{const A=axis(10,30,20,300,104,2),m=mean(s.v),q=sd(s.v),mx=A.X(m);let o=A.s+ln([mx,12],[mx,104],'r',1.4,DS)+tri(mx,116)+tx([mx+9,121],'平均 '+r2(m),9,'r','start');
 s.v.forEach((v,i)=>{const y=22+i*17,x=A.X(v);o+=ln([mx,y],[x,y],v<m?'o':'b',2.4)+cr([x,y],5.5,v<m?'o':'b')+tx([x+(v<m?-9:9),y],sg(v-m),8.5,'k',v<m?'end':'start')});
 if(s.q){const dv=s.v.map(v=>Math.abs(v-m)),k=Math.min(10,30/Math.max(...dv,1),22/Math.max(q,1));let x=12;dv.forEach((d,i)=>{const w=d*k;o+=rc(x,178-w,Math.max(w,.8),Math.max(w,.8),s.v[i]<m?'#f7dfc6':'#c9d9fb',s.v[i]<m?'o':'b',1)+tx([x+w/2,187],r1(d*d),8,'m');x+=Math.max(w,26)+6});const w=q*k;o+=rc(316-Math.max(w,30),178-w,w,w,'#f8d7d2','r',1.4)+tx([316-Math.max(w,30)+w/2,187],'平均面積',8.5,'r')+tx([14,138],'離均差的平方',9,'m','start')}return o};
D.dots=dm('拖曳資料點',{v:'0 0 330 194',s:{v:[...DOT0],q:0},ch:[['q',['看離均差','畫出平方']]],drag:(s,p)=>{const X=v=>20+(v-10)/20*280,i=nearP(s.v.map((v,i)=>[X(v),22+i*17]),p,11);if(i<0)return null;return q=>{s.v[i]=Math.max(10,Math.min(30,Math.round(10+(q[0]-20)/280*20)))}},b:[['原來的數據',s=>{s.v=[...DOT0]},'pri'],['很集中',s=>{s.v=[19,20,20,20,21]}],['很分散',s=>{s.v=[12,16,20,24,28]}],['整組慢 3',s=>{s.v=s.v.map(v=>Math.min(30,v+3))}]],d:dotsPic,i:s=>[['平均',r2(mean(s.v))],['離均差總和',r2(Math.round(sumA(s.v.map(v=>v-mean(s.v)))*1e6)/1e6)],['變異數',r1(sd(s.v)**2)],['標準差',r1(sd(s.v))]],note:'示例數據，單位是百分之一秒。拖曳圓點改變數值。'});
/* 上課版：變異數、標準差按了才顯示 */
F.bal=dfig(D.dots,{});F.sq=dfig(D.dots,{q:1});
F.ask=()=>{const A=axis(14,28,40,300,56,2),B=axis(14,28,40,300,120,2);return svg('0 0 330 150',A.s+B.s+stack([18,20,20,21,21],A.X,56,'b',5)+stack([15,17,19,23,26],B.X,120,'o',5)+tx([18,45],'甲',12)+tx([18,108],'乙',12)+tx([310,144],'百分之一秒',8,'m','end'),'甲和乙各測五次')};
/* 離群值 */
D.out=dm('多一筆很大的數值',{v:'0 0 330 150',s:{x:50,on:0},ch:[['on',['只有五筆','加上第六筆']]],sl:[['x','第六筆數值',10,60,1]],ed:(s,k)=>{if(k=='x')s.on=1},d:s=>{const v=s.on?[...DOT0,s.x]:DOT0,A=axis(10,60,24,306,92,10),m=mean(v),md=med(v),q=sd(v);let o=A.s+rc(A.X(m-q),104,A.X(m+q)-A.X(m-q),9,'#f8d7d2','n')+tx([A.X(m),124],'平均 ± 標準差',8.5,'r')+stack(DOT0,A.X,92,'b',4)+(s.on?cr([A.X(s.x),74],5,'o')+tx([A.X(s.x),62],'第六筆',9,'o'):'');o+=ln([A.X(m),38],[A.X(m),92],'r',2)+tx([A.X(m),30],'平均 '+r2(m),9,'r')+ln([A.X(md),52],[A.X(md),92],'g',2,DS)+tx([A.X(md),45],'中位數 '+r2(md),9,'g');return o},i:s=>{const v=s.on?[...DOT0,s.x]:DOT0;return[['平均',r2(mean(v))],['中位數',r2(med(v))],['標準差',r1(sd(v))]]}});
F.out=dfig(D.out,{on:1});
/* 平移與伸縮 */
D.shift=dm('每筆資料乘 a 再加 b',{v:'0 0 330 124',s:{a:10,b:0},sl:[['a','倍數 <i>a</i>',-20,30,5,v=>r2(v/10)],['b','平移 <i>b</i>',-20,30,1]],b:[['只平移',s=>{s.a=10;s.b=10}],['只伸縮',s=>{s.a=20;s.b=0}],['乘負數',s=>{s.a=-10;s.b=30}]],d:s=>{const a=s.a/10,y=DOT0.map(v=>a*v+s.b),A=axis(-70,100,20,312,44,20),B=axis(-70,100,20,312,104,20);const part=(v,Ax,yy,c)=>{const m=mean(v),q=sd(v);return rc(Ax.X(m-q),yy+15,Math.max(1,Ax.X(m+q)-Ax.X(m-q)),5,'#f8d7d2','n')+stack(v,Ax.X,yy,c,3.2)+tri(Ax.X(m),yy+1)};return A.s+B.s+part(DOT0,A,44,'b')+part(y,B,104,'o')+tx([14,9],'原資料 x',10,'b','start')+tx([14,70],'新資料 y ＝ ax ＋ b',10,'o','start')},i:s=>{const a=s.a/10,y=DOT0.map(v=>a*v+s.b);return[['原平均、標準差','20、2'],['新平均',r2(mean(y))],['新標準差',r2(sd(y))]]},note:'三角形是平均，紅色長條是平均左右各一個標準差。'});
F.shift=dfig(D.shift,{a:20,b:10});
/* 兩種項目 */
const lineItem=(y,name,unit,a,b,step,m,q,v,c,sig)=>{const A=axis(a,b,30,306,y,step);let o=A.s+tx([30,y-42],name+'（'+unit+'）',10,'k','start')+ln([A.X(m),y-18],[A.X(m),y],'r',1.6)+tx([A.X(m),y-24],'平均 '+m,8.5,'r');if(sig)for(let i=-2;i<=2;i++)if(i)o+=ln([A.X(m+i*q),y-16],[A.X(m+i*q),y],'m',1,DS)+tx([A.X(m+i*q),y-22],(i>0?'+':'−')+Math.abs(i)+'σ',8,'m');return o+cr([A.X(v),y-7],5.5,c)+tx([A.X(v)+(v<m?-9:9),y-8],(c=='b'?'甲 ':'乙 ')+v,9.5,c,v<m?'end':'start')};
F.two0=()=>svg('0 0 330 160',lineItem(56,'接直尺時間','百分之一秒，愈小愈好',10,30,5,20,2,17,'b',0)+lineItem(136,'一分鐘夾豆子','顆，愈大愈好',0,60,10,30,5,37,'o',0),'甲的接尺時間和乙的夾豆子顆數');
F.two=()=>svg('0 0 330 160',lineItem(56,'接直尺時間','百分之一秒',14,26,2,20,2,17,'b',1)+lineItem(136,'一分鐘夾豆子','顆',15,45,5,30,5,37,'o',1),'把兩條數線的標準差畫成一樣寬');
H.two0=()=>svg('0 0 330 122',lineItem(44,'接直尺時間','百分之一秒，愈小愈好',10,30,5,20,2,17,'b',0)+lineItem(104,'一分鐘夾豆子','顆，愈大愈好',0,60,10,30,5,37,'o',0),'甲的接尺時間和乙的夾豆子顆數');
/* z 分數 */
D.z=dm('這筆資料離平均幾個標準差',{v:'0 0 330 150',s:{x:26,m:20,q:4},sl:[['x','資料 <i>x</i>',0,40,1],['m','平均',15,25,1],['q','標準差 σ',1,5,1]],d:s=>{const A=axis(0,40,20,312,92,5),z=(s.x-s.m)/s.q;let o=A.s;for(let i=-3;i<=3;i++){const v=s.m+i*s.q;if(v<0||v>40)continue;o+=ln([A.X(v),i?76:66],[A.X(v),92],i?'m':'r',i?1:2,i?DS:'')+tx([A.X(v),i?112:126],i?(i>0?'+':'−')+Math.abs(i):'平均',i?8:9,i?'m':'r')}o+=arw([A.X(s.m),52],[A.X(s.x),52],'b',2)+cr([A.X(s.x),80],5.5,'b')+tx([A.X(s.x),68],'x',11,'b')+tx([(A.X(s.m)+A.X(s.x))/2,40],'x − 平均 ＝ '+sg(s.x-s.m),10,'b')+tx([165,14],'z ＝ '+sg(z),14,'k')+tx([165,142],'下面的數字：離平均幾個 σ',8.5,'m');return o},i:s=>`$z=\\dfrac{${s.x}-${s.m}}{${s.q}}${Math.abs((s.x-s.m)/s.q*100-Math.round((s.x-s.m)/s.q*100))<1e-6?'=':'\\approx'}${r2((s.x-s.m)/s.q)}$`});
F.z=dfig(D.z,{});
/* 三步驟 */
const ZD={t:[17,18,18,20,21,21,22,23],b:[21,25,27,31,31,33,35,37]};
D.ztrans=dm('標準化的兩個步驟',{v:'0 0 330 196',s:{k:0,d:0},ch:[['d',['接尺時間','夾豆子顆數']],['k',['原始資料','減去平均','再除以 σ']]],d:s=>{const v=s.d?ZD.b:ZD.t,m=mean(v),q=sd(v),R=[[v,'原始 x',m-2.5*q,m+2.5*q,q,'b'],[v.map(x=>x-m),'x − 平均',-2.5*q,2.5*q,q,'o'],[v.map(x=>(x-m)/q),'z',-2.5,2.5,1,'g']];let o='';R.slice(0,s.k+1).forEach(([w,n,a,b,st,c],i)=>{const y=44+i*66,X=x=>24+(x-a)/(b-a)*284;o+=ln([16,y],[318,y],'m',1.2);const c0=(a+b)/2;for(let j=-2;j<=2;j++){const t=c0+j*st;o+=ln([X(t),y-3],[X(t),y+3],'m',1)+tx([X(t),y+11],r2(t),8.5,j?'m':'r')}o+=stack(w,X,y,c,4)+tx([16,y-34],n,10,c,'start')});return o},i:s=>{const v=s.d?ZD.b:ZD.t,m=mean(v),q=sd(v);return[['平均',r2([m,0,0][s.k])],['標準差',r2([q,q,1][s.k])]]},note:'三列的圓點位置完全相同，改變的是刻度上的數字。示例數據。'});
F.ztrans=dfig(D.ztrans,{k:2});
/* 綜合分數 */
const WHO='ABCDEFGH'.split(''),zt=ZD.t.map(x=>(x-20)/2),zb=[31,37,25,35,33,21,31,27].map(x=>(x-30)/5);
const comp=(w,f)=>WHO.map((n,i)=>({n,v:w*(f?1:-1)*zt[i]+(1-w)*zb[i]})).sort((a,b)=>b.v-a.v||a.n.localeCompare(b.n));
D.rank=dm('兩個項目合成一個分數',{v:'0 0 330 180',s:{w:0,f:0},ch:[['f',['時間有變號','時間忘了變號']]],sl:[['w','接尺時間的比重',0,100,10,v=>v+'%']],d:s=>{const L=comp(s.w/100,s.f);let o=ln([16,88],[318,88],'m',1.2)+tx([10,88],'0',8,'m');L.forEach((p,i)=>{const x=26+i*37,h=p.v*40;o+=rc(x,h>=0?88-h:88,24,Math.abs(h),h>=0?'#c9d9fb':'#f7dfc6',h>=0?'b':'o',1.2)+tx([x+12,h>=0?88-h-8:88-h+8],sg(p.v),8.5)+tx([x+12,h>=0?98:78],p.n,12)});return o+tx([165,172],'左邊分數高，右邊分數低',9,'m')},i:s=>{const L=comp(s.w/100,s.f);return[['最前面',L.filter(p=>L[0].v-p.v<1e-9).map(p=>p.n).join('、')],['最後面',L.filter(p=>p.v-L.at(-1).v<1e-9).map(p=>p.n).join('、')]]},note:'代號 A 到 H，示例數據。比重是人決定的，改變比重，順序可能跟著改變。'});
F.rank=dfig(D.rank,{w:50});
/* 形狀 */
const SK=[14,15,16,16,17,17,17,18,18,18,18,19,19,19,20,20,21,22,23,24,25,27,29,32];
const shapeF=all=>()=>{const m=mean(SK),q=sd(SK),C=[0,0,0,0,0,0,0,0,0,0];SK.forEach(x=>C[Math.floor((x-14)/2)]++);const one=(X,title,lab,c)=>{let o=ln([X,110],[X+140,110],'m',1.2);C.forEach((n,i)=>{o+=rc(X+i*14,110-n*11,14,n*11,c=='b'?'#c9d9fb':'#d3ecd9',c,1)});[0,3,6,9].forEach(i=>o+=tx([X+i*14,120],lab(14+2*i),8,'m'));return o+tx([X+70,14],title,10.5,c)};return svg('0 0 330 132',one(all?14:95,'原始資料 x',v=>String(v),'b')+(all?one(176,'標準化後 z',v=>String(+((v-m)/q).toFixed(1)+0),'g'):''),all?'標準化前後的直方圖形狀相同':'原始資料的直方圖')};
F.shape=shapeF(1);F.shape0=shapeF(0);
/* 常態 */
const erf=x=>{const t=1/(1+.3275911*x),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return y};
D.norm=dm('鐘形分布中，幾個標準差內占多少',{v:'0 0 330 160',s:{k:10},sl:[['k','範圍 <i>k</i>',5,30,1,v=>'±'+r2(v/10)+' σ']],d:s=>{const k=s.k/10,X=z=>165+z*42,Y=z=>130-108*Math.exp(-z*z/2),P=(a,b)=>Array.from({length:81},(_,i)=>{const z=a+(b-a)*i/80;return[X(z),Y(z)]});let o=pg([[X(-k),130],...P(-k,k),[X(k),130]],'#c9d9fb','n')+pt(P(-3.6,3.6),'b',2)+ln([10,130],[320,130],'m',1.2);for(let z=-3;z<=3;z++)o+=ln([X(z),127],[X(z),133],'m',1)+tx([X(z),142],z?(z>0?'+':'−')+Math.abs(z)+'σ':'平均',9,'m');return o+tx([165,100],fx(erf(k/Math.SQRT2)*100,1)+'%',15,'k')},i:s=>[['範圍內約',fx(erf(s.k/10/Math.SQRT2)*100,1)+'%'],['範圍外約',fx((1-erf(s.k/10/Math.SQRT2))*100,1)+'%']],note:'只適用於接近常態（鐘形、左右對稱）的資料。'});
F.norm=dfig(D.norm,{k:20});
/* 柴比雪夫 */
const CH=[[16,17,18,18,19,19,19,20,20,20,20,20,20,21,21,21,22,22,23,24],[14,14,...Array(16).fill(20),26,26],[...Array.from({length:19},(_,i)=>18+i%5),40]];
D.cheb=dm('任何資料都超不過的上限',{v:'0 0 330 150',s:{d:1,k:20},ch:[['d',['鐘形','兩端各兩筆','一筆特別大']]],sl:[['k','範圍 <i>k</i>',11,30,1,v=>fx(v/10,1)+' σ']],d:s=>{const v=CH[s.d],m=mean(v),q=sd(v),k=s.k/10,A=axis(5,42,20,312,116,5),a=Math.max(5,m-k*q),b=Math.min(42,m+k*q);let o=rc(A.X(a),14,A.X(b)-A.X(a),102,'#eef3fd','n')+A.s+tri(A.X(m),118);const n={};v.forEach(x=>{const j=n[x]=(n[x]??-1)+1,out=Math.abs(x-m)>=k*q-1e-9;o+=cr([A.X(x),112-j*5.9],2.9,out?'r':'b')});return o+tx([A.X(a),8],'−kσ',8.5,'m')+tx([A.X(b),8],'+kσ',8.5,'m')+tx([318,142],'紅點在範圍外',8.5,'r','end')},i:s=>{const v=CH[s.d],m=mean(v),q=sd(v),k=s.k/10,n=v.filter(x=>Math.abs(x-m)>=k*q-1e-9).length;return[['標準差',r1(q)],['範圍外的比例',r2(n/v.length*100)+'%'],['上限 1／k²',fx(100/k/k,1)+'%']]},note:'每組 20 筆示例數據。'});
F.cheb=dfig(D.cheb,{d:1,k:22});
/* 不同群體 */
F.grp=()=>{const one=(y,name,m,q,c)=>{const A=axis(10,30,70,310,y,5),P=Array.from({length:81},(_,i)=>{const x=10+i/4;return[A.X(x),y-42*Math.exp(-(((x-m)/q)**2)/2)]});return A.s+pt(P,c,1.8)+ln([A.X(18),y-48],[A.X(18),y],'r',1.6,DS)+tx([8,y-26],name,10,c,'start')+tx([8,y-12],'z ＝ '+sg((18-m)/q),10,'k','start')};return svg('0 0 330 150',one(60,'一班',20,2,'b')+one(130,'二班',17,2,'o')+tx([70+8/20*240,6],'同樣是 18',9,'r'),'同一個數值在兩個群體中的位置')};
/* 講義用 */
H.line=()=>{const A=axis(10,35,20,400,54,5,{s:11});let o=A.s;for(let v=10;v<=35;v++)o+=ln([A.X(v),50],[A.X(v),54],'m',.7);return svg('0 0 420 92',o+tx([410,84],'百分之一秒',9,'m','end'),'空白數線')};
H.zline=()=>{const A=axis(-3,3,20,400,48,1,{s:11});let o=A.s;for(let i=-30;i<=30;i++)o+=ln([A.X(i/10),47],[A.X(i/10),50],'m',.6);return svg('0 0 420 70',o+tx([410,66],'z',9,'m','end'),'z 分數的空白數線')};
H.shape=F.shape;H.sq=()=>svg('0 0 200 80',axis(14,26,16,184,50,2).s+stack([17,19,20,21,23],v=>16+(v-14)/12*168,50,'b',5),'五筆資料的點圖');

/* ===== 新增互動 ===== */
/* ===== 會動的圖 ===== */
const c01=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=c01(v);return v*v*(3-2*v)},mix=(a,b,u)=>a+(b-a)*u;
const stick=(x,y,k,dr)=>{const T=y+dr-30*k;let o=rc(x,T,18,30*k,'#fdf3e3','o',1.2);for(let i=0;i<=30;i+=5)o+=ln([x+9,y+dr-i*k],[x+18,y+dr-i*k],'o',1)+(i%10?'':tx([x+5,y+dr-i*k-(i?0:4)],String(i),6,'k'));return o};
/* 落下：左邊直尺，右邊速度時間圖的面積 */
D.fall=dm('為什麼愈掉愈快？',{v:'0 0 330 190',s:{t:0},loop:['t',0,1.5,.2],d:s=>{const u=c01(s.t),T=.24*u,d=490*T*T,k=2.3,y=116;let o=stick(28,y,k,d*k)+ln([14,y],[62,y],'m',1,DS)+tx([37,9],'直尺',9,'m');
 for(let i=1;i<=4;i++){const ti=.06*i;if(T>=ti-1e-9){const yy=y+490*ti*ti*k;o+=ln([50,yy],[60,yy],'r',2)+tx([63,yy],fx(ti,2)+' 秒',7,'r','start')}}
 const X=v=>138+v/.26*170,Y=v=>158-v/260*128,v=980*T;o+=pg([[X(0),Y(0)],[X(T),Y(0)],[X(T),Y(v)]],'#c9d9fb','n')+ln([X(0),Y(0)],[318,Y(0)],'m',1)+ln([X(0),Y(0)],[X(0),22],'m',1)+ln([X(0),Y(0)],[X(.25),Y(245)],'b',1.6)+cr([X(T),Y(v)],3.5,'r')+ln([X(T),Y(0)],[X(T),Y(v)],'r',1.4);
 for(const ti of[.06,.12,.18,.24])o+=ln([X(ti),Y(0)],[X(ti),Y(0)+3],'m',1)+tx([X(ti),169],fx(ti,2),7.5,'m');
 return o+tx([138,13],'速度',9,'m')+tx([306,182],'時間（秒）',8.5,'m')+tx([218,13],'藍色面積＝落下距離',9.5,'b')},i:s=>{const T=.24*c01(s.t);return[['時間',fx(T,2)+' 秒'],['速度',Math.round(980*T)+' 公分／秒'],['落下距離',fx(490*T*T,1)+' 公分']]},note:'時間變 2 倍，三角形的底和高都變 2 倍，面積變 4 倍。'});
D.askT=ask('距離 4 倍，時間幾倍？',{q:'直尺掉 $5$ 公分和掉 $20$ 公分，花的時間差幾倍？',o:['4 倍','2 倍','16 倍'],a:1,ms:3200,v:'0 0 330 180',d:(t,k)=>{const T=.202*t,y=110,sc=2.7;let o=ln([20,y],[170,y],'m',1,DS);[[40,5,'甲 5 公分'],[115,20,'乙 20 公分']].forEach(([x,D0,n])=>{const d=Math.min(D0,490*T*T);o+=stick(x,y,sc,d*sc)+tx([x+9,14],n,9,'k')+ln([x-6,y+D0*sc],[x+24,y+D0*sc],'r',2)});
 [[.101,'甲',48,'b'],[.202,'乙',92,'o']].forEach(([full,n,yy,c])=>{const w=Math.min(T,full)*520;o+=tx([190,yy],n,11,c)+rc(202,yy-7,Math.max(.5,w),14,c,'n')+(t>=1?tx([205+w,yy+18],fx(full,2)+' 秒',9.5,c,'end'):'')});return o+tx([250,20],'花掉的時間',10,'m')},r:'$t=\\sqrt{\\dfrac{2d}{g}}$，距離在根號裡面。$d$ 變 $4$ 倍，$t$ 變 $\\sqrt4=2$ 倍。'});
D.askAB=ask('甲和乙誰比較好？',{q:'時間愈短反應愈快。你覺得誰比較好？',o:['甲比較好','乙比較好','很難說'],ms:2600,v:'0 0 330 170',d:(t,k)=>{const A=axis(14,28,40,306,66,2),B=axis(14,28,40,306,134,2);let o=A.s+B.s+tx([18,54],'甲',12)+tx([18,122],'乙',12);
 [[A,66,[18,20,20,21,21],'b'],[B,134,[15,17,19,23,26],'o']].forEach(([X,y,v,c])=>{const u=ez(t*2),w=ez(t*2-1),q=sd(v);if(w>0)o+=rc(X.X(20-q*w),y-34,X.X(20+q*w)-X.X(20-q*w),34,'#f8d7d2','n');o+=stack(v,X.X,y,c,5);if(u>0)o+=ln([X.X(20),y-34*u],[X.X(20),y],'r',2)+tri(X.X(20),y+17,'r')});
 if(t>=1)o+=tx([A.X(20),20],'兩人平均都是 20',10,'r')+tx([310,162],'紅色區塊：分散的寬度',8.5,'r','end');return o},r:'看快慢，兩人平均一樣。看穩不穩，甲集中得多。一個數不夠，要兩個數。'});
/* 翹翹板 */
D.balance=dm('支點放哪裡才會平？',{v:'0 0 330 180',s:{t:0,x:25},loop:['t',0,1.45,.16],sl:[['x','第五筆數值',21,30,1]],d:s=>{const v=[17,18,19,21,s.x],m=mean(v),u=c01(s.t),f=m-4.5*Math.cos(3*Math.PI*u)*(1-u),X=a=>18+(a-12)/20*294,y=98,ang=Math.max(-11,Math.min(11,(m-f)*4.5));
 let g=rc(X(14),y-3,X(31)-X(14),6,'#e9c48d','o',1);const n={};v.forEach(a=>{const j=n[a]=(n[a]??-1)+1;g+=rc(X(a)-6,y-16-j*13,12,12,'b','n')+tx([X(a),y+11],String(a),8,'k')});
 let o=`<g transform="rotate(${X6(ang)} ${X6(X(f))} ${y})">${g}</g>`+pg([[X(f),y+4],[X(f)-12,y+28],[X(f)+12,y+28]],'r','n')+ln([20,y+28],[312,y+28],'m',1.4)+tx([X(f),y+40],'支點 '+fx(f,1),9.5,'r');
 const L=sumA(v.map(a=>Math.max(0,f-a))),R=sumA(v.map(a=>Math.max(0,a-f)));o+=tx([8,152],'左邊',9,'o','start')+rc(40,147,L*9,10,'o','n')+tx([46+L*9,152],fx(L,1),9,'o','start')+tx([8,168],'右邊',9,'b','start')+rc(40,163,R*9,10,'b','n')+tx([46+R*9,168],fx(R,1),9,'b','start');return o+tx([165,16],Math.abs(m-f)<.05?'左右一樣多，平了':m>f?'右邊比較重，往右倒':'左邊比較重，往左倒',11,'k')},i:s=>[['資料','17、18、19、21、'+s.x],['平均',r1(mean([17,18,19,21,s.x]))]],note:'下面兩條是左右兩邊「離支點的距離」各自加起來。一樣長就平衡。'});
/* 平方的格子重新分成五個一樣的正方形 */
D.sqr=dm('標準差是一個平均正方形的邊長',{v:'0 0 330 190',s:{t:0,k:1},play:['t',0,1,.2],sl:[['k','離均差放大',1,2,1,v=>v+' 倍']],d:s=>{const k=s.k,dv=[-3,-1,0,1,3].map(v=>v*k),c=k==1?10:6.6,cells=[];let x=14;const lab=[];dv.forEach(d=>{const a=Math.abs(d);for(let i=0;i<a*a;i++)cells.push([x+(i%a)*c,62+(i/a|0)*c,d<0?'#f7dfc6':'#c9d9fb',d<0?'o':'b']);lab.push([x+Math.max(a*c,14)/2,d]);x+=Math.max(a*c,14)+12});
 const side=2*k,u=ez(s.t/.8);let o='';cells.forEach((q,i)=>{const g=i/(side*side)|0,j=i%(side*side),tx1=20+g*62+(j%side)*c,ty1=130+(j/side|0)*c,v=ez(u*1.6-i/cells.length*.6);o+=rc(mix(q[0],tx1,v),mix(q[1],ty1,v),c,c,q[2],q[3],.8)});
 if(u<.05)lab.forEach(([px,d])=>o+=tx([px,50],sg(d),9.5,'k'));o+=tx([165,16],u<.05?'每個離均差畫成一個正方形':u<1?'把格子平分給五筆資料':'每人分到一樣大的正方形',11,'k');
 if(s.t>=.85){const w=side*c;o+=rc(20,130,w,w,'n','r',2.4)+ln([20,130+w+7],[20+w,130+w+7],'r',2)+tx([20+w+6,130+w+8],'邊長 ＝ σ ＝ '+side,10,'r','start')}return o},i:s=>[['格子總數',String(20*s.k*s.k)],['變異數',s.t>=.85?String(4*s.k*s.k):'分完再看'],['標準差',s.t>=.85?String(2*s.k):'分完再看']],note:'資料 17、19、20、21、23。放大 2 倍時，格子變 4 倍，邊長變 2 倍。'});
D.askOut=ask('多一筆 50，誰變得多？',{q:'加一筆 $50$，平均和中位數誰變得多？',o:['中位數','平均','差不多'],a:1,ms:2600,v:'0 0 330 160',d:(t,k)=>{const A=axis(10,55,20,310,108,5),fall=ez(t/.35),u=ez((t-.35)/.65),v=t<.35?DOT0:[...DOT0,50],m=t<.35?20:mix(20,25,u),md=t<.35?20:mix(20,20.5,u);
 return A.s+stack(DOT0,A.X,108,'b',4)+cr([A.X(50),mix(30,104,fall)],5,'o')+tx([A.X(50),mix(16,90,fall)],'50',9.5,'o')+ln([A.X(m),38],[A.X(m),104],'r',2)+tx([A.X(m),30],'平均 '+fx(m,1),9.5,'r','start')+ln([A.X(md),104],[A.X(md),134],'g',2)+tx([A.X(md),144],'中位數 '+fx(md,1),9.5,'g')},r:'平均從 $20$ 跑到 $25$，中位數只從 $20$ 到 $20.5$。平均把每個數值都算進去，中位數只看排在中間的位置。'});
/* 整排一起動 */
D.march=dm('整排資料一起搬家',{v:'0 0 330 160',s:{t:0,m:0},loop:['t',0,1.5,.22],ch:[['m',['全部加 10','全部乘 2','全部乘 −1']]],d:s=>{const u=ez(s.t),a=[1,mix(1,2,u),mix(1,-1,u)][s.m],b=s.m?0:10*u,rg=[[10,40,5],[10,50,5],[-30,30,10]][s.m],A=axis(rg[0],rg[1],16,316,116,rg[2]),y=DOT0.map(v=>a*v+b),m=mean(y),q=sd(y);
 let o=A.s;DOT0.forEach((v,i)=>{const col=PAL[i];o+=cr([A.X(v),40],4.5,'n',col,1.4)+cr([A.X(y[i]),106-(s.m==2?Math.sin(Math.PI*u)*i*9:0)],4.5,col)});o+=tri(A.X(m),119,'r')+rc(A.X(m-q),134,Math.max(1,A.X(m+q)-A.X(m-q)),6,'r','n')+tx([A.X(m),150],'寬度 2σ ＝ '+fx(2*q,1),9,'r');return o+tx([12,18],'空心圈是原來的位置',9,'m','start')},i:s=>{const u=ez(s.t),a=[1,mix(1,2,u),mix(1,-1,u)][s.m],b=s.m?0:10*u;return[['平均',fx(a*20+b,1)],['標準差',fx(Math.abs(a)*2,1)]]},note:'五種顏色代表五筆資料。看紅色長條的長度有沒有改變。'});
D.askShift=ask('每筆加 10，標準差怎麼變？',{q:'每筆資料都加 $10$，標準差會怎樣？',o:['也加 10','不變','變小'],a:1,ms:2400,v:'0 0 330 150',d:(t,k)=>{const u=ez(t),A=axis(14,36,20,310,104,2),y=DOT0.map(v=>v+10*u),m=20+10*u;let o=A.s;DOT0.forEach(v=>o+=cr([A.X(v),32],4.5,'n','m',1.2));o+=stack(y,A.X,104,'b',4.5)+tri(A.X(m),107,'r')+rc(A.X(m-2),122,A.X(m+2)-A.X(m-2),6,'r','n')+tx([A.X(m),140],t>=1?'長度還是一樣':'紅條表示分散',9,'r');if(u>0)o+=arw([A.X(20),56],[A.X(20+10*u),56],'o',2)+tx([A.X(20+5*u),46],'+10',10,'o');return o},r:'整排一起往右走，彼此的距離沒有變，離均差也沒有變。平均加 $10$，標準差還是 $2$。'});
/* 標準差畫成一樣寬 */
D.askTwo=ask('17 和 37 顆，誰比較突出？',{q:'接直尺愈短愈好，夾豆子愈多愈好。誰比較突出？',o:['乙','甲','不能比'],a:1,ms:3000,v:'0 0 330 170',d:(t,k)=>{const u=ez(t/.75),line=(y,name,m,q,val,c,a0,b0,step,flip,who)=>{const X=v=>{const p=30+(v-a0)/(b0-a0)*276,z=(v-m)/q*(flip?-1:1);return mix(p,168+z*62,u)};let o=ln([14,y],[318,y],'m',1.2)+tx([14,y-42],name,10,'k','start');
 for(let v=a0;v<=b0;v+=step){const x=X(v);if(x>16&&x<316)o+=ln([x,y-3],[x,y+3],'m',1)+tx([x,y+11],String(v),8,'m')}
 o+=ln([X(m),y-24],[X(m),y],'r',1.6)+tx([X(m),y-30],'平均 '+m,8.5,'r')+cr([X(val),y-7],6,c)+tx([X(val),y-21],who,10,c);if(t>.75){o+=ln([X(m),y-10],[X(val),y-10],c,2.6)}return o};
 let o=line(58,'接直尺（百分之一秒）',20,2,17,'b',10,30,2,1,'甲 17')+line(132,'夾豆子（顆）',30,5,37,'o',0,60,5,0,'乙 37');if(t>=1)o+=tx([168,161],'甲 1.5 個 σ，乙 1.4 個 σ',11,'k');return o},r:'把兩邊的一個 $\\sigma$ 畫成一樣寬，再讓「比較好」都朝右。甲離平均 $1.5$ 個標準差，乙 $1.4$ 個，甲稍微突出。'});
/* 用自己的 σ 當尺 */
D.ruleZ=dm('拿標準差當尺，一格一格量',{v:'0 0 330 180',s:{t:0,y:37},play:['t',0,1,.3],sl:[['y','乙夾到的顆數',20,45,1,v=>v+' 顆']],d:s=>{const u=c01(s.t),row=(y,name,m,q,val,c,who)=>{const z=(val-m)/q,W=50,X=a=>165+a*W;let o=tx([12,y-38],name+'　平均 '+m+'、σ ＝ '+q,9.5,'k','start')+ln([16,y],[316,y],'m',1.2);for(let i=-2;i<=2;i++)o+=ln([X(i),y-3],[X(i),y+3],i?'m':'r',1.4)+tx([X(i),y+12],String(m+i*q),8.5,i?'m':'r');
 const len=Math.min(u*3,Math.abs(z)),sgn=z<0?-1:1;for(let i=0;i<len-1e-9;i++){const w=Math.min(1,len-i),a=X(sgn*i),b=X(sgn*(i+w));o+=rc(Math.min(a,b),y-14,Math.abs(b-a),10,i%2?'f':c=='b'?'#9db8f5':'#f2cf9f',c,1)}o+=cr([X(z),y-9],5,c)+tx([X(z),y-24],who+' '+val,9.5,c);if(len>=Math.abs(z)-1e-9&&u>0)o+=tx([316,y-38],(z<0?'往小 ':'往大 ')+r2(Math.abs(z))+' 格',10,c,'end');return o};
 return row(62,'甲（百分之一秒）',20,2,17,'b','甲')+row(146,'乙（顆）',30,5,s.y,'o','乙')},i:s=>[['甲的 z',s.t>=1?'−1.5':'量量看'],['乙的 z',s.t>=1?sg((s.y-30)/5):'量量看']],note:'按「播放」開始量。一格就是那個項目的一個標準差。'});
/* 比重從 0 掃到 100% */
const zW=(w,f)=>WHO.map((n,i)=>w*(f?1:-1)*zt[i]+(1-w)*zb[i]),rankAt=(w,f,i)=>{const V=zW(c01(w),f);return V.filter((q,j)=>q>V[i]+1e-9||(j<i&&q>V[i]-1e-9)).length};
D.mix=dm('比重改變，名次怎麼換？',{v:'0 0 330 180',s:{w:0,f:0},loop:['w',0,1.2,.12],ch:[['f',['時間有變號','時間忘了變號']]],sl:[['w','接尺時間的比重',0,1,.05,v=>Math.round(Math.min(1,v)*100)+'%']],d:s=>{const w=c01(s.w),V=zW(w,s.f);let o=ln([16,92],[318,92],'m',1.2)+tx([10,92],'0',8,'m');V.forEach((v,i)=>{let pos=0;for(let n=-5;n<=5;n++)pos+=rankAt(w+n*.005,s.f,i)/11;const x=26+pos*37,h=v*38,c=i<2?(i?'r':'b'):'m';o+=rc(x,h>=0?92-h:92,24,Math.max(.5,Math.abs(h)),i<2?(i?'#f8d7d2':'#c9d9fb'):'#e6eaf0',c,1.3)+tx([x+12,h>=0?102:82],WHO[i],12,c=='m'?'k':c)+tx([x+12,h>=0?92-h-8:92-h+8],sg(v),8,'k')});
 return o+tx([165,12],'時間占 '+Math.round(w*100)+'%，豆子占 '+Math.round(100-w*100)+'%',11,'k')+tx([165,172],'左邊分數高，右邊分數低',9,'m')},i:s=>{const L=comp(c01(s.w),s.f);return[['最前面',L.filter(p=>L[0].v-p.v<1e-9).map(p=>p.n).join('、')],['A 和 B',(()=>{const V=zW(c01(s.w),s.f);return V[0]>V[1]+1e-9?'A 較高':V[1]>V[0]+1e-9?'B 較高':'一樣高'})()]]},note:'藍色是 A，紅色是 B。看它們在哪一個比重互換位置。'});
/* 形狀 */
const HC=(()=>{const C=Array(10).fill(0);SK.forEach(x=>C[Math.floor((x-14)/2)]++);return C})();
D.askShape=ask('標準化後形狀會變嗎？',{q:'這組資料換成 $z$ 分數，直方圖會怎麼變？',o:['變對稱','形狀不變','變成鐘形'],a:1,ms:3200,v:'0 0 330 170',d:(t,k)=>{const m=mean(SK),q=sd(SK),u=ez(t/.45),w=ez((t-.55)/.45);let o=ln([14,136],[318,136],'m',1.2);const L=75,W=18,x0=v=>L+(v-14)/2*W,xm=x0(m),cen=mix(xm,165,u),kk=mix(1,24/(q/2*W),w);
 HC.forEach((n,i)=>{const a=cen+(x0(14+2*i)-xm)*kk;o+=rc(a,136-n*16,W*kk,n*16,'#c9d9fb','b',1)});
 for(const i of[0,2,4,6,8,10]){const v=14+2*i,x=cen+(x0(v)-xm)*kk;if(x>16&&x<316)o+=tx([x,147],w<.5?fx(v-m*u,0):fx((v-m)/q,1),w<.5?8:7.5,'m')}
 return o+ln([cen,22],[cen,136],'r',1.2,DS)+tx([cen+4,20],t<.45?'平均':'平均搬到 0',9,'r','start')+tx([165,162],t<.01?'原始資料 x':t<.55?'第一步：減平均':t<1?'第二步：除以 σ':'z 分數：寬度變了，高低順序沒變',10,'k')},r:'減平均是整個圖平移，除以 $\\sigma$ 是橫向等比例縮放。哪一邊拖得長，還是哪一邊拖得長。'});
/* 落球堆出鐘形 */
const GB=(()=>{let s=12345;const r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;return Array.from({length:300},()=>Array.from({length:10},()=>r()<.5?0:1))})();
D.drop=dm('很多個小影響加起來',{v:'0 0 330 200',s:{t:0},play:['t',0,1,.11],d:s=>{const u=c01(s.t),n=Math.floor(u*300),C=Array(11).fill(0);for(let i=0;i<n;i++)C[sumA(GB[i])]++;let o='';for(let r=0;r<10;r++)for(let j=0;j<=r;j++)o+=cr([165+(j-r/2)*24,18+r*7.6],1.6,'m');
 const M=Math.max(20,...C),H=82;C.forEach((c,i)=>{const h=c/M*H;o+=rc(165+(i-5)*24-10,182-h,20,h,i>=4&&i<=6?'#9db8f5':'#dfe8fb','b',1)+(c?tx([165+(i-5)*24,182-h-6],String(c),7.5,'k'):'')});
 if(n<300&&u>0){const p=GB[n],ph=(u*300-n)*10,r=Math.floor(ph),a=sumA(p.slice(0,r)),x=165+(a-r/2+(p[r]-.5)*(ph-r))*24;o+=cr([x,14+ph*7.6],4,'r')}return o+ln([30,182],[300,182],'m',1.2)+tx([165,192],'深藍色是中間三格',8.5,'b')},i:s=>{const n=Math.floor(c01(s.t)*300);let m=0;for(let i=0;i<n;i++){const a=sumA(GB[i]);if(a>=4&&a<=6)m++}return[['球數',String(n)],['中間三格占',n?Math.round(m/n*100)+'%':'尚無']]},note:'每顆球碰 10 次釘子，每次往左或往右。中間三格約是平均 ±1σ，理論上約 66%，鐘形曲線是 68%。'});
/* 變異的總量像預算 */
D.budget=dm('離得遠的資料要花很多額度',{v:'0 0 330 150',s:{t:0,k:2},play:['t',0,1,.3],sl:[['k','至少離 <i>k</i> 個 σ',2,4,.5,v=>fx(v,1)]],d:s=>{const k=s.k,c=k*k,max=Math.floor(20/c+1e-9),used=c01(s.t)*max,X=v=>15+v*15;let o=tx([15,16],'全部離均差平方和＝20 份 σ²',10,'k','start');for(let i=0;i<20;i++)o+=rc(X(i),28,15,24,'#eef3fd','l',1);
 for(let i=0;i<used-1e-9;i++){const w=Math.min(1,used-i);o+=rc(X(i*c),28,c*w*15,24,i%2?'#f2cf9f':'#f8d7d2','r',1.6)+(w>=1?tx([X(i*c+c/2),40],'第'+(i+1)+'筆',c<4?7.5:9,'r'):'')}
 o+=tx([15,70],'每一筆遠的資料，至少花掉 k² ＝ '+r2(c)+' 份',10,'r','start');for(let i=0;i<20;i++){const on=i<Math.floor(used+1e-9);o+=cr([23+i*15,102],5.5,on?'r':'b')}
 if(s.t>=1)o+=tx([15,128],'最多 '+max+' 筆，20 筆中占 '+Math.round(max*5)+'%',11,'k','start')+tx([15,142],'上限 1／k² ＝ '+fx(100/c,1)+'%',9.5,'m','start');return o},i:s=>[['k',fx(s.k,1)],['上限 1／k²',fx(100/s.k**2,1)+'%']],note:'以 20 筆資料為例。額度用完，就放不下更多離得遠的資料。'});
/* 減平均、除以 σ：點整排移動 */
D.zmove=dm('資料怎麼變成 z 分數？',{v:'0 0 330 150',s:{t:0,d:0},loop:['t',0,2.6,.45],ch:[['d',['接尺時間','夾豆子顆數']]],d:s=>{const v=s.d?ZD.b:ZD.t,m=mean(v),q=sd(v),u=ez(s.t),w=ez(s.t-1.2),y=v.map(x=>(x-m*u)/mix(1,q,w)),X=a=>24+(a+(s.d?12:6))/(s.d?52:32)*288;
 let o=ln([14,98],[318,98],'m',1.2);for(let a=s.d?-10:-5;a<=(s.d?40:25);a+=5)o+=ln([X(a),95],[X(a),101],a?'m':'r',a?1:2)+tx([X(a),111],String(a),8.5,a?'m':'r');o+=stack(y,X,98,w>=1?'g':u>=1?'o':'b',4.2);const my=mean(y),sy=sd(y);o+=tri(X(my),117)+rc(X(my-sy),130,X(my+sy)-X(my-sy),5,'r','n');return o+tx([165,16],s.t<.05?'原始資料':s.t<1.2?'第一步：每筆減去平均':s.t<2.2?'第二步：每筆除以 σ':'z 分數：中心 0、寬度 1',11,'k')+tx([X(my),142],'紅條：平均 ± 1σ',8.5,'r')},i:s=>{const v=s.d?ZD.b:ZD.t,m=mean(v),q=sd(v),u=ez(s.t),w=ez(s.t-1.2);return[['平均',fx(m*(1-u)/mix(1,q,w),1)],['標準差',fx(q/mix(1,q,w),1)]]}});
/* 換班級，z 跟著變 */
D.groupMove=dm('同一個成績，換一班比',{v:'0 0 330 150',s:{t:0},loop:['t',0,1,.14],d:s=>{const m=18.5-2.5*Math.cos(2*Math.PI*s.t),q=2,A=axis(10,30,20,310,112,2),P=Array.from({length:81},(_,i)=>{const x=10+i/4;return[A.X(x),112-60*Math.exp(-(((x-m)/q)**2)/2)]}),z=(18-m)/q;return A.s+pt(P,'b',2)+ln([A.X(m),52],[A.X(m),112],'b',1.2,DS)+tx([A.X(m),44],'班平均 '+fx(m,1),9,'b')+ln([A.X(18),34],[A.X(18),112],'r',2)+tx([A.X(18),26],'你：18',9.5,'r')+arw([A.X(m),74],[A.X(18),74],'o',2)+tx([165,11],'z ＝ '+(z>0.005?'+':z<-.005?'−':'')+fx(Math.abs(z),1),13,'k')+tx([165,142],'時間（百分之一秒），愈短愈快',8.5,'m')},i:s=>{const m=18.5-2.5*Math.cos(2*Math.PI*s.t);return[['你的時間','18（不變）'],['和班上比',m>18.05?'比平均快':m<17.95?'比平均慢':'剛好平均']]}});

/* 照片疊圖：蹺蹺板的支點當成平均數 */
D.phSee=pho('ph-5-8-seesaw','把支點當成平均數',{o:(t,s)=>{if(t<=0)return'';const X=a=>534+(a-20)*40,u=c01(t/.35),w=c01((t-.35)/.4);
 let h=pg([[534,284],[516,322],[552,322]],'r','#ffffff',5)+ht([534,372],'支點＝平均 20',36,'r');
 [17,18,19,21,25].forEach((v,i)=>{if(u*5<i)return;h+=rc(X(v)-17,240,34,34,'b','#ffffff',5)+ht([X(v),232],String(v),32,'b')});
 if(w>0)[[17,150],[18,110],[19,70],[21,150],[25,110]].forEach(([v,y])=>{const x=534+(X(v)-534)*w;h+=hl([[534,y],[x,y]],v<20?'o':'b',7);if(w>=1)h+=ht([(534+X(v))/2,y-10],String(Math.abs(v-20)),32,v<20?'o':'b')});
 if(t>.8)h+=ht([250,415],'左：3＋2＋1＝6',36,'o')+ht([700,415],'右：1＋5＝6',36,'b');return h},note:'五個方塊代表資料 17、18、19、21、25（疊上去的示意）。看上面的線：左右離支點的距離加起來一樣多，所以平均數是平衡點。'});

});
