U('7-3',(D,F,H)=>{
/* 線性規劃：共用 */
const BC=[[15,10,1200,'預算','b','元'],[3,1,180,'時間','o','分'],[0,1,90,'杯子','p','個']];
const clipH=(P,a,b,c)=>{const R=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],u=a*p[0]+b*p[1]-c,v=a*q[0]+b*q[1]-c;if(u<=1e-9)R.push(p);if(u*v<-1e-12){const t=u/(u-v);R.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return R};
const regP=(C,X=100,Y=140)=>C.reduce((P,c)=>clipH(P,c[0],c[1],c[2]),[[0,0],[X,0],[X,Y],[0,Y]]);
const segL=(a,b,c,o)=>{const[x0,x1]=o.x,[y0,y1]=o.y,S=[];if(b){for(const x of[x0,x1]){const y=(c-a*x)/b;if(y>=y0-1e-9&&y<=y1+1e-9)S.push([x,y])}}if(a){for(const y of[y0,y1]){const x=(c-b*y)/a;if(x>x0+1e-9&&x<x1-1e-9)S.push([x,y])}}S.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);return S.length>1?[S[0],S.at(-1)]:null};
const GO={x:[0,100],y:[0,140],w:330,h:230,xt:[20,40,60,80],yt:[20,40,60,80,100,120],xl:'x 鬆餅',yl:'y 果汁'};
const PM=o=>{const L=30,B=22,sx=(o.w-L-12)/(o.x[1]-o.x[0]),sy=(o.h-B-10)/(o.y[1]-o.y[0]);return{P:(x,y)=>[L+(x-o.x[0])*sx,o.h-B-(y-o.y[0])*sy],inv:p=>[o.x[0]+(p[0]-L)/sx,o.y[0]+(o.h-B-p[1])/sy]}};
const M0=PM(GO);
const line=(P,o,c,col,w=1.6,x='')=>{const s=segL(c[0],c[1],c[2],o);return s?ln(P(...s[0]),P(...s[1]),col||c[4],w,x):''};
const area=(P,poly,f='#cfe9d6')=>poly.length>2?pg(poly.map(q=>P(...q)),f,'n',0,'fill-opacity=".85"'):'';
const names=(P)=>tx([P(70,22)[0],P(70,22)[1]],'預算',9,'b')+tx([P(21,126)[0]+14,P(21,126)[1]],'時間',9,'o')+tx([P(90,90)[0],P(90,90)[1]-8],'杯子',9,'p');
const verts=(C)=>{const A=[...C,[-1,0,0],[0,-1,0]],V=[];for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const[a,b,c]=A[i],[d,e,f]=A[j],D0=a*e-b*d;if(!D0)continue;const x=(c*e-b*f)/D0,y=(a*f-c*d)/D0;if(A.every(k=>k[0]*x+k[1]*y<=k[2]+1e-7)&&!V.some(v=>Math.abs(v[0]-x)+Math.abs(v[1]-y)<1e-6))V.push([x,y])}return V};
const num=v=>Number.isInteger(Math.round(v*10)/10)?String(Math.round(v)):(Math.round(v*10)/10).toFixed(1);
const dotL=(P,v,t,dx=8,dy=-9,c='k')=>cr(P(...v),3.4,c)+(t?tx([P(...v)[0]+dx,P(...v)[1]+dy],t,9,c,dx<0?'end':'start','n'):'');
/* 攤位示意 */
F.booth=()=>{let h=rc(46,52,8,106,'#8a5a2b','n')+rc(266,52,8,106,'#8a5a2b','n');for(let i=0;i<8;i++)h+=pg([[34+i*32,26],[66+i*32,26],[66+i*32,56],[34+i*32,56]],i%2?'#ffffff':'#f4c9a0','o',1)+`<path d="M${34+i*32} 56q16 14 32 0z" fill="${i%2?'#ffffff':'#f4c9a0'}" stroke="#b86a00"/>`;h+=rc(40,112,240,46,'f','b',1.4);for(let i=0;i<3;i++){const x=72+i*30;h+=cr([x,104],13,'#f0c36d','o',1.4)+ln([x-8,104],[x+8,104],'o',.8)+ln([x,96],[x,112],'o',.8)}for(let i=0;i<3;i++){const x=196+i*26;h+=pg([[x-9,88],[x+9,88],[x+6,112],[x-6,112]],'#ffd9a0','k',1.2)+ln([x+2,88],[x+7,76],'r',2)}return svg('0 0 320 170',h+tx([102,135],'鬆餅 40 元',12,'b')+tx([222,135],'果汁 25 元',12,'b'),'賣鬆餅和果汁的園遊會攤位')};
/* 試試看：用量長條 */
const bars=(rows,x,y,g=52)=>{let h='';rows.forEach((r,i)=>{const u=r[0]*x+r[1]*y,Y=(g==52?18:10)+i*g,W=190,w=Math.min(232,u/r[2]*W),over=u>r[2];h+=tx([8,Y],r[3],11,'k','start')+rc(52,Y+9,W,16,'#eef1f5','m',.8)+rc(52,Y+9,w,16,over?'r':r[4],'n')+ln([52+W,Y+5],[52+W,Y+29],'k',1.5)+tx([52,Y],`用了 ${u} ${r[5]}，上限 ${r[2]} ${r[5]}`,10,over?'r':'k','start')+(over?tx([306,Y],'超出',11,'r'):'')});return h};
D.try=dm('先猜一個方案',{v:'0 0 330 154',s:{x:30,y:30},sl:[['x','鬆餅 <i>x</i>',0,80,1,v=>v+' 份'],['y','果汁 <i>y</i>',0,120,1,v=>v+' 杯']],d:s=>bars(BC,s.x,s.y),i:s=>{const ok=BC.every(r=>r[0]*s.x+r[1]*s.y<=r[2]);return[['利潤 25x＋15y',25*s.x+15*s.y+' 元'],['做得到嗎',ok?'可以':'紅色超出上限']]},note:'看三條長條哪一條先超過黑線。先碰到上限的那一項，就是限制你的原因。'});
F.try=dfig(D.try,{x:40,y:40});
/* 半平面 */
D.half=dm('一點在直線的哪一邊',{v:'0 0 330 230',s:{k:0,p:[30,40]},ch:[['k',['預算','時間','杯子']]],drag:(s,p)=>{if(Math.hypot(...[0,1].map(i=>p[i]-M0.P(...s.p)[i]))>30)return null;return q=>{const[x,y]=M0.inv(q);s.p=[Math.max(0,Math.min(95,Math.round(x))),Math.max(0,Math.min(130,Math.round(y)))]}},tap:(s,p)=>{const[x,y]=M0.inv(p);s.p=[Math.max(0,Math.min(95,Math.round(x))),Math.max(0,Math.min(130,Math.round(y)))]},d:s=>{const c=BC[s.k],ok=c[0]*s.p[0]+c[1]*s.p[1]<=c[2];return plt(GO,P=>area(P,regP([c]),'#dfe8fb')+line(P,GO,c,null,2.2)+cr(P(...s.p),6,ok?'g':'r')+tx([P(...s.p)[0]+9,P(...s.p)[1]-10],`(${s.p[0]}, ${s.p[1]})`,10,ok?'g':'r','start','n'))},i:s=>{const c=BC[s.k],u=c[0]*s.p[0]+c[1]*s.p[1];return[[['$15x+10y$','$3x+y$','$y$'][s.k],u],['上限',c[2]],['結果',u<c[2]?'符合（在藍色區）':u==c[2]?'剛好在界線上':'不符合']]},note:'看測試點的顏色。只有跨過藍線時才由符合變成不符合，所以同一側的點結果都相同。'});
F.half=dfig(D.half,{k:0,p:[0,0]});
/* 可行解區域 */
const drawReg=(P,on,o=GO,fill=1)=>{const C=BC.filter((c,i)=>on[i]);return(fill?area(P,regP(C)):'')+C.map(c=>line(P,o,c)).join('')};
F.reg=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+names(P)+tx(P(20,40),'可行解區域',10,'g')),'三個限制圍出的可行解區域');
const VB=[[0,0],[60,0],[40,60],[20,90],[0,90]];
const vlab=(P)=>dotL(P,VB[0],'O',7,-9)+dotL(P,VB[1],'A(60,0)',4,-9)+dotL(P,VB[2],'B(40,60)',7,-6)+dotL(P,VB[3],'C(20,90)',4,-10)+dotL(P,VB[4],'D(0,90)',4,-10);
F.vert=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+vlab(P)),'可行解區域的五個頂點');
F.shape=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+names(P)),'可行解區域');
/* 目標線 */
const obj=(k,p=25,q=15)=>[p,q,k];
const inside=(P,k,o=GO)=>{let s=segL(25,15,k,o);if(!s)return'';const[a,b]=s;let lo=0,hi=1;BC.forEach(c=>{const u=c[0]*a[0]+c[1]*a[1]-c[2],v=c[0]*b[0]+c[1]*b[1]-c[2];if(u>1e-9&&v>1e-9){lo=2}else if(u>1e-9)lo=Math.max(lo,u/(u-v));else if(v>1e-9)hi=Math.min(hi,u/(u-v))});if(lo>hi+1e-6)return'';const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return hi-lo<1e-4?cr(P(...at(lo)),5,'r'):ln(P(...at(lo)),P(...at(hi)),'r',4)};
D.tgt=dm('推動利潤線',{v:'0 0 330 230',s:{k:600},sl:[['k','利潤 <i>k</i>',0,2400,50,v=>Math.round(v)+' 元']],play:['k',0,1900,380],drag:(s,p)=>q=>{const[x,y]=M0.inv(q);s.k=Math.max(0,Math.min(2400,Math.round((25*x+15*y)/50)*50))},ed:s=>{},d:s=>{const k=Math.round(s.k);return plt(GO,P=>drawReg(P,[1,1,1])+line(P,GO,obj(k),'r',1.4,DS)+inside(P,k))},i:s=>{const k=Math.round(s.k);return[['利潤線','25x＋15y＝'+k],['線上可行的方案',k>1900?'沒有':k==1900?'只剩一點':k==0?'只有原點':'很多']]},note:'看紅色利潤線平行往右上移。碰到區域的部分愈來愈短，最後只剩一個角，那就是最大利潤。'});
F.tgt=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+[600,1200,1900].map(k=>line(P,GO,obj(k),'r',k==1900?2:1.2,k==1900?'':DS)).join('')+tx([P(24,0)[0]-4,P(24,0)[1]-11],'600',9,'r','end')+tx([P(48,0)[0]-2,P(48,0)[1]-11],'1200',9,'r','end')+tx([P(73,4)[0]+4,P(73,4)[1]-6],'1900',9,'r','start')+dotL(P,[40,60],'B',7,-6)),'利潤分別是600、1200、1900的三條平行線');
/* 線段上的值 */
const xmax=y=>Math.min((180-y)/3,(1200-10*y)/15);
const prof=v=>num(25*v[0]+15*v[1]);
D.seg=dm('任一點都贏不過邊上的點',{v:'0 0 330 230',s:{p:[18,40]},drag:(s,p)=>q=>{let[x,y]=M0.inv(q);y=Math.max(0,Math.min(90,Math.round(y)));x=Math.max(0,Math.min(Math.floor(xmax(y)),Math.round(x)));s.p=[x,y]},d:s=>{const[x,y]=s.p,R=[xmax(y),y],Q=[0,y];return plt(GO,P=>drawReg(P,[1,1,1])+ln(P(...Q),P(...R),'k',1.6,DS)+dotL(P,Q,'Q',5,9)+dotL(P,R,'R',7,-5)+cr(P(x,y),5,'r')+tx([P(x,y)[0],P(x,y)[1]-10],'P',11,'r'))},i:s=>{const[x,y]=s.p;return[['左端 Q 的利潤',prof([0,y])],['P 的利潤',prof(s.p)],['右端 R 的利潤',prof([xmax(y),y])]]},note:'看 P 在 Q、R 之間移動時的三個數。P 永遠夾在兩端中間，所以內部的點贏不過邊上的點。'});
F.seg=dfig(D.seg,{p:[18,40]});
/* 整數點 */
const intBest=B=>{let b=[-1,0,0];for(let x=0;x<=60;x++){const y=Math.min(90,180-3*x,Math.floor((B-15*x)/10));if(y>=0&&25*x+15*y>b[0])b=[25*x+15*y,x,y]}return b};
const IW=B=>{const vy=B/5-180,vx=(180-vy)/3,x0=Math.floor(vx)-4,y0=Math.floor(vy)-4;return{vx,vy,o:{x:[x0,x0+9],y:[y0,y0+9],w:330,h:230,xt:[1,2,3,4,5,6,7,8].map(i=>x0+i),yt:[1,2,3,4,5,6,7,8].map(i=>y0+i),ax:x0,ay:y0,xl:'x',yl:'y'}}};
const okI=(x,y,B)=>15*x+10*y<=B&&3*x+y<=180&&y<=90;
const drawInt=s=>{const{vx,vy,o}=IW(s.B),M=PM(o);return plt(o,P=>{let h=area(P,clipH(clipH([[o.x[0],o.y[0]],[o.x[1],o.y[0]],[o.x[1],o.y[1]],[o.x[0],o.y[1]]],15,10,s.B),3,1,180),'#e3f2e8')+line(P,o,[15,10,s.B,'','b'])+line(P,o,BC[1]);for(let x=o.x[0]+1;x<o.x[1];x++)for(let y=o.y[0]+1;y<o.y[1];y++)h+=cr(P(x,y),2.4,okI(x,y,s.B)?'g':'l');h+=cr(P(vx,vy),4,'r')+tx([P(vx,vy)[0]+8,P(vx,vy)[1]-8],'頂點',9,'r','start');if(s.sel){h+=cr(P(...s.sel),6,'n','k',1.8)}if(s.show){const b=intBest(s.B);h+=cr(P(b[1],b[2]),6.5,'n','r',2.4)+tx([P(b[1],b[2])[0]-9,P(b[1],b[2])[1]+10],'最佳整數點',9,'r','end')}return h})};
D.int=dm('頂點不是整數怎麼辦',{v:'0 0 330 230',s:{B:1210,sel:null,show:0},sl:[['B','預算',1210,1290,20,v=>v+' 元']],b:[['顯示最佳整數點',s=>{s.show^=1},'pri']],ed:s=>{s.sel=null},tap:(s,p)=>{const{o}=IW(s.B),[x,y]=PM(o).inv(p);s.sel=[Math.max(o.x[0]+1,Math.min(o.x[1]-1,Math.round(x))),Math.max(o.y[0]+1,Math.min(o.y[1]-1,Math.round(y)))]},d:drawInt,i:s=>{const{vx,vy}=IW(s.B),r=[['頂點',`(${num(vx)}, ${num(vy)})`]];if(s.sel)r.push([`點 (${s.sel[0]}, ${s.sel[1]})`,okI(...s.sel,s.B)?25*s.sel[0]+15*s.sel[1]+' 元':'超出限制']);else r.push(['點一個整數點','看利潤']);if(s.show){const b=intBest(s.B);r.push(['最佳',`(${b[1]}, ${b[2]}) ${b[0]} 元`])}return r},note:'看綠色格子點和紅色頂點。做得出來的只有格子點，所以要比較頂點附近的可行整數點。'});
F.int=dfig(D.int,{B:1210});
/* 多組最佳解 */
F.multi=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+line(P,GO,[22.5,15,1800],'r',1.2,DS)+ln(P(20,90),P(40,60),'r',5)+dotL(P,[40,60],'B',7,-6)+dotL(P,[20,90],'C',5,-10)),'利潤線和邊BC重合');
/* 沒有解與沒有最大值 */
const unb=P=>pg([[40,0],[100,0],[100,140],[0,140],[0,40]].map(q=>P(...q)),'#cfe9d6','n',0)+ln(P(0,40),P(40,0),'g',2);
const drawNone=s=>plt(GO,P=>s.k==0?drawReg(P,[1,1,1])+names(P):s.k==1?pg([[70,0],[100,0],[100,140],[70,140]].map(q=>P(...q)),'#f8d7d2','n',0)+drawReg(P,[1,1,1])+ln(P(70,0),P(70,140),'r',2)+tx(P(85,120),'x ≥ 70',10,'r')+tx(P(20,30),'原區域',10,'g'):unb(P)+arw(P(35,45),P(75,100),'r',2.4)+tx([P(75,100)[0],P(75,100)[1]-9],'利潤一直變大',10,'r')+tx(P(24,10),'x＋y ≥ 40',9,'g'));
D.none=dm('三種情況',{v:'0 0 330 230',s:{k:0},ch:[['k',['原來的限制','鬆餅至少 70 份','只要求合計至少 40']]],d:drawNone,i:s=>['有可行解，也有最大值。','時間限制要求 $x\\le60$，又要求 $x\\ge70$。兩區沒有重疊，沒有可行解。','區域向右上方無限延伸，利潤要多大都可以，沒有最大值。'][s.k],note:'切換三種情況，看綠色區域：重疊不到就沒有解；往右上沒有邊界就沒有最大值。'});
F.empty=['(1) 沒有可行解',dfig(D.none,{k:1})];F.unb=['(2) 沒有最大值',dfig(D.none,{k:2})];
/* 最小成本 */
const MO={x:[0,50],y:[0,70],w:330,h:220,xt:[10,20,30,40],yt:[10,20,30,40,50,60],xl:'x 甲箱',yl:'y 乙箱'};
F.min=()=>svg('0 0 330 220',plt(MO,P=>pg([[0,60],[10,30],[40,0],[50,0],[50,70],[0,70]].map(q=>P(...q)),'#cfe9d6','n',0)+line(P,MO,[3,1,60,'','o'])+line(P,MO,[1,1,40,'','b'])+line(P,MO,[50,30,1400,'','r'],'r',1.4,DS)+dotL(P,[0,60],'(0,60)',6,-6)+dotL(P,[10,30],'(10,30)',8,-6)+dotL(P,[40,0],'(40,0)',0,-10)+tx(P(30,50),'可行解區域',10,'g')+tx([P(3,66)[0]+22,P(3,66)[1]-2],'柳橙',9,'o')+tx(P(27,8),'檸檬',9,'b')+tx([P(22,4)[0]-6,P(22,4)[1]],'成本 1400',9,'r','end')),'最小成本問題的可行解區域');
/* 多一單位值多少 */
const bestV=(C,p=25,q=15)=>verts(C).reduce((a,v)=>p*v[0]+q*v[1]>p*a[0]+q*a[1]+1e-7?v:a,[0,0]);
D.shadow=dm('放寬一個限制',{v:'0 0 330 126',s:{B:1200,T:180,L:90},sl:[['B','預算',900,1350,30,v=>v+' 元'],['T','時間',150,210,5,v=>v+' 分'],['L','杯子',60,110,5,v=>v+' 個']],d:s=>{const C=[[15,10,s.B,'','b'],[3,1,s.T,'','o'],[0,1,s.L,'','p']],v=bestV(C);return plt({...GO,h:126,yt:[40,80,120]},P=>area(P,regP(C))+C.map(c=>line(P,GO,c)).join('')+line(P,GO,[25,15,25*v[0]+15*v[1]],'r',1.2,DS)+cr(P(...v),5,'r'))},i:s=>{const v=bestV([[15,10,s.B],[3,1,s.T],[0,1,s.L]]),z=25*v[0]+15*v[1],d=Math.round((z-1900)*100)/100;return[['最佳頂點',`(${num(v[0])}, ${num(v[1])})`],['最大利潤',num(z)+' 元'],['比原來',(d>0?'多 ':d<0?'少 ':'相差 ')+num(Math.abs(d))+' 元']]},note:'看紅點怎麼沿著邊滑。限制線往外移，角跟著移，利潤增加；沒卡住的限制移動時紅點不動。'});
F.shadow=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+line(P,GO,[15,10,1350,'','b'],'b',1.6,DS)+dotL(P,[40,60],'B',7,-3)+dotL(P,[30,90],"B'",4,-10,'r')+arw(P(39,62),P(31,88),'r',1.6)+tx(P(62,58),'預算多 150 元',9,'b')),'預算增加時最佳頂點移動');
/* 利潤改變 */
const drawRatio=s=>{const p=s.m/2,z=Math.max(...VB.map(v=>p*v[0]+15*v[1])),T=VB.filter(v=>Math.abs(p*v[0]+15*v[1]-z)<1e-6);return plt(GO,P=>drawReg(P,[1,1,1])+line(P,GO,[p,15,z],'r',1.4,DS)+(T.length>1?ln(P(...T[0]),P(...T[1]),'r',4.5):'')+T.map(v=>cr(P(...v),5,'r')+tx([P(...v)[0]+8,P(...v)[1]-8],`(${v[0]},${v[1]})`,9,'r','start','n')).join(''))};
D.ratio=dm('鬆餅利潤改變時',{v:'0 0 330 230',s:{m:50},sl:[['m','每份鬆餅利潤',20,120,1,v=>num(Math.round(v)/2)+' 元']],play:['m',20,120,14],d:s=>drawRatio({m:Math.round(s.m)}),i:s=>{const p=Math.round(s.m)/2,z=Math.max(...VB.map(v=>p*v[0]+15*v[1])),T=VB.filter(v=>Math.abs(p*v[0]+15*v[1]-z)<1e-6);return[['最佳頂點',T.map(v=>`(${v[0]}, ${v[1]})`).join('、')],['最大利潤',num(z)+' 元']]},note:'看紅色利潤線的斜度。斜度沒轉過邊界前，最後碰到的角不變；和某條邊平行時才換角。'});
F.ratio=dfig(D.ratio,{m:100});
/* 三種商品 */
const C3=[[1,0,0,4],[0,1,0,4],[0,0,1,3],[1,1,1,8],[-1,0,0,0],[0,-1,0,0],[0,0,-1,0]],V3=(()=>{const V=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){const A=[C3[i],C3[j],C3[k]],det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),d=det(A);if(!d)continue;const p=[0,1,2].map(c=>det(A.map(r=>r.slice(0,3).map((v,t)=>t==c?r[3]:v)))/d+0);if(C3.every(r=>r[0]*p[0]+r[1]*p[1]+r[2]*p[2]<=r[3]+1e-7)&&!V.some(v=>v.every((x,t)=>Math.abs(x-p[t])<1e-6)))V.push(p)}return V})();
const val3=v=>3*v[0]+4*v[1]+5*v[2],nbr=(E,i)=>E.flatMap(([a,b])=>a==i?[b]:b==i?[a]:[]);
const O3=V3.findIndex(v=>v.every(x=>!x));
D.tri3=dm('沿著邊走到更好的頂點',{v:'0 0 330 220',s:{path:[O3],yaw:-58,pit:22},rot:1,b:[['走一步',s=>{const E=edgesOf(hull(V3)),i=s.path.at(-1),j=nbr(E,i).reduce((a,b)=>val3(V3[b])>val3(V3[a])?b:a,i);if(j!=i)s.path.push(j)},'pri'],['重來',s=>{s.path=[O3]}]],d:s=>{const F3=hull(V3),Q=prj(s,38,[165,115]),W=V3.map(v=>[v[0]-2,v[1]-2,v[2]-1.5]),p=W.map(Q);let h=solid(W,F3,Q,{});for(let i=1;i<s.path.length;i++)h+=ln(p[s.path[i-1]],p[s.path[i]],'r',3.4);const c=s.path.at(-1);h+=cr(p[c],5.5,'r')+tx([p[c][0],p[c][1]-13],String(val3(V3[c])),12,'r');nbr(edgesOf(F3),c).forEach(j=>h+=cr(p[j],3,'k')+tx([p[j][0]+11,p[j][1]+8],String(val3(V3[j])),10,'k'));return h},i:s=>{const i=s.path.at(-1),v=V3[i],end=nbr(edgesOf(hull(V3)),i).every(j=>val3(V3[j])<=val3(v));return[['目前頂點',`(${v.join(', ')})`],['利潤 3x＋4y＋5z',val3(v)],['下一步',end?'鄰點都不更大，停下':'還有更大的鄰點']]},note:'拖曳可以旋轉。數字是各頂點的利潤。'});
F.tri3=dfig(D.tri3,{path:[O3]});
/* 競賽方案檢查 */
const CARD=[{B:1500,T:150,L:90,q:15},{B:900,T:210,L:80,q:15},{B:1200,T:210,L:40,q:15},{B:1210,T:180,L:90,q:20}];
D.game=dm('競賽方案檢查器',{v:'0 0 330 109',s:{k:0,x:10,y:10},ch:[['k',['甲','乙','丙','丁']]],sl:[['x','鬆餅 <i>x</i>',0,80,1,v=>v+' 份'],['y','果汁 <i>y</i>',0,100,1,v=>v+' 杯']],d:s=>{const c=CARD[s.k];return bars([[15,10,c.B,'預算','b','元'],[3,1,c.T,'時間','o','分'],[0,1,c.L,'杯子','p','個']],s.x,s.y,34)},i:s=>{const c=CARD[s.k],ok=15*s.x+10*s.y<=c.B&&3*s.x+s.y<=c.T&&s.y<=c.L;return[['利潤',25*s.x+c.q*s.y+' 元'],['每杯果汁利潤',c.q+' 元'],['做得到嗎',ok?'可以':'超出限制']]},note:'檢查器只告訴你方案做不做得到，最佳方案要自己找。'});
/* 講義 */
const HG={x:[0,100],y:[0,140],w:330,h:300,xt:[10,20,30,40,50,60,70,80,90],yt:[10,20,30,40,50,60,70,80,90,100,110,120,130],xl:'x',yl:'y'};
F.blank=()=>svg('0 0 330 300',plt(HG,()=>''),'空白坐標平面');
H.blank=F.blank;H.booth=F.booth;H.seg=()=>svg('0 0 330 230',plt(GO,P=>drawReg(P,[1,1,1])+ln(P(0,40),P(xmax(40),40),'k',1.6,DS)+dotL(P,[0,40],'Q',5,9)+dotL(P,[xmax(40),40],'R',7,-5)+dotL(P,[18,40],'P',-2,-9)),'區域內一點與兩端');
H.int=()=>{const o=IW(1210).o;return svg('0 0 330 230',plt(o,P=>{let h=line(P,o,[15,10,1210,'','b'])+line(P,o,BC[1]);for(let x=o.x[0]+1;x<o.x[1];x++)for(let y=o.y[0]+1;y<o.y[1];y++)h+=cr(P(x,y),2,'k');return h}),'頂點附近的整數點')};
/* 練習與其他互動 */
D.cost=dm('推動成本線',{v:'0 0 330 220',s:{p:0,k:2100},ch:[['p',['甲箱 50 元','甲箱 100 元']]],sl:[['k','總花費 <i>k</i>',900,2400,50,v=>v+' 元']],d:s=>{const a=s.p?100:50,k=s.k;return plt(MO,P=>{let h=pg([[0,60],[10,30],[40,0],[50,0],[50,70],[0,70]].map(q=>P(...q)),'#cfe9d6','n',0)+line(P,MO,[3,1,60,'','o'])+line(P,MO,[1,1,40,'','b'])+line(P,MO,[a,30,k,'','r'],'r',1.2,DS);const S=[];for(let i=0;i<=600;i++){const x=i/12,y=(k-a*x)/30;if(x<=50&&y>=-1e-9&&y<=70&&3*x+y>=60-1e-9&&x+y>=40-1e-9)S.push([x,y])}if(S.length>1)h+=ln(P(...S[0]),P(...S.at(-1)),'r',4);else if(S.length)h+=cr(P(...S[0]),5,'r');return h+tx(P(36,55),'可行解區域',10,'g')})},i:s=>{const a=s.p?100:50,m=Math.min(60*30,10*a+900,40*a);return[['成本線',`${a}x＋30y＝${s.k}`],['區域內有沒有點',s.k>m?'有，還能省':s.k==m?'有，已最省':'沒有，錢不夠']]},note:'把紅色成本線往下推，看它最後離開區域的位置，那一點就是最省的買法。'});
/* ===== 會動的圖 ===== */
const P5=[[0,0],[60,0],[40,60],[20,90],[0,90]],pf=v=>25*v[0]+15*v[1];
/* 三種直覺做法 */
const BP=[['鬆餅全力做',60,0],['果汁全力做',0,90],['兩種一樣多',45,45]];
D.askBooth=ask('哪一種做法賺得多？',{q:'預算 $1200$ 元、時間 $180$ 分、杯子 $90$ 個。下面哪一種賺最多？',o:BP.map(b=>b[0]),a:2,ms:2800,v:'0 0 330 170',
 d:t=>{let h='';BP.forEach(([n,x,y],i)=>{const X=58+i*107,z=25*x+15*y,H=z/1900*80*t;h+=tx([X,160],n,11)+ln([X-34,142],[X+34,142],'m',1)+rc(X-24,142-H,48,H,i==2&&t>=1?'r':'b','n');for(let j=0;j<3;j++){if(i!=1)h+=cr([X-22+j*9-(i==2?0:-13),18],7,'#f0c36d','o',1.2);if(i!=0)h+=pg([[X-4+j*11+(i==1?-12:4),9],[X+4+j*11+(i==1?-12:4),9],[X+2+j*11+(i==1?-12:4),27],[X-2+j*11+(i==1?-12:4),27]],'#ffd9a0','k',1)}h+=tx([X,t>0?132-H:128],t>0?Math.round(z*t)+' 元':'？',11,i==2&&t>=1?'r':'m');if(t>=1)h+=tx([X,40],`${x} 份、${y} 杯`,9,'m')});return h},
 r:'兩種各 $45$ 可以賺 $1800$ 元。全做鬆餅受時間限制，只有 $1500$ 元。還有沒有更好的？第二節見分曉。'});
