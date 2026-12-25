U('7-4',(D,F,H)=>{
const PI=Math.PI,dn4=v=>(Math.floor(v*1e4+1e-6)/1e4).toFixed(4),sc=v=>{if(v>=.01)return String(+v.toPrecision(2));const e=Math.floor(Math.log10(v));let m=v/10**e,k=e;if(m>=9.95){m=1;k++}return m.toFixed(1)+'×10⁻'+String(-k).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')},O74=(c,r,f='n',col='k',w=1.6)=>cr(c,r,f,col,w);
/* 單位圓上的內接與外切正 n 邊形 */
const inP=(n,r,o)=>ngon(n,r,o,0),outP=(n,r,o)=>ngon(n,r/Math.cos(PI/n),o,180/n);
/* 量圓：紙條繞一圈再拉直 */
const meas=()=>{const c=[62,66],r=40;return O74(c,r,'f','b',2)+ln([22,66],[102,66],'r',1.8,DS)+tx([62,56],'直徑',10,'r')+arc(c,r+5,20,340,'o',4)+arw([113,66],[140,66],'m',1.6)+rc(148,58,172,16,'#fbe3c0','o',1.4)+tx([234,66],'拉直的紙條＝周長',10)+tx([62,124],'紙條繞一圈',9,'m')+tx([234,90],'量出長度',9,'m')};
F.meas=()=>svg('0 0 330 134',meas(),'用紙條量圓的周長與直徑');H.meas=F.meas;
/* 正六邊形 */
F.hex=()=>{const o=[165,95],r=78,P=inP(6,r,o);let h=O74(o,r)+pg(P,'f','b',2);P.forEach(p=>h+=ln(o,p,'m',1,DS));
 h+=tx([o[0]+40,o[1]+10],'1',12,'r')+tx([(P[0][0]+P[1][0])/2+10,(P[0][1]+P[1][1])/2-5],'1',12,'r')+arc(o,18,0,60,'o',1.6)+tx([o[0]+28,o[1]-15],'60°',10,'o')+cr(o,2.5,'k')+tx([o[0]-9,o[1]+11],'O',10);return svg('0 0 330 190',h,'半徑為 1 的圓內接正六邊形')};
H.hex=()=>svg('0 0 200 190',O74([100,95],78)+cr([100,95],2.5,'k')+ln([100,95],[178,95],'m',1.2)+tx([140,85],'半徑 1',10)+cr([178,95],2.5,'k'),'半徑為 1 的圓，供作圖');
F.both=()=>{const o=[165,100],r=72;const A=outP(6,r,o),B=inP(6,r,o);return svg('0 0 330 204',pg(A,'n','o',2)+O74(o,r)+pg(B,'n','b',2)+cr(o,2.5,'k')+ln(o,[o[0]+r,o[1]],'m',1,DS)+tx([o[0]+36,o[1]+9],'1',11)+tx([50,40],'外切（橘）',10,'o')+tx([285,40],'內接（藍）',10,'b'),'內接與外切正六邊形把圓夾在中間')};
/* 任意邊數 */
D.poly=dm('邊數變多，看兩個多邊形',{v:'0 0 330 190',s:{n:6},sl:[['n','邊數 <i>n</i>',3,60,1,v=>v+' 邊']],b:[['6 邊',s=>{s.n=6}],['12 邊',s=>{s.n=12}],['加倍',s=>{s.n=Math.min(60,s.n*2)},'pri',s=>s.n*2>60]],
 d:s=>{const o=[165,95],r=62;return pg(outP(s.n,r,o),'n','o',1.8)+O74(o,r,'n','k',1)+pg(inP(s.n,r,o),'n','b',1.8)+tx([48,20],'外切（橘）',10,'o')+tx([282,20],'內接（藍）',10,'b')+cr(o,2,'k')},
 i:s=>{const a=s.n*Math.sin(PI/s.n),b=s.n*Math.tan(PI/s.n);return[['內接半周長',fx(a,3)],['外切半周長',fx(b,3)],['上下相差',fx(b-a,3)]]},note:'圓的半徑是 1，半周長就是 π。'});
F.poly=dfig(D.poly,{n:12});
/* 加倍公式的圖 */
const dblg=()=>{const o=[165,200],r=170,P=t=>[o[0]+r*Math.cos(t*RD),o[1]-r*Math.sin(t*RD)],A=P(128),B=P(52),C=P(90),M=[165,A[1]];
 return arc(o,r,40,140,'k',1.6)+ln(o,A,'m',1.2)+ln(o,B,'m',1.2)+ln(o,C,'m',1.2,DS)+ln(A,B,'b',2.6)+ln(A,C,'r',2.6)+ln(C,B,'r',2.6)+[A,B,C,M,o].map(p=>cr(p,3,'k')).join('')+pt([[M[0]+10,M[1]],[M[0]+10,M[1]+10],[M[0],M[1]+10]],'k',1)+
 tx([A[0]-11,A[1]],'A',12)+tx([B[0]+11,B[1]],'B',12)+tx([C[0],C[1]-12],'C',12)+tx([M[0]+13,M[1]+19],'M',12)+tx([o[0]+13,o[1]],'O',12)+tx([133,M[1]+14],'s／2',11,'b','middle','n')+tx([121,48],'t',13,'r')+tx([100,146],'1',12,'k','middle','n')};
F.dbl=()=>svg('0 0 330 214',dblg(),'弦 AB 與弧中點 C');H.dbl=F.dbl;
/* 一次一次加倍 */
const seq=k=>{const L=[];let s=1,n=6;for(let i=0;i<=k;i++){L.push([n,s]);s=s/Math.sqrt(2+Math.sqrt(4-s*s));n*=2}return L};
D.dbl=dm('按一下，邊數加倍',{v:'0 0 330 190',s:{k:0},b:[['加倍',s=>{s.k++},'pri',s=>s.k>=7],['重來',s=>{s.k=0}]],
 d:s=>{let h=tx([50,14],'邊數',10,'m')+tx([150,14],'邊長',10,'m')+tx([262,14],'半周長（小於 π）',10,'m')+ln([12,24],[318,24],'m',1);seq(s.k).forEach(([n,a],i)=>{const y=36+i*20,c=i==s.k?'r':'k';h+=tx([50,y],String(n),11,c)+tx([150,y],i?fx(a,4):'1',11,c)+tx([262,y],i?dn4(n*a/2):'3',11,c)});return h},
 i:s=>{const[n,a]=seq(s.k).at(-1);return[['目前邊數',n],['和 π 的差距',sc(PI-n*a/2)]]},note:'起點是正六邊形，邊長 1。'});
F.dbl6=dfig(D.dbl,{k:4});
/* 放大差距 */
const Z=[1,4,16,64,256,1024];
D.gap=dm('用放大鏡看上下界',{v:'0 0 330 130',s:{k:0,z:0},sl:[['k','加倍次數',0,6,1,v=>6*2**v+' 邊'],['z','放大倍率',0,5,1,v=>Z[v]+' 倍']],
 d:s=>{const n=6*2**s.k,a=n*Math.sin(PI/n),b=n*Math.tan(PI/n),w=.36/Z[s.z],X=v=>165+(v-PI)/w*145,y=66;let h=ln([14,y],[316,y],'m',1.4)+ln([165,y-28],[165,y+14],'r',2)+tx([165,y-37],'π',13,'r');
  const lo=Math.max(14,X(a)),hi=Math.min(316,X(b));h+=ln([lo,y],[hi,y],'g',6,'stroke-opacity=".45"');
  [[a,'b','下界',y+26],[b,'o','上界',y+44]].forEach(([v,c,t,ty])=>{const x=X(v),out=x<14||x>316,q=Math.max(14,Math.min(316,x));h+=(out?tx([q,y],x<14?'◀':'▶',12,c):cr([q,y],5,c))+ln([q,y+8],[q,ty-8],c,.8)+tx([Math.max(96,Math.min(234,q)),ty],`${t}：和 π 差 ${sc(Math.abs(v-PI))}${out?'（在外面）':''}`,10,c)});
  return h+tx([165,13],'畫面左右兩端各離 π 約 '+sc(w),9,'m','middle','z')},
 i:s=>{const n=6*2**s.k;return[['π 減下界',sc(PI-n*Math.sin(PI/n))],['上界減 π',sc(n*Math.tan(PI/n)-PI)]]}});
F.gap=dfig(D.gap,{k:2,z:2});
F.quar=()=>{let h='';[6,12,24,48].forEach((n,i)=>{const e=PI-n*Math.sin(PI/n),H0=e/(PI-3)*108,x=34+i*76;h+=rc(x,130-H0,40,H0,'f','b',1.4)+tx([x+20,130-H0-10],['0.14','0.036','0.009','0.0022'][i],10)+tx([x+20,144],n+' 邊',10)});return svg('0 0 330 156',h+ln([20,130],[316,130],'m',1.2),'正 6、12、24、48 邊形的誤差長條')};
/* 時間軸 */
F.hist=()=>{let h=arw([14,70],[320,70],'m',1.6);[[50,'阿基米德','約西元前 250 年','96 邊','b'],[166,'劉徽','約西元 263 年','192 邊以上','g'],[274,'祖沖之','約西元 480 年','355／113','r']].forEach(([x,a,b,c,k])=>{h+=cr([x,70],6,k)+tx([x,26],a,12,k)+tx([x,46],b,9,'m')+tx([x,92],c,11,k,'middle',/[邊]/.test(c)?'z':'n')});return svg('0 0 330 108',h,'三位數學家的年代')};
/* 計算機的陷阱 */
const DG=[6,10,0];
const flo=d=>{const r=v=>d?+v.toPrecision(d):v;let a=1,b=1;const L=[];for(let m=0;m<=30;m++){const n=6*2**m;L.push([n*a/2,n*b/2]);a=r(Math.sqrt(Math.max(0,r(2-r(Math.sqrt(r(4-r(a*a))))))));b=r(b/r(Math.sqrt(r(2+r(Math.sqrt(r(4-r(b*b))))))))}return L};
D.float=dm('同一個公式，兩種寫法',{v:'0 0 330 190',s:{m:5,d:2},sl:[['m','加倍次數',0,30]],ch:[['d',['保留 6 位','保留 10 位','電腦（約 16 位）']]],
 d:s=>{const L=flo(DG[s.d]);return plt({x:[0,31],y:[0,7],w:330,h:190,xt:[5,10,15,20,25,30],yt:[1,2,3,4,5,6],xl:'次數',yl:'半周長'},(P,fn)=>ln(P(0,PI),P(31,PI),'g',1,DS)+pt(L.map((v,m)=>P(m,Math.min(7,v[0]))),'r',1.8)+pt(L.map((v,m)=>P(m,v[1])),'b',1.8)+cr(P(s.m,Math.min(7,L[s.m][0])),4.5,'r')+cr(P(s.m,L[s.m][1]),3,'b')+tx([P(3,6.2)[0],P(3,6.2)[1]],'紅：原公式',10,'r','start','z')+tx([P(3,5.4)[0],P(3,5.4)[1]],'藍：改寫後',10,'b','start','z'))},
 i:s=>{const[a,b]=flo(DG[s.d])[s.m];return[['原公式',fx(a,3)],['改寫後',fx(b,3)],['邊數',(6*2**s.m).toLocaleString()]]},note:'綠色虛線是 π。'});
F.float=dfig(D.float,{m:27,d:2});
/* 階梯 */
const stair=(k,o,r)=>{const m=2**k,Q=[];for(let i=0;i<=m;i++){const t=i*PI/2/m;Q.push([r*Math.cos(t),r*Math.sin(t)])}const q=[Q[0]];for(let i=1;i<=m;i++)q.push([Q[i-1][0],Q[i][1]],Q[i]);
 const A=[...q,...q.slice().reverse().map(p=>[-p[0],p[1]]),...q.map(p=>[-p[0],-p[1]]),...q.slice().reverse().map(p=>[p[0],-p[1]])];return A.map(p=>[o[0]+p[0],o[1]-p[1]])};
F.stairs=()=>{let h='';[0,1,3].forEach((k,i)=>{const o=[55+i*110,55];h+=O74(o,44,'f','b',1.4)+pt(stair(k,o,44),'r',1.8)+tx([o[0],113],['開始','摺 1 次','摺 3 次'][i],10)});return svg('0 0 330 122',h,'正方形的角摺進去，愈來愈像圓')};H.stairs=F.stairs;
/* 面積 */
F.area=()=>{const o=[165,95],r=80,P=inP(12,r,o);let h=O74(o,r,'n','m',1)+pg(P,'n','b',1.6)+pg([o,P[0],P[1],P[2]],'#fbe3c0','o',1.8)+ln(o,P[1],'r',1.6)+ln(P[0],P[2],'r',1.6,DS);for(let i=0;i<12;i+=2)h+=ln(o,P[i],'m',1);
 return svg('0 0 330 190',h+cr(o,2.5,'k')+tx([o[0]-9,o[1]+10],'O',10)+tx([P[0][0]+11,P[0][1]],'A',11)+tx([P[1][0]+9,P[1][1]-7],'C',11)+tx([P[2][0]+3,P[2][1]-10],'B',11),'正十二邊形切成六塊箏形')};

F.hex0=H.hex;

/* ===== 會動的圖 ===== */
const ez=f=>f<0?0:f>1?1:f*f*(3-2*f),pol=(o,r,a)=>[o[0]+r*Math.cos(a),o[1]-r*Math.sin(a)];
/* 引發：滾一圈走多遠 */
D.askRoll=ask('滾一圈走多遠？',{q:'輪子的直徑是 $1$。滾一整圈，大約走多遠？',o:['2 多一點','3 多一點','剛好 4'],a:1,ms:2600,v:'0 0 330 170',
 d:t=>{const r=35,x0=20,y=120,d=70,e=ez(t),L=PI*d*e,c=[x0+r+L,y-r],a=-PI/2-e*2*PI;let h=ln([8,y],[322,y],'m',1.4)+ln([x0+r,y],[x0+r+L,y],'o',4);
  for(let i=0;i<=3;i++){const x=x0+r+i*d;h+=ln([x,y-5],[x,y+7],'k',1.3)+tx([x,y+18],String(i),11,'m')}
  h+=cr(c,r,'f','b',2)+ln(c,pol(c,r,a),'r',1.6)+cr(pol(c,r,a),4.5,'r')+cr(c,2.5,'k')+tx([165,160],'地上的刻度：幾個直徑',10,'m');if(t>=1)h+=tx([x0+r+PI*d,y-2*r-14],'約 3.14 個直徑',12,'r');return h},
 r:'輪子滾一圈，走了三個直徑再多一點。這個倍數就是圓周率 $\\pi\\approx3.14$。'});
/* 圓規一段一段截 */
D.compass=dm('圓規截六次，繞一圈',{v:'0 0 330 200',s:{t:0},play:['t',0,6,.9],
 d:s=>{const o=[105,90],r=68,k=Math.min(5,Math.floor(s.t)),f=Math.min(1,s.t-k),n=Math.floor(s.t+1e-9),P=i=>pol(o,r,i*PI/3);let h=cr(o,r,'n','k',1.4)+cr(o,2.5,'k')+cr(P(0),4,'r');
  for(let i=0;i<n;i++)h+=ln(P(i),P(i+1),'b',2.6)+cr(P(i+1),4,'r');
  if(s.t>0&&s.t<6){const c=P(k),a0=k*60+90,a1=k*60+120,a=a0+(a1-a0)*ez(f),q=[c[0]+r*Math.cos(a*RD),c[1]-r*Math.sin(a*RD)];h+=arc(c,r,a0,a,'o',2.4)+ln(c,q,'o',1.4,DS)+cr(c,3,'o')+cr(q,3,'o')}
  const x0=20,u=45,y=178;h+=ln([x0,y],[x0+u*n,y],'b',7);for(let i=0;i<=n;i++)h+=ln([x0+u*i,y-7],[x0+u*i,y+7],'k',1);h+=ln([x0,y+13],[x0+2*PI*u,y+13],'r',3)+tx([250,70],`已截 ${n} 段`,13,'b')+tx([250,95],`長度 ${n} 個半徑`,11,'k')+tx([250,130],'下面藍：六邊形',10,'b')+tx([250,146],'紅：圓周長',10,'r');return h},
 i:s=>{const n=Math.floor(s.t+1e-9);return[['多邊形周長',n+' 個半徑'],['圓周長','約 6.28 個半徑']]},note:'看下面兩條線：藍色每截一次多一個半徑，截六次剛好回到起點。紅色的圓周還更長，所以 π 大於 3。'});
/* 頂點長出來，外角切掉 */
D.bulge=dm('邊數加倍，裡外一起貼上去',{v:'0 0 330 200',s:{t:0},loop:['t',0,4.6,.6],
 d:s=>{const o=[92,105],r=72,k=Math.min(3,Math.floor(s.t)),f=s.t>=4?1:ez((s.t-k)*1.6-.3),n=6*2**k,h=PI/n,m=Math.cos(h)+(1-Math.cos(h))*f,D0=1/Math.cos(h)-(1/Math.cos(h)-1)*f,I=[],O=[];
  for(let i=0;i<n;i++){const a=2*PI*i/n;I.push(pol(o,r,a),pol(o,r*m,a+h));const q=(D0-Math.cos(h))/Math.sin(h),u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]],b=a+2*h,w=[Math.cos(b),Math.sin(b)],z=[Math.sin(b),-Math.cos(b)];O.push([o[0]+r*(u[0]+q*v[0]),o[1]-r*(u[1]+q*v[1])],[o[0]+r*(w[0]+q*z[0]),o[1]-r*(w[1]+q*z[1])])}
  const Y=v=>175-(v-2.8)/.7*150,lo=n*Math.sin(h),lo2=2*n*Math.sin(h/2),up=n*Math.tan(h),up2=2*n*Math.tan(h/2),L=lo+(lo2-lo)*f,U=up+(up2-up)*f;
  let g=pg(O,'n','o',1.8)+cr(o,r,'n','k',1)+pg(I,'n','b',1.8)+ln([206,Y(PI)],[318,Y(PI)],'r',1.6,DS)+tx([200,Y(PI)],'π',12,'r');
  g+=rc(218,Y(L),30,175-Y(L),'f','b',1.6)+rc(270,Y(U),30,175-Y(U),'#fbe3c0','o',1.6)+ln([206,175],[318,175],'m',1.2)+tx([233,188],'內接',10,'b')+tx([285,188],'外切',10,'o')+tx([233,Y(L)+12],fx(L,3),9,'b')+tx([285,Y(U)-9],fx(U,3),9,'o')+tx([92,11],`${f<.99?n:2*n} 邊`,13,'k');return g},
 note:'看右邊兩根長條：藍色內接只會長高，橘色外切只會變矮，π 一直夾在中間。長條底部不是 0。'});
/* 拱橋切半 */
D.sag=dm('弧切得愈細，多走的路剩多少？',{v:'0 0 330 190',s:{t:0},loop:['t',0,2.8,.45],
 d:s=>{const o=[108,212],R=140,k=Math.min(1,Math.floor(s.t)),f=s.t>=2?1:ez((s.t-k)*1.5-.3),n=2**k,th=PI/2/n,P=[];for(let i=0;i<n;i++){const a=PI/4+th*i;P.push(pol(o,R,a),pol(o,R*(Math.cos(th/2)+(1-Math.cos(th/2))*f),a+th/2))}P.push(pol(o,R,3*PI/4));
  const A=[];for(let i=0;i<=60;i++)A.push(pol(o,R,PI/4+PI/2*i/60));let h=pg([...A,...P.slice().reverse()],'#fbe3c0','n',0)+pt(A,'o',2.4)+pt(P,'b',2.4)+P.map(p=>cr(p,3,'k')).join('')+tx([108,150],`切成 ${f<.99?n:2*n} 段`,12,'k')+tx([108,170],'藍：弦　橘：弧',10,'m');
  const ex=m=>PI/2-m*2*Math.sin(PI/4/m),V=[1,2,4];h+=tx([262,18],'多走的路（總和）',10,'k');V.forEach((m,i)=>{const show=i<=k||(i==k+1&&f>0);if(!show)return;const v=i==k+1?ex(V[k])+(ex(m)-ex(V[k]))*f:ex(m),H=v/ex(1)*120,x=216+i*36;h+=rc(x,160-H,24,H,'#fbe3c0','o',1.4)+tx([x+12,160-H-9],Math.round(v/ex(1)*100)+'%',10,'o')+tx([x+12,172],m+' 段',9,'m')});return h+ln([208,160],[322,160],'m',1.2)},
 note:'看橘色縫隙：段數每變兩倍，多走的路只剩約四分之一，所以上下界收得很快。'});
/* 猜：差距變幾分之一 */
D.askGap=ask('加倍一次，差距剩多少？',{q:'內接 $6$ 邊形和 $\\pi$ 差約 $0.14$。換成 $12$ 邊形，差距約剩幾分之一？',o:['八分之一','二分之一','四分之一'],a:2,ms:3000,v:'0 0 330 180',
 d:t=>{const e=n=>PI-n*Math.sin(PI/n),E=e(6);let h=ln([14,146],[316,146],'m',1.2);[6,12,24,48].forEach((n,i)=>{const x=34+i*76,f=i?ez(t*3-(i-1)):1;h+=tx([x+22,160],n+' 邊',11,'k');if(!i){h+=rc(x,36,44,110,'f','b',1.6)+tx([x+22,25],'0.14',11,'b');return}
   if(t<=0){h+=rc(x,36,44,110,'n','m',1,DS)+tx([x+22,92],'？',20,'m');return}const p=e(n/2)/E,q=e(n)/E,v=(p+(q-p)*f)*110;if(f>0)h+=rc(x,146-v,44,v,'f','b',1.6);if(f>=1)h+=tx([x+22,146-v-10],['','0.036','0.009','0.0022'][i],11,'b')});return h},
 r:'每加倍一次，差距約剩四分之一：$0.14$、$0.036$、$0.009$、$0.0022$。'});
/* 階梯和圓比走路 */
const pathLen=P=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return L},upto=(P,L,d)=>{const Q=[P[0]];for(let i=1;i<P.length;i++){if(L[i]<=d)Q.push(P[i]);else{const f=(d-L[i-1])/(L[i]-L[i-1]||1);if(f>0)Q.push([P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]);break}}return Q};
D.race=dm('兩隻螞蟻一樣快，誰先走完？',{v:'0 0 330 180',s:{t:0,k:2},loop:['t',0,4.8,.7],sl:[['k','摺角次數',0,5]],
 d:s=>{const o=[88,90],r=72,S=stair(s.k,o,r),C=Array.from({length:181},(_,i)=>pol(o,r,i*PI/90)),d=Math.min(4,s.t),dc=Math.min(PI,s.t),u=2*r,a=upto(S,pathLen(S),d*u+1e-6),b=upto(C,pathLen(C),dc*u);
  let h=pg(S,'n','l',1.4)+cr(o,r,'n','l',1.4)+pt(a,'r',2.4)+pt(b,'b',2.4)+cr(a.at(-1),5,'r')+cr(b.at(-1),4,'b');
  h+=tx([250,40],'階梯走了',10,'r')+rc(190,52,d*30,14,'r','n')+rc(190,52,120,14,'n','m',1)+tx([250,80],fx(d,1)+'／4',11,'r')+tx([250,106],'圓走了',10,'b')+rc(190,118,dc*30,14,'b','n')+rc(190,118,PI*30,14,'n','m',1)+tx([250,146],fx(dc,1)+'／3.1',11,'b');return h},
 i:s=>[['每個象限的階梯數',2**s.k],['現在',s.t<PI?'兩隻都在走':s.t<4?'藍色到了，紅色還沒':'都到了']],note:'看兩個進度條：階梯切得再細，紅色仍要走 4，藍色只走約 3.1。位置貼近圓，長度沒有跟著貼近。'});
