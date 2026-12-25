U('2-7',(D,F,H)=>{
/* 格點工具：坐標 y 向上 */
const gd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a},L=(o,u)=>p=>[o[0]+p[0]*u,o[1]-p[1]*u];
const nx=(P,i)=>P[(i+1)%P.length],area2=P=>P.reduce((s,p,i)=>s+p[0]*nx(P,i)[1]-nx(P,i)[0]*p[1],0),ar=P=>Math.abs(area2(P))/2,Bn=P=>P.reduce((s,p,i)=>s+gd(nx(P,i)[0]-p[0],nx(P,i)[1]-p[1]),0);
const ori=(a,b,c)=>Math.sign((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])),onS=(a,b,p)=>!ori(a,b,p)&&p[0]>=Math.min(a[0],b[0])&&p[0]<=Math.max(a[0],b[0])&&p[1]>=Math.min(a[1],b[1])&&p[1]<=Math.max(a[1],b[1]);
const hit=(a,b,c,d)=>(ori(a,b,c)*ori(a,b,d)<0&&ori(c,d,a)*ori(c,d,b)<0)||onS(a,b,c)||onS(a,b,d)||onS(c,d,a)||onS(c,d,b);
const simple=P=>{const n=P.length;if(n<3||!area2(P))return false;for(let i=0;i<n;i++){if(onS(P[i],nx(P,i),P[(i+2)%n])||onS(nx(P,i),P[(i+2)%n],P[i]))return false;for(let j=i+2;j<n;j++){if(i==0&&j==n-1)continue;if(hit(P[i],nx(P,i),P[j],nx(P,j)))return false}}return true};
const onB=(P,p)=>P.some((a,i)=>onS(a,nx(P,i),p)),inP=(P,p)=>{if(onB(P,p))return false;let c=false;P.forEach((a,i)=>{const b=nx(P,i);if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<a[0]+(p[1]-a[1])/(b[1]-a[1])*(b[0]-a[0]))c=!c});return c};
const lat=(x0,x1,y0,y1)=>{const R=[];for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)R.push([x,y]);return R};
const dots=(M,x0,x1,y0,y1,r=1.6)=>lat(x0,x1,y0,y1).map(p=>cr(M(p),r,'#8a97a8')).join('');
const bd=(q,r=3.6)=>cr(q,r,'r'),id=(q,r=4.4)=>pg([[q[0],q[1]-r],[q[0]+r,q[1]],[q[0],q[1]+r],[q[0]-r,q[1]]],'b','n');
/* 標出邊界點（紅圓）與內部點（藍菱形） */
const marks=(M,P,x0,x1,y0,y1,k=1)=>lat(x0,x1,y0,y1).map(p=>onB(P,p)?bd(M(p),3.6*k):inP(P,p)?id(M(p),4.4*k):'').join('');
const half=v=>String(Math.round(v*100)/100);
/* 1 釘板 */
const EX=[[[1,1],[6,0],[7,4],[4,6],[1,4]],[[0,0],[8,1],[5,3],[7,6],[1,5]],[[1,1],[4,1],[4,4],[1,4]],[[1,0],[7,2],[2,5]]];
const PM=L([37,211],32);
D.peg=dm('點格點，圍出多邊形',{v:'0 0 330 230',s:{P:EX[0].map(p=>[...p]),c:true,e:0,f:0},ch:[['f',['只看 I、B、面積','對照皮克定理']]],
 b:[['封閉圖形',s=>{if(s.P.length>2)s.c=true},'pri',s=>s.c||s.P.length<3],['復原一點',s=>{if(s.c)s.c=false;else s.P.pop()},'',s=>!s.P.length],['清除重畫',s=>{s.P=[];s.c=false}],['換範例',s=>{s.e=(s.e+1)%EX.length;s.P=EX[s.e].map(p=>[...p]);s.c=true}]],
 tap:(s,p)=>{if(s.c)return;const q=[Math.round((p[0]-37)/32),Math.round((211-p[1])/32)];if(q[0]<0||q[0]>8||q[1]<0||q[1]>6||Math.hypot(PM(q)[0]-p[0],PM(q)[1]-p[1])>15)return;if(s.P.length>2&&q+''==s.P[0]+''){s.c=true;return}if(!s.P.some(a=>a+''==q+''))s.P.push(q)},
 drag:(s,p)=>{const i=nearP(s.P.map(PM),p,13);if(i<0)return null;return p=>{s.P[i]=[Math.max(0,Math.min(8,Math.round((p[0]-37)/32))),Math.max(0,Math.min(6,Math.round((211-p[1])/32)))]}},
 d:s=>{const P=s.P,ok=s.c&&simple(P);let o=dots(PM,0,8,0,6,2.4);if(P.length){const q=P.map(PM);o+=ok?pg(q,'f','b',2.2,'fill-opacity=".7"'):s.c?pg(q,'n','o',2.2,DS):pt(q,'b',2.2);if(ok)o+=marks(PM,P,0,8,0,6,1.1);q.forEach(v=>o+=cr(v,6.5,'n','k',1.3));if(!s.c)o+=tx([q[0][0],q[0][1]-13],'起點',10)}return o+tx([10,224],'紅色圓點：邊界點　藍色菱形：內部點',9,'m','start')},
 i:s=>{if(!s.c)return s.P.length?`已點 ${s.P.length} 個頂點。再點一次起點，或按「封閉圖形」。`:'依序點格點當頂點。';if(!simple(s.P))return '邊交叉、重疊或面積為 0，這不是簡單多邊形，公式不適用。請拖曳頂點或清除重畫。';const A=ar(s.P),B=Bn(s.P),I=A-B/2+1,r=[['內部點 I',half(I)],['邊界點 B',B],['面積（格）',half(A)]];if(s.f)r.push(['I＋B÷2−1',half(I+B/2-1)]);return r},note:'拖曳黑圈可以移動頂點。面積是用割補法算出的正確值，單位是一個小正方形。'});
F.peg=()=>svg('0 0 330 215',dots(PM,0,8,0,6,2.4)+pg(EX[0].map(PM),'f','b',2.2,'fill-opacity=".7"')+EX[0].map(p=>cr(PM(p),5,'k')).join(''),'釘板上用橡皮筋圍成的五邊形');
/* 2 割補 */
const CU=[{P:[[0,0],[6,1],[2,4]],W:6,H:4,Q:[[[[0,0],[6,0],[6,1]],3],[[[6,1],[6,4],[2,4]],6],[[[0,0],[2,4],[0,4]],4]]},
{P:[[1,0],[6,2],[4,5],[0,3]],W:6,H:5,Q:[[[[1,0],[6,0],[6,2]],5],[[[6,2],[6,5],[4,5]],3],[[[4,5],[0,5],[0,3]],4],[[[0,3],[0,0],[1,0]],1.5]]},
{P:[[0,0],[3,1],[6,5]],W:6,H:5,Q:[[[[0,0],[3,0],[3,1]],1.5],[[[3,0],[6,0],[6,1],[3,1]],3],[[[3,1],[6,1],[6,5]],6],[[[0,0],[6,5],[0,5]],15]]}];
const CM=L([75,187],34);
D.cut=dm('大長方形扣掉角落',{v:'0 0 330 210',s:{k:0,n:0},ch:[['k',['三角形甲','四邊形乙','鈍角三角形丙']]],ed:(s,k)=>{if(k=='k')s.n=0},sl:[['n','扣掉幾塊',0,4,1,(v,s)=>Math.min(v,CU[s.k].Q.length)+' 塊']],
 d:s=>{const C=CU[s.k],n=Math.min(s.n,C.Q.length);let o=dots(CM,0,6,0,5,2)+rc(CM([0,C.H])[0],CM([0,C.H])[1],C.W*34,C.H*34,'n','m',1.2,DS)+pg(C.P.map(CM),'f','b',2.4,'fill-opacity=".75"');C.Q.slice(0,n).forEach(([q,a])=>{const c=q.reduce((t,p)=>[t[0]+p[0]/q.length,t[1]+p[1]/q.length],[0,0]);o+=pg(q.map(CM),'#f4c9a0','o',1.4,'fill-opacity=".8"')+tx(CM(c),half(a),11)});return o+tx([CM([C.W/2,0])[0],200],'寬 '+C.W,10,'m')+tx([60,CM([0,C.H/2])[1]],'高 '+C.H,10,'m','end')},
 i:s=>{const C=CU[s.k],n=Math.min(s.n,C.Q.length),t=C.Q.slice(0,n).reduce((a,q)=>a+q[1],0);return [['長方形面積',C.W*C.H],['已扣掉',half(t)],[n==C.Q.length?'圖形面積':'還剩（含未扣的角）',half(C.W*C.H-t)]]}});