/* 測試點走過直線 */
D.sweep=dm('測試點走過邊界',{v:'0 0 330 210',s:{t:0,k:0},loop:['t',0,1.3,.16],ch:[['k',['預算','時間','杯子']]],sl:[['t','走的路程',0,1,.01,v=>Math.round(Math.min(1,v)*100)+'%']],
 d:s=>{const c=BC[s.k],u=Math.min(1,s.t),p=[4+66*u,6+119*u],ok=c[0]*p[0]+c[1]*p[1]<=c[2];return plt({...GO,h:210},P=>area(P,regP([c]),'#dfe8fb')+line(P,{...GO,h:210},c,null,2.2)+ln(P(4,6),P(70,125),'m',1,DS)+ln(P(4,6),P(...p),ok?'g':'r',3)+cr(P(...p),6,ok?'g':'r')+tx([P(...p)[0]+10,P(...p)[1]],ok?'符合':'不符合',11,ok?'g':'r','start'))},
 i:s=>{const c=BC[s.k],u=Math.min(1,s.t),v=c[0]*(4+66*u)+c[1]*(6+119*u);return[[['花費（元）','時間（分）','杯子（個）'][s.k],fx(v,0)],['上限',c[2]],['離上限',fx(c[2]-v,0)]]},note:'看花費怎麼慢慢增加。只有跨過直線時才超過上限，所以測一個點就知道整邊。'});
