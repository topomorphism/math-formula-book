U('5-9',(D,F,H)=>{
/* 示例數據：落下高度、三次反彈高度（公分） */
const XS=[40,60,80,100,120],TR=[[25,26,27],[36,38,37],[49,51,50],[60,62,61],[70,72,71]],YS=TR.map(a=>sumA(a)/3);
const stat=P=>{const n=P.length,mx=sumA(P.map(p=>p[0]))/n,my=sumA(P.map(p=>p[1]))/n;let a=0,b=0,c=0;P.forEach(([x,y])=>{a+=(x-mx)**2;b+=(x-mx)*(y-my);c+=(y-my)**2});const m=a?b/a:0;return{mx,my,b:m,a:my-m*mx,r:a&&c?b/Math.sqrt(a*c):null}};
const DATA=XS.map((x,i)=>[x,YS[i]]),sse=(P,f)=>sumA(P.map(([x,y])=>(y-f(x))**2));
const eq=(a,b)=>`y = ${fx(b,2)}x ${a<-.05?'− '+fx(-a,1):'+ '+fx(Math.abs(a),1)}`;
/* 坐標框：回傳設定與正反換算 */
const AX=(x0,x1,y0,y1,w=330,h=200,o={})=>{const O={x:[x0,x1],y:[y0,y1],w,h,ax:x0,ay:y0,L:30,xl:'落下（公分）',yl:'反彈（公分）',...o},sx=(w-O.L-12)/(x1-x0),sy=(h-32)/(y1-y0);return{O,P:(x,y)=>[O.L+(x-x0)*sx,h-22-(y-y0)*sy],inv:p=>[x0+(p[0]-O.L)/sx,y0+(h-22-p[1])/sy]}};
const A1=AX(20,140,10,90,330,200,{xt:[40,60,80,100,120],yt:[20,30,40,50,60,70,80]});
const dots=(P,pts,c='k',r=3.2)=>pts.map(p=>cr(P(...p),r,c)).join('');
const resid=(P,pts,f)=>pts.map(([x,y])=>ln(P(x,y),P(x,f(x)),'r',2)).join('');
const squares=(P,pts,f)=>pts.map(([x,y])=>{const a=P(x,y),b=P(x,f(x)),d=Math.abs(a[1]-b[1]);return rc(a[0],Math.min(a[1],b[1]),d,d,'#f6c7c7','r',1,'fill-opacity="0.55"')}).join('');
/* 實驗裝置 */
const setup=blank=>{const g=150,Y=h=>g-h*.95;let o=ln([20,g],[310,g],'k',2)+rc(186,Y(130),16,130*.95,'#fbe9a9','k',1.2);for(let h=0;h<=130;h+=10)o+=ln([186,Y(h)],[h%50?192:197,Y(h)],'k',.8);
 [0,50,100].forEach(h=>o+=tx([212,Y(h)],String(h),8,'m'));o+=cr([172,Y(100)-7],7,'o','k')+cr([160,Y(60)-7],7,'f','b',1.4,DS)+arw([172,Y(100)+3],[172,g-3],'m',1.2)+ln([142,Y(100)],[186,Y(100)],'b',1,DS)+ln([142,Y(60)],[186,Y(60)],'r',1,DS);
 if(!blank)o+=rc(36,Y(60)-12,16,24,'#dfe8fb','k',1.4)+ln([44,Y(60)+12],[34,g],'k',1.4)+ln([44,Y(60)+12],[54,g],'k',1.4)+ln([52,Y(60)],[150,Y(60)],'m',.9,DS);
 if(!blank)o+=tx([138,Y(100)],'落下高度',9,'b','end')+tx([130,Y(60)-9],'反彈最高處',9,'r','end')+tx([44,Y(60)-22],'手機慢動作',9)+tx([252,Y(50)],'讀球的底部',9,'m');o+=tx([250,Y(120)],'直尺或捲尺',9);return svg('0 0 330 160',o,'彈跳球實驗裝置')};
F.setup=()=>setup(0);H.setup=()=>setup(1);
/* 視差 */
D.par=dm('鏡頭高低會改變讀數',{v:'0 0 330 180',s:{e:100,g:10},loop:['e',0,120,18],sl:[['e','鏡頭高度',0,120,5,v=>Math.round(v)+' 公分'],['g','球到尺的距離',0,20,1,v=>v+' 公分']],drag:(s,p)=>Math.hypot(p[0]-34,p[1]-(160-s.e*1.15))>24?null:q=>{s.e=Math.max(0,Math.min(120,5*Math.round((160-q[1])/5.75)))},note:'也可以直接上下拖動鏡頭。',d:s=>{const Y=h=>160-h*1.15,xc=34,xb=224,xr=224+s.g*1.9,h=50,q=h+(h-s.e)*s.g/100;let o=ln([14,Y(0)],[316,Y(0)],'k',1.8)+rc(xr,Y(125),8,125*1.15,'#fbe9a9','k',1);for(let v=0;v<=120;v+=10)o+=ln([xr,Y(v)],[xr+5,Y(v)],'k',.7);
 o+=ln([xc,Y(s.e)],[xr,Y(q)],'r',1.6)+ln([xb,Y(h)],[xr,Y(h)],'b',1.2,DS)+cr([xb,Y(h)],4.5,'o','k')+rc(xc-12,Y(s.e)-9,12,18,'#dfe8fb','k',1.2)+tx([xc+4,Y(s.e)-15],'鏡頭',9)+tx([xb-8,Y(h)+(s.e>=50?13:-13)],'球 50',9,'o','end')+tx([xr+14,Y(q)],'讀到 '+fx(q,1),9,'r','start')+tx([129,172],'鏡頭到球 100 公分',8.5,'m');return o},
 i:s=>{const q=50+(50-s.e)*s.g/100;return[['實際高度','50 公分'],['讀到的高度',fx(q,1)+' 公分'],['誤差',fx(q-50,1)+' 公分']]}});
F.par=dfig(D.par,{e:100,g:10});
H.par=()=>svg('0 0 300 130',ln([10,118],[290,118],'k',1.8)+rc(226,12,8,106,'#ffffff','k',1.2)+cr([200,70],5,'n','k',1.6)+rc(24,22,12,20,'#ffffff','k',1.4)+tx([30,54],'鏡頭',9)+tx([188,70],'球',9,'k','end')+tx([250,24],'尺',9),'鏡頭在高處看球');
/* 拍攝紀錄 */
const ORD=XS.flatMap((x,i)=>TR[i].map(y=>[x,y]));
F.sc=()=>svg('0 0 330 200',plt(A1.O,P=>dots(P,ORD,'b',2.8)),'示例數據的散布圖');
/* 目測畫線 */
const lineOf=s=>{const b=(s.q-s.p)/80,a=s.p-40*b;return{a,b,f:x=>a+b*x}};
const dragLine=(s,p)=>{const d=[40,120].map((x,i)=>Math.hypot(...[0,1].map(k=>A1.P(x,i?s.q:s.p)[k]-p[k])));const i=d[0]<d[1]?0:1;if(d[i]>26)return null;return q=>{s[i?'q':'p']=Math.round(Math.max(12,Math.min(88,A1.inv(q)[1]))*2)/2;s.best=0}};
const handles=(P,s)=>[[40,s.p],[120,s.q]].map(h=>cr(P(...h),6,'#ffffff','b',2.4)).join('');
D.eye=dm('拖動兩個圓圈，畫出你的直線',{v:'0 0 330 200',s:{p:34,q:70},drag:dragLine,b:[['重來',s=>{s.p=34;s.q=70}]],d:s=>{const L=lineOf(s);return plt(A1.O,(P,fn)=>fn(L.f,'b')+resid(P,DATA,L.f)+dots(P,DATA)+handles(P,s))},i:s=>{const L=lineOf(s),e=DATA.map(([x,y])=>y-L.f(x));return[['你的直線',eq(L.a,L.b)],['五個殘差',e.map(v=>fx(v,1)).join('、')],['殘差總和',fx(Math.abs(sumA(e))<1e-9?0:sumA(e),1)]]},note:'紅色線段是殘差。'});
F.res=()=>{const f=x=>16+.45*x;return svg('0 0 330 200',plt(A1.O,(P,fn)=>fn(f,'b')+resid(P,DATA,f)+dots(P,DATA)+tx([P(44,f(40))[0]+8,P(40,24)[1]],'殘差 −8',9,'r','start')+ln(P(48,25),P(41,30),'r',.8)+tx(P(112,52),'y = 0.45x + 16',9,'b')),'直線和殘差')};
/* 平方和 */
D.sq=dm('每個殘差畫成一個正方形',{v:'0 0 330 200',s:{p:34,q:70,best:0},drag:dragLine,b:[['最佳直線',s=>{s.p=26.2;s.q=71.8;s.best=1},'pri'],['水平線 y = 49',s=>{s.p=49;s.q=49;s.best=0}],['重來',s=>{s.p=34;s.q=70;s.best=0}]],d:s=>{const L=lineOf(s);return plt(A1.O,(P,fn)=>squares(P,DATA,L.f)+fn(L.f,'b')+dots(P,DATA)+handles(P,s))},i:s=>{const L=lineOf(s),e=DATA.map(([x,y])=>y-L.f(x)),t=sumA(e);return[['直線',eq(L.a,L.b)],['殘差總和',fx(Math.abs(t)<1e-9?0:t,1)],['正方形面積總和',fx(sse(DATA,L.f),1)]]},note:'拖動圓圈改變直線，讓面積總和愈小愈好。'});
F.sqf=dfig(D.sq,{p:34,q:70});
F.zero=()=>svg('0 0 330 200',plt(A1.O,(P,fn)=>fn(()=>49,'b')+resid(P,DATA,()=>49)+dots(P,DATA)+['−23','−12','+1','+12','+22'].map((t,i)=>tx([P(XS[i],0)[0]+(i<2?15:-15),(P(XS[i],YS[i])[1]+P(XS[i],49)[1])/2+(i==2?-9:0)],t,9,'r')).join('')),'水平線的殘差');
F.two=()=>svg('0 0 330 200',plt(A1.O,(P,fn)=>fn(x=>.6*x,'b')+fn(x=>9+.5*x,'o',20,140,1.8,DS)+dots(P,DATA)+tx(P(122,80),'甲',10,'b')+tx(P(130,69),'乙',10,'o')),'甲、乙兩條直線');
/* 平均點 */
F.mean=()=>svg('0 0 330 200',plt(A1.O,(P,fn)=>[.35,.57,.8].map(b=>fn(x=>49+b*(x-80),b==.57?'b':'m',20,140,b==.57?2:1.1)).join('')+ln(P(80,10),P(80,49),'r',1,DS)+ln(P(20,49),P(80,49),'r',1,DS)+dots(P,DATA)+cr(P(80,49),5,'r')+tx([P(80,49)[0]+8,P(80,42)[1]],'平均點 (80, 49)',9,'r','start')),'通過平均點的幾條直線');
/* 斜率與平方和 */
const B1=AX(20,140,10,90,165,190,{xt:[40,80,120],yt:[20,40,60,80],xl:'x',yl:'y'}),B2=AX(.4,.74,0,100,165,190,{xt:[.45,.57,.7],yt:[20,40,60,80],xl:'斜率',yl:'平方和',L:24});
D.bow=dm('轉動直線，看平方和怎麼變',{v:'0 0 330 190',s:{b:45},play:['b',42,72,6],sl:[['b','斜率 <i>b</i>',42,72,1,v=>fx(v/100)]],drag:(s,p)=>p[0]>165?null:q=>{const v=B1.inv(q);if(Math.abs(v[0]-80)>8)s.b=Math.max(42,Math.min(72,Math.round((v[1]-49)/(v[0]-80)*100)))},d:s=>{const b=s.b/100,f=x=>49+b*(x-80),S=v=>4000*(v-.57)**2+2.4;return plt(B1.O,(P,fn)=>squares(P,DATA,f)+fn(f,'b')+dots(P,DATA,'k',2.6)+cr(P(80,49),3.5,'r'))+`<g transform="translate(165,0)">`+plt(B2.O,(P,fn)=>fn(S,'b')+cr(P(b,S(b)),5,'r'))+'</g>'},i:s=>{const b=s.b/100;return[['斜率',fx(b)],['平方和',fx(4000*(b-.57)**2+2.4,1)]]},note:'直線固定通過平均點 (80, 49)，只改變斜率。可以拖動左圖轉動直線。'});
F.bow=dfig(D.bow,{b:45});
/* 過原點 */
const C1=AX(0,140,0,90,330,200,{xt:[20,40,60,80,100,120],yt:[20,40,60,80]});
F.org=()=>svg('0 0 330 200',plt(C1.O,(P,fn)=>fn(x=>21880/36000*x,'o')+fn(x=>3.4+.57*x,'b',0,140,1.6,DS)+dots(P,DATA)+cr(P(0,0),4,'o')+tx(P(112,83),'y ≈ 0.61x',9,'o')+tx(P(122,62),'y = 0.57x + 3.4',9,'b')),'過原點的直線與一般直線');
/* 相關係數：拖點 */
const E1=AX(0,10,0,10,330,200,{xt:[2,4,6,8,10],yt:[2,4,6,8,10],xl:'x',yl:'y'});
const PRE=[[[1,2],[2,2.6],[3,3.9],[4,4.4],[5,5.7],[6,6.1],[7,7.9],[8,8.2]],[[1,8.5],[2,7.2],[3,7.4],[4,5.6],[5,5],[6,3.4],[7,3.6],[8,1.8]],[[2,8],[3,5],[4,3.2],[5,2.6],[5,2.6],[6,3.2],[7,5],[8,8]],[[2,3],[2,7],[4,5],[5,2],[5,8],[6,5],[8,3],[8,7]]];
D.r=dm('拖動點，看 r 怎麼變',{v:'0 0 330 200',s:{k:0},init:s=>{s.P=structuredClone(PRE[s.k])},ed:s=>{s.P=structuredClone(PRE[s.k])},ch:[['k',['上升','下降','彎曲','分散']]],drag:(s,p)=>{const i=nearP(s.P.map(q=>E1.P(...q)),p,15);if(i<0)return null;return q=>{const v=E1.inv(q);s.P[i]=v.map(x=>Math.round(Math.max(0,Math.min(10,x))*10)/10)}},d:s=>{const L=stat(s.P);return plt(E1.O,(P,fn)=>(L.r==null?'':fn(x=>L.a+L.b*x,'b'))+dots(P,s.P,'r',4))},i:s=>{const L=stat(s.P);return[['相關係數 r',rv(L.r)],['最佳直線斜率',fx(Math.abs(L.b)<.005?0:L.b)]]}});
const scat=(pts,al)=>()=>{const A=AX(0,10,0,10,120,110,{xl:'x',yl:'y',L:14});return svg('0 0 120 110',plt(A.O,P=>dots(P,pts,'r',3)),al)};
F.r1=['(1) r 約 0.99',scat(PRE[0],'上升的點')];F.r2=['(2) r 約 −0.98',scat(PRE[1],'下降的點')];F.r3=['(3) r = 0',scat(PRE[3],'分散的點')];
F.curve=()=>svg('0 0 330 200',plt(E1.O,(P,fn)=>fn(x=>2.6+.6*(x-5)**2,'m',2,8,1.2,DS)+fn(()=>stat(PRE[2]).my,'b')+dots(P,PRE[2],'r',4)+tx(P(9,5.3),'r = 0',10,'b')),'彎曲的關係但 r 是 0');
F.cause=()=>{const box=(x,y,t)=>rc(x-48,y-14,96,28,'#eef3fd','b',1.4)+tx([x,y],t,10);return svg('0 0 300 130',box(150,22,'氣溫升高')+box(68,104,'冰品賣得多')+box(232,104,'冷氣用電多')+arw([124,38],[86,88],'k')+arw([176,38],[214,88],'k')+ln([120,104],[180,104],'r',1.6,DS)+tx([150,93],'有相關',9,'r')+tx([150,118],'不是因果',9,'r'),'氣溫同時影響兩件事')};
/* 離群值 */
D.out=dm('改一個點，直線跑去哪裡',{v:'0 0 330 200',s:{y:[26,37,50,61,71]},drag:(s,p)=>{const i=nearP(XS.map((x,i)=>A1.P(x,s.y[i])),p,18);if(i<0)return null;return q=>{s.y[i]=Math.round(Math.max(12,Math.min(90,A1.inv(q)[1])))}},b:[['120 抄成 31',s=>{s.y=[26,37,50,61,31]},'pri'],['80 抄成 90',s=>{s.y=[26,37,90,61,71]}],['復原',s=>{s.y=[26,37,50,61,71]}]],d:s=>{const D0=XS.map((x,i)=>[x,s.y[i]]),L=stat(D0);return plt(A1.O,(P,fn)=>fn(x=>3.4+.57*x,'m',20,140,1.1,DS)+fn(x=>L.a+L.b*x,'b')+dots(P,D0,'r',4))},i:s=>{const L=stat(XS.map((x,i)=>[x,s.y[i]]));return[['直線',eq(L.a,L.b)],['相關係數 r',rv(L.r)]]},note:'灰色虛線是原本的直線。也可以直接拖動紅點。'});
F.out=dfig(D.out,{y:[26,37,50,61,31]});
/* 外插 */
const HI=[[150,87],[200,112],[250,134],[300,152]];
const G1=AX(0,320,0,200,330,200,{xt:[50,100,150,200,250,300],yt:[50,100,150]});
D.ext=dm('丟得更高，直線還準嗎',{v:'0 0 330 200',s:{x:90,k:0},sl:[['x','落下高度',40,300,10,v=>v+' 公分']],ch:[['k',['只看直線','加上高處實測']]],d:s=>plt(G1.O,(P,fn)=>rc(P(40,0)[0],P(0,200)[1],P(120,0)[0]-P(40,0)[0],P(0,0)[1]-P(0,200)[1],'#dfe8fb','n')+fn(x=>3.4+.57*x,'b')+dots(P,DATA,'k',2.6)+(s.k?dots(P,HI,'r',3.6):'')+cr(P(s.x,3.4+.57*s.x),5,'n','o',2)+tx(P(80,185),'量過的範圍',9,'b')),i:s=>{const v=3.4+.57*s.x;return[['直線預測',fx(v,1)+' 公分'],['屬於',s.x>=40&&s.x<=120?'內插':'外插']]},note:'紅點是高處的示例數據。'});
F.ext=dfig(D.ext,{x:300,k:1});
/* 反彈係數 */
F.e=()=>{const g=120;return svg('0 0 300 140',ln([10,g],[290,g],'k',2)+cr([70,18],8,'o','k')+arw([70,30],[70,g-10],'b',2)+cr([70,g-8],8,'n','m',1,DS)+cr([200,54],8,'o','k')+arw([170,g-8],[194,66],'r',2)+ln([36,18],[60,18],'m',1,DS)+ln([215,54],[240,54],'m',1,DS)+arw([44,70],[44,19],'m',1)+arw([44,70],[44,g-1],'m',1)+arw([232,88],[232,55],'m',1)+arw([232,88],[232,g-1],'m',1)+tx([34,70],'h',12)+tx([245,88],"h'",12)+tx([82,88],'撞地前速率 v',9,'b','start')+tx([170,92],"v'",12,'r','end')+tx([150,132],'撞地',9,'m'),'落下與反彈')};
/* 連續彈跳 */
const bounce=(h0,q,n,lab)=>{const g=146,k=.82;let h=h0,x=22,o=ln([10,g],[320,g],'k',1.8),W=[];for(let i=0;i<=n;i++){W.push(Math.sqrt(h0*q**i))}const tot=W[0]+2*sumA(W.slice(1)),u=282/tot;for(let i=0;i<=n;i++){h=h0*q**i;const w=W[i]*u,P=[];for(let j=0;j<=24;j++){const t=i?j/12-1:j/24;P.push([x+(i?(t+1)/2*2*w:t*w),g-h*k*(1-t*t)])}o+=pt(P,i?'b':'o',1.8);const top=[x+(i?w:0),g-h*k];o+=cr(top,3.4,i?'b':'o');if(lab&&i<=3)o+=tx([top[0]+(i?0:4),top[1]-9],String(+fx(h,1)),9,i?'b':'o','middle','n');x+=i?2*w:w}return o};
D.bnc=dm('每彈一次，高度乘上固定的倍數',{v:'0 0 330 156',s:{h:100,q:60},sl:[['h','落下高度',50,150,10,v=>v+' 公分'],['q','每次高度的倍數',30,90,5,v=>fx(v/100)]],d:s=>bounce(s.h,s.q/100,6,1),i:s=>{const q=s.q/100;return[['第 3 次反彈',fx(s.h*q**3,1)+' 公分'],['第 6 次反彈',fx(s.h*q**6,1)+' 公分'],['全部路程',fx(s.h*(1+q)/(1-q),0)+' 公分']]},note:'橫向是時間的示意。全部路程是一直彈下去的總和。'});
F.bnc=dfig(D.bnc,{h:100,q:60});
H.bnc=()=>svg('0 0 330 156',bounce(100,.6,4,0)+tx([30,52],'h₀',10,'k','start'),'連續彈跳');
/* 預測與檢驗 */
D.test=dm('先預測，再實測',{v:'0 0 330 200',s:{x:90,n:0,p:0},sl:[['x','落下高度',45,115,5,v=>v+' 公分']],ed:s=>{s.n=0;s.p=0},b:[['看示例預測',s=>{s.p=1},'pri',s=>!!s.p],['實測一次',s=>{s.p=1;s.n=Math.min(3,s.n+1)},'',s=>s.n>=3],['清除',s=>{s.n=0;s.p=0}]],d:s=>{const p=3.4+.57*s.x,m=[-1,1,0].slice(0,s.n).map(d=>[s.x,Math.round(p)+d]);return plt(A1.O,(P,fn)=>fn(x=>3.4+.57*x,'b')+dots(P,DATA,'k',2.6)+ln(P(s.x,10),P(s.x,s.p?p:90),'o',1.2,DS)+(s.p?ln(P(20,p),P(s.x,p),'o',1.2,DS)+cr(P(s.x,p),5,'n','o',2):'')+dots(P,m,'r',2.6))},i:s=>{const p=3.4+.57*s.x,v=[-1,1,0].slice(0,s.n).map(d=>Math.round(p)+d);return[['預測',s.p?fx(p,1)+' 公分':'尚未顯示'],['實測',v.length?v.join('、'):'尚未'],['平均和預測差',s.n?fx(Math.abs(sumA(v)/s.n-p),1)+' 公分':'尚未']]},note:'實測值是示例數據。'});
F.test=dfig(D.test,{x:90,n:0,p:1});
/* 講義空白坐標紙 */
H.axes=()=>{const L=34,T=12,W=300,Hh=180,X=v=>L+v/140*W,Y=v=>T+Hh-v/100*Hh;let o='';for(let v=0;v<=140;v+=5)o+=ln([X(v),T],[X(v),T+Hh],v%20?'#d5d5d5':'#888',v%20?.5:.8);for(let v=0;v<=100;v+=5)o+=ln([L,Y(v)],[L+W,Y(v)],v%20?'#d5d5d5':'#888',v%20?.5:.8);for(let v=0;v<=140;v+=20)o+=tx([X(v),T+Hh+9],String(v),8);for(let v=20;v<=100;v+=20)o+=tx([L-4,Y(v)],String(v),8,'k','end');o+=ln([L,Y(0)],[L+W,Y(0)],'k',1.4)+ln([L,T],[L,Y(0)],'k',1.4);return svg('0 0 346 214',o+tx([L+W,T+Hh+19],'落下高度（公分）',8,'k','end')+tx([L+2,6],'反彈高度（公分）',8,'k','start'),'空白坐標紙')};
H.sc=F.sc;H.two=F.two;H.curve=()=>F.curve().replace(/<text[^>]*>r = 0<\/text>/,'');H.e=F.e;

/* ===== 會動的圖 ===== */
const c01=v=>Math.max(0,Math.min(1,v)),ez=v=>{v=c01(v);return v*v*(3-2*v)},mix=(a,b,u)=>a+(b-a)*u;
const rv=r=>r==null?'無法計算':fx(Math.abs(r)<.005?0:r,Math.abs(r)>=.995&&Math.abs(r)<1-1e-9?3:2);
/* 落下 h0、反彈 h1：時間用 √高度當單位 */
const hop=(h0,h1,T)=>{const a=Math.sqrt(h0),b=Math.sqrt(h1);return T<a?h0-T*T:h1-(b-Math.min(b,T-a))**2};
D.askDbl=ask('落下高度加倍，彈起幾倍？',{q:'從 $40$ 和 $80$ 公分放手。$80$ 公分彈起的高度是 $40$ 公分的幾倍？',o:['不到 1.5 倍','大約 2 倍','超過 3 倍'],a:1,ms:3600,v:'0 0 330 180',d:(t,k)=>{const Y=h=>164-h*1.75,T=t*16.2;let o=ln([14,Y(0)],[316,Y(0)],'k',1.8);[[90,40,26,'b'],[230,80,50,'o']].forEach(([x,h0,h1,c])=>{o+=ln([x-34,Y(h0)],[x+34,Y(h0)],'m',1,DS)+tx([x-38,Y(h0)],h0+' 公分',9,'m','end')+cr([x,Y(hop(h0,h1,T))-7],7,c,'k');if(T>=Math.sqrt(h0)+Math.sqrt(h1))o+=ln([x-20,Y(h1)],[x+40,Y(h1)],'r',1.6)+tx([x+44,Y(h1)],'彈到 '+h1,10,'r','start')});return o},r:'示例數據：$26$ 公分和 $50$ 公分，$50\\div26\\approx1.9$，大約 $2$ 倍。'});
D.balls=dm('一個高度一個點',{v:'0 0 330 200',s:{t:0},loop:['t',0,6.2,.75],d:s=>{const i=Math.min(4,Math.floor(s.t)),f=s.t>=5?1:c01((s.t-i)/.85),h0=XS[i],h1=YS[i],Y=h=>178-h*1.25,y=hop(h0,h1,f*(Math.sqrt(h0)+Math.sqrt(h1)));
 let o=ln([8,178],[84,178],'k',1.8)+rc(58,Y(125),9,125*1.25,'#fbe9a9','k',.8);for(const v of XS)o+=ln([58,Y(v)],[63,Y(v)],'k',.7)+tx([72,Y(v)],String(v),7,'m','start');o+=ln([12,Y(h0)],[56,Y(h0)],'b',1,DS)+cr([36,Y(y)-6],6,'o','k');if(f>=1)o+=ln([20,Y(h1)],[58,Y(h1)],'r',1.6);
 const A=AX(20,140,10,90,240,200,{xt:[40,60,80,100,120],yt:[20,40,60,80]}),n=i+(f>=1?1:0);return o+`<g transform="translate(90,0)">`+plt(A.O,P=>(f>=1?ln(P(h0,10),P(h0,h1),'b',1,DS)+ln(P(20,h1),P(h0,h1),'r',1,DS):'')+dots(P,DATA.slice(0,n),'b',3.6))+'</g>'},i:s=>{const i=Math.min(4,Math.floor(s.t)),done=s.t>=5||(s.t-i)>=.85;return[['落下 x',XS[i]+' 公分'],['反彈 y',done?YS[i]+' 公分':'球還在動']]},note:'左邊彈一次，右邊就多一個點。示例數據。'});
/* 直線上下移動 */
D.shiftC=dm('直線上下移，平方和怎麼變？',{v:'0 0 330 200',s:{t:0,b:57},loop:['t',0,1.45,.14],sl:[['b','斜率 <i>b</i>',42,72,1,v=>fx(v/100)]],d:s=>{const u=c01(s.t),c=14*Math.cos(3*Math.PI*u)*(1-u),f=x=>49+c+s.b/100*(x-80),A=AX(20,140,10,90,252,200,{xt:[40,60,80,100,120],yt:[20,40,60,80]}),S=sse(DATA,f),base=sse(DATA,x=>49+s.b/100*(x-80)),H=v=>Math.min(150,v*.13);
 return plt(A.O,(P,fn)=>squares(P,DATA,f)+fn(f,'b')+dots(P,DATA)+cr(P(80,49),5,'r'))+rc(274,178-H(S),24,H(S),'#f6c7c7','r',1.4)+ln([268,178-H(base)],[304,178-H(base)],'g',1.6,DS)+tx([286,168-H(S)],fx(S,0),10,'r')+tx([286,190],'平方和',9.5,'r')+tx([306,178-H(base)],'最低',8,'g','start')},i:s=>{const u=c01(s.t),c=14*Math.cos(3*Math.PI*u)*(1-u);return[['比平均點高',fx(Math.abs(c)<.05?0:c,1)+' 公分'],['殘差總和',fx(Math.abs(c)<.05?0:-5*c,1)],['平方和',fx(sse(DATA,x=>49+c+s.b/100*(x-80)),1)]]},note:'直線停在通過紅點（平均點）時，平方和最小。換個斜率再看。'});
/* 比較兩條線的正方形 */
const RA=DATA.map(([x,y])=>y-.6*x),RB=DATA.map(([x,y])=>y-9-.5*x);
D.askLine=ask('甲和乙，哪一條比較好？',{q:'甲 $\\hat y=0.6x$、乙 $\\hat y=0.5x+9$，哪一條比較貼近資料？',o:['甲','乙','一樣好'],a:0,ms:3200,v:'0 0 330 190',d:(t,k)=>{let o='';[['甲',RA,52,'b'],['乙',RB,142,'o']].forEach(([n,R,y,c])=>{o+=tx([14,y],n,13,c)+ln([30,y],[232,y],c,2);let S=0;R.forEach((e0,i)=>{const e=Math.round(e0),x=50+i*40,d=Math.abs(e)*12,u=ez(t*3.2-i*.5),yy=y-e*12;S+=u>=1?e*e:0;o+=cr([x,yy],4,'k')+ln([x,y],[x,yy],'r',2);if(u>0)o+=rc(x,Math.min(y,yy),d*u,d*u,'#f6c7c7','r',1,'fill-opacity="0.7"')+(u>=1?tx([x+d/2,e>0?y+10:y-10],String(e*e),9,'r'):'')});if(t>0)o+=tx([282,y-8],'面積和',9,'m')+tx([282,y+10],String(S),18,'r')});return o+tx([150,184],'黑點離橫線多遠，就是殘差（直線畫成水平方便比較）',8,'m')},r:'甲的面積和是 $11$，乙是 $22$。甲比較貼近資料。'});
/* e 平方：速度時間圖 */
D.speed=dm('速率剩 e 倍，高度為什麼剩 e² 倍？',{v:'0 0 330 190',s:{t:0,e:70},loop:['t',0,2.6,.55],sl:[['e','反彈係數 <i>e</i>',50,90,5,v=>fx(v/100)]],d:s=>{const e=s.e/100,T=Math.min(s.t,1+e),g=166,y=T<=1?1-T*T:e*e-(e-(T-1))**2,X=v=>110+v*108,Y=v=>g-v*128;let o=ln([10,g],[80,g],'k',1.8)+ln([14,Y(1)],[76,Y(1)],'m',1,DS)+ln([14,Y(e*e)],[76,Y(e*e)],'r',1,DS)+cr([45,Y(y)-6],7,'o','k')+tx([45,Y(1)-18],'h',10,'b')+tx([72,Y(e*e)-7],"h'",10,'r');
 const a=Math.min(T,1);o+=pg([[X(0),g],[X(a),g],[X(a),Y(a)]],'#c9d9fb','n');if(T>1){const v=e-(T-1);o+=pg([[X(1),g],[X(1),Y(e)],[X(T),Y(v)],[X(T),g]],'#f8d7d2','n')}o+=ln([X(0),g],[X(1),Y(1)],'b',1.8)+ln([X(1),Y(e)],[X(1+e),g],'r',1.8)+ln([X(0),g],[322,g],'m',1)+ln([X(0),g],[X(0),18],'m',1)+tx([X(1)-6,Y(1)-8],'撞地前 v',9,'b','end')+tx([X(1)+8,Y(e)-6],'彈起 ev',9,'r','start')+tx([X(0),10],'速率',9,'m')+tx([310,180],'時間',9,'m');return o+tx([X(.68),g-18],'面積＝h',9,'b')+(T>1+e*.5?tx([X(1+e*.34),g-16],"h'",10,'r'):'')},i:s=>{const e=s.e/100;return[['底和高都變成',fx(e)+' 倍'],['面積變成',fx(e*e)+' 倍']]},note:'速率與時間圖下的面積就是走過的高度。忽略空氣阻力。'});
/* 直線解釋掉多少 */
const NX=[1,2,3,4,5,6,7,8],NZ=[.5,-.8,.2,.9,-.6,-.7,1,-.5],NE=(()=>{const L=stat(NX.map((x,i)=>[x,NZ[i]]));return NX.map((x,i)=>NZ[i]-L.a-L.b*x)})();
D.rMorph=dm('點從直線上散開，r 怎麼變？',{v:'0 0 330 200',s:{t:0,m:0},loop:['t',0,1,.11],ch:[['m',['上升','下降']]],d:s=>{const k=2.6*(1-Math.cos(2*Math.PI*s.t)),P0=NX.map((x,i)=>[x,5+(s.m?-.55:.55)*(x-4.5)+k*NE[i]]),L=stat(P0),St=sumA(P0.map(p=>(p[1]-L.my)**2)),S=sse(P0,x=>L.a+L.b*x),A=AX(0,10,-2,12,220,200,{xt:[2,4,6,8],yt:[2,4,6,8,10],xl:'x',yl:'y',L:18});
 const bar=(x,v,c,f,n)=>{const h=v/St*120;return rc(x,160-h,26,Math.max(.5,h),f,c,1.4)+tx([x+13,152-h],fx(v/St*100,0)+'%',9,c)+tx([x+13,172],n,8.5,c)};
 return plt(A.O,(P,fn)=>fn(()=>L.my,'m',0,10,1.2,DS)+fn(x=>L.a+L.b*x,'b')+resid(P,P0,x=>L.a+L.b*x)+dots(P,P0,'k',3.2))+bar(232,St,'m','#e6eaf0','水平線')+bar(286,S,'r','#f6c7c7','最佳直線')+tx([272,14],'剩下的平方和',9,'k')+tx([272,188],'少掉的部分＝r²',9,'b')},i:s=>{const k=2.6*(1-Math.cos(2*Math.PI*s.t)),L=stat(NX.map((x,i)=>[x,5+(s.m?-.55:.55)*(x-4.5)+k*NE[i]]));return[['r',rv(L.r)],['r²',fx(L.r*L.r)]]},note:'紅線段是最佳直線的殘差。水平線是完全不看 x，只用平均去猜。'});
/* U 形資料的乘積面積 */
D.askCurve=ask('U 形資料的 r 是多少？',{q:'這些點排成明顯的 U 形。相關係數 $r$ 大約是多少？',o:['接近 1','接近 0','接近 −1'],a:1,ms:4000,v:'0 0 330 190',d:(t,k)=>{const P0=PRE[2],mx=5,my=stat(P0).my,A=AX(0,10,0,10,330,190,{xt:[2,4,6,8,10],yt:[2,4,6,8,10],xl:'x',yl:'y'});return plt(A.O,(P,fn)=>{let o='';P0.forEach(([x,y],i)=>{if(t*9>i+.01){const a=P(mx,my),b=P(x,y),pos=(x-mx)*(y-my)>0;o+=rc(Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]),pos?'#c9d9fb':'#f6c7c7',pos?'b':'r',1,'fill-opacity="0.45"')}});return o+dots(P,P0,'k',3.6)+(t>0?ln(P(mx,0),P(mx,10),'m',1,DS)+ln(P(0,my),P(10,my),'m',1,DS):'')+(t>=1?tx(P(5,9.4),'藍色和紅色一樣多，加起來是 0',10,'k'):'')})},r:'$r$ 的分子是每一點的 $(x-\\bar x)(y-\\bar y)$ 相加。左右兩邊一正一負抵消，所以 $r=0$。U 形的關係很明顯，但沒有直線趨勢。'});
/* 槓桿 */
D.lever=dm('同樣移動一個點，哪裡影響大？',{v:'0 0 330 200',s:{t:0,m:0},loop:['t',0,1,.2],ch:[['m',['移動 x＝120 的點','移動 x＝80 的點']]],d:s=>{const y=[...YS];const i=s.m?2:4;y[i]+=-15*(1-Math.cos(2*Math.PI*s.t))/2*(s.m?-1:1)*1;const P0=XS.map((x,j)=>[x,y[j]]),L=stat(P0);return plt(A1.O,(P,fn)=>fn(x=>3.4+.57*x,'m',20,140,1.1,DS)+fn(x=>L.a+L.b*x,'b')+arw(P(XS[i],YS[i]),P(XS[i],y[i]),'r',1.6)+dots(P,P0,'k',3.4)+cr(P(XS[i],y[i]),5,'r')+cr(P(L.mx,L.my),4,'g'))},i:s=>{const y=[...YS];const i=s.m?2:4;y[i]+=-15*(1-Math.cos(2*Math.PI*s.t))/2*(s.m?-1:1);const L=stat(XS.map((x,j)=>[x,y[j]]));return[['斜率',fx(L.b)],['平均點',`(80, ${fx(L.my,1)})`]]},note:'綠點是平均點，灰色虛線是原本的直線。'});
/* 外插 */
D.askExt=ask('300 公分落下，直線猜得準嗎？',{q:'直線預測落下 $300$ 公分會彈 $174.4$ 公分。實測大約會怎樣？',o:['比預測高','差不多','比預測低'],a:2,ms:3200,v:'0 0 330 200',d:(t,k)=>plt(G1.O,(P,fn)=>{let o=rc(P(40,0)[0],P(0,200)[1],P(120,0)[0]-P(40,0)[0],P(0,0)[1]-P(0,200)[1],'#dfe8fb','n')+fn(x=>3.4+.57*x,'b')+dots(P,DATA,'k',2.6)+tx(P(80,185),'量過的範圍',9,'b')+cr(P(300,174.4),5,'n','o',2)+(t>0?'':tx(P(300,190),'？',12,'o'));HI.forEach(([x,y],i)=>{const u=ez(t*4.5-i);if(u>0){const v=3.4+.57*x,yy=mix(v,y,u);o+=ln(P(x,v),P(x,yy),'r',1.4,DS)+cr(P(x,yy),4,'r')}});return o+(t>=1?tx(P(318,128),'實測 152',10,'r','end'):'')}),r:'示例實測是 $152$ 公分，比預測少約 $22$ 公分。落得愈高，差得愈多。'});
/* 連續彈跳 */
D.bncRun=dm('看球一直彈',{v:'0 0 330 170',s:{t:0,q:60},loop:['t',0,1.15,.14],sl:[['q','每次高度的倍數',30,90,5,v=>fx(v/100)]],d:s=>{const q=s.q/100,g=146,H=i=>100*q**i,W=Array.from({length:7},(_,i)=>Math.sqrt(q**i)),tot=W[0]+2*sumA(W.slice(1)),u=290/tot;let tau=c01(s.t)*tot,x=22,o=ln([10,g],[320,g],'k',1.8),ball=null;for(let i=0;i<=6;i++){const w=W[i],d=i?2*w:w,P=[];const at=a=>{const z=i?a/w-1:a/w;return[x+a*u,g-H(i)*1.15*(1-z*z)]};if(tau>0){const m=Math.min(d,tau);for(let j=0;j<=24;j++)P.push(at(m*j/24));o+=pt(P,i?'b':'o',1.5);if(tau<=d)ball=at(tau);const top=i?w:0;if(tau>=top&&i<=4)o+=ln([x+top*u,g],[x+top*u,g-H(i)*1.15],i?'r':'o',1,DS)+tx([x+top*u+(i?0:12),g-H(i)*1.15-9],String(Math.round(H(i))),9,i?'r':'o')}tau-=d;x+=d*u}return o+(ball?cr(ball,6,'o','k'):'')},i:s=>{const q=s.q/100;return[['各次最高點',[0,1,2,3].map(i=>Math.round(100*q**i)).join('、')],['相鄰兩次的比',fx(q)]]},note:'橫向是時間。虛線是每次的最高點。'});
/* 過原點的直線轉動 */
D.orgSpin=dm('過原點的直線轉一轉',{v:'0 0 330 190',s:{k:50},loop:['k',50,72,4],sl:[['k','斜率 <i>k</i>',50,72,1,v=>fx(v/100)]],d:s=>{const k=s.k/100,f=x=>k*x,S=v=>sse(DATA,x=>v*x),A=AX(0,140,0,90,165,190,{xt:[40,80,120],yt:[20,40,60,80],xl:'x',yl:'y'}),B=AX(.5,.72,0,600,165,190,{xt:[.55,.61,.67],yt:[200,400,600],xl:'斜率',yl:'平方和',L:28});return plt(A.O,(P,fn)=>squares(P,DATA,f)+fn(f,'o',0,125)+dots(P,DATA,'k',2.6)+cr(P(0,0),4,'o'))+`<g transform="translate(165,0)">`+plt(B.O,(P,fn)=>fn(S,'o')+cr(P(k,S(k)),5,'r'))+'</g>'},i:s=>[['斜率',fx(s.k/100)],['平方和',fx(sse(DATA,x=>s.k/100*x),0)]],note:'直線固定通過原點，只能轉動。'});
/* 第三個因素 */
D.third=dm('兩件事一起增加，誰造成誰？',{v:'0 0 330 180',s:{t:0},loop:['t',0,1.25,.16],d:s=>{const u=c01(s.t),n=1+Math.floor(u*11.99),W=[20,21,22,24,25,27,28,29,30,32,33,35],J=[3,-2,1,-3,2,0,-2,3,-1,2,-3,1],K=[-2,2,-1,1,-3,3,1,-2,2,-1,2,-2],T=W[n-1],a=(T-15)*4.6+J[n-1],b=(T-15)*4.4+K[n-1];let o=rc(20,160-(T-10)*5,16,(T-10)*5,'#f6c7c7','r',1.2)+tx([28,151-(T-10)*5],T+' 度',9,'r')+tx([28,172],'氣溫',9);[[68,a,'冰品','b'],[108,b,'冷氣用電','o']].forEach(([x,v,t,c])=>{o+=rc(x-10,160-v*1.3,20,v*1.3,c=='b'?'#c9d9fb':'#f7dfc6',c,1.2)+tx([x,172],t,9,c)});const X=v=>178+v*1.45,Y=v=>156-v*1.35;o+=ln([174,156],[318,156],'m',1)+ln([178,160],[178,24],'m',1)+tx([318,172],'冰品銷量',8.5,'m','end')+tx([182,16],'冷氣用電',8.5,'m','start');for(let i=0;i<n;i++)o+=cr([X((W[i]-15)*4.6+J[i]),Y((W[i]-15)*4.4+K[i])],3.2,i==n-1?'r':'k');return o},note:'示意數據。只有氣溫在改變，兩個長條各自跟著氣溫走。'});

