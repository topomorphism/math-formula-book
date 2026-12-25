U('11-4',(D,F,H)=>{
const el=(c,rx,ry,col='k',w=1.4,f='n',x='')=>`<ellipse cx="${X6(c[0])}" cy="${X6(c[1])}" rx="${X6(Math.max(rx,0))}" ry="${X6(Math.max(ry,0))}" fill="${f=='n'?'none':cl(f)}" stroke="${cl(col)}" stroke-width="${w}" ${x}/>`;
const n2=v=>+(+v).toFixed(2);
const path=(d,col='k',f='n',w=1.4,x='')=>`<path d="${d}" fill="${f=='n'?'none':cl(f)}" stroke="${cl(col)}" stroke-width="${w}" ${x}/>`;
/* 三個容器（側面立體圖），cx=中心，y=口的高度 */
const cyl=(cx,y,R,H,col='k',f='f')=>path(`M${cx-R} ${y} L${cx-R} ${y+H} A${R} ${R*.28} 0 0 0 ${cx+R} ${y+H} L${cx+R} ${y}`,col,f)+el([cx,y],R,R*.28,col,1.4,'#ffffff');
const cone=(cx,y,R,H,col='k',f='f')=>path(`M${cx-R} ${y} L${cx} ${y+H} L${cx+R} ${y}`,col,f)+el([cx,y],R,R*.28,col,1.4,'#ffffff');
const bowl=(cx,y,R,col='k',f='f')=>path(`M${cx-R} ${y} A${R} ${R} 0 0 0 ${cx+R} ${y}`,col,f)+el([cx,y],R,R*.28,col,1.4,'#ffffff');
const models=()=>cone(58,40,45,45)+bowl(165,40,45)+cyl(272,40,45,45)+[[58,'圓錐'],[165,'半球'],[272,'圓柱']].map(([x,t])=>tx([x,108],t,11)).join('')+ln([103,40],[103,85],'m',.8,DS)+tx([110,62],'r',10,'m')+ln([272,40],[317,40],'r',1.2)+tx([295,32],'r',10,'r');
F.models=()=>svg('0 0 330 120',models(),'半徑與高都是 r 的圓錐、半球、圓柱');H.models=F.models;
/* 展開圖 */
const sector=(o,R,col='b',f='f')=>{const half=360/Math.SQRT2/2,P=a=>[o[0]+R*Math.sin(a*RD),o[1]+R*Math.cos(a*RD)],A=P(-half),B=P(half);return path(`M${o[0]} ${o[1]} L${n2(A[0])} ${n2(A[1])} A${R} ${R} 0 1 0 ${n2(B[0])} ${n2(B[1])} Z`,col,f)};
/* 秤重 */
const W=[110,214,325],NM=['圓錐','半球','圓柱'];
F.scale=()=>svg('0 0 330 140',cone(50,30,34,34)+ln([12,30],[96,22],'o',4)+tx([54,92],'① 裝滿刮平',10)+arw([104,48],[132,48],'m')+path('M146 30 L154 78 L190 78 L198 30','k','f')+tx([172,92],'② 倒進杯子',10)+arw([208,48],[232,48],'m')+path('M256 24 L262 58 L292 58 L298 24','k','f')+rc(242,60,70,22,'#d5dde5','k',1.2)+tx([277,71],'0.0 g',9)+tx([277,98],'③ 秤重扣杯子',10),'裝滿米、刮平、倒出來秤重');
/* 體積 */
/* 半球與倒圓錐的切片 */
const slc=(s,o={})=>{const R=80,y0=120,z=s.z/10*R,w=Math.sqrt(Math.max(R*R-z*z,0)),y=y0-z;
 let h=path(`M${80-R*.8} ${y0} A${R*.8} ${R} 0 0 1 ${80+R*.8} ${y0}`,'k','f')+el([80,y0],R*.8,R*.18,'k',1)+path(`M${245-R*.8} ${y0-R} L245 ${y0} L${245+R*.8} ${y0-R}`,'k','f')+el([245,y0-R],R*.8,R*.18,'k',1);
 h+=el([80,y],w*.8,w*.18,'r',2,'#f8d7d2',`fill-opacity=".7"`)+el([245,y],z*.8,z*.18,'o',2,'#f4c9a0',`fill-opacity=".7"`)+ln([8,y],[322,y],'m',.8,DS)+tx([162,y-8],'高度 z',9,'m');
 h+=tx([80,148],'半球',11)+tx([245,148],'倒放的圓錐',11);return h};
H.slblank=()=>svg('0 0 330 158',slc({z:6}),'半球與倒放圓錐的切片');
const coinStack=(x,dx)=>{let h='';for(let i=0;i<8;i++){const off=dx(i);h+=cyl(x+off,30+i*11,30,9,'k','#f4c9a0')}return h};
F.coins=()=>svg('0 0 330 135',coinStack(80,()=>0)+coinStack(230,i=>(7-i)*7-18)+tx([80,124],'疊整齊',10)+tx([240,124],'推歪',10),'兩疊硬幣');
const circum=()=>cyl(165,28,52,104,'k','n')+cr([165,80],52,'f','b',1.4,'fill-opacity=".6"')+el([165,80],52,14,'b',1,'n',DS)+ln([165,80],[217,80],'r')+tx([191,73],'r',11,'r')+ln([240,28],[240,132],'m')+ln([234,28],[246,28],'m')+ln([234,132],[246,132],'m')+tx([256,80],'2r',11,'m');
F.circum=()=>svg('0 0 330 156',circum(),'球內切於圓柱');
/* 槓桿 */
const leverD=(s)=>{const O=[165,90],k=13,d1=s.a*k,d2=s.d*k,T=s.w1*s.a-s.w2*s.d,ang=T>0?-6:T<0?6:0;
 const coins=(x,n)=>{let h='';for(let i=0;i<n;i++)h+=rc(x-9,81-i*6,18,5,'o','k',.7);return h};
 let g=rc(20,87,290,6,'#d5dde5','k',1)+coins(O[0]-d1,s.w1)+coins(O[0]+d2,s.w2);for(let i=-10;i<=10;i++)g+=ln([165+i*k,87],[165+i*k,93],'m',.7);
 return`<g transform="rotate(${ang} 165 90)">${g}</g>`+pg([[165,94],[151,118],[179,118]],'b','n')+tx([165,130],'支點',9,'m')+tx([60,148],`左：${s.w1} 枚 × ${s.a} 公分`,10)+tx([270,148],`右：${s.w2} 枚 × ${s.d} 公分`,10)+tx([165,166],T>0?'左邊下沉':T<0?'右邊下沉':'平衡',12,T?'r':'g')};
D.lever=dm('硬幣槓桿',{v:'0 0 330 178',s:{w1:2,a:6,w2:3,d:7},sl:[['w1','左邊枚數',1,6,1],['a','左邊距離',1,10,1],['w2','右邊枚數',1,6,1],['d','右邊距離',1,10,1]],
 drag:(s,p)=>{const L=p[0]<165;return q=>{const v=Math.max(1,Math.min(10,Math.round(Math.abs(q[0]-165)/13)));if(L)s.a=v;else s.d=v}},
 d:leverD,i:s=>[['左邊力矩',s.w1*s.a],['右邊力矩',s.w2*s.d]],note:'可以直接拖硬幣。直尺本身的重量已平衡，不計。'});
F.lever=dfig(D.lever,{d:4});
D.leverC=dm('硬幣槓桿',{...D.lever.cfg,s:{w1:2,a:6,w2:3,d:7},sl:[D.lever.cfg.sl[3]],i:s=>'拖滑桿或硬幣，找出平衡的位置。',note:undefined});
/* 三個立體並排，比例一致：r＝u 單位 */
const three=(x)=>{const u=46,cy=112;let h='';['球','圓錐','圓柱'].forEach((n,i)=>{const x0=12+i*108,X=x0+x*u;h+=tx([x0+u,10],n,11);
  if(i==0)h+=cr([x0+u,cy],u,'f','k',1.2);if(i==1)h+=pg([[x0,cy],[x0+2*u,cy-2*u],[x0+2*u,cy+2*u]],'f','k',1.2);if(i==2)h+=rc(x0,cy-2*u,2*u,4*u,'f','k',1.2);
  const half=[Math.sqrt(Math.max(x*(2-x),0))*u,x*u,2*u][i];h+=ln([x0,cy],[x0+2*u,cy],'m',.7,DS)+ln([X,cy-half],[X,cy+half],['r','o','g'][i],4)+ln([x0,216],[X,216],'k',1.4)+ln([x0,212],[x0,220],'k')+ln([X,212],[X,220],'k')+tx([x0+u,228],'x',11)});return h};
D.three=dm('三個立體切在同一處（r＝1）',{v:'0 0 330 264',s:{x:5},loop:['x',0,20,3],sl:[['x','位置 x',0,20,1,v=>fx(v/10,1)]],
 drag:(s,p)=>{const x0=12+Math.min(2,Math.max(0,Math.floor((p[0]-3)/108)))*108;return q=>{s.x=Math.max(0,Math.min(20,Math.round((q[0]-x0)/46*10)))}},
 d:s=>{const x=s.x/10;return three(x)+[[fx(2*x-x*x),'r'],[fx(x*x),'o'],['4.00','g']].map(([v,c],i)=>tx([58+i*108,252],'半徑²＝'+v,10,c,'middle','n')).join('')},note:'側面圖。紅、橘、綠的粗線是三片圓板從側面看的樣子。'});
H.three=()=>svg('0 0 330 238',three(.6),'三個立體的側面切片');
/* 切片槓桿 */
const bal=(x,show)=>{const u=55,O=165,H=O-2*u,X=O+x*u,r1=Math.sqrt(Math.max(x*(2-x),0))*26,r2=x*26;
 let h=rc(H-20,56,2*u+20+2*u+10,6,'#d5dde5','k',1)+pg([[O,63],[O-12,84],[O+12,84]],'b','n')+tx([O-26,80],'支點',9,'m');
 h+=ln([H,62],[H,90],'k',1)+el([H,90+r1*.3],r1,r1*.3,'r',1.5,'#f8d7d2')+ln([H,90+r1*.6],[H,120],'k',1)+el([H,120+r2*.3],r2,r2*.3,'o',1.5,'#f4c9a0');
 h+=ln([X,62],[X,78],'k',1)+el([X,78+16],52,16,'g',1.5,'f')+ln([H,44],[O,44],'m')+tx([(H+O)/2,34],'2r',10)+ln([O,50],[X,50],'r',2)+tx([(O+X)/2,22],'x',11,'r')+tx([H,188],'球片＋錐片',10)+tx([X<200?230:X,130],'圓柱片',10);
 if(show)h+=tx([165,208],`左 ${fx(4*x)}π　右 ${fx(4*x)}π　平衡`,11,'g');return h};
const balCfg=show=>({v:'0 0 330 218',s:{x:8},sl:[['x','位置 x',1,20,1,v=>fx(v/10,1)]],drag:(s,p)=>q=>{s.x=Math.max(1,Math.min(20,Math.round((q[0]-165)/55*10)))},d:s=>bal(s.x/10,show)});
D.slbal=dm('每一片的力矩（r＝1）',{...balCfg(1),loop:['x',1,21,3],i:s=>{const x=s.x/10;return[['左邊力矩',`$2\\times${fx(2*x,1)}\\pi$`],['右邊力矩',`$${fx(x,1)}\\times4\\pi$`]]}});
D.slbalC=dm('每一片的力矩（r＝1）',{...balCfg(0),i:s=>'先算左右兩邊的力矩。'});
/* 整體平衡 */
const whole=(lab)=>{const O=165,u=55,H=O-2*u;let h=rc(H-20,52,4*u+30,6,'#d5dde5','k',1)+pg([[O,59],[O-12,80],[O+12,80]],'b','n')+tx([O-26,76],'支點',9,'m');
 h+=ln([H,58],[H,78],'k')+cr([H,100],22,'#f8d7d2','r',1.4)+ln([H,122],[H,130],'k')+pg([[H,130],[H-30,180],[H+30,180]],'#f4c9a0','o',1.4)+el([H,180],30,7,'o',1,'n');
 h+=rc(O,60,2*u,70,'f','g',1.4)+cr([O+u,95],3,'k')+tx([O+u,111],'重心',9)+ln([O,42],[O+u,42],'r',2)+ln([H,42],[O,42],'m',2)+tx([H+u,30],'2r',11)+tx([O+u/2,30],lab?'r':'？',11,'r')+tx([H,198],'球和圓錐',10)+tx([O+u,145],'整個圓柱',10);return h};
F.whole=()=>svg('0 0 330 210',whole(1),'球與圓錐掛在左邊 2r，圓柱重心在右邊 r');H.wholeb=()=>svg('0 0 330 210',whole(0),'整體平衡示意');
/* 黎曼和 */
D.riem=dm('圓盤疊成球（r＝1）',{v:'0 0 330 180',s:{n:6},loop:['n',2,52,6],sl:[['n','片數',2,40,1,v=>Math.min(40,Math.floor(v))+' 片']],
 d:s=>{const n=Math.min(40,Math.floor(s.n)),R=75,w=2*R/n;let h='';for(let i=0;i<n;i++){const x=(i+.5)*2/n,y=Math.sqrt(x*(2-x))*R;h+=rc(90+i*w,90-y,w,2*y,'f','b',.8)}return h+cr([165,90],R,'n','r',1.8)+tx([285,80],'紅線：球',9,'r')+tx([285,100],'藍片：圓盤',9,'b')},
 i:s=>{const n=Math.min(40,Math.floor(s.n));let S=0;for(let i=0;i<n;i++){const x=(i+.5)*2/n;S+=x*(2-x)*2/n}return[['片數',n+' 片'],['圓盤總體積比球多',fx((S/(4/3)-1)*100,2)+'%']]},note:'看藍色階梯：片愈薄，凸出紅線和缺掉的部分愈小，總體積愈靠近球。'});
F.riem=dfig(D.riem,{});
/* 小角錐 */
D.cones=dm('球切成小角錐（平面示意）',{v:'0 0 330 176',s:{n:8},loop:['n',4,49,5],sl:[['n','塊數',4,40,1,v=>Math.min(40,Math.floor(v))+' 塊']],
 d:s=>{const n=Math.min(40,Math.floor(s.n)),c=[120,88],R=76,P=ngon(n,R,c);let h=cr(c,R,'n','r',1.4);P.forEach((p,i)=>{const q=P[(i+1)%n];h+=pg([c,p,q],i%2?'f':'#fdf0dc','b',.8)});const m=[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2];h+=ln(c,m,'k',1.8)+cr(c,2.5,'k');return h+tx([265,70],'黑線：高',10)+tx([265,92],fx(Math.cos(Math.PI/n)*100,1)+'% 的 r',13)},
 i:s=>{const n=Math.min(40,Math.floor(s.n));return[['塊數',n+' 塊'],['高是半徑的',fx(Math.cos(Math.PI/n)*100,1)+'%']]},note:'這是切面示意：三角形代表角錐。看黑線：塊數愈多，高愈接近半徑，每塊體積就愈接近「底面積×r÷3」。'});
F.cones=dfig(D.cones,{});
/* 附件展開圖：viewBox 以公釐為單位，寬度 px ＝ 公釐×3.78 */
H.netcone=()=>{const R=70.71,half=360/Math.SQRT2/2,o=[71.5,44],P=a=>[n2(o[0]+R*Math.sin(a*RD)),n2(o[1]+R*Math.cos(a*RD))],A=P(-half),B=P(half);return svg('0 -2 143 119',path(`M${o[0]} ${o[1]} L${A[0]} ${A[1]} A${R} ${R} 0 1 0 ${B[0]} ${B[1]} Z`,'k','n',.5),'圓錐側面展開圖')};
H.netbase=()=>svg('0 0 102 102',cr([51,51],50,'n','k',.5)+ln([51,51],[101,51],'m',.3,DS),'直徑十公分的圓');
H.netside=()=>svg('0 0 159 52',rc(1,1,157.08,50,'n','k',.5),'圓柱側面的一半');

/* ===== 會動的原理 ===== */
const clip=k=>Math.max(0,Math.min(1,k)),ease=k=>{k=clip(k);return k*k*(3-2*k)};
const riceC='#f3d99a';
/* 裝了 f（0 到 1）的圓錐、半球、圓柱；cx 中心，y 口的高度 */
const coneF=(cx,y,R,f)=>{const h=Math.cbrt(clip(f)),r=R*h,ly=y+R*(1-h);return cone(cx,y,R,R,'k','n')+(f>.002?path(`M${n2(cx-r)} ${n2(ly)} L${cx} ${y+R} L${n2(cx+r)} ${n2(ly)}`,'o',riceC,1)+el([cx,ly],r,r*.28,'o',1,riceC):'')};
const lvH=f=>{let a=0,b=1;for(let i=0;i<30;i++){const m=(a+b)/2;m*m*(3-m)/2>f?b=m:a=m}return a};
const bowlF=(cx,y,R,f)=>{const h=lvH(clip(f))*R,ly=y+R-h,r=Math.sqrt(Math.max(R*R-(R-h)*(R-h),0));return bowl(cx,y,R,'k','n')+(f>.002?path(`M${n2(cx-r)} ${n2(ly)} A${R} ${R} 0 0 0 ${n2(cx+r)} ${n2(ly)}`,'o',riceC,1)+el([cx,ly],r,r*.28,'o',1,riceC):'')};
const cylF=(cx,y,R,H,f)=>{const ly=y+H*(1-clip(f));return (f>.002?path(`M${cx-R} ${n2(ly)} L${cx-R} ${y+H} A${R} ${R*.28} 0 0 0 ${cx+R} ${y+H} L${cx+R} ${n2(ly)}`,'o',riceC,1)+el([cx,ly],R,R*.28,'o',1,riceC):'')+cyl(cx,y,R,H,'k','n').replace('fill="#ffffff"','fill="none"')};
const fall=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} Q${x2} ${y1} ${x2} ${y2}" fill="none" stroke="#e0b451" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 3"/>`;
const pourD=k=>{const R=38,y=104,a=ease(k/.42),b=ease((k-.52)/.42),f1=1-a,f2=1-b;let h=coneF(58,y,R,f1)+bowlF(160,y,R,f2)+cylF(270,y,R,R,(a+2*b)/3);
 if(a>0&&a<1)h+=fall(96,y-4,252,y+R*(1-(a+2*b)/3));if(b>0&&b<1)h+=fall(198,y-4,252,y+R*(1-(a+2*b)/3));
 [1,2].forEach(i=>h+=ln([312,y+R-R*i/3],[320,y+R-R*i/3],'m',1.2));h+=tx([58,166],'圓錐',12)+tx([160,166],'半球',12)+tx([270,166],'圓柱',12);
 return h+tx([165,30],b>=1?'1 杯圓錐 ＋ 2 杯份的半球 ＝ 滿滿 1 個圓柱':a>=1?'圓錐倒完：圓柱裝了 1/3':'把米倒進圓柱',12,b>=1?'r':'k')};
D.pour=dm('圓錐和半球倒進圓柱',{v:'0 0 330 180',s:{t:0},loop:['t',0,1.3,.17],d:s=>pourD(Math.min(1,s.t)),note:'看圓柱的水位：圓錐倒完到三分之一，半球倒完剛好滿。所以三者是 1：2：3。'});
const halfD=k=>{const R=38,y=100,a=ease(k/.45),b=ease((k-.52)/.45);let h=bowlF(60,y,R,1-(a+b)/2)+coneF(180,y,R,a)+coneF(272,y,R,b);if(a>0&&a<1)h+=fall(98,y-4,180,y+10);if(b>0&&b<1)h+=fall(98,y-4,272,y+10);
 return h+tx([60,162],'半球（裝滿）',12)+tx([180,162],'圓錐 1',12)+tx([272,162],'圓錐 2',12)+tx([165,30],k>=1?'剛好裝滿兩個圓錐':'半球的米可以裝滿幾個圓錐？',12,k>=1?'r':'k')};
D.askHalf=ask('半球裝的米是圓錐的幾倍？',{q:'半球和圓錐的半徑、高都是 $r$。猜一猜。',o:['1.5 倍','2 倍','2.5 倍','3 倍'],a:1,ms:4200,v:'0 0 330 180',d:t=>halfD(t),r:'剛好 $2$ 倍。為什麼這麼整齊，後面用切片說明。'});
/* 扇形捲成圓錐 */
const rollD=k=>{const al=(90-45*ease(k))*RD,arcA=2*Math.PI/Math.SQRT2,ph=arcA/Math.sin(al),Q=prj({yaw:0,pit:66-46*ease(k)},88,[118,66]),P=(u,r=1)=>Q([r*Math.sin(al)*Math.sin(u),-r*Math.sin(al)*Math.cos(u),-r*Math.cos(al)]),A=Q([0,0,0]);
 let h='';const N=48;for(let i=0;i<N;i++){const a=-ph/2+ph*i/N,b=a+ph/N,p=P(a),q=P(b);h+=pg([A,p,q],Math.cos((a+b)/2)>0?'#cfe0fb':'#dfe8fb','n',0)}
 const E=Array.from({length:N+1},(_,i)=>P(-ph/2+ph*i/N));h+=pt(E,'r',3)+ln(A,E[0],'b',2)+ln(A,E[N],'b',2)+cr(A,2.5,'k');
 return h+tx([268,44],'紅邊長度不變',11,'r')+tx([268,64],'＝2πr',12,'r')+tx([268,104],'藍邊＝斜高',11,'b')+tx([268,124],'＝√2 r',12,'b')+tx([165,200],k<=0?'攤平：扇形圓心角約 254.6°':k<1?'慢慢捲起來…':'紅邊圍成一整圈，半徑剛好 r',12)};
D.roll=dm('扇形捲成圓錐',{v:'0 0 330 214',s:{t:0},loop:['t',0,1.4,.2],sl:[['t','捲起的程度',0,1,.02,v=>Math.round(Math.min(1,v)*100)+'%']],d:s=>rollD(Math.min(1,s.t)),note:'看紅邊：紙沒有伸縮，紅邊一直是 2πr；捲好時它剛好是半徑 r 的底面圓周。'});
/* 同一高度：兩個截面拼成圓柱的截面 */
const sliceV=z=>{const R=52,y0=112,h=z/10*R,w=Math.sqrt(Math.max(R*R-h*h,0)),y=y0-h,c=[272,84];let g=path(`M${60-R} ${y0} A${R} ${R} 0 0 1 ${60+R} ${y0}`,'k','f')+el([60,y0],R,R*.2,'k',1)+path(`M${165-R*.8} ${y0-R} L165 ${y0} L${165+R*.8} ${y0-R}`,'k','f')+el([165,y0-R],R*.8,R*.16,'k',1);
 g+=el([60,y],w,w*.2,'r',2,'#f4b6ae')+el([165,y],h*.8,h*.16,'o',2,'#f6c99a')+ln([4,y],[222,y],'m',.8,DS);
 g+=cr(c,46,'#f4b6ae','k',1)+cr(c,46*z/10,'#f6c99a','o',1.5);
 return g+tx([60,134],'半球',11)+tx([165,134],'倒圓錐',11)+tx([272,26],'圓柱的截面',11)+tx([272,144],'紅環＋橘圓＝整個圓',10)+tx([165,166],`高度 z＝${fx(z,1)}（r＝10）`,11,'m')};
const zOf=s=>Math.round((5-5*Math.cos(2*Math.PI*s.t))*10)/10;
D.slice=dm('同一高度切一刀',{v:'0 0 330 176',s:{t:.3},loop:['t',0,1,.1],sl:[['t','移動切的高度',0,.5,.01,v=>'z＝'+fx(5-5*Math.cos(2*Math.PI*v),1)]],d:s=>sliceV(zOf(s)),i:s=>{const z=zOf(s);return[['半球截面',fx(100-z*z,0)+'π'],['圓錐截面',fx(z*z,0)+'π'],['相加',fx(100-z*z,0)==fx(100,0)-fx(z*z,0)?'100π':'100π']]},note:'看右邊的圓：橘色圓變大多少，紅色圓環就變小多少，合起來永遠是整個圓。'});
/* 推硬幣 */
const coinD=k=>{let h='';const sh=Math.sin(2*Math.PI*k);for(let i=0;i<10;i++){h+=cyl(80,28+i*10,32,8,'k','#f4c9a0')}for(let i=0;i<10;i++){const x=232+sh*(9-i-4.5)*7+sh*6*Math.sin(i*1.1);h+=cyl(x,28+i*10,32,8,'k','#f4c9a0')}
 return h+ln([20,136],[310,136],'m',1.2)+ln([20,26],[310,26],'m',.8,DS)+tx([80,152],'疊整齊',12)+tx([232,152],'推來推去',12)+tx([165,12],'兩疊都是 10 枚，一樣高',11)};
D.coins=dm('推歪一疊硬幣',{v:'0 0 330 164',s:{t:0},loop:['t',0,1,.14],d:s=>coinD(s.t),note:'看任何一層：硬幣只是左右移動，大小和枚數沒變，所以整疊的體積沒變。'});
/* 從底面往上一層層裝 */
const fillD=z=>{const R=56,y0=104,q=z/10,a=q-q*q*q/3,b=q*q*q/3,h=R*q,w=Math.sqrt(R*R-h*h);let g=path(`M${60-R} ${y0} A${R} ${R} 0 0 1 ${60+R} ${y0}`,'k','n')+path(`M${178-R*.8} ${y0-R} L178 ${y0} L${178+R*.8} ${y0-R}`,'k','n')+rc(236,y0-R,86,R,'n','k',1.2);
 if(z>0)g+=path(`M${60-R} ${y0} A${R} ${R} 0 0 1 ${n2(60-w)} ${n2(y0-h)} L${n2(60+w)} ${n2(y0-h)} A${R} ${R} 0 0 1 ${60+R} ${y0} Z`,'r','#f4b6ae')+path(`M178 ${y0} L${n2(178-R*.8*q)} ${n2(y0-h)} L${n2(178+R*.8*q)} ${n2(y0-h)} Z`,'o','#f6c99a')+rc(236,y0-h,86,h,'#cfe0fb','b',1);
 g+=ln([4,y0-h],[326,y0-h],'m',.8,DS)+tx([60,118],'半球',11)+tx([178,118],'倒圓錐',11)+tx([279,118],'圓柱',11);
 const L=240,x=46;g+=tx([x-6,139],'半球＋錐',10,'k','end')+rc(x,132,L*a,14,'r','n')+rc(x+L*a,132,L*b,14,'o','n')+tx([x-6,159],'圓柱',10,'k','end')+rc(x,152,L*q,14,'b','n')+ln([x+L*q,128],[x+L*q,170],'k',1,DS);return g};
D.layers=dm('一層一層往上裝',{v:'0 0 330 174',s:{z:0},loop:['z',0,14,2.2],sl:[['z','裝到的高度',0,10,.5,v=>fx(Math.min(10,v),1)]],d:s=>fillD(Math.min(10,s.z)),note:'看下面兩條長條：每加一層，兩邊加的量一樣多，所以兩條永遠一樣長。裝滿時半球＋圓錐＝圓柱。'});
/* 球放在罐子裡，拿出來看水位 */
const lvl=lift=>{const R=1,V=Math.PI*2/3,sub=h=>{const d=Math.max(0,Math.min(2,h-lift));return Math.PI*d*d*(3-d)/3};let a=0,b=2;for(let i=0;i<30;i++){const m=(a+b)/2;Math.PI*m-sub(m)>V?b=m:a=m}return a};
const dunkD=(fill,out)=>{const R=48,x=120,yb=208,H=96,lift=out*2.25,h=lvl(lift)*fill,by=yb-R-lift*R;let g=cylF(x,yb-H,R,H,0);const wy=yb-h*R;
 if(fill>0)g+=`<path d="M${x-R} ${wy} L${x-R} ${yb} A${R} ${R*.28} 0 0 0 ${x+R} ${yb} L${x+R} ${wy}Z" fill="#8fc3f0" fill-opacity=".75"/>`+el([x,wy],R,R*.28,'b',1,'n');
 g+=cr([x,by],R,'#f6c99a','o',1.6,'fill-opacity=".92"')+el([x,by],R,R*.25,'o',.8,'n',DS)+cyl(x,yb-H,R,H,'k','n').replace('fill="#ffffff"','fill="none"');
 [1,2,3].forEach(i=>g+=ln([x+R+6,yb-H*i/3],[x+R+14,yb-H*i/3],'m',1.2)+tx([x+R+20,yb-H*i/3],i<3?i+'/3':'滿',10,'m','start'));
 return g+tx([262,124],out>=1?'球拿走了':fill>=1?'水填滿空隙':'球剛好塞滿罐子',11)+(out>=1?tx([262,148],'水高是罐子的 1/3',12,'r')+tx([262,170],'球占掉 2/3',12,'r'):'')};
D.dunk=dm('球拿出來，水面剩多高？',{v:'0 0 330 232',s:{t:0},loop:['t',0,1.35,.16],d:s=>{const k=Math.min(1,s.t);return dunkD(ease(k/.3),ease((k-.45)/.55))},note:'水只填球外面的空隙。球拿走後水面停在三分之一，所以球占了另外三分之二。'});
D.askCan=ask('球占罐子的幾分之幾？',{q:'球剛好裝進圓柱罐。猜一猜。',o:['1/2','2/3','3/4'],a:1,ms:5000,v:'0 0 330 232',d:t=>dunkD(ease(t/.3),ease((t-.45)/.55)),r:'水只剩 $\\dfrac13$ 高，所以球占 $\\dfrac23$。下面用公式確認。'});
/* 為什麼是重量×距離：兩邊升降的量 */
const workD=(k,d)=>{const O=[165,92],u=20,phi=d==4?.2*Math.sin(2*Math.PI*k):(d<4?-.2:.2)*Math.abs(Math.sin(Math.PI*k)),P=x=>[O[0]+x*u*Math.cos(phi),O[1]+x*u*Math.sin(phi)];
 const coins=(x,n,c)=>{const p=P(x);let h='';for(let i=0;i<n;i++)h+=rc(p[0]-10,p[1]-8-i*7,20,6,c,'k',.7);return h};
 let g=ln(P(-7),P(7),'k',5)+pg([[165,95],[151,118],[179,118]],'b','n')+ln([20,92],[310,92],'m',.8,DS)+coins(-6,2,'o')+coins(d,3,'g');
 [[-6,'o'],[d,'g']].forEach(([x,c])=>{const p=P(x);if(Math.abs(p[1]-92)>3)g+=arw([p[0]+(x<0?-18:18),92],[p[0]+(x<0?-18:18),p[1]],c,3)});
 return g+tx([60,140],'2 枚 × 走 6 份＝12',11,'o')+tx([258,140],`3 枚 × 走 ${d} 份＝${3*d}`,11,'g')+tx([165,166],d==4?'兩邊「枚數×走的長度」相等：平衡':d<4?'左邊的乘積比較大：左邊下沉':'右邊的乘積比較大：右邊下沉',11,d==4?'k':'r')};
D.work=dm('蹺一蹺：兩邊各走多遠？',{v:'0 0 330 178',s:{t:0,d:4},loop:['t',0,1,.16],sl:[['d','右邊 3 枚的距離',1,7,1,v=>v]],d:s=>workD(s.t,s.d),note:'看箭頭：離支點愈遠，同樣蹺一下走得愈長。「枚數×走的長度」兩邊相等時，誰也推不動誰。'});
/* 一片一片移過去，天平一直平衡 */
const gatherD=k=>{const O=165,u=52,N=14,q=clip(k)*N,n=Math.min(N,Math.floor(q+1e-9)),f=q-n,H=O-2*u,dx=2/N;
 let g=rc(H-24,52,4*u+40,6,'#d5dde5','k',1)+pg([[O,59],[O-12,80],[O+12,80]],'b','n')+tx([O-24,78],'支點',9,'m')+ln([H,58],[H,88],'k',1);
 const piece=(i,m)=>{const x=(i+.5)*dx,X=O+x*u,rs=Math.sqrt(x*(2-x))*23,rcn=x*23,mv=ease(m),mx=(a,b)=>a+(b-a)*mv,ys=92+i*3.4,yc=146+i*3.4;return rc(X-u*dx/2,62,u*dx-.6,30,'#b7e0c4','g',.6)+rc(mx(X,H)-rs,mx(70,ys),2*rs,3,'r','n')+rc(mx(X,H)-rcn,mx(78,yc),2*rcn,3,'o','n')};
 for(let i=0;i<n;i++)g+=piece(i,1);if(n<N&&f>0)g+=piece(n,f);
 g+=rc(O,62,2*u,30,'n','g',1.2);
 return g+tx([126,114],'球片',11,'r')+tx([126,172],'錐片',11,'o')+tx([O+u,108],'圓柱片留在原位',11,'g')+tx([H+u,30],'掛在 2r',11)+tx([O+u,30],'0 到 2r',11)+tx([250,160],`已移 ${n}／${N} 片`,12)+tx([250,182],n==N?'整顆球＋整個圓錐':'桿子一直是平的',11,'r')};
D.gather=dm('一片一片搬過去，桿子一直平',{v:'0 0 330 200',s:{t:0},loop:['t',0,1.3,.11],d:s=>gatherD(Math.min(1,s.t)),note:'每搬一組，右邊同時多一片圓柱，兩邊力矩增加得一樣多。搬完就是「整顆球＋整個圓錐」對「整個圓柱」。'});

/* 照片疊圖 */
D.phHalf=pho('ph-11-4-halves','柳橙切一半：往下切，圓多大？',{s:{t:0,p:.6},sl:[['p','離切面多深（z/r）',0,.95,.05,v=>fx(v,2)]],o:(t,s)=>{if(t<=0)return'';
 const C=[204,381],a=134,b=54,th=-7*RD,R=(x,y)=>[C[0]+x*Math.cos(th)-y*Math.sin(th),C[1]+x*Math.sin(th)+y*Math.cos(th)],
 E=(z,n=60)=>{const q=Math.sqrt(1-z*z);return Array.from({length:n+1},(_,i)=>{const u=2*Math.PI*i/n;return R(a*q*Math.cos(u),.92*a*z+b*q*Math.sin(u))})},
 k=(x,y)=>Math.max(0,Math.min(1,(t-x)/(y-x)));
 let h=hl(hp(E(0),k(0,.35)),'b',6);
 if(t>.35)h+=hl([R(0,0),R(a*k(.35,.55),0)],'b',6)+cr(R(0,0),8,'b')+(t>.5?ht(R(66,-14),'r',38,'b'):'');
 if(t>.55)h+=hl(hp(Array.from({length:41},(_,i)=>{const u=Math.PI*i/40;return R(a*Math.cos(u),a*Math.sin(u))}),k(.55,.75)),'b',4);
 if(t>.75){const z=s.p*k(.75,1),q=Math.sqrt(1-z*z);h+=hl(E(z),'r',6)+hl([R(0,0),R(0,.92*a*z)],'g',6)+hl([R(0,.92*a*z),R(-a*q,.92*a*z)],'r',6)+(z>.25?ht(R(18,.46*a*z+8),'z',36,'g'):'')}
 return h},i:s=>[['深度 z',fx(s.p,2)+' r'],['紅圓半徑',fx(Math.sqrt(1-s.p*s.p),2)+' r']],note:'把半顆柳橙當成半球。看紅圓：離切面愈深，圓愈小，半徑平方是 r²−z²。照片斜著拍，只是大約對上。'});
D.phSee=pho('ph-11-4-seesaw','蹺蹺板：離支點愈遠，走得愈長',{s:{t:0,p:.5},sl:[['p','右邊坐在全長的幾成',.3,.9,.05,v=>Math.round(v*100)+'%']],o:(t,s)=>{if(t<=0)return'';
 const O=[400,290],L=[72,115],Rr=[738,450],k=(x,y)=>Math.max(0,Math.min(1,(t-x)/(y-x))),m=(A,f)=>[O[0]+(A[0]-O[0])*f,O[1]+(A[1]-O[1])*f],
 arc=(A,dir,u)=>{const r=Math.hypot(A[0]-O[0],A[1]-O[1]),a0=Math.atan2(A[1]-O[1],A[0]-O[0]);return Array.from({length:21},(_,i)=>{const g=a0+dir*.3*u*i/20;return[O[0]+r*Math.cos(g),O[1]+r*Math.sin(g)]})};
 let h=hl([O,m(L,k(0,.35))],'r',8)+hl([O,m(Rr,k(0,.35))],'b',8)+cr(O,12,'k');
 if(t>.35)h+=ht([262,178],'d₁',42,'r')+ht([668,388],'d₂',42,'b');
 if(t>.45)h+=hl(arc(L,-1,k(.45,.75)),'r',6)+hl(arc(Rr,-1,k(.45,.75)),'b',6);
 if(t>.75){const P=m(Rr,s.p);h+=hl(arc(P,-1,k(.75,1)),'g',8)+cr(P,13,'g')}
 return h},i:s=>[['右端走的弧長','1 份'],['綠點走的弧長',fx(s.p,2)+' 份']],note:'看圓弧：轉同一個角度，離支點愈遠走得愈長，弧長和距離成正比。支點到兩端大約一樣長。照片斜著拍，只能大約看。'});

});