/* 一刀一刀切 */
D.cut=dm('三刀切出可行解區域',{v:'0 0 330 230',s:{t:0},play:['t',0,3,.6],sl:[['t','切到第幾刀',0,3,.05,v=>fx(v,1)]],
 d:s=>plt(GO,P=>{let reg=[[0,0],[100,0],[100,140],[0,140]],gone=[],cut='';BC.forEach((c,i)=>{const u=Math.max(0,Math.min(1,s.t-i));if(u<=0)return;const top=Math.max(...reg.map(q=>c[0]*q[0]+c[1]*q[1])),k=top+(c[2]-top)*u;if(s.t<i+1||i==2&&s.t<=3)gone=clipH(reg,-c[0],-c[1],-k);reg=clipH(reg,c[0],c[1],k);cut+=line(P,GO,[c[0],c[1],k,'',c[4]],null,1.8)});return area(P,reg)+area(P,gone,'#f4b7ae')+cut+(s.t>=1?tx(P(68,28),'預算',9,'b'):'')+(s.t>=2?tx([P(21,126)[0]+14,P(21,126)[1]],'時間',9,'o'):'')+(s.t>=3?tx([P(90,90)[0],P(90,90)[1]-8],'杯子',9,'p'):'')}),
 i:s=>[['已經切完',['還沒切','預算','預算、時間','預算、時間、杯子'][Math.floor(Math.min(3,s.t)+1e-6)]]],note:'看紅色部分。每一條限制切掉做不到的方案，三刀都通過的綠色才是可行解。'});
