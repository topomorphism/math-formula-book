U('17-7',(D,F,H)=>{
/* 8 片葉子（示例數據）：長、寬（公分），平均 8、5 */
const RAW=[[3,3],[5,3],[6,4],[8,6],[9,5],[10,4],[10,8],[13,7]],P=RAW.map(p=>[p[0]-8,p[1]-5]),LB='ABCDEFGH';
const cs=a=>[Math.cos(a*RD),Math.sin(a*RD)],sh=(p,a)=>p[0]*Math.cos(a*RD)+p[1]*Math.sin(a*RD),VV=a=>P.reduce((q,p)=>q+sh(p,a)**2,0)/P.length;
const OFF=a=>12-VV(a),n1=v=>String(+(+v).toFixed(1)),PC=Math.atan(.5)/RD;
/* 平面：中心 O、一格 u 像素，兩軸等長 */
const M=(O,u)=>(x,y)=>[O[0]+x*u,O[1]-y*u];
const axes=(W,rx,ry)=>ln(W(-rx,0),W(rx,0),'l',1.2)+ln(W(0,-ry),W(0,ry),'l',1.2);
const lineAt=(W,a,rx,ry,c='g',w=2.4)=>{const[x,y]=cs(a),r=Math.min(rx/Math.max(1e-6,Math.abs(x)),ry/Math.max(1e-6,Math.abs(y)));return ln(W(-r*x,-r*y),W(r*x,r*y),c,w)};
const feet=(W,a,o={})=>{const[c,s]=cs(a),t=o.t??1,pts=o.P||P;return pts.map(p=>{const k=p[0]*c+p[1]*s,f=[k*c,k*s],q=[p[0]+(f[0]-p[0])*t,p[1]+(f[1]-p[1])*t];
 return (o.drop===0?'':ln(W(...p),W(...q),o.col||'r',o.w||1.2,o.solid?'':DS))+cr(W(...p),o.r||4,'b','k',.6)+cr(W(...q),o.fr||3.4,'r','k',.6)}).join('')};
const labs=(W,o=11)=>P.map((p,i)=>tx([W(...p)[0]-8,W(...p)[1]-9],LB[i],o,'m')).join('');
const plane=(a,o={})=>{const W=M([165,o.cy||105],o.u||24);return axes(W,6.2,3.9)+(a==null?'':lineAt(W,a,6.2,3.9)+feet(W,a,o))+(a==null?P.map(p=>cr(W(...p),4,'b','k',.6)).join(''):'')+(o.lab?labs(W):'')};

/* 原始座標 */
const R0=(x,y)=>[30+x*20,190-y*20];
const rawFig=t=>{let h='';for(let x=0;x<=14;x+=2)h+=ln(R0(x,0),R0(x,9),'l',.6)+tx([R0(x,0)[0],202],String(x),11,'m');for(let y=0;y<=8;y+=2)h+=ln(R0(0,y),R0(14,y),'l',.6)+tx([20,R0(0,y)[1]],String(y),11,'m','end');
 const m=[8*(1-t)+6*t,5*(1-t)+4*t];
 RAW.forEach((p,i)=>{const q=[m[0]+P[i][0],m[1]+P[i][1]],a=R0(...q);h+=(t>0?ln(R0(...p),a,'l',1,DS):'')+cr(a,5,'b','k',.7)+tx([a[0]-9,a[1]-9],LB[i],11,'m')});
 const c=R0(...m);h+=ln([c[0]-9,c[1]],[c[0]+9,c[1]],'r',2.6)+ln([c[0],c[1]-9],[c[0],c[1]+9],'r',2.6);
 return h+tx([312,190],'長',11)+tx([20,8],'寬',11)};
F.raw=()=>svg('0 0 330 212',rawFig(0),'8 片葉子的長與寬，紅色十字是平均位置');
H.raw=()=>svg('0 0 330 212',rawFig(0),'8 片葉子的長與寬');
const cfig=t=>{const R=(x,y)=>[110+x*15,150-y*15],m=[8*(1-t),5*(1-t)];let h='';for(let x=-6;x<=14;x+=2)h+=ln(R(x,-3),R(x,9),'l',.6)+(x?tx([R(x,0)[0],R(x,0)[1]+11],String(x),11,'m'):'');for(let y=-2;y<=8;y+=2)h+=ln(R(-6,y),R(14,y),'l',.6)+(y?tx([R(0,y)[0]-5,R(0,y)[1]],String(y),11,'m','end'):'');
 h+=ln(R(-6,0),R(14,0),'m',1.3)+ln(R(0,-3),R(0,9),'m',1.3)+tx([R(0,0)[0]-7,R(0,0)[1]+11],'0',11,'m');
 RAW.forEach((p,i)=>{const a=R(m[0]+P[i][0],m[1]+P[i][1]);h+=(t>0?ln(R(...p),a,'l',1,DS):'')+cr(a,4.4,'b','k',.7)+tx([a[0]-8,a[1]-8],LB[i],11,'m')});
 const c=R(...m);h+=ln([c[0]-8,c[1]],[c[0]+8,c[1]],'r',2.6)+ln([c[0],c[1]-8],[c[0],c[1]+8],'r',2.6);
 return h+tx([318,R(0,0)[1]-10],'長',11)+tx([R(0,9)[0]+12,12],'寬',11)};
D.center=dm('整群點搬到中心',{v:'0 0 330 212',s:{t:0},loop:['t',0,1.6,.3],d:s=>cfig(Math.min(1,s.t)),
 i:s=>{const t=Math.min(1,s.t);return[['紅十字的長',fx(8*(1-t),1)],['紅十字的寬',fx(5*(1-t),1)],['A 到紅十字',fx(5.4,1)]]},note:'看虛線：每一點都朝同一個方向走一樣遠，點和點之間的相對位置完全沒變。紅十字最後停在 $(0,0)$。'});

/* 引發：三條線 */
const AS=[90,135,PC],askD=t=>{let h='';AS.forEach((a,k)=>{const W=M([55+k*110,88],10);h+=rc(3+k*110,6,104,166,'n','l',1)+axes(W,5.2,3.6)+lineAt(W,a,5.2,5.2,'g',2)+feet(W,a,{t,r:3.4,fr:2.6,drop:t>0?1:0})+tx([55+k*110,22],['甲','乙','丙'][k],13);
  if(t<=0)h+='';else if(t>=1){const v=VV(a);h+=tx([55+k*110,160],'分散 '+fx(v,0),11,k==2?'r':'m')}});
 if(t<=0)h=h.replace(/<circle[^>]*fill="#c62f2f"[^>]*\/>/g,'');return h};
D.askLine=ask('哪一條線分得最開',{q:'8 個藍點是 8 片葉子。把每一點垂直丟到綠線上。哪一條線上的紅點分得最開？',o:['甲（直的）','乙（左上到右下）','丙（左下到右上）'],a:2,ms:2400,v:'0 0 330 178',d:t=>askD(t),r:'丙的紅點拉得最長。下面的「分散」是紅點到中心距離平方的平均：甲 $3$、乙 $2$、丙 $11$。'});
F.ask3=()=>svg('0 0 330 178',askD(0),'三條不同方向的線和 8 個點');

/* 投影 */
const projFig=(a,k=3)=>{const W=M([165,105],24),p=P[k],v=sh(p,a),[c,s]=cs(a),f=[v*c,v*s];return axes(W,6.2,3.9)+lineAt(W,a,6.2,3.9)+P.map(q=>cr(W(...q),4,'b','k',.6)).join('')+
 arw(W(0,0),W(c*1.6,s*1.6),'o',3)+ln(W(...p),W(...f),'r',1.8,DS)+arw(W(0,0),W(...f),'r',3)+cr(W(...p),6,'b','k',1)+cr(W(...f),5,'r','k',.8)+tx([W(...p)[0],W(...p)[1]-13],LB[k],12)+
 tx([W(c*1.6,s*1.6)[0]-10*s,W(c*1.6,s*1.6)[1]-10*c],'u',12,'o')};
D.proj=dm('轉一轉，看影子長度',{v:'0 0 330 205',s:{t:30,k:7},play:['t',0,180,30],sl:[['t','線的角度',0,180,1,v=>Math.round(v)+'°']],ch:[['k',LB.split('')]],
 d:s=>projFig(s.t,s.k),i:s=>{const p=P[s.k],[c,n]=cs(s.t);return[['點 '+LB[s.k],'$('+p[0]+','+p[1]+')$'],['u','$('+fx(c,2)+','+fx(n,2)+')$'],['影子',fx(sh(p,s.t),1)]]},note:'看紅色箭頭：它是點在線上的影子。角度一變，影子跟著伸長、縮短，走到反邊就變成負的。'});
F.proj=()=>svg('0 0 330 205',projFig(PC,7),'H 點在線上的影子');

/* 變異數：三個方向的影子排成一列 */
const strip=(a,y,lab,show=1)=>{const X=v=>190+v*19;let h=ln([X(-6.6),y],[X(6.6),y],'m',1)+ln([X(0),y-7],[X(0),y+7],'m',1)+tx([8,y],lab,11,'k','start');if(show)P.forEach(p=>h+=cr([X(sh(p,a)),y],4.2,'r','k',.6));return h};
F.strips=()=>svg('0 0 330 120',strip(0,25,'0°（看長）')+strip(90,62,'90°（看寬）')+strip(PC,99,'斜的方向'),'三個方向的影子');

/* 轉一圈：左邊平面，右邊曲線 */
const spinFig=(a,trace)=>{const W=M([68,98],11),X=t=>162+t*.86,Y=v=>170-v*11;let h=axes(W,5.6,5.6)+lineAt(W,a,5.6,5.6)+feet(W,a,{r:3.2,fr:2.8});
 h+=ln([162,170],[320,170],'m',1.2)+ln([162,170],[162,40],'m',1.2)+[0,90,180].map(t=>ln([X(t),170],[X(t),174],'m',1)+tx([X(t),185],t+'°',11,'m')).join('')+[0,5,10].map(v=>ln([159,Y(v)],[320,Y(v)],'l',.6)+tx([155,Y(v)],String(v),11,'m','end')).join('')+tx([162,26],'影子的分散 V',11,'k','start')+tx([68,14],'8 個點',11,'m');
 if(trace)h+=pt(Array.from({length:Math.max(2,Math.round(a)+1)},(_,i)=>[X(Math.min(i,a)),Y(VV(Math.min(i,a)))]),'b',2.4)+cr([X(a),Y(VV(a))],5,'r','k',.8);return h};
D.spin=dm('轉半圈，記下分散程度',{v:'0 0 330 194',s:{t:0},loop:['t',0,215,24],sl:[['t','線的角度',0,180,1,v=>Math.round(Math.min(180,v))+'°']],d:s=>spinFig(Math.min(180,s.t),1),
 i:s=>{const a=Math.min(180,s.t);return[['角度',Math.round(a)+'°'],['分散 V',fx(VV(a),1)]]},note:'左邊看紅點擠或開，右邊看藍線高或低。紅點拉得最長時，曲線正好在最高處；擠成一團時在最低處。'});
F.spin=dfig(D.spin,{t:180});
F.spinStart=()=>svg('0 0 330 194',spinFig(0,0),'8 個點、一條線和空的 V 圖');

/* 兩倍角的圓 */
const PHI=Math.atan2(4,3)/RD,waveFig=a=>{const W=M([78,98],12),C=[245,98],k=13,q=(2*a-PHI)*RD,Q=[C[0]+5*k*Math.cos(q),C[1]-5*k*Math.sin(q)],X=v=>C[0]+(v-6)*k;
 let h=axes(W,5.8,5.8)+lineAt(W,a,5.8,5.8,'g',2.4)+P.map(p=>cr(W(...p),3.2,'b','k',.5)).join('');
 h+=cr(C,5*k,'n','m',1.2)+ln(C,Q,'g',2.4)+ln(Q,[Q[0],178],'r',1.4,DS)+cr(Q,5,'g','k',.8)+ln([X(0),178],[X(11.6),178],'m',1.4)+[1,6,11].map(v=>ln([X(v),175],[X(v),182],'m',1)+tx([X(v),191],String(v),11,'m')).join('')+cr([Q[0],178],5,'r','k',.8);
 return h+tx([78,14],'線轉 θ',12)+tx([245,14],'圓上的點轉 2θ',12)+tx([152,178],'V',13,'r')};
D.wave=dm('線轉一半，圓轉一圈',{v:'0 0 330 200',s:{t:0},loop:['t',0,210,22],sl:[['t','線的角度',0,180,1,v=>Math.round(Math.min(180,v))+'°']],d:s=>waveFig(Math.min(180,s.t)),
 i:s=>{const a=Math.min(180,s.t);return[['線的角度',Math.round(a)+'°'],['V',fx(VV(a),1)]]},note:'右邊紅點的位置就是 $V$。圓上最右和最左相差 $180^\\circ$，換成線的角度只差一半，也就是 $90^\\circ$。'});
F.wave=dfig(D.wave,{t:27});

/* 畢氏定理：影子＋離線＝固定 */
const pyFig=a=>{const W=M([122,108],19),v=VV(a),o=12-v,H0=14;let h=axes(W,6.2,4.6)+lineAt(W,a,6.2,4.6)+feet(W,a,{solid:1,w:1.8});
 const k=P[7],s=sh(k,a),[c,n]=cs(a),f=[s*c,s*n];h+=ln(W(0,0),W(...k),'k',1.6)+ln(W(0,0),W(...f),'b',3)+tx([W(...k)[0]+9,W(...k)[1]-6],'H',11);
 h+=rc(268,180-v*H0/1.1,22,v*H0/1.1,'b','n')+rc(268,180-12*H0/1.1,22,o*H0/1.1,'r','n')+tx([304,180-v*H0/2.2],fx(v,1),11,'b')+tx([304,Math.min(180-12*H0/1.1+Math.max(8,o*H0/2.2),170)-((o<1.4)?10:0)],fx(o,1),11,'r')+tx([279,196],'合計 12',11);return h};
D.pyth=dm('影子多一點，離線就少一點',{v:'0 0 330 208',s:{t:0},loop:['t',0,210,20],sl:[['t','線的角度',0,180,1,v=>Math.round(Math.min(180,v))+'°']],d:s=>pyFig(Math.min(180,s.t)),
 i:s=>{const a=Math.min(180,s.t);return[['影子 V（藍）',fx(VV(a),1)],['離線（紅）',fx(OFF(a),1)]]},note:'看右邊的長條：藍和紅一直在換，總高度不動。黑線是 $H$ 到中心的距離，轉線的時候它不會變。'});
F.pyth=dfig(D.pyth,{t:27});

/* 兩種距離 */
const FP=[[-3,-3],[-2.6,-.6],[-2,-2.4],[-1.4,.4],[-.8,-1.6],[-.2,1],[.2,-1],[.8,1.6],[1.4,-.4],[2,2.4],[2.6,.6],[3,3]];
{const q=Math.sqrt(FP.reduce((a,p)=>a+p[0]**2,0)/FP.reduce((a,p)=>a+p[1]**2,0));FP.forEach(p=>p[1]*=q)}
const FS=FP.reduce((q,p)=>[q[0]+p[0]**2/12,q[1]+p[1]**2/12,q[2]+p[0]*p[1]/12],[0,0,0]),FM=FS[2]/FS[0];
const fitFig=t=>{const W=M([165,108],28),m=FM+(1-FM)*t,n=Math.hypot(1,m);let h=axes(W,4.2,3.6)+ln(W(-3.4,-3.4*FM),W(3.4,3.4*FM),'m',1,DS)+ln(W(-3.4,-3.4),W(3.4,3.4),'m',1,DS)+ln(W(-3.5,-3.5*m),W(3.5,3.5*m),t<.5?'o':'g',2.8);
 FP.forEach(p=>{const k=(p[0]+m*p[1])/(n*n),a=[p[0],m*p[0]],b=[k,m*k],q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];h+=ln(W(...p),W(...q),'r',1.6)+cr(W(...p),4,'b','k',.6)});
 return h+tx([10,16],t<.02?'最佳直線：量鉛直距離':t>.98?'影子最開：量垂直距離':'變換中',12,t<.5?'o':'g','start')};
D.fit=dm('量直的，還是量垂直的',{v:'0 0 330 215',s:{t:0},play:['t',0,1,.35],pl:'換量法',b:[['回到最佳直線',s=>{s.t=0}]],d:s=>fitFig(s.t),i:s=>[['線的斜率',fx(FM+(1-FM)*s.t,2)]],note:'按「換量法」，看紅色小線段的方向和線的斜度怎麼變。'});
F.fit=()=>svg('0 0 330 215',(()=>{const W=M([165,108],28);let h=axes(W,4.2,3.6)+ln(W(-3.5,-3.5*FM),W(3.5,3.5*FM),'o',2.6)+ln(W(-3.5,-3.5),W(3.5,3.5),'g',2.6);FP.forEach(p=>h+=cr(W(...p),4,'b','k',.6));return h+tx([10,14],'橘：最佳直線',12,'o','start')+tx([10,32],'綠：影子最開',12,'g','start')})(),'兩條不同的直線');

/* 只留一個數，再還原 */
const rbFig=t=>{const W=M([165,105],24),[c,s]=cs(PC);let h=axes(W,6.2,3.9)+lineAt(W,PC,6.2,3.9,'g',2);P.forEach((p,i)=>{const k=sh(p,PC),f=[k*c,k*s],q=[p[0]+(f[0]-p[0])*t,p[1]+(f[1]-p[1])*t];h+=cr(W(...p),4,'n','b',1.2)+ln(W(...p),W(...q),'r',1.6)+cr(W(...q),4.4,t<1?'b':'r','k',.6)});return h};
D.rebuild=dm('兩個數變一個，再變回兩個',{v:'0 0 330 205',s:{t:0},play:['t',0,1,.4],pl:'壓到線上',b:[['回原位',s=>{s.t=0}]],d:s=>rbFig(s.t),i:s=>[['還原後丟掉的部分（平均平方）',fx(s.t*s.t,2)],['原本的總量','12.00']],note:'空心圈是原來的葉子，紅點是只用一個數還原的結果。紅色短線就是丟掉的部分。'});
F.rebuild=dfig(D.rebuild,{t:1});

/* 單位 */
const unitFig=(k,st)=>{const Q=st?P.map(p=>[p[0]/3*2.4,p[1]/Math.sqrt(3)*2.4]):P.map(p=>[p[0]*k,p[1]]),xm=st?5.5:Math.max(6,5*k*1.06),u=Math.min(24,148/xm),W=M([165,105],u);
 const a=Q.reduce((q,p)=>[q[0]+p[0]**2/8,q[1]+p[1]**2/8,q[2]+p[0]*p[1]/8],[0,0,0]),th=Math.atan2(2*a[2],a[0]-a[1])/2/RD,[c,s]=cs(th),r=Math.min(148/u/c,90/u/Math.max(1e-6,s));
 return ln([10,105],[320,105],'l',1.2)+ln([165,10],[165,200],'l',1.2)+ln(W(-r*c,-r*s),W(r*c,r*s),'g',2.6)+Q.map(p=>cr(W(...p),4,'b','k',.6)).join('')+tx([312,122],'長',11,'m')+tx([180,16],'寬',11,'m')};
const uth=(k)=>{const a=72*k*k/8,d=24/8,c=32*k/8;return{th:Math.atan2(2*c,a-d)/2/RD,keep:((a+d)/2+Math.hypot((a-d)/2,c))/(a+d)*100}};
D.unit=dm('長改用公釐量會怎樣',{v:'0 0 330 208',s:{k:1,m:0},play:['k',1,10,3],pl:'公分換公釐',ch:[['m',['直接用數字','先標準化']]],sl:[['k','長的數字放大',1,10,.5,v=>fx(v,1)+' 倍']],
 d:s=>unitFig(s.k,s.m),i:s=>{const q=s.m?{th:45,keep:(1+4/Math.sqrt(27))*50}:uth(s.k);return[['最開方向',fx(q.th,0)+'°'],['一個數保住',fx(q.keep,0)+'%']]},note:'兩軸的一格一樣長。長改用公釐量，數字變 $10$ 倍。看點群的形狀和綠線怎麼變。'});
F.unit=()=>svg('0 0 330 208',unitFig(10,0)+tx([10,190],'長用公釐：綠線幾乎水平',12,'k','start'),'長用公釐時的點群');

/* 30 杯飲料 10 項分數（示例數據） */
const DX=[[7,8,1,4,8,0,0,4,7,4],[7,7,0,5,9,0,0,1,6,2],[5,7,1,4,5,0,0,3,5,3],[6,8,0,5,9,1,0,3,7,3],[8,6,2,5,7,3,1,2,7,4],[8,7,2,6,7,1,0,3,6,3],[8,8,0,4,8,0,0,3,8,4],[6,7,2,4,8,1,0,3,6,4],[7,7,0,5,7,1,0,3,5,3],[5,7,0,5,10,0,0,3,7,4],[3,3,5,1,2,7,1,1,7,7],[2,2,5,0,3,6,2,1,7,7],[2,1,7,2,2,8,1,1,7,6],[1,1,5,2,2,9,1,1,6,6],[2,2,5,0,3,7,0,2,7,6],[1,0,6,0,1,7,1,1,5,5],[4,2,7,2,2,8,2,2,6,8],[3,3,6,0,3,9,1,3,7,8],[2,4,5,2,3,9,3,4,5,6],[0,1,6,0,0,7,0,1,5,5],[7,0,2,1,2,4,7,8,1,5],[7,2,4,2,1,5,8,8,1,6],[8,2,3,2,3,3,8,7,0,6],[7,0,2,1,2,4,8,8,3,7],[6,1,2,1,1,4,8,7,3,7],[8,2,1,0,2,4,7,8,2,7],[7,2,3,0,0,6,9,9,3,6],[7,1,3,1,3,4,8,7,3,6],[6,0,3,0,1,3,7,8,0,5],[9,1,5,2,3,4,9,9,2,7]];
const W1=[.06,.44,-.21,.27,.45,-.33,-.45,-.26,.26,-.21],W2=[.48,.10,-.31,.11,.14,-.41,.42,.45,-.29,-.08],TN=['甜','酸','苦','氣泡','果香','茶香','奶味','濃稠','清爽','餘味'];
const DM=TN.map((_,j)=>DX.reduce((q,r)=>q+r[j],0)/DX.length),DZ=DX.map(r=>r.map((v,j)=>v-DM[j]));
const E=j=>TN.map((_,i)=>i==j?1:0),dt=(a,b)=>a.reduce((q,v,i)=>q+v*b[i],0),un=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
const basis=t=>{const u=un(E(0).map((v,i)=>v*(1-t)+un(W1)[i]*t));let w=E(1).map((v,i)=>v*(1-t)+un(W2)[i]*t);const k=dt(w,u);w=un(w.map((v,i)=>v-k*u[i]));return[u,w]};
const TOT=DZ.reduce((q,r)=>q+dt(r,r),0)/DZ.length;
const kept=t=>{const[u,w]=basis(t);return DZ.reduce((q,r)=>q+dt(r,u)**2+dt(r,w)**2,0)/DZ.length/TOT*100};
const drk=(t,col=1)=>{const[u,w]=basis(t),W=M([165,112],12);let h=rc(8,6,314,212,'n','l',1)+axes(W,12,8.4);DZ.forEach((r,i)=>{const p=W(dt(r,u),dt(r,w)),g=col?Math.floor(i/10):-1;h+=g==0?cr(p,4.6,'o','k',.6):g==1?pg([[p[0],p[1]-5.5],[p[0]+5.5,p[1]+4.5],[p[0]-5.5,p[1]+4.5]],'g','k',.6):g==2?rc(p[0]-4.4,p[1]-4.4,8.8,8.8,'p','k',.6):cr(p,4.6,'m','k',.6)});
 return h+tx([316,100],t<.5?'甜':'第一個數',11,'m','end')+tx([172,16],t<.5?'酸':'第二個數',11,'m','start')};
D.drinks=dm('換一個角度看 30 杯飲料',{v:'0 0 330 244',s:{t:0},play:['t',0,1,.25],pl:'轉到最開',b:[['回到甜和酸',s=>{s.t=0}]],d:s=>drk(s.t)+cr([20,233],5,'o','k',.6)+tx([30,233],'果汁',11,'k','start')+pg([[100,227],[106,238],[94,238]],'g','k',.6)+tx([112,233],'茶飲',11,'k','start')+rc(176,228,10,10,'p','k',.6)+tx([192,233],'奶類',11,'k','start'),
 i:s=>[['畫面保住的分散',fx(kept(s.t),0)+'%']],note:'一開始只看「甜」和「酸」兩項。按「轉到最開」，看三種形狀的點怎麼移動。'});
F.drinks=dfig(D.drinks,{t:1});
F.drinks0=dfig(D.drinks,{t:0});
const RT=[55,36,3,2,1,1,1,1,0,0];
F.scree=()=>{const R=[54.8,35.9,3.3,1.8,1.3,1.0,.8,.5,.4,.3];let h=ln([30,150],[322,150],'m',1.2);R.forEach((v,i)=>{const x=36+i*29;h+=rc(x,150-v*2.2,20,v*2.2,i<2?'b':'m','n')+tx([x+10,140-v*2.2],v>=3?String(Math.round(v)):fx(v,1),11)+tx([x+10,164],String(i+1),11,'m')});return svg('0 0 330 196',h+tx([320,20],'占總分散的百分率',11,'k','end')+tx([176,186],'第幾個方向',11,'m'),'十個方向各保住多少')};
F.profile=()=>{let h='';const R=[DX[0],DX[12],DX[22]],C=['o','g','p'];for(let j=0;j<10;j++){const x=40+j*31;h+=tx([x,150],TN[j],10,'m')}[0,5,10].forEach(v=>h+=ln([28,135-v*11],[324,135-v*11],'l',.7)+tx([20,135-v*11],String(v),11,'m','end'));R.forEach((r,k)=>{h+=pt(r.map((v,j)=>[40+j*31,135-v*11]),C[k],2.2)+r.map((v,j)=>cr([40+j*31,135-v*11],3,C[k])).join('')+tx([60+k*100,12],'飲料'+['甲','乙','丙'][k],12,C[k])});return svg('0 0 330 165',h,'三杯飲料的十項分數')};
H.drinks=()=>svg('0 0 330 244',drk(1,0),'30 杯飲料的兩個新數字');
H.plane=()=>{const W=M([165,105],26);let h='';for(let x=-6;x<=6;x++)h+=ln(W(x,-4),W(x,4),'l',.6);for(let y=-4;y<=4;y++)h+=ln(W(-6,y),W(6,y),'l',.6);h+=axes(W,6.2,4.2);P.forEach((p,i)=>h+=cr(W(...p),3.6,'k')+tx([W(...p)[0]-8,W(...p)[1]-9],LB[i],11));return svg('0 0 330 210',h,'置中後的 8 個點')};
F.plane=()=>svg('0 0 330 210',plane(null,{lab:1}),'置中後的 8 個點');

D.guess=gs('兩個數能保住幾成？',{q:'30 杯飲料各有 $10$ 項分數。如果每杯只留 $2$ 個「配得最好」的數，大約能保住百分之幾的分散？',min:0,max:100,step:1,a:91,tol:5,f:v=>v+'%',r:'前兩個方向約占 $55\\%$ 和 $36\\%$，合起來約 $91\\%$。這是因為示例裡很多項目會一起高、一起低。'});
D.prShadow=pr('練習：算影子',()=>{const x=rint(-6,6),y=rint(-6,6),[a,b,A,B]=pick([[3,4,.6,.8],[4,3,.8,.6],[-3,4,-.6,.8],[4,-3,.8,-.6]]),v=(a*x+b*y)/5;return{q:`置中後的點 $(${x},${y})$，方向 $u=(${A},${B})$。影子長（有正負）是多少？`,a:v,tol:.006,as:String(+v.toFixed(1)),s:`影子 $=${A}\\times(${x})+(${B})\\times(${y})=${+v.toFixed(1)}$。`}});
D.prKeep=pr('練習：保住幾成',()=>{const a=rint(6,30),b=rint(1,5),v=a/(a+b)*100;return{q:`影子最開的方向 $V=${a}$，垂直方向 $V=${b}$。只留第一個數，保住總分散的百分之幾？\n四捨五入到整數。`,a:Math.round(v),tol:.6,u:'%',s:`$\\dfrac{${a}}{${a}+${b}}\\approx${Math.round(v)}\\%$。`}});

/* 照片疊圖：在一片芒果葉上撒點，找影子最開的方向 */
{const G=[[805,150],[850,230],[895,350],[912,480],[922,600],[925,720],[900,790],[875,808],[840,800],[790,720],[752,620],[735,500],[727,320],[760,230],[790,180]].map(p=>[(p[0]-20)*.9375,(p[1]-90)*.9375]);
const inside=p=>G.reduce((c,a,i)=>{const b=G[(i+1)%G.length];return(a[1]>p[1])!=(b[1]>p[1])&&p[0]<a[0]+(p[1]-a[1])/(b[1]-a[1])*(b[0]-a[0])?!c:c},false);
const Q=[];for(let x=640;x<=870;x+=28)for(let y=60;y<=680;y+=28)if(inside([x,y]))Q.push([x,y]);
const c=Q.reduce((q,p)=>[q[0]+p[0]/Q.length,q[1]+p[1]/Q.length],[0,0]),S=Q.reduce((q,p)=>{const a=p[0]-c[0],b=p[1]-c[1];return[q[0]+a*a/Q.length,q[1]+b*b/Q.length,q[2]+a*b/Q.length]},[0,0,0]);
const best=Math.atan2(2*S[2],S[0]-S[1])/2/RD,keep=(()=>{const A=(S[0]+S[1])/2,B=Math.hypot((S[0]-S[1])/2,S[2]);return Math.round((A+B)/(2*A)*100)})();
D.phLeaf=pho('ph-17-7-leaves','在葉子上找最開的方向',{o:t=>{if(t<=0)return'';const n=Math.ceil(Q.length*Math.min(1,t*2.5));let h=Q.slice(0,n).map(p=>cr(p,7,'b','k',1.4)).join('');
 if(t>.4){const u=Math.min(1,(t-.4)/.45),a=(0+(best<0?best+180:best)*u)*RD,d=[Math.cos(a),Math.sin(a)],L=330;h+=hl([[c[0]-d[0]*L,c[1]-d[1]*L],[c[0]+d[0]*L,c[1]+d[1]*L]],'g',8);
  h+=Q.map(p=>{const k=(p[0]-c[0])*d[0]+(p[1]-c[1])*d[1];return cr([c[0]+d[0]*k,c[1]+d[1]*k],6,'r','n')}).join('')}
 if(t>=1)h+=rc(105,515,450,130,'#fff','n',0,'fill-opacity=".9" rx="16"')+ht([330,560],'最開的方向',42,'g')+ht([330,615],'就是葉子的長軸',42,'g');return h},note:'藍點撒在右邊那片葉子上。綠線轉到紅色影子拉得最長時，正好沿著葉子的長軸，只用這一個方向就保住約 '+keep+'% 的分散。'});}

});