/* 猜：階梯的周長 */
D.askStair=ask('階梯摺到最後',{q:'紅色階梯一直摺下去，周長會怎樣？（直徑是 $1$）',o:['還是 4','變成 3.14','在兩者之間'],a:0,ms:4200,v:'0 0 330 190',
 d:t=>{const k=Math.min(6,Math.floor(t*11)),o=[165,62],r=54;let h=cr(o,r,'f','b',1.4)+pt(stair(k,o,r),'r',1.8)+tx([270,40],`摺 ${k} 次`,12,'k');
  const f=ez((t-.55)/.45);if(t>0){const u=68,x=30;h+=tx([15,144],'紅',10,'r')+tx([15,168],'藍',10,'b')+rc(x,138,4*u*Math.min(1,f*4/4),12,'r','n')+rc(x,162,PI*u*Math.min(1,f*4/PI),12,'b','n');for(let i=1;i<4;i++)if(f*4>i)h+=ln([x+i*u,136],[x+i*u,152],'#fff',2);if(f>=1)h+=tx([x+4*u+14,144],'4',12,'r')+tx([x+PI*u+20,168],'3.14',12,'b')}return h},
 r:'紅線拉直後一直是 $4$，圓是 $\\pi\\approx3.14$。橫的段加起來固定是 $2$，直的段也是 $2$。'});