/* 水淹斜屋頂 */
const W3=v=>[v[0]/30-1,v[1]/45-1,0],Z3=(v,z)=>[v[0]/30-1,v[1]/45-1,z/1900*1.5];
D.lift=dm('利潤當高度：水面上升',{v:'0 0 330 210',s:{k:0,yaw:40,pit:24},rot:1,loop:['k',0,2500,330],sl:[['k','水面的利潤',0,1900,10,v=>Math.round(Math.min(1900,v))+' 元']],
 d:s=>{const k=Math.min(1900,s.k),Q=prj(s,72,[165,138]),top=P5.map(v=>Q(Z3(v,pf(v))));let h=pg(P5.map(v=>Q(W3(v))),'#dfe8f4','m',1);P5.forEach((v,i)=>h+=ln(Q(W3(v)),top[i],'m',1));
  const wet=clipH(P5,25,15,k),dry=clipH(P5,-25,-15,-k);if(wet.length>2)h+=pg(wet.map(v=>Q(Z3(v,pf(v)))),'#9fc3f5','b',1,'fill-opacity=".9"');if(dry.length>2)h+=pg(dry.map(v=>Q(Z3(v,pf(v)))),'#ffd36b','o',1.4,'fill-opacity=".95"');
  const E=wet.filter(v=>Math.abs(pf(v)-k)<1e-6);if(E.length>1)h+=ln(Q(Z3(E[0],k)),Q(Z3(E.at(-1),k)),'r',3);
  P5.forEach((v,i)=>{h+=cr(top[i],i==2?4.5:3,i==2?'r':'k')+tx([top[i][0],top[i][1]-10],String(pf(v)),10,i==2?'r':'k')});return h},
 i:s=>{const k=Math.min(1900,s.k);return[['水面高度',Math.round(k)+' 元'],['水面上的角',P5.filter(v=>pf(v)>k).length+' 個'],['水面上的方案',k>=1900?'只剩最高的角':'比這個利潤高']]},note:'看水面上升時誰最後沒被淹。黃色是利潤高於水面的方案，最後只剩一個角，所以最大值在角上。'});