F.cut=dfig(D.cut,{k:0,n:3});
F.q0=()=>svg('0 0 330 210',dots(CM,0,6,0,5,2.6)+pg(CU[1].P.map(CM),'f','b',2.4,'fill-opacity=".75"'),'格點上的四邊形');
/* 3 固定 I 或固定 B */
const I1={3:[[0,0],[2,1],[1,2]],4:[[0,1],[1,0],[2,1],[1,2]],5:[[0,0],[1,0],[2,1],[1,2],[0,1]],6:[[0,0],[2,0],[2,1],[1,2],[0,1]],7:[[0,0],[2,0],[2,2],[1,2],[0,1]],8:[[0,0],[2,0],[2,2],[0,2]]};
const B4=[[[0,0],[1,0],[1,1],[0,1]],[[0,1],[1,0],[2,1],[1,2]],[[0,1],[1,0],[3,1],[1,2]],[[0,1],[2,0],[4,1],[2,2]],[[0,1],[2,0],[3,2],[1,3]],[[0,1],[2,0],[4,1],[1,3]]];
const shI0=B=>{const a=Math.ceil((B-2)/2),c=Math.floor((B-2)/2);return c?[[0,0],[a,0],[c,1],[0,1]]:[[0,0],[a,0],[0,1]]};
const shp=(P,u,w,h)=>{const X=Math.max(...P.map(p=>p[0])),Y=Math.max(...P.map(p=>p[1])),M=L([(w-X*u)/2,(h+Y*u)/2],u);return dots(M,0,X,0,Y,2.4)+pg(P.map(M),'f','b',2.2,'fill-opacity=".7"')+marks(M,P,0,X,0,Y,1.15)};
D.fix=dm('固定一個，改另一個',{v:'0 0 330 150',s:{m:0,t:0},ch:[['m',['固定 I＝0','固定 I＝1','固定 B＝4']]],sl:[['t','改變另一個量',0,5,1,(v,s)=>s.m==2?'I＝'+v:'B＝'+(v+3)]],
 d:s=>shp(s.m==0?shI0(s.t+3):s.m==1?I1[s.t+3]:B4[s.t],40,330,150),
 i:s=>{const P=s.m==0?shI0(s.t+3):s.m==1?I1[s.t+3]:B4[s.t],A=ar(P),B=Bn(P);return [['I',half(A-B/2+1)],['B',B],['面積',half(A)]]},note:'紅色圓點是邊界點，藍色菱形是內部點。'});
const sfig=(P,al)=>()=>svg('0 0 120 100',shp(P,24,120,100),al);
F.i3=['(1) B＝3',sfig(shI0(3),'沒有內部點的三角形')];F.i5=['(2) B＝5',sfig(shI0(5),'沒有內部點的梯形')];F.i6=['(3) B＝6',sfig(shI0(6),'沒有內部點的長方形')];
F.b0=['(1) I＝0',sfig(B4[0],'單位正方形')];F.b1=['(2) I＝1',sfig(B4[1],'內部一點的四邊形')];F.b2=['(3) I＝2',sfig(B4[2],'內部兩點的四邊形')];
const one=(P,u=32,w=330,h=180,al='格點多邊形')=>()=>svg(`0 0 ${w} ${h}`,shp(P,u,w,h),al);
F.ib=one([[0,1],[2,0],[5,1],[4,4],[1,3]]);F.pick=one([[0,0],[4,0],[6,2],[3,4],[0,2]]);
/* 4 邊上的格點 */
const GM=L([37,190],32);
const seg=(a,b,lab=1)=>{const g=gd(a,b);let o=dots(GM,0,8,0,5,2.4)+ln(GM([0,0]),GM([a,b]),'b',2.4);for(let k=0;k<=g;k++)o+=bd(GM([a*k/g,b*k/g]),4.4);return o+(lab?tx([GM([0,0])[0]-12,197],'(0,0)',9):'')+tx([Math.min(GM([a,b])[0],306),GM([a,b])[1]-13],`(${a},${b})`,10)};
D.gcd=dm('線段經過幾個格點',{v:'0 0 330 208',s:{a:6,b:4,m:0},ch:[['m',['先自己數紅點','顯示公因數']]],sl:[['a','右移 <i>a</i>',1,8,1],['b','上移 <i>b</i>',0,5,1]],d:s=>seg(s.a,s.b),i:s=>s.m?[['最大公因數',gd(s.a,s.b)],['平分成幾段',gd(s.a,s.b)],['格點數（含兩端）',gd(s.a,s.b)+1]]:[['橫差、縱差',`${s.a}、${s.b}`],['格點數（含兩端）','？']]});
F.gcd=()=>svg('0 0 330 208',seg(6,4),'從原點到 (6,4) 的線段經過三個格點');
/* 5 長方形與直角三角形 */
D.rect=dm('長方形與直角三角形',{v:'0 0 330 156',s:{k:0,m:6,n:4},ch:[['k',['長方形','直角三角形']]],sl:[['m','寬 <i>m</i>',1,8,1],['n','高 <i>n</i>',1,6,1]],
 d:s=>{const M=L([165-s.m*11,78+s.n*11],22),P=s.k?[[0,0],[s.m,0],[0,s.n]]:[[0,0],[s.m,0],[s.m,s.n],[0,s.n]];return dots(M,0,s.m,0,s.n,2.4)+pg(P.map(M),'f','b',2.2,'fill-opacity=".7"')+(s.k?pt([M([s.m,0]),M([s.m,s.n]),M([0,s.n])],'m',1,DS):'')+marks(M,P,0,s.m,0,s.n,1.1)},
 i:s=>{const g=gd(s.m,s.n),B=s.k?s.m+s.n+g:2*(s.m+s.n),I=s.k?((s.m-1)*(s.n-1)-(g-1))/2:(s.m-1)*(s.n-1),A=s.k?s.m*s.n/2:s.m*s.n;return `I＝${I}，B＝${B}，I＋B÷2−1＝${half(I+B/2-1)}。\n${s.k?'底×高÷2':'寬×高'}＝${half(A)}${s.k?`，斜邊中間有 ${g-1} 個格點`:''}。`}});