/* 照片疊圖：彈簧秤的指針轉角和重量成正比（刻度一圈 10 公斤，每公斤 36 度） */
D.phScale=pho('ph-5-9-scale','指針轉的角度和重量有什麼關係？',{o:(t,s)=>{if(t<=0)return'';const O=[441,652],m=7.5*c01(t/.9),P=(a,r)=>[O[0]+r*Math.sin(a*RD),O[1]-r*Math.cos(a*RD)],arc_=(a,r)=>Array.from({length:49},(_,i)=>P(a*i/48,r));
 let h=hl([O,P(0,182)],'b',6)+hl([O,P(36*m,182)],'r',9)+hl(arc_(36*m,110),'r',8)+cr(O,12,'k','#fff',4);
 const X=v=>600+v*25,Y=a=>1160-a*.62;h+=rc(560,860,330,335,'#ffffff','m',3,'rx="14" fill-opacity="0.94"')+ln([X(0),Y(0)],[X(10.6),Y(0)],'k',4)+ln([X(0),Y(0)],[X(0),Y(370)],'k',4)+hl([[X(0),Y(0)],[X(m),Y(36*m)]],'r',7)+cr([X(m),Y(36*m)],11,'r','#fff',3)+ht([730,1188],'重量（公斤）',32)+ht([690,900],'轉角（度）',32)+ht([725,955],fx(m,1)+' 公斤 '+Math.round(36*m)+'°',34,'r');
 return h},note:'看紅色指針和右下角的紅線：重量加倍，轉角也加倍，圖上是一條過原點的直線。指針角度為示意。'});
F.phScale=dfig(D.phScale,{t:1});

});