/* 沿邊界走一圈 */
D.walk=dm('沿著邊界走一圈，利潤怎麼變？',{v:'0 0 330 180',s:{u:0},loop:['u',0,5.8,.6],sl:[['u','走到哪裡',0,5,.05,v=>fx(Math.min(5,v),1)]],
 d:s=>{const u=Math.min(5,s.u),i=Math.min(4,Math.floor(u)),f=u-i,a=P5[i],b=P5[(i+1)%5],p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],M=(x,y)=>[14+x*1.6,160-y*1.45],G=(x,z)=>[152+x*33,160-z/2000*135];
  let h=pg(P5.map(v=>M(...v)),'#cfe9d6','g',1.5);P5.forEach((v,j)=>h+=tx([M(...v)[0]+(v[0]?6:0),M(...v)[1]+(v[1]?-9:10)],'OABCD'[j],10));h+=cr(M(...p),5,'r');
  h+=arw(G(0,0),[325,160],'m',1)+arw(G(0,0),[152,12],'m',1)+tx([188,12],'利潤',9,'m');const L=[...P5,P5[0]].map((v,j)=>G(j,pf(v)));h+=pt(L,'l',1.5)+pt([...L.slice(0,i+1),G(u,pf(p))],'b',2.4);'OABCDO'.split('').forEach((n,j)=>h+=tx([G(j,0)[0],170],n,10,'m')+ln(G(j,0),L[j],'l',.8,DS));return h+cr(G(u,pf(p)),5,'r')+tx([G(2,1900)[0],G(2,1900)[1]-10],'1900',10,'r')},
 i:s=>{const u=Math.min(5,s.u),i=Math.min(4,Math.floor(u)),f=u-i,a=P5[i],b=P5[(i+1)%5];return[['目前的利潤',fx(pf(a)+(pf(b)-pf(a))*f,0)+' 元'],['在哪一段','OABCDO'[i]+' 到 '+'OABCDO'[i+1]]]},note:'看右邊的折線。每條邊上利潤只會一路升、一路降或不變，轉折只在角上，所以比角就夠了。'});