F.rect=dfig(D.rect,{k:1,m:6,n:4});
/* 6 合併 */
const MG=[{A:[[0,0],[4,0],[4,3],[0,3]],B:[[4,0],[7,1],[4,3]],U:[[0,0],[4,0],[7,1],[4,3],[0,3]],S:[[4,0],[4,3]]},
{A:[[0,0],[6,3],[1,4]],B:[[0,0],[5,0],[6,3]],U:[[0,0],[5,0],[6,3],[1,4]],S:[[0,0],[6,3]]},
{A:[[0,0],[3,2],[0,4]],B:[[0,0],[5,0],[3,2]],U:[[0,0],[5,0],[3,2],[0,4]],S:[[0,0],[3,2]]}];
const MM=L([60,178],32),mg=(s)=>{const C=MG[s.k],[a,b]=C.S,g=gd(b[0]-a[0],b[1]-a[1]);let o=dots(MM,0,7,0,5,2.2);if(s.j)o+=pg(C.U.map(MM),'f','b',2.2,'fill-opacity=".7"')+ln(MM(a),MM(b),'m',1.4,DS)+marks(MM,C.U,0,7,0,5);else o+=pg(C.A.map(MM),'f','b',2.2,'fill-opacity=".7"')+pg(C.B.map(MM),'#f4c9a0','o',2.2,'fill-opacity=".6"')+tx(MM(C.A.reduce((t,p)=>[t[0]+p[0]/C.A.length,t[1]+p[1]/C.A.length],[0,0])),'甲',13)+tx(MM(C.B.reduce((t,p)=>[t[0]+p[0]/C.B.length,t[1]+p[1]/C.B.length],[0,0])),'乙',13);for(let k=1;k<g;k++){const q=MM([a[0]+(b[0]-a[0])*k/g,a[1]+(b[1]-a[1])*k/g]);o+=rc(q[0]-4.5,q[1]-4.5,9,9,'k','n')}return o+tx([12,200],'黑色方塊：公共邊中間的格點',9,'m','start')};
D.merge=dm('兩塊拼成一塊',{v:'0 0 330 208',s:{k:0,j:0},ch:[['k',['第 1 組','第 2 組','第 3 組']],['j',['分開看','拼起來']]],d:mg,
 i:s=>{const C=MG[s.k],st=P=>{const A=ar(P),B=Bn(P);return `I＝${A-B/2+1}，B＝${B}，面積 ${half(A)}。`},g=gd(C.S[1][0]-C.S[0][0],C.S[1][1]-C.S[0][1]);return s.j?`拼起來：${st(C.U)}\n公共邊中間格點 k＝${g-1}。`:`甲：${st(C.A)}\n乙：${st(C.B)}`}});