/* 新邊長從哪裡來 */
D.dblwhy=dm('一條弦怎麼變成兩條短弦',{v:'0 0 330 200',s:{t:0},loop:['t',0,4.8,.7],
 d:s=>{const o=[100,170],R0=105,A=pol(o,R0,140*RD),B=pol(o,R0,40*RD),M=[o[0],A[1]],C=pol(o,R0,PI/2),k=Math.floor(Math.min(3,s.t)),f=ez(s.t-k),up=k>=3?f:0;
  let h=arc(o,R0,35,145,'k',1.4)+ln(o,A,'m',1)+ln(o,B,'m',1)+ln(A,B,'b',2.6)+tx([66,A[1]+13],'舊邊長 s',10,'b');
  if(s.t>=1)h+=ln(o,[o[0],o[1]+(M[1]-o[1])*(k==1?f:1)],'g',3);if(s.t>=2)h+=ln(M,[M[0],M[1]+(C[1]-M[1])*(k==2?f:1)],'r',3)+cr(C,3.5,'r');
  if(s.t>=3)h+=ln(A,[A[0]+(C[0]-A[0])*up,A[1]+(C[1]-A[1])*up],'o',3)+ln(C,[C[0]+(B[0]-C[0])*up,C[1]+(B[1]-C[1])*up],'o',3);
  h+=[[A,'A',-10,0],[B,'B',10,0],[C,'C',0,-11],[M,'M',10,10],[o,'O',11,0]].map(([p,n,x,y])=>cr(p,2.5,'k')+tx([p[0]+x,p[1]+y],n,11)).join('');
  [['① OM² = 1 − (s/2)²','g'],['② MC = 1 − OM','r'],['③ 新邊² = (s/2)² + MC²','o']].forEach(([q,c],i)=>{if(s.t>=i+1)h+=tx([200,110+i*26],q,9,c,'start','z')});return h},
 note:'依序看綠、紅、橘三條線：先用半徑求 OM，剩下的 MC 就是凸出的高度，最後兩股 s/2 和 MC 拼出新邊。只用畢氏定理。'});