/* 猜：最大在哪裡 */
D.askCorner=ask('最大利潤會出現在哪裡？',{q:'利潤 $25x+15y$ 最大的方案，在區域的什麼地方？',o:['區域正中間','某條邊中間','某個角','不一定'],a:2,ms:3200,v:'0 0 330 210',
 d:t=>plt({...GO,h:210},P=>{let h=drawReg(P,[1,1,1],{...GO,h:210});if(t>0){const k=1900*Math.min(1,t/.85);h+=line(P,{...GO,h:210},[25,15,k],'r',1.6,DS)+tx([P(72,128)[0],P(72,128)[1]],'利潤線 '+Math.round(k),10,'r')}if(t>=.85)h+=cr(P(40,60),6,'r')+tx([P(40,60)[0]+9,P(40,60)[1]-9],'(40, 60)',10,'r','start','n');return h}),
 r:'利潤線一路往右上方推，最後只碰到角 $(40,60)$。'});
/* 猜：整數最佳解 */
const IC=[[39,62],[40,62],[38,64],[37,65]];
D.askInt=ask('整數的最佳方案是哪一個？',{q:'預算 $1210$ 元、時間 $180$ 分。哪一個整數點最好？',o:IC.map(v=>`(${v[0]}, ${v[1]})`),a:2,ms:3000,v:'0 0 330 230',
 d:t=>{const o=IW(1210).o,M=PM(o);let h=drawInt({B:1210,sel:null,show:0});IC.forEach((v,i)=>{if(t<=i*.22)return;const ok=okI(...v,1210),p=M.P(...v);h+=cr(p,6,'n',ok?(i==2&&t>=1?'r':'b'):'r',2)+tx([p[0]+(v[0]<39?-9:9),p[1]+[10,-17,10,-9][i]],ok?25*v[0]+15*v[1]+' 元':'超支',10,i==2&&t>=1||!ok?'r':'b',v[0]<39?'end':'start')});return h},
 r:'$(38,64)$ 賺 $1910$ 元。$(40,62)$ 要花 $1220$ 元，超支。'});