F.merge=dfig(D.merge,{k:0,j:0});
/* 7 有洞 */
const HM=L([37,206],32),box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],holes=s=>s.k?[box(1,1,s.w,s.h),box(5,2,2,2)]:[box(1,1,s.w,s.h)],OUT=box(0,0,8,6);
const hs=s=>{const H=holes(s),all=lat(0,8,0,6),B=all.filter(p=>onB(OUT,p)||H.some(h=>onB(h,p))).length,I=all.filter(p=>inP(OUT,p)&&!H.some(h=>onB(h,p)||inP(h,p))).length,A=48-H.reduce((t,h)=>t+ar(h),0);return{H,B,I,A}};
D.hole=dm('中間挖洞',{v:'0 0 330 220',s:{k:0,w:2,h:3},ch:[['k',['挖 1 個洞','挖 2 個洞']]],sl:[['w','左洞的寬',1,3,1],['h','左洞的高',1,4,1]],
 d:s=>{const{H}=hs(s);let o=dots(HM,0,8,0,6,2.2)+pg(OUT.map(HM),'f','b',2.2,'fill-opacity=".8"');H.forEach(h=>{const q=h.map(HM);o+=pg(q,'#ffffff','b',2.2)+tx([(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2],'洞',11)});lat(0,8,0,6).forEach(p=>{if(onB(OUT,p)||H.some(h=>onB(h,p)))o+=bd(HM(p));else if(!H.some(h=>inP(h,p)))o+=id(HM(p));else o+=cr(HM(p),2.2,'#8a97a8')});return o},
 i:s=>{const{B,I,A}=hs(s);return [['I',I],['B（含洞的邊）',B],['實際面積',A],['I＋B÷2−1',half(I+B/2-1)]]}});
F.hole=dfig(D.hole,{});
/* 8 行列式 */
const VM=L([165,110],30),par=(a,b,tri,ang=1)=>{let o=dots(VM,-5,5,-3,3,1.8)+ln(VM([-5.3,0]),VM([5.3,0]),'l',1)+ln(VM([0,-3.4]),VM([0,3.4]),'l',1);const s=[a[0]+b[0],a[1]+b[1]],D2=a[0]*b[1]-a[1]*b[0];o+=pg((tri?[[0,0],a,b]:[[0,0],a,s,b]).map(VM),D2<0?'#f8d7d2':'f','n',0,'fill-opacity=".8"');if(!tri)o+=pt([VM(a),VM(s),VM(b)],'m',1.4,DS);else o+=ln(VM(a),VM(b),'m',1.6);o+=arw(VM([0,0]),VM(a),'b',2.6)+arw(VM([0,0]),VM(b),'r',2.6);const lab=(v,t,c)=>{const l=Math.hypot(...v)||1,q=VM([v[0]+v[0]/l*.42,v[1]+v[1]/l*.42]);return tx(q,t,13,c)};o+=lab(a,'u','b')+lab(b,'v','r');if(ang&&D2){const x=Math.atan2(a[1],a[0])/RD;let d=Math.atan2(D2,a[0]*b[0]+a[1]*b[1])/RD;const e=x+d,r=19,O=VM([0,0]),t=e*RD,q=[O[0]+r*Math.cos(t),O[1]-r*Math.sin(t)],g=d>0?1:-1,v=[-Math.sin(t)*g,-Math.cos(t)*g];o+=arc(O,r,x,e,'k',1.2)+arw([q[0]-v[0]*5,q[1]-v[1]*5],[q[0]+v[0]*2,q[1]+v[1]*2],'k',1.2)}return o+cr(VM([0,0]),2.6,'k')+tx([VM([0,0])[0]-9,VM([0,0])[1]+10],'O',10)};
const sg=v=>v<0?'−'+-v:String(v),vs=v=>`(${sg(v[0])}，${sg(v[1])})`;
D.det=dm('拖曳兩個向量的端點',{v:'0 0 330 225',s:{a:[3,1],b:[1,2],k:0,m:0},ch:[['k',['平行四邊形','三角形']],['m',['只看面積','顯示行列式']]],
 drag:(s,p)=>{const i=nearP([VM(s.a),VM(s.b)],p,16);if(i<0)return null;const K=i?'b':'a';return p=>{s[K]=[Math.max(-4,Math.min(4,Math.round((p[0]-165)/30))),Math.max(-3,Math.min(3,Math.round((110-p[1])/30)))]}},
 b:[['交換 u、v',s=>{[s.a,s.b]=[s.b,s.a]}],['u、v 共線',s=>{s.a=[2,1];s.b=[-2,-1]}],['重來',s=>{s.a=[3,1];s.b=[1,2]}]],
 d:s=>par(s.a,s.b,s.k),
 i:s=>{const d=s.a[0]*s.b[1]-s.a[1]*s.b[0];return [['u',vs(s.a)],['v',vs(s.b)],['行列式 ad−bc',s.m?sg(d):'？'],['面積',half(Math.abs(d)/(s.k?2:1))],['u 轉到 v（小於 180°）',d>0?'逆時針（正）':d<0?'順時針（負）':'共線（零）']]},note:'u＝(a, b) 是藍色，v＝(c, d) 是紅色。'});
F.det=dfig(D.det,{});
const turn=(a,b,neg,al)=>()=>{const M=L([20,100],30);return svg('0 0 140 120',dots(M,0,4,0,3,1.8)+pg([[0,0],a,b].map(M),neg?'#f8d7d2':'f','n',0)+ln(M(a),M(b),'m',1.4)+arw(M([0,0]),M(a),'b',2.6)+arw(M([0,0]),M(b),'r',2.6)+tx([M(a)[0]+9,M(a)[1]-4],'u',13,'b')+tx([M(b)[0]+9,M(b)[1]-4],'v',13,'r')+tx([10,111],'O',11),al)};
F.ccw=['(1) 逆時針：正',turn([3,1],[1,3],0,'u 逆時針轉到 v')];F.cw=['(2) 順時針：負',turn([1,3],[3,1],1,'u 順時針轉到 v')];
/* 9 鞋帶 */
const SH=[[[2,1],[7,2],[6,5],[3,4]],[[1,1],[7,1],[7,5],[4,2],[2,5]],[[1,2],[6,1],[4,5]]],SM=L([37,206],36);
const sh=s=>{const P=SH[s.k],n=P.length,k=Math.min(s.n,n),O=[0,0];let o=dots(SM,0,7,0,5,1.8)+pg(P.map(SM),'f','b',2.2,'fill-opacity=".55"');for(let i=0;i<k;i++){const a=P[i],b=nx(P,i),t=a[0]*b[1]-a[1]*b[0],cur=i==k-1;if(cur)o+=pg([O,a,b].map(SM),t<0?'#f8d7d2':'#8fb0f5',t<0?'r':'b',2,'fill-opacity=".75"')+tx(SM([(a[0]+b[0])/3,(a[1]+b[1])/3]),t<0?'負':'正',13);else o+=ln(SM(O),SM(a),'m',.8,DS)+ln(SM(O),SM(b),'m',.8,DS)}P.forEach((p,i)=>{const c=P.reduce((t,q)=>[t[0]+q[0]/n,t[1]+q[1]/n],[0,0]),d=[p[0]-c[0],p[1]-c[1]],l=Math.hypot(...d);o+=cr(SM(p),3.6,'k')+tx(SM([p[0]+d[0]/l*.45,p[1]+d[1]/l*.45]),'P'+'₁₂₃₄₅'[i],11)});return o+cr(SM(O),3.6,'k')+tx([SM(O)[0]-10,SM(O)[1]+9],'O',11)};
D.shoe=dm('一條邊一條邊加起來',{v:'0 0 330 225',s:{k:0,n:1},ch:[['k',['四邊形','凹五邊形','三角形']]],ed:(s,k)=>{if(k=='k')s.n=0},sl:[['n','算到第幾條邊',0,5,1,(v,s)=>Math.min(v,SH[s.k].length)+' 條']],d:sh,
 i:s=>{const P=SH[s.k],n=P.length,k=Math.min(s.n,n);let t=0,last='';for(let i=0;i<k;i++){const a=P[i],b=nx(P,i),v=a[0]*b[1]-b[0]*a[1];t+=v;last=`${a[0]}×${b[1]}−${b[0]}×${a[1]}＝${sg(v)}`}const r=[['這條邊的項',k?last:'尚未開始'],['累加',sg(t)]];if(k==n)r.push(['面積＝累加÷2',half(t/2)]);return r},note:'頂點依逆時針編號。第 i 條邊是 Pi 到下一個頂點。'});
F.shoe=dfig(D.shoe,{k:0,n:1});
/* 正三角形做不出來 */
F.eq=()=>{const M=L([100,180],36),P=[[0,0],[4,1],[1,4]];return svg('0 0 330 205',dots(M,0,4,0,4,2.4)+pg(P.map(M),'f','b',2.2,'fill-opacity=".7"')+P.map(p=>cr(M(p),4,'k')).join('')+tx([M([2,.5])[0]+6,M([2,.5])[1]+13],'√17',12)+tx([M([.5,2])[0]-16,M([.5,2])[1]],'√17',12)+tx([M([2.5,2.5])[0]+18,M([2.5,2.5])[1]-6],'√18',12),'很接近正三角形的格點三角形')};
/* 10 估計面積 */
const rad=t=>5*(1+.18*Math.sin(2*t)+.1*Math.cos(3*t)),HS=[3,2,1.5,1,.5],TRUE=Math.PI*25*(1+(.18**2+.1**2)/2);
const snap=h=>{let P=[];for(let i=0;i<720;i++){const t=i*Math.PI/360,q=[Math.round(rad(t)*Math.cos(t)/h),Math.round(rad(t)*Math.sin(t)/h)];if(P.at(-1)+''!=q+'')P.push(q)}for(let go=1;go;){go=0;for(let i=0;i<P.length&&P.length>3;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=nx(P,i);if(a+''==b+''||onS(a,b,c)||onS(a,c,b)||onS(a,b,c)){P.splice(i,1);go=1;break}}}return P};
D.est=dm('用格點估計不規則面積',{v:'0 0 330 230',s:{k:1,p:1},ch:[['k',HS.map(h=>h+' 公分')],['p',['只看圖形','圍格點多邊形']]],
 d:s=>{const h=HS[s.k],u=15.5,O=[165,118],M=p=>[O[0]+p[0]*u,O[1]-p[1]*u];let o='';const n=Math.floor(10/h),m=Math.floor(7/h);for(const p of lat(-n,n,-m,m))o+=cr(M([p[0]*h,p[1]*h]),h<1?.9:1.8,'#8a97a8');const C=Array.from({length:180},(_,i)=>{const t=i*Math.PI/90;return M([rad(t)*Math.cos(t),rad(t)*Math.sin(t)])});o+=pg(C,'#d6ecd9','g',2,'fill-opacity=".6"');if(s.p){const P=snap(h),N=P.map(p=>M([p[0]*h,p[1]*h]));o+=pg(N,'n','b',1.8)+N.map(q=>cr(q,h<1?1.3:2.8,'r')).join('')}return o+tx([10,222],'格距 '+h+' 公分',10,'m','start')},
 i:s=>{const h=HS[s.k];if(!s.p)return '先猜：這片葉子形狀的面積大約幾平方公分？';const P=snap(h),A=ar(P),B=Bn(P),I=A-B/2+1;return [['I',I],['B',B],['每格面積',h*h+' 平方公分'],['估計面積',fx(A*h*h,1)+' 平方公分'],['電腦細算',fx(TRUE,1)+' 平方公分']]},note:'示範用的圖形。把邊界換成最靠近的格點，格距愈小，多邊形愈貼近曲線。'});
F.est=dfig(D.est,{k:1,p:1});
/* 坐標平行四邊形 */
F.coord=()=>{const M=L([60,185],23),P=[[0,0],[7,2],[9,7],[2,5]];return svg('0 0 330 215',arw(M([-1,0]),M([11,0]),'m',1)+arw(M([0,-.7]),M([0,7.8]),'m',1)+pg(P.map(M),'f','b',2.2,'fill-opacity=".7"')+P.map(p=>cr(M(p),3.6,'k')).join('')+tx([M([0,0])[0]-9,197],'O',11)+tx([M([7,2])[0]+4,M([7,2])[1]+12],'A(7,2)',11,'k','start')+tx([M([9,7])[0]+6,M([9,7])[1]],'B(9,7)',11,'k','start')+tx([M([2,5])[0]-4,M([2,5])[1]-12],'C(2,5)',11),'坐標平面上的平行四邊形')};
/* 講義 */
const sheet=(S,w=130,h=120,u=22)=>()=>svg(`0 0 ${w} ${h}`,(()=>{const X=Math.max(...S.map(p=>p[0])),Y=Math.max(...S.map(p=>p[1])),M=L([(w-X*u)/2,(h+Y*u)/2],u);return dots(M,0,X,0,Y,2)+pg(S.map(M),'n','k',1.8)})(),'格點多邊形');
H.s1=sheet([[0,0],[4,0],[4,3],[0,3]]);H.s2=sheet([[0,0],[4,0],[1,3]]);H.s3=sheet([[0,1],[2,0],[4,2],[2,4]]);H.s4=sheet([[0,0],[3,1],[4,4],[1,3]]);
H.bd=()=>{const M=L([20,200],36);return svg('0 0 472 220',lat(0,12,0,5).map(p=>cr(M(p),2,'k')).join(''),'空白點格紙')};
H.q0=F.q0;H.hole=sheet([[0,0],[5,0],[5,4],[0,4]],170,130,26);
H.ho=()=>{const M=L([20,126],26);return svg('0 0 170 145',dots(M,0,5,0,4,2)+pg(box(0,0,5,4).map(M),'n','k',1.8)+pg(box(1,1,2,2).map(M),'n','k',1.8)+tx(M([2,2]),'洞',11),'挖洞的長方形')};
H.coord=F.coord;H.merge=F.merge;
H.sh=()=>{const M=L([30,170],30),P=SH[0];return svg('0 0 266 190',dots(M,0,7,0,5,1.8)+pg(P.map(M),'n','k',1.8)+P.map((p,i)=>cr(M(p),3,'k')+tx([M(p)[0]+(i==1||i==2?10:-10),M(p)[1]+(i<2?10:-10)],'P'+'₁₂₃₄'[i],11)).join('')+tx([20,180],'O',11),'四邊形鞋帶公式')};
H.eq=F.eq;
H.leaf=()=>{const u=20,M=p=>[140+p[0]*u,135-p[1]*u];let o=lat(-6,6,-6,6).map(p=>cr(M(p),1.8,'k')).join('');o+=pg(Array.from({length:180},(_,i)=>{const t=i*Math.PI/90;return M([rad(t)*Math.cos(t),rad(t)*Math.sin(t)])}),'n','k',2);return svg('0 0 280 265',o,'點格上的不規則圖形')};
F.cut2=dfig(D.cut,{k:1,n:4});

/* ===== 增加的互動 ===== */
/* ===== 會動的圖 ===== */
const clp=v=>Math.max(0,Math.min(1,v)),sm=v=>v*v*(3-2*v),n1=v=>fx(v,1).replace(/^-0\.0$/,'0.0'),inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,''),mean=P=>P.reduce((t,p)=>[t[0]+p[0]/P.length,t[1]+p[1]/P.length],[0,0]);
/* 引發：猜面積，再一塊塊扣掉 */
D.askCut=ask('這個四邊形多大',{q:'每個小方格是 $1$。先憑感覺猜面積。',o:['15','18','16.5','14'],a:2,ms:3600,v:'0 0 330 210',
d:t=>{const C=CU[1];let o=dots(CM,0,6,0,5,2.6)+pg(C.P.map(CM),'f','b',2.4,'fill-opacity=".75"'),cut=0;if(t>0){o+=rc(CM([0,5])[0],CM([0,5])[1],204,170,'n','m',1.4,DS);C.Q.forEach(([q,a],i)=>{const w=sm(clp(t*4.6-.4-i));if(w<=0)return;const c=mean(q);o+=pg(q.map(CM),'#f4c9a0','o',1.4,`fill-opacity="${.9*w}"`)+tx(CM(c),half(a),12);if(w>=1)cut+=a});o+=tx([306,60],'長方形',11,'m')+tx([306,78],'30',15)+tx([306,106],'扣掉',11,'o')+tx([306,124],half(cut),15,'o');if(t>=1)o+=tx([306,152],'剩下',11,'b')+tx([306,171],'16.5',16,'b')}return o},
r:'外框是 $30$，四個角落扣掉 $5+3+4+1.5=13.5$，剩下 $16.5$。斜的邊不好數，就改算外面。'});
/* 引發：邊界點多一個，面積多多少 */
const barA=(x,A,max,lab)=>{let h=ln([x-6,150],[x+34,150],'m',1);h+=rc(x,150-A/max*120,28,A/max*120,'b','n')+tx([x+14,150-A/max*120-10],half(A),13,'b')+tx([x+14,162],lab,11);return h};
D.askB=ask('邊界點多一個',{q:'裡面沒有格點。邊界點 $B$ 每多 $1$ 個，面積多多少？',o:['多 1','多 0.5','多 2','不一定'],a:1,ms:4200,v:'0 0 330 170',
d:t=>{const B=3+Math.min(5,Math.floor(t*5.999)),P=shI0(B);return shp(P,34,230,150)+tx([115,160],'B = '+B,13,'r')+barA(268,ar(P),4,'面積')},
r:'$B$ 從 $3$ 加到 $8$，面積是 $0.5,1,1.5,2,2.5,3$，每次多 $\\dfrac12$。'});
/* 固定 B＝4，內部點愈來愈多 */
D.fixB=dm('邊界點固定 4 個，內部點愈來愈多',{v:'0 0 330 170',s:{u:0},loop:['u',0,6.8,1],sl:[['u','內部點 I',0,5,1,v=>Math.min(5,Math.floor(v))]],
d:s=>{const k=Math.min(5,Math.floor(s.u)),P=B4[k];return shp(P,34,240,150)+tx([120,162],'B = 4，I = '+k,12)+barA(272,k+1,6,'面積')},
i:s=>{const k=Math.min(5,Math.floor(s.u));return[['內部點 I',k],['面積',k+1]]},note:'看藍色菱形和柱子：邊界點不動，內部每多 1 點，柱子高 1。所以 I 的係數是 1。'});
/* 每個點分到一塊地 */
const LS=[[0,0],[5,0],[5,2],[3,2],[3,4],[0,4]],TM=L([42,166],32),
TP=lat(0,5,0,4).filter(p=>inP(LS,p)||onB(LS,p)).map(p=>{const Q=[[-1,-1],[1,-1],[1,1],[-1,1]].filter(([x,y])=>inP(LS,[p[0]+x/4,p[1]+y/4]));return{p,Q,k:inP(LS,p)?0:LS.some(v=>v+''==p+'')?2:1}}).sort((a,b)=>a.k-b.k);
const tileD=n=>{let o=pg(LS.map(TM),'n','k',1.4);TP.slice(0,n).forEach(t=>{const col=['#a9c1f5','#f6c58a','#ee9a9a'][t.k];t.Q.forEach(([x,y])=>{const c=TM([t.p[0]+x/4,t.p[1]+y/4]);o+=rc(c[0]-8,c[1]-8,16,16,col,'n')})});TP.forEach(t=>{const q=TM(t.p);o+=t.k?bd(q,3):id(q,3.6)});return o+pg(LS.map(TM),'n','k',1.4)};
const tsum=n=>[0,1,2].map(k=>TP.slice(0,n).filter(t=>t.k==k).reduce((a,t)=>a+t.Q.length/4,0));
D.tile=dm('每個格點分到多少地？',{v:'0 0 330 195',s:{u:0},loop:['u',0,1.35,.12],sl:[['u','分地的進度',0,1,.05,v=>Math.round(Math.min(1,v)*100)+'%']],
d:s=>{const n=Math.round(clp(s.u)*TP.length),S=tsum(n);let o=tileD(n);[['裡面','#2352c8'],['邊上','#b86a00'],['轉角','#c62f2f']].forEach((q,i)=>{o+=tx([268,36+i*34],q[0],12,q[1])+tx([268,52+i*34],half(S[i]),14,q[1])});return o+ln([236,134],[300,134],'k',1)+tx([268,148],'合計',12)+tx([268,168],half(S[0]+S[1]+S[2]),17)},
i:s=>{const n=Math.round(clp(s.u)*TP.length);return[['分完的點數',n+'／'+TP.length],['目前面積',half(sumA(tsum(n)))]]},note:'看顏色塊：裡面的點分到 1 格，邊上半格，轉角四分之一或四分之三。全部加起來就是面積。'});
/* 沿邊走一圈，轉了幾度 */
const TU=[[0,0],[5,0],[6,3],[3,5],[0,3]],UM=L([20,170],30);
D.turn=dm('沿著邊走一圈，一共轉了幾度？',{v:'0 0 330 195',s:{u:0,k:0},ch:[['k',['走外圈','走洞的邊']]],loop:['u',0,6,.7],sl:[['u','走到哪裡',0,5,.25,v=>'第 '+Math.min(5,Math.floor(v)+1)+' 邊']],
d:s=>{const Q=s.k?[TU[0],TU[4],TU[3],TU[2],TU[1]]:TU,u=Math.min(5,s.u),k=Math.min(4,Math.floor(u)),f=clp((u-k)/.7),g=clp((u-k-.7)/.3),a=Q[k],b=nx(Q,k),dir=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0])/RD,ex=i=>{const d=(dir(Q[(i+1)%5],Q[(i+2)%5])-dir(Q[i],Q[(i+1)%5])+720)%360;return d>180?d-360:d};let T=0;for(let i=0;i<k;i++)T+=ex(i);T+=ex(k)*g;const h=dir(Q[0],Q[1])+T,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],q=UM(p);
let o=s.k?rc(5,8,215,180,'f','n')+pg(TU.map(UM),'#ffffff','b',2)+tx(UM([3,2]),'洞',14):pg(TU.map(UM),'f','b',2);o+=TU.map(v=>cr(UM(v),3.5,'k')).join('')+arw(q,V2(q,h,30),'r',3)+cr(q,5,'r');
const C=[272,88];o+=cr(C,40,'n','l',8)+(Math.abs(T)>.5?(T>0?arc(C,40,0,T,'o',8):arc(C,40,T,0,'p',8)):'')+arw(C,V2(C,T,34),'r',3)+tx([272,150],T<0?'往右累計轉了':'往左累計轉了',11,'m')+tx([272,170],Math.round(Math.abs(T))+'°',17,T<0?'p':'o');return o},
i:s=>[['走完的邊',Math.floor(Math.min(5,s.u))+' 條'],['繞完一圈',s.k?'往右轉滿 360°':'往左轉滿 360°']],note:'看轉盤：外圈一路往左轉一圈，洞的邊（圖形在外側）往右轉一圈。方向相反，所以外圈減 1，每個洞加 1。'});
/* 兩個直角三角形拼成長方形 */
D.twin=dm('兩個直角三角形拼成一個長方形',{v:'0 0 330 180',s:{m:6,n:4,u:0},loop:['u',0,1.6,.3],sl:[['m','寬 <i>m</i>',2,8,1],['n','高 <i>n</i>',2,5,1]],
d:s=>{const M=L([165-(s.m+1.6)*11,100+s.n*11],22),w=1-sm(clp(s.u)),o=[1.6*w,1*w],A=[[0,0],[s.m,0],[0,s.n]],B=[[s.m,s.n],[0,s.n],[s.m,0]].map(p=>[p[0]+o[0],p[1]+o[1]]);let h=pg(A.map(M),'f','b',2.2,'fill-opacity=".8"')+pg(B.map(M),'#f4c9a0','o',2.2,'fill-opacity=".6"');const g=gd(s.m,s.n);[A,B].forEach((P,j)=>lat(0,s.m,0,s.n).forEach(p=>{const q=[p[0]+(j?o[0]:0),p[1]+(j?o[1]:0)];if(inP(A,j?[s.m-p[0],s.n-p[1]]:p))h+=id(M(q),3.6);else if(onB(A,j?[s.m-p[0],s.n-p[1]]:p))h+=bd(M(q),3)}));if(s.u>=1)for(let k=1;k<g;k++){const q=M([s.m*k/g,s.n-s.n*k/g]);h+=rc(q[0]-4,q[1]-4,8,8,'k','n')}return h},
i:s=>{const g=gd(s.m,s.n),I=((s.m-1)*(s.n-1)-(g-1))/2;return[['每個三角形的內部點',I],['斜邊中間的點 d',g-1],['兩個內部點＋d',2*I+g-1]]},note:'看黑方塊：兩塊拼起來，斜邊中間的點只能算一次。所以長方形的結果減掉它，再對分就是三角形。'});
/* 走格點 */
const GW=[[6,4],[8,2],[5,3],[8,4],[6,3]];
D.hop=dm('用一樣的步伐走到終點',{v:'0 0 330 208',s:{u:0},loop:['u',0,5,.4],sl:[['u','換一條線段',.9,4.9,1,v=>'第 '+(Math.floor(v)+1)+' 條']],
d:s=>{const k=Math.min(4,Math.floor(s.u)),[a,b]=GW[k],g=gd(a,b),f=clp((s.u-k)*1.3)*g,i=Math.min(g-1,Math.floor(f)),w=f-i;let o=dots(GM,0,8,0,5,2.4)+ln(GM([0,0]),GM([a,b]),'b',2);for(let j=0;j<=Math.floor(f+1e-9);j++)o+=bd(GM([a*j/g,b*j/g]),4.6);const x=(i+w)/g,q=GM([a*x,b*x]);o+=cr([q[0],q[1]-Math.sin(Math.PI*(f>=g?1:w))*22],6,'o','k',1.2)+tx([Math.min(GM([a,b])[0],306),GM([a,b])[1]-15],`(${a},${b})`,11)+tx([25,197],'(0,0)',9);return o},
i:s=>{const k=Math.min(4,Math.floor(s.u)),[a,b]=GW[k],g=gd(a,b);return[['每一步',`右 ${a/g}、上 ${b/g}`],['步數＝gcd',g],['格點數',g+1]]},note:'看橘色球：每一步一樣長，都踩在格點上。最多分成 gcd 步，所以格點有 gcd＋1 個。'});
/* 兩塊靠攏 */
D.join=dm('把甲、乙推在一起',{v:'0 0 330 208',s:{u:0},play:['u',0,1,.45],
d:s=>{if(s.u>=1)return mg({k:0,j:1});const C=MG[0],o=1.2*(1-sm(s.u)),B=C.B.map(p=>[p[0]+o,p[1]]);let h=dots(MM,0,7,0,5,2.2)+pg(C.A.map(MM),'f','b',2.2,'fill-opacity=".7"')+pg(B.map(MM),'#f4c9a0','o',2.2,'fill-opacity=".6"')+tx(MM(mean(C.A)),'甲',13)+tx(MM(mean(B)),'乙',13);[1,2].forEach(k=>[0,o].forEach(d=>{const q=MM([4+d,k]);h+=rc(q[0]-4.5,q[1]-4.5,9,9,'k','n')}));return h},
i:s=>{const st=P=>{const A=ar(P),B=Bn(P);return[A-B/2+1,B,A]},C=MG[0];if(s.u>=1){const[I,B,A]=st(C.U);return[['合併後 I、B',`I＝${I}，B＝${B}`],['面積',half(A)]]}return[['甲 I、B、面積',st(C.A).join('、')],['乙 I、B、面積',st(C.B).join('、')]]},note:'看黑方塊：合併前兩塊各算一次邊界點，合併後變成一個內部點。面積剛好是兩塊相加。'});
/* 洞愈挖愈大 */
const HL=[[1,1],[2,1],[2,2],[2,3],[3,3],[3,4]],hw=(u,k=0)=>{const[w,h]=HL[Math.min(5,Math.floor(u))];return{k,w,h}};
D.holeRun=dm('洞愈挖愈大，公式差多少？',{v:'0 0 330 220',s:{u:0,k:0},ch:[['k',['1 個洞','2 個洞']]],loop:['u',0,6,.7],sl:[['u','左洞的大小',0,5,1,v=>{const q=hw(v);return q.w+'×'+q.h}]],d:s=>D.hole.cfg.d(hw(s.u,s.k)),
i:s=>{const{B,I,A}=hs(hw(s.u,s.k));return[['實際面積',A],['I＋B÷2−1',half(I+B/2-1)],['相差',half(A-(I+B/2-1))]]},note:'看「相差」那格：洞變大，面積和點數都在變，相差卻只跟洞的個數有關。所以要加上洞數 h。'});
/* 推歪平行四邊形 */
const SM2=L([105,175],36),shv=u=>.55*Math.sin(2*Math.PI*u);
D.shear=dm('沿著底邊方向推歪，面積變了嗎？',{v:'0 0 330 195',s:{u:0},loop:['u',0,1,.14],sl:[['u','推歪',0,1,.05,v=>n1(shv(v))]],
d:s=>{const t=shv(s.u),a=[3,1],v=[1+3*t,2+t];let o=dots(SM2,-1,6,0,4,1.8)+ln(SM2([-1.2,-.4]),SM2([5,5/3]),'m',1,DS)+ln(SM2([v[0]-1.5,v[1]-.5]),SM2([v[0]+4,v[1]+4/3]),'m',1,DS);const e=[3/Math.sqrt(10),1/Math.sqrt(10)],al=v[0]*e[0]+v[1]*e[1],be=5/Math.sqrt(10),nn=[-e[1],e[0]],L3=Math.sqrt(10),Q=(x,y)=>[x*e[0]+y*nn[0],x*e[1]+y*nn[1]];for(let i=0;i<8;i++){const x=al*(i+.5)/8,y0=be*i/8,y1=be*(i+1)/8;o+=pg([Q(x,y0),Q(x+L3,y0),Q(x+L3,y1),Q(x,y1)].map(SM2),i%2?'f':'#a9c1f5','b',.6)}return o+arw(SM2([0,0]),SM2(a),'b',3)+arw(SM2([0,0]),SM2(v),'r',3)+tx(SM2([3.35,.9]),'u',14,'b')+tx(SM2([v[0]-.3,v[1]+.2]),'v',14,'r')},
i:s=>{const t=shv(s.u);return[['v',`(${n1(1+3*t)}，${n1(2+t)})`],['ad−bc',n1(3*(2+t)-1*(1+3*t))]]},note:'看紙條：只是左右錯開，沒有增減。面積不變，下面的 ad−bc 也一直是 5。'});
/* v 繞一圈，行列式的正負 */
D.sign=dm('v 繞一圈，ad−bc 怎麼變？',{v:'0 0 330 180',s:{q:30},loop:['q',0,360,32],sl:[['q','u 到 v 的角度',0,360,5,v=>Math.round(v)+'°']],
d:s=>{const O=[82,95],k=18,a=[3,0],v=[2.4*Math.cos(s.q*RD),2.4*Math.sin(s.q*RD)],P=p=>[O[0]+p[0]*k-20,O[1]-p[1]*k],d=a[0]*v[1],neg=d<0;let o=pg([[0,0],a,[a[0]+v[0],v[1]],v].map(P),neg?'#f8d7d2':'f','n',0)+arw(P([0,0]),P(a),'b',3)+arw(P([0,0]),P(v),'r',3)+tx(P([3.35,0]),'u',13,'b')+tx(P([v[0]*1.25,v[1]*1.25]),'v',13,'r')+cr(P([0,0]),3,'k');
const X=q=>185+q/360*135,Y=d=>90-d/7.2*60;o+=ln([185,90],[322,90],'m',1)+ln([185,20],[185,162],'m',1)+pt(Array.from({length:73},(_,i)=>[X(i*5),Y(7.2*Math.sin(i*5*RD))]),'k',1.6)+cr([X(s.q),Y(d)],5,neg?'r':'b')+ln([X(s.q),90],[X(s.q),Y(d)],neg?'r':'b',2)+tx([214,14],'ad−bc',11)+tx([X(180),102],'180°',9,'m')+tx([312,102],'360°',9,'m');return o},
i:s=>{const d=7.2*Math.sin(s.q*RD);return[['ad−bc',n1(d)],['面積',n1(Math.abs(d))],['轉向',Math.abs(d)<.05?'共線':d>0?'逆時針（正）':'順時針（負）']]},note:'看曲線：v 在 u 的左手邊是正，轉到右手邊是負。大小就是面積。'});
/* 鞋帶：從原點掃過去 */
const term=(P,i)=>{const p=P[i],q=nx(P,i);return p[0]*q[1]-p[1]*q[0]};
D.sweep=dm('從原點拉一條線，沿著邊掃一圈',{v:'0 0 330 215',s:{u:0,k:0},ch:[['k',['四邊形','凹五邊形','三角形']]],loop:['u',0,6.4,.55],sl:[['u','掃到第幾條邊',0,5,.1,(v,s)=>n1(Math.min(SH[s.k].length,v))+' 條']],
d:s=>{const P=SH[s.k],n=P.length,u=Math.min(n,s.u),O=[0,0],M=L([28,196],31),done=u>=n;let o=dots(M,0,7,0,5,1.8)+pg(P.map(M),'f','b',2.2,'fill-opacity=".55"'),T=0;P.forEach((a,i)=>{const w=clp(u-i);if(w<=0)return;const b=nx(P,i),q=[a[0]+(b[0]-a[0])*w,a[1]+(b[1]-a[1])*w],v=a[0]*q[1]-a[1]*q[0];T+=v/2;const neg=v<0;if(!done)o+=pg([O,a,q].map(M),neg?'#e8736b':'#6f97ee','n',0,`fill-opacity="${w<1?.7:.28}"`);if(w<1)o+=ln(M(O),M(q),neg?'r':'b',2.4)});if(done)o+=pg(P.map(M),'#a9c1f5','b',2.6);o+=P.map(p=>cr(M(p),3.4,'k')).join('')+cr(M(O),3.4,'k')+tx([M(O)[0]-9,M(O)[1]+9],'O',11);
const k=Math.min(8.5,130/Math.max(14,ar(P)+2)),Y=v=>170-v*k;o+=ln([262,170],[322,170],'m',1)+rc(276,T>=0?Y(T):170,30,Math.abs(T)*k,T<0?'r':'b','n')+tx([291,T>=0?Y(T)-10:186],n1(T),13,T<0?'r':'b')+tx([291,207],'累加面積',11);return o},
i:s=>{const P=SH[s.k],n=P.length,u=Math.min(n,s.u),i=Math.floor(u);return[['目前這條邊',u>=n?'掃完了':term(P,i)<0?'負（要扣掉）':'正（要加上）'],['多邊形面積',u>=n?half(ar(P)):'掃完就知道']]},note:'看紅色和藍色：往回掃的是紅色，要扣掉。外面的部分加一次又扣一次，所以最後只剩多邊形。'});
/* 最接近正三角形 */
const BT=(()=>{const L2=[],s3=Math.sqrt(3)/2;let best=9;for(let n=2;n<=40;n++){let f=null;for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){if(!a&&!b)continue;const x=a/2-b*s3,y=a*s3+b/2;for(const c of[Math.floor(x),Math.ceil(x)])for(const d of[Math.floor(y),Math.ceil(y)]){const X=[0,a,c],Y=[0,b,d];if(Math.max(...X)-Math.min(...X)>n||Math.max(...Y)-Math.min(...Y)>n)continue;const S=[a*a+b*b,c*c+d*d,(a-c)**2+(b-d)**2],r=Math.sqrt(Math.max(...S)/Math.min(...S))-1;if(r<best-1e-12){best=r;f={n,P:[[0,0],[a,b],[c,d]],S,r}}}}if(f)L2.push(f)}return L2})();
const near=i=>{const q=BT[i],X=q.P.map(p=>p[0]),Y=q.P.map(p=>p[1]),x0=Math.min(...X),y0=Math.min(...Y),w=Math.max(...X)-x0,h=Math.max(...Y)-y0,N=Math.max(w,h),u=150/N,M=p=>[20+(p[0]-x0)*u+(N-w)*u/2,170-(p[1]-y0)*u];let o='';if(N<=16)for(const p of lat(0,N,0,N))o+=cr([20+p[0]*u,170-p[1]*u],1.8,'#8a97a8');else o+=rc(20,20,150,150,'n','l',1);o+=pg(q.P.map(M),'f','b',2.2,'fill-opacity=".7"')+q.P.map(p=>cr(M(p),3.5,'k')).join('');return o+tx([258,34],'釘板寬 '+q.n+' 格',12)+tx([258,66],'三邊長的平方',11,'m')+q.S.map((v,j)=>tx([258,86+j*18],String(v),14)).join('')+tx([258,150],'最長比最短多',11,'m')+tx([258,170],q.r<.001?'不到 0.1%':n1(q.r*100)+'%',15,'o')};
D.askReg=ask('釘板上拉得出正三角形嗎',{q:'釘板愈大，可以選的格點愈多。拉得出正三角形嗎？',o:['做得出','做不出','要很大的釘板'],a:1,ms:5000,v:'0 0 330 190',d:t=>t<=0?dots(L([20,170],37.5),0,4,0,4,2.6)+tx([258,95],'？',40,'m'):near(Math.min(BT.length-1,Math.floor(t*BT.length))),r:'釘板愈大，愈接近正三角形，可是三個平方永遠不會完全相等。理由是面積一邊是有理數，一邊是無理數。'});
/* 格距愈來愈小 */
const EC={},ec=k=>EC[k]??=D.est.cfg.d({k,p:1}),ev=k=>ar(snap(HS[k]))*HS[k]**2;
D.estRun=dm('格距愈來愈小，估計值怎麼變？',{v:'0 0 330 230',s:{u:0},loop:['u',0,5.6,.6],sl:[['u','格距',0,4,1,v=>HS[Math.min(4,Math.floor(v))]+' 公分']],d:s=>ec(Math.min(4,Math.floor(s.u))),
i:s=>{const v=ev(Math.min(4,Math.floor(s.u)));return[['估計面積',n1(v)+' 平方公分'],['電腦細算',n1(TRUE)+' 平方公分'],['相差',n1(Math.abs(v-TRUE)/TRUE*100)+'%']]},note:'看藍色折線：格距愈小，它愈貼著曲線，估計值通常愈接近細算值。'});
/* 引發：猜平行四邊形面積 */
D.gsPar=gs('平行四邊形多大',{q:'頂點是 $O$、$A(7,2)$、$B(9,7)$、$C(2,5)$。猜面積。',min:15,max:50,a:31,tol:2,v:'0 0 330 215',d:()=>inner(F.coord()),r:'這節課找出不必數格點的算法：$7\\times5-2\\times2=31$。'});
const V2=(o,a,r)=>[o[0]+r*Math.cos(a*RD),o[1]-r*Math.sin(a*RD)];
/* 照片疊圖：湖面鋪點格，岸線換成格點多邊形 */
const LK=[[165,66],[232,30],[376,36],[430,90],[500,140],[546,182],[514,190],[600,270],[668,345],[750,420],[830,498],[520,500],[470,462],[300,440],[232,375],[206,300],[192,215],[178,135]],LG=30,
LP=(()=>{let P=[];LK.forEach((a,i)=>{const b=nx(LK,i);for(let k=0;k<40;k++){const q=[Math.round((a[0]+(b[0]-a[0])*k/40)/LG),Math.round((a[1]+(b[1]-a[1])*k/40)/LG)];if(P.at(-1)+''!=q+'')P.push(q)}});if(P.at(-1)+''==P[0]+'')P.pop();for(let go=1;go;){go=0;for(let i=0;i<P.length&&P.length>3;i++){const a=P[(i+P.length-1)%P.length],b=P[i],c=nx(P,i);if(a+''==b+''||onS(a,b,c)||onS(a,c,b)||onS(b,c,a)){P.splice(i,1);go=1;break}}}return P})(),
LA=ar(LP),LB=Bn(LP),LI=LA-LB/2+1,LM=p=>[p[0]*LG,p[1]*LG],LD=lat(3,29,1,16);
D.phLake=pho('ph-2-7-lake','這片湖大約占幾格？',{o:(t,s)=>{if(t<=0)return'';let o='';const w=clp(t*2.5);LD.forEach(p=>{if(p[0]<=29*w)o+=cr(LM(p),3,'#fff','#15202b',1.5)});
 if(t>.4){const N=LP.map(LM);N.push(N[0]);o+=hl(hp(N,clp((t-.4)/.35)),'r',5)}
 if(t>=.8){LD.forEach(p=>{if(onB(LP,p))o+=cr(LM(p),5,'r','#fff',1.5);else if(inP(LP,p))o+=cr(LM(p),5,'#ffd23f','#15202b',1.5)});o+=rc(610,12,278,130,'#fff','n',0,'rx="14" fill-opacity=".93"')+ht([749,48],'內部 I＝'+LI,32,'k')+ht([749,88],'邊界 B＝'+LB,32,'r')+ht([749,128],'約 '+half(LA)+' 格',34,'b')}
 return o},note:'看紅色折線貼著岸邊：黃點在裡面，紅點在線上，代入皮克定理就得到格數。照片斜著拍，只能算照片上的格數。'});

});