/* 相近的數相減 */
D.cancel=dm('相減之後還剩幾位？',{v:'0 0 330 160',s:{t:0},loop:['t',0,6,.6],
 d:s=>{const i=Math.min(5,Math.floor(s.t)),x=[1,.2611,.0654,.01636,.00409,.00102][i],n=[6,24,96,384,1536,6144][i],q=+Math.sqrt(4-x*x).toPrecision(6),A='2.00000',B=q.toFixed(5),C=(2-q).toFixed(5),z=C.search(/[1-9]/),cnt=z<0?0:C.length-z;
  const row=(y,lab,str,col)=>tx([14,y],lab,10,'k','start','z')+[...str].map((c,j)=>rc(112+j*24,y-11,21,22,col(j)?'#fbe3c0':'#eef1f5','n')+tx([122+j*24,y],c,13,col(j)?'r':'m')).join('');
  return tx([165,16],`正 ${n} 邊形（計算機只記 6 位）`,11,'k','middle','z')+row(46,'2',A,()=>false)+row(76,'根號的值',B,()=>false)+ln([106,92],[300,92],'k',1.2)+row(108,'相減',C,j=>z>=0&&j>=z)+tx([165,142],cnt?`有用的數字剩 ${cnt} 位`:'相減得 0，什麼都不剩',13,'r','middle','z')},
 note:'看最下面一列：邊數愈多，根號的值愈像 2，相減後灰色的 0 愈多。有用的位數被抵消光，所以公式要改寫成不用相減的樣子。'});