/* 沿著 BC 走：鬆餅賺的和果汁賺的此消彼長 */
D.edge=dm('沿著邊走，利潤為什麼不變？',{v:'0 0 330 190',s:{u:0},loop:['u',0,1.3,.2],sl:[['u','從 B 走到 C',0,1,.05,v=>Math.round(Math.min(1,v)*100)+'%']],
 d:s=>{const u=Math.min(1,s.u),x=40-20*u,y=60+30*u,M=(a,b)=>[18+a*2,170-b*1.5],a=22.5*x,b=15*y,H=v=>v/1800*130;let h=pg(P5.map(v=>M(...v)),'#cfe9d6','g',1.5)+ln(M(20,90),M(40,60),'r',4)+cr(M(x,y),5.5,'r')+tx([M(40,60)[0]+9,M(40,60)[1]],'B',11)+tx([M(20,90)[0],M(20,90)[1]-10],'C',11);
  h+=rc(175,160-H(a),44,H(a),'b','n')+rc(175,160-H(a)-H(b),44,H(b),'o','n')+ln([165,160-H(1800)],[300,160-H(1800)],'r',1.2,DS)+tx([197,172],'總利潤',10)+tx([266,160-H(a)/2],'鬆餅 '+Math.round(a),10,'b')+tx([266,160-H(a)-H(b)/2],'果汁 '+Math.round(b),10,'o');return h+tx([282,160-H(1800)-9],'1800',10,'r')},
 i:s=>{const u=Math.min(1,s.u),x=40-20*u,y=60+30*u;return[['鬆餅、果汁',fx(x,0)+' 份、'+fx(y,0)+' 杯'],['總利潤',fx(22.5*x+15*y,0)+' 元']]},note:'看右邊兩段顏色。藍色變短多少，橘色就變長多少，總高不變，所以整條邊都是最佳解。'});

/* 照片疊圖：蛋盤上的整數點 */
D.phEgg=pho('ph-7-3-eggs','蛋盤上找整數點：頂點能四捨五入嗎？',{o:(t,s)=>{
 const P=(x,y)=>[95+171*x+y/3*(32-16*x),578-165*y],seg=(a,b)=>[a,b].map(p=>P(...p));if(t<=0)return'';
 const u=Math.min(1,t/.35);let h='';
 if(t>.4)h+=pg([[0,0],[13/3,0],[2.6,2.6],[1.4,3.4],[0,3.4]].map(p=>P(...p)),'#7fe0a0','n',0,'fill-opacity=".34"');
 h+=hl(hp(seg([13/3,0],[2,3.5]),u),'b',7)+hl(hp(seg([4.7,1.2],[1.25,3.5]),u),'o',7);
 if(t>.4)h+=cr(P(2.6,2.6),14,'r','#ffffff',5)+ht([P(2.6,2.6)[0]-105,P(2.6,2.6)[1]+12],'(2.6, 2.6)',38,'r')+ht([P(0,0)[0],P(0,0)[1]+14],'(0, 0)',36);
 if(t>.7){const q=P(3,3);h+=hl([[q[0]-34,q[1]-34],[q[0]+34,q[1]+34]],'r',10)+hl([[q[0]+34,q[1]-34],[q[0]-34,q[1]+34]],'r',10)+ht([q[0]+100,q[1]+14],'(3, 3)',38,'r')}
 if(t>.85)[[3,2],[2,3]].forEach(a=>{const q=P(...a);h+=hl(Array.from({length:25},(_,i)=>[q[0]+52*Math.cos(i/24*6.2832),q[1]+52*Math.sin(i/24*6.2832)]),'g',8,1)+ht([q[0],q[1]+13],'('+a+')',36,'g')});return h},
 i:s=>[['交點','(2.6, 2.6)'],['四捨五入 (3, 3)',s.t>.7?'超出界線':'？']],note:'看兩條界線和蛋的位置（蛋心當整數點，照片略斜，位置是大約的）。(3, 3) 跑到線外，線內最靠近的是 (3, 2) 和 (2, 3)。這兩條線是示意，不是攤位的限制。'});

});