/* 箏形是長方形的一半 */
D.kite=dm('箏形的面積為什麼是一半？',{v:'0 0 330 190',s:{t:0},loop:['t',0,1.6,.35],
 d:s=>{const o=[78,95],r=66,P=inP(12,r,o),f=ez(s.t);let h=cr(o,r,'n','m',1)+pg(P,'n','b',1.4)+pg([o,P[0],P[1],P[2]],'#fbe3c0','o',1.8);
  const x=150,y=95,W=150,H=76,O=[x,y],C=[x+W,y],A=[x+W*.72,y+H/2],B=[x+W*.72,y-H/2],N=[A[0],y];h+=rc(x,y-H/2,W,H,'n','m',1.2,DS)+pg([O,A,C,B],'#dfe8fb','b',1.8)+ln(O,C,'r',1.6)+ln(A,B,'r',1.6);
  [[[x,y+H/2],O,A],[[x+W,y+H/2],A,C],[[x+W,y-H/2],C,B],[[x,y-H/2],B,O]].forEach(([K,U,V])=>{const m=[(U[0]+V[0])/2,(U[1]+V[1])/2],a=PI*f,T=p=>[m[0]+(p[0]-m[0])*Math.cos(a)-(p[1]-m[1])*Math.sin(a),m[1]+(p[0]-m[0])*Math.sin(a)+(p[1]-m[1])*Math.cos(a)];h+=pg([K,U,V].map(T),'#fbe3c0','o',1.2,'fill-opacity=".8"')});
  return h+tx([x+W/2,y+H/2+16],'長 OC = 1',11)+tx([x+W/2,y-H/2-12],'寬 AB = s',11)+tx([78,180],'正十二邊形＝6 個箏形',10,'m')},
 note:'看橘色的四個角：各轉半圈，剛好蓋滿藍色箏形。所以箏形是 1×s 長方形的一半，面積 s÷2。'});

/* 照片疊圖：人孔蓋（圓心 468,502，半徑 259） */
D.phMan=pho('ph-7-4-manhole','圓形人孔蓋：兩個多邊形夾得多緊？',{s:{t:0,n:0},ch:[['n',['6 邊','12 邊','24 邊']]],o:(t,s)=>{if(t<=0)return'';const o=[468,502],r=259,n=[6,12,24][s.n],C=Array.from({length:121},(_,i)=>pol(o,r,i*PI/60)),I=inP(n,r,o),O=outP(n,r,o);
 let h=hl(hp(C,t*3),'r',5);if(t>.33)h+=hl(hp([...I,I[0]],(t-.33)*3),'b',7);if(t>.66)h+=hl(hp([...O,O[0]],(t-.66)*3),'o',7);
 if(t>=1)h+=ht([450,110],'外切 '+fx(n*Math.tan(PI/n),2)+' 個直徑',44,'o')+ht([450,850],'內接 '+fx(n*Math.sin(PI/n),2)+' 個直徑',44,'b');return h},
 note:'看紅色蓋緣：它一直夾在藍色和橘色之間。邊數愈多，兩色愈貼近，所以 π 的範圍愈窄。蓋子是拍得很正的圓，仍只能當示意。'});

});
