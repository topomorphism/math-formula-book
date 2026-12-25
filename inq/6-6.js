U('6-6',(D,F,H)=>{
/* 基本工具 */
const FL=[[1,0],[1,3],[3,2],[1,2]],I2=[[1,0],[0,1]],R90=[[0,-1],[1,0]],FX=[[1,0],[0,-1]],FD=[[0,1],[1,0]],S2=[[2,0],[0,1]],SH=[[1,1],[0,1]];
const ap=(M,p)=>[M[0][0]*p[0]+M[0][1]*p[1],M[1][0]*p[0]+M[1][1]*p[1]];
const mm=(B,A)=>[0,1].map(i=>[0,1].map(j=>B[i][0]*A[0][j]+B[i][1]*A[1][j]));
const Rt=t=>[[Math.cos(t*RD),-Math.sin(t*RD)],[Math.sin(t*RD),Math.cos(t*RD)]];
const Mr=t=>[[Math.cos(2*t*RD),Math.sin(2*t*RD)],[Math.sin(2*t*RD),-Math.cos(2*t*RD)]];
const nf=v=>{let r=Math.round(v*100)/100;if(Object.is(r,-0))r=0;return String(r).replace('-','−')};
const V='0 0 330 210';
/* 方格坐標：R 是半寬（格） */
const G=(R,o={})=>{const cx=o.cx??112,cy=o.cy??105,h=o.h??92,u=h/R,P=(x,y)=>[cx+x*u,cy-y*u],st=R>10?5:1;let s='';
 for(let k=-Math.floor(R/st)*st;k<=R;k+=st){s+=ln(P(k,-R),P(k,R),'l',.7)+ln(P(-R,k),P(R,k),'l',.7);if(k&&Math.abs(k)<R&&o.num!==0&&(R<=5||k%2==0||st>1))s+=tx([P(k,0)[0],cy+7],nf(k),6.5,'m')+tx([cx-4,P(0,k)[1]],nf(k),6.5,'m','end')}
 s+=arw(P(-R,0),P(R,0),'m',1)+arw(P(0,-R),P(0,R),'m',1)+tx([cx+h+6,cy],'x',9,'m')+tx([cx+8,cy-h-3],'y',9,'m');return{s,P,u,R,cx,cy}};
/* 裁切到方格範圍內 */
const cut=(a,b,R)=>{let t0=0,t1=1;const d=[b[0]-a[0],b[1]-a[1]];for(let i=0;i<2;i++)for(const sg of[-1,1]){const p=sg*d[i],q=R-sg*a[i];if(Math.abs(p)<1e-12){if(q<0)return null}else{const t=q/p;if(p<0)t0=Math.max(t0,t);else t1=Math.min(t1,t)}}return t0>t1?null:[[a[0]+d[0]*t0,a[1]+d[1]*t0],[a[0]+d[0]*t1,a[1]+d[1]*t1]]};
const clipP=(Q,R)=>{let P=Q;for(let i=0;i<2;i++)for(const sg of[-1,1]){const o=[];P.forEach((a,k)=>{const b=P[(k+1)%P.length],ia=sg*a[i]<=R,ib=sg*b[i]<=R;if(ia)o.push(a);if(ia!=ib){const t=(sg*R-a[i])/(b[i]-a[i]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});P=o;if(!P.length)break}return P};
const seg=(g,a,b,c,w,x='')=>{const s=cut(a,b,g.R);return s?ln(g.P(...s[0]),g.P(...s[1]),c,w,x):''};
const vec=(g,a,b,c,w=2.2)=>{const s=cut(a,b,g.R);if(!s||Math.hypot(b[0]-a[0],b[1]-a[1])<1e-9)return'';return arw(g.P(...s[0]),g.P(...s[1]),c,w)};
const poly=(g,Q,f,c,w,x='')=>{const q=clipP(Q,g.R);return q.length>2?pg(q.map(p=>g.P(...p)),f,c,w,x):''};
/* 小旗子：col 顏色、ghost 虛線 */
const flag=(g,M,col='o',o={})=>{const Q=FL.map(p=>ap(M,p)),x=o.dash?DS:'';let s=poly(g,[Q[1],Q[2],Q[3]],col=='m'?'#e3e8ee':col=='o'?'#f7d9ae':col=='p'?'#e0c4ea':'#d5dde5','n',0,'fill-opacity=".8"');for(let i=0;i<3;i++)s+=seg(g,Q[i],Q[i+1],col,o.w||2.4,x);s+=seg(g,Q[3],Q[1],col,o.w||2.4,x);
 if(o.lab)o.lab.forEach((t,i)=>{if(!t)return;const d=[[9,9],[-9,-3],[10,-2],[-9,3]][i],p=g.P(...Q[i]);if(Math.abs(Q[i][0])<=g.R&&Math.abs(Q[i][1])<=g.R){const e=o.off?o.off[i]:d;s+=tx([p[0]+e[0],p[1]+e[1]],t,9,col)}});return s};
/* 圖中的二階方陣：第一行藍、第二行綠 */
const mx=(x,y,M,t,c1='b',c2='g',w=34)=>{const q=(a,b)=>ln(a,b,'k',1.3),H=22,W=w+3;let s=q([x-W,y-H],[x-W,y+H])+q([x-W,y-H],[x-W+5,y-H])+q([x-W,y+H],[x-W+5,y+H])+q([x+W,y-H],[x+W,y+H])+q([x+W,y-H],[x+W-5,y-H])+q([x+W,y+H],[x+W-5,y+H]);[0,1].forEach(i=>[0,1].forEach(j=>s+=tx([x+(j?1:-1)*w/2,y+(i?10:-10)],nf(M[i][j]),12,j?c2:c1)));return s+(t?tx([x,y-H-11],t,9.5,'k'):'')};
const bases=(g,M)=>vec(g,[0,0],ap(M,[1,0]),'b',2.6)+vec(g,[0,0],ap(M,[0,1]),'g',2.6);
const autoR=(P,min=4)=>Math.max(min,Math.ceil(Math.max(...P.flat().map(Math.abs))-1e-6));
const LAB=['A','B','C','D'],LAB2=["A′","B′","C′","D′"];

/* 動畫用：從不動（u＝0）慢慢變成 M（u＝1） */
const lm=(M,u)=>[[1+(M[0][0]-1)*u,M[0][1]*u],[M[1][0]*u,1+(M[1][1]-1)*u]],c1=t=>Math.max(0,Math.min(1,t));
const lines=(g,M,c='#9db4e8',w=.9)=>{let h='';for(let k=-3;k<=3;k++)h+=seg(g,ap(M,[k,-3]),ap(M,[k,3]),c,w)+seg(g,ap(M,[-3,k]),ap(M,[3,k]),c,w);return h};
const dragB=(s,p)=>{const g=G(5),E=[g.P(s.a,s.c),g.P(s.b,s.d)],k=nearP(E,p,16);if(k<0)return null;return q=>{const f=v=>Math.max(-3,Math.min(3,Math.round(v*2)/2)),x=f((q[0]-g.cx)/g.u),y=f((g.cy-q[1])/g.u);if(k){s.b=x;s.d=y}else{s.a=x;s.c=y}}};
const setM=(a,b,c,d)=>s=>Object.assign(s,{a,b,c,d});
const Ms=s=>[[s.a,s.b],[s.c,s.d]];
/* 旗子與坐標 */
F.flag=()=>{const g=G(4);return svg(V,g.s+flag(g,I2,'k',{lab:LAB})+mx(270,70,[[1,1],[0,3]],'A、B 兩點排成直行','k','k')+tx([270,120],'A(1, 0)　B(1, 3)',9,'k','middle','n')+tx([270,138],'C(3, 2)　D(1, 2)',9,'k','middle','n'),'方格紙上的小旗子與四個頂點坐標')};
/* 矩陣乘向量 */
const VM=[[[2,1],[0,1]],[[1,-1],[1,1]],R90];
D.vec=dm('矩陣乘向量，一段一段走',{v:V,s:{t:0,m:0,x:2,y:1},loop:['t',0,1.5,.25],ch:[['m',['矩陣甲','矩陣乙','矩陣丙']]],sl:[['x','向量的 <i>x</i>',-3,3,1,nf],['y','向量的 <i>y</i>',-3,3,1,nf]],note:'看小人：先照 x 走藍箭頭，再照 y 走綠箭頭，停下來的地方就是答案。所以乘出來是 x 份第一行加 y 份第二行。',
 d:s=>{const M=VM[s.m],w=ap(M,[s.x,s.y]),a=[M[0][0]*s.x,M[1][0]*s.x],g=G(autoR([w,a,[s.x,s.y]],4)),L=[],nx=Math.abs(s.x),ny=Math.abs(s.y),n=nx+ny;for(let i=0;i<nx;i++)L.push([[M[0][0]*Math.sign(s.x),M[1][0]*Math.sign(s.x)],'b']);for(let i=0;i<ny;i++)L.push([[M[0][1]*Math.sign(s.y),M[1][1]*Math.sign(s.y)],'g']);let p=[0,0],h=g.s,k=c1(s.t)*n;L.forEach(([v,c],i)=>{const f=c1(k-i);if(f>0){const q=[p[0]+v[0]*f,p[1]+v[1]*f];h+=vec(g,p,q,c);p=q}});const P=g.P(...p);h+=seg(g,[0,0],[s.x,s.y],'m',1.6,DS)+cr(g.P(s.x,s.y),3.5,'m')+(k>=n?cr(g.P(...w),4.5,'o'):'')+PX.man(P[0],P[1],22,{c:'r'});return h+mx(270,55,M,'矩陣 M')+tx([270,104],`v＝(${nf(s.x)}, ${nf(s.y)})`,11,'m','middle','n')+tx([270,128],k>=n?`Mv＝(${nf(w[0])}, ${nf(w[1])})`:'Mv＝？',11,'o','middle','n')+tx([270,156],'藍：x 份第一行',8.5,'b')+tx([270,172],'綠：y 份第二行',8.5,'g')},
 i:s=>{const M=VM[s.m];return `第一列：$(${M[0][0]})\\times(${s.x})+(${M[0][1]})\\times(${s.y})=${ap(M,[s.x,s.y])[0]}$\n第二列：$(${M[1][0]})\\times(${s.x})+(${M[1][1]})\\times(${s.y})=${ap(M,[s.x,s.y])[1]}$`}});
F.vec=dfig(D.vec,{m:0,x:1,y:3,t:1});
/* 整張方格紙一起變 */
const isR=s=>s.a===0&&s.b===-1&&s.c===1&&s.d===0;
D.grid=dm('整張方格紙一起變形',{v:V,s:{t:0,a:1.5,b:-.5,c:.5,d:1},loop:['t',0,1.6,.3],drag:(s,p)=>{const q=dragB(s,p);if(q)s.t=1.3;return q},
 b:[['拉斜',setM(1.5,-.5,.5,1)],['轉 90°',setM(0,-1,1,0)],['推移',setM(1,1,0,1)],['壓扁',setM(1,.5,.5,.25)]],
 d:s=>{const M=Ms(s),u=c1(s.t),N=isR(s)?Rt(90*u):lm(M,u),g=G(5),e1=ap(N,[1,0]),e2=ap(N,[0,1]);let h=g.s+poly(g,[[0,0],e1,ap(N,[1,1]),e2],'#dfe8fb','n',0)+lines(g,N),p=[0,0];[e1,e1,e1,e2,e2].forEach((v,i)=>{const q=[p[0]+v[0],p[1]+v[1]];h+=vec(g,p,q,i<3?'b':'g',2.4);p=q});h+=flag(g,N,'o',{w:1.6})+cr(g.P(...p),4.5,'r')+cr(g.P(...e1),3.5,'b')+cr(g.P(...e2),3.5,'g');return h+mx(270,55,M,'矩陣 M')+tx([270,106],'紅點＝旗尖 C',9,'r')+tx([270,124],'3 步藍＋2 步綠',9.5,'k')+tx([270,148],`現在在 (${nf(p[0])}, ${nf(p[1])})`,9.5,'r')},
 i:s=>'格子怎麼歪，走法都一樣：$3$ 步藍箭頭，再 $2$ 步綠箭頭。',note:'看紅點的走法：格子拉斜了，仍是 3 步藍、2 步綠。所以知道兩個箭頭就知道每一點。可拖藍點或綠點。'});
F.grid=dfig(D.grid,{t:1});
/* 猜：旗尖轉 90 度 */
D.askC=ask('旗尖轉 90 度會到哪裡？',{q:'旗子繞原點逆時針轉 $90^\\circ$，旗尖 $C(3,2)$ 會到哪裡？',o:['(−3, 2)','(−2, 3)','(2, −3)','(−3, −2)'],a:1,ms:2400,v:V,d:t=>{const g=G(4,{cx:165,cy:105}),N=Rt(90*t),C=ap(N,[3,2]),th=Math.atan2(2,3)/RD;let h=g.s+flag(g,I2,'m',{w:1.8,lab:t>0?['','','C']:null});if(t>0)h+=arc(g.P(0,0),g.u*Math.sqrt(13),th,th+90*t,'r',1.4,DS)+flag(g,N,'o')+bases(g,N)+cr(g.P(...C),5,'r');else h+=flag(g,I2,'k')+bases(g,I2)+cr(g.P(3,2),5,'r')+tx([g.P(3,2)[0]+24,g.P(3,2)[1]],'C(3, 2)',9.5,'r');if(t==1)h+=tx([g.P(-2,3)[0]-30,g.P(-2,3)[1]],'(−2, 3)',10,'r');return h},r:'原本向右 $3$、向上 $2$。整張紙轉 $90^\\circ$ 後，變成向上 $3$、向左 $2$，所以是 $(-2,3)$。'});
/* 拖動兩個基底向量 */
F.basis=dfig(D.basis,{a:1,b:-1,c:.5,d:1});
/* 旋轉 */
D.rot=dm('繞原點逆時針旋轉',{v:V,s:{t:0},sl:[['t','旋轉角 <i>θ</i>',0,360,5,v=>Math.round(v)+'°']],play:['t',0,360,60],
 d:s=>{const M=Rt(s.t),g=G(4);return g.s+flag(g,I2,'m',{dash:1,w:1.6})+flag(g,M,'o')+bases(g,M)+(s.t>0?arc(g.P(0,0),g.u*1.5,0,s.t,'r',1.4):'')+mx(270,60,M,'旋轉矩陣')+tx([270,112],`θ＝${Math.round(s.t)}°`,12,'r','middle','n')+tx([270,140],`C(3, 2) 到`,10,'o')+tx([270,157],`(${nf(ap(M,[3,2])[0])}, ${nf(ap(M,[3,2])[1])})`,11,'o','middle','n')},
 i:s=>{const t=Math.round(s.t);return[['cos θ',nf(Math.cos(t*RD))],['sin θ',nf(Math.sin(t*RD))]]},note:'看兩個箭頭尖端：它們一直在半徑 1 的圓上，坐標就是 cos 和 sin，填進兩行就是旋轉矩陣。可直接拖著轉。'});
F.rot=dfig(D.rot,{t:120});
/* 旋轉的推導圖 */
F.rotp=()=>{const g=G(1.35,{cx:165,cy:110,num:0}),t=35,c=Math.cos(t*RD),s=Math.sin(t*RD),O=g.P(0,0);return svg(V,g.s+cr(O,g.u,'n','m',1,DS)+vec(g,[0,0],[1,0],'b',1.6)+vec(g,[0,0],[0,1],'g',1.6)+vec(g,[0,0],[c,s],'b',2.8)+vec(g,[0,0],[-s,c],'g',2.8)+arc(O,26,0,t,'r',1.5)+arc(O,34,90,90+t,'r',1.5)+tx([O[0]+35,O[1]-10],'θ',11,'r')+tx([O[0]-13,O[1]-42],'θ',11,'r')+tx([g.P(c,s)[0]+40,g.P(c,s)[1]-6],'(cos θ, sin θ)',10,'b')+tx([g.P(-s,c)[0]-42,g.P(-s,c)[1]-4],'(−sin θ, cos θ)',10,'g')+tx([g.P(1,0)[0],g.cy+11],'(1, 0)',9,'m','middle','n')+tx([g.P(0,1)[0]+20,g.P(0,1)[1]-2],'(0, 1)',9,'m','middle','n'),'兩個基底向量旋轉 θ 後的坐標')};
/* 鏡射 */
const mline=(g,t,c='r',w=1.6)=>{const d=[Math.cos(t*RD)*20,Math.sin(t*RD)*20];return seg(g,[-d[0],-d[1]],d,c,w,DS)};
D.ref=dm('沿著鏡射線把旗子翻過去',{v:V,s:{t:30,u:0},loop:['u',0,1.6,.35],sl:[['t','鏡射線的角度 <i>θ</i>',0,175,5,v=>v+'°']],
 d:s=>{const M=Mr(s.t),u=c1(s.u),N=lm(M,u),g=G(4);let h=g.s+mline(g,s.t)+flag(g,I2,'m',{w:1.8,dash:1})+flag(g,N,'o')+bases(g,N);if(u==1){if(s.t>0)h+=arc(g.P(0,0),g.u*.65,0,2*s.t>180?2*s.t-360:2*s.t,'b',1.4)}return h+mx(270,60,M,'鏡射矩陣')+tx([270,112],`θ＝${s.t}°`,12,'r','middle','n')+tx([270,134],u==1?`藍箭頭在 ${2*s.t}°`:'翻面中',10,'b')+tx([270,158],'紅虛線：鏡射線',8.5,'r')+tx([270,174],'橘色：翻過去的旗子',8.5,'o')},
 i:s=>[['cos 2θ',nf(Math.cos(2*s.t*RD))],['sin 2θ',nf(Math.sin(2*s.t*RD))]],note:'看藍箭頭和鏡子的夾角：翻過去後在另一側，夾角相同，所以一共轉了 2θ。翻到一半時旗子立起來，看起來變窄。'});
F.ref=dfig(D.ref,{t:30,u:1});
F.refp=()=>{const g=G(1.35,{cx:165,cy:110,num:0}),t=30,O=g.P(0,0),a=[Math.cos(60*RD),Math.sin(60*RD)],b=[Math.cos(-30*RD),Math.sin(-30*RD)];return svg(V,g.s+cr(O,g.u,'n','m',1,DS)+mline(g,t)+vec(g,[0,0],[1,0],'b',1.6)+vec(g,[0,0],[0,1],'g',1.6)+vec(g,[0,0],a,'b',2.8)+vec(g,[0,0],b,'g',2.8)+arc(O,27,0,t,'r',1.5)+tx([O[0]+37,O[1]-9],'θ',10,'r')+tx([g.P(...a)[0]+36,g.P(...a)[1]-6],'角度 2θ',10,'b')+tx([g.P(...b)[0]+36,g.P(...b)[1]+8],'角度 2θ−90°',10,'g')+tx([g.P(1,0)[0]+16,g.cy+11],'(1, 0)',9,'m','middle','n')+tx([g.P(0,1)[0]-22,g.P(0,1)[1]-2],'(0, 1)',9,'m','middle','n')+tx([g.P(1,.577)[0]+30,g.P(1,.577)[1]+5],'鏡射線',9,'r'),'基底向量對鏡射線鏡射後的方向')};
/* 伸縮與推移 */
D.str=dm('伸縮與推移',{v:V,s:{p:4,q:2,k:0},sl:[['p','x 方向倍率',-4,4,1,v=>nf(v/2)],['q','y 方向倍率',-4,4,1,v=>nf(v/2)],['k','推移量 <i>k</i>',-4,4,1,v=>nf(v/2)]],
 b:[['只伸縮',s=>{s.p=4;s.q=2;s.k=0}],['只推移',s=>{s.p=2;s.q=2;s.k=2}],['還原',s=>{s.p=2;s.q=2;s.k=0},'pri']],
 d:s=>{const M=[[s.p/2,s.k/2],[0,s.q/2]],g=G(autoR(FL.map(x=>ap(M,x)),5));return g.s+flag(g,I2,'m',{dash:1,w:1.6})+flag(g,M,'o')+bases(g,M)+mx(270,60,M,'矩陣')+tx([270,120],'虛線：原來的旗子',8.5,'m')+tx([270,138],'橘色：變換後',8.5,'o')},
 i:s=>s.k==0?'推移量是 $0$：只有伸縮。':s.p==2&&s.q==2?'兩個倍率都是 $1$：只有推移。高度不變，愈高的點移得愈多。':'伸縮和推移同時作用。'});
F.strf=['(1) 伸縮：x 方向 2 倍',()=>{const g=G(6,{cx:100,cy:100,h:88});return svg('0 0 200 195',g.s+flag(g,I2,'m',{dash:1,w:1.6})+flag(g,S2,'o'),'旗子沿 x 方向放大成兩倍')}];
F.shef=['(2) 推移：[1 1；0 1]',()=>{const g=G(6,{cx:100,cy:100,h:88});return svg('0 0 200 195',g.s+flag(g,I2,'m',{dash:1,w:1.6})+flag(g,SH,'o'),'旗子沿 x 方向推移')}];
/* 一疊牌推歪 */
D.deck=dm('把一疊牌推歪，面積變了嗎？',{v:'0 0 330 175',s:{t:0,k:2,m:0},loop:['t',0,1.5,.3],ch:[['m',['6 張牌','12 張牌','很薄的 60 張']]],sl:[['k','推多斜',0,4,1,v=>['不推','一點','中','很斜','最斜'][v]]],
 d:s=>{const n=[6,12,60][s.m],u=28,k=s.k/2*c1(s.t),P=(x,y)=>[28+x*u,148-y*u],H=3;let h=ln(P(-.5,0),P(10.3,0),'m',1);for(let i=0;i<n;i++){const y=H*i/n,o=k*(y+H/n/2),a=P(o,y+H/n);h+=rc(a[0],a[1],4*u,H/n*u,i%2?'#f7d9ae':'#fbe9cd','o',n>20?.4:.9)}h+=pg([P(0,0),P(4,0),P(4+k*H,H),P(k*H,H)],'n','b',1.5,DS)+ln(P(-.25,0),P(-.25,H),'r',1.4)+tx([P(-.25,1.5)[0]-9,P(0,1.5)[1]],'3',11,'r')+tx([P(2,0)[0],P(0,0)[1]+12],'底 4',10,'r');return h+tx([165,18],'高 3、底 4，面積一直是 12',11,'k')},
 i:s=>[['每張牌滑動','只往旁邊'],['面積','4×3＝12']],note:'看每一張牌：只往旁邊滑，長度和高度都沒變，所以推移不改變面積。牌愈薄，邊愈像斜線。'});
F.deck=dfig(D.deck,{t:1,m:1});
/* 從圖猜矩陣 */
const MQ=[[1,-1],[1,1]];
F.guess=()=>{const g=G(6);return svg(V,g.s+flag(g,I2,'m',{lab:['A','B','C','D'],off:[[9,9],[-9,-3],[10,-2],[9,7]]})+flag(g,MQ,'o',{lab:LAB2,off:[[10,-4],[-10,0],[2,-9],[-11,2]]})+tx([270,55],'灰色是原來的旗子',8.5,'m')+tx([270,73],'橘色是變換後',8.5,'o')+tx([270,112],'A′(1, 1)',11,'o','middle','n')+tx([270,132],'D′(−1, 3)',11,'o','middle','n')+tx([270,162],'矩陣是什麼？',10,'k'),'原來的旗子與變換後的旗子')};
/* 線性性質與平移 */
const LF=[p=>ap(R90,p),p=>ap(SH,p),p=>[p[0]+2,p[1]+1]];
D.lin=dm('先相加再變換，和先變換再相加',{v:V,s:{f:0,t:0},loop:['t',0,1.6,.4],ch:[['f',['旋轉 90°','推移','平移 (2, 1)']]],
 d:s=>{const f=LF[s.f],u=[1,1],v=[2,0],w=[3,1],a=f(u),b=f(v),c=f(w),e=[a[0]+b[0],a[1]+b[1]],g=G(7);const q=(p,t,col,dx,dy)=>tx([g.P(...p)[0]+dx,g.P(...p)[1]+dy],t,8.5,col);return g.s+seg(g,a,e,'m',1,DS)+seg(g,b,e,'m',1,DS)+vec(g,[0,0],a,'b',2)+vec(g,[0,0],b,'g',2)+vec(g,[a[0]*c1(s.t),a[1]*c1(s.t)],[b[0]+a[0]*c1(s.t),b[1]+a[1]*c1(s.t)],'g',1.6)+cr(g.P(...c),5,'o')+cr(g.P(...e),7,'n','p',2)+cr(g.P(0,0),2.5,'k')+tx([270,40],'u＝(1, 1)',10,'k','middle','n')+tx([270,56],'v＝(2, 0)',10,'k','middle','n')+tx([270,84],`f(u)＝(${a.map(nf)})`,10,'b','middle','n')+tx([270,100],`f(v)＝(${b.map(nf)})`,10,'g','middle','n')+tx([270,130],'橘點 f(u+v)',9.5,'o')+tx([270,145],`(${c.map(nf)})`,10,'o','middle','n')+tx([270,166],'紫圈 f(u)+f(v)',9.5,'p')+tx([270,181],`(${e.map(nf)})`,10,'p','middle','n')},
 i:s=>s.f<2?'橘點和紫圈重合，$f(u+v)=f(u)+f(v)$。':'橘點和紫圈分開了，所以平移不是線性變換。',note:'看綠箭頭滑到藍箭頭尖端：接起來的終點是 f(u)+f(v)。旋轉、推移時正好等於 f(u+v)，平移時差一段。'});
F.lin=dfig(D.lin,{f:2,t:1});
/* 合成 */
const CM=[R90,FX,FD,S2,SH],CN=['轉 90°','x 軸鏡射','y＝x 鏡射','x 放大 2 倍','x 推移'];
const act=(i,u)=>i==0?Rt(90*u):lm(CM[i],u);
D.comp=dm('先做一個，再做一個',{v:V,s:{a:0,b:1,t:2},play:['t',0,2,.6],ch:[['a',CN.map(n=>'先 '+n)],['b',CN.map(n=>'再 '+n)]],b:[['交換順序',s=>{[s.a,s.b]=[s.b,s.a];s.t=2}]],ed:s=>{s.t=2},
 d:s=>{const A=CM[s.a],B=CM[s.b],C=mm(B,A),Q=[A,C].flatMap(M=>FL.map(p=>ap(M,p))),g=G(autoR(Q,4)),two=s.t>1,N=two?mm(act(s.b,s.t-1),A):act(s.a,s.t);let h=g.s+flag(g,I2,'m',{w:1.6,dash:1});if(two)h+=flag(g,A,'o',{w:1.8});h+=flag(g,N,two?'p':'o');return h+(s.t>=2?mx(270,48,C,'合起來的矩陣','p','p'):tx([270,48],two?'第二步進行中':'第一步進行中',10,'k'))+tx([270,92],'先 '+CN[s.a],9.5,'o')+tx([270,110],'再 '+CN[s.b],9.5,'p')+tx([270,140],'虛線：原圖',8.5,'m')+tx([270,156],'橘：做完第一步',8.5,'o')+tx([270,172],'紫：做完兩步',8.5,'p')},
 i:s=>{const A=CM[s.a],B=CM[s.b],x=JSON.stringify(mm(B,A))==JSON.stringify(mm(A,B));return x?'這一組交換順序，結果相同。':'這一組交換順序，結果不一樣。'},note:'看橘旗和紫旗：第二步是接在第一步的結果上做，所以合起來的矩陣是後做的乘上先做的。'});
F.comp=dfig(D.comp,{a:0,b:1});
/* 兩種順序同時做 */
const duo=(t,tag)=>{const k=Math.max(0,Math.min(2,t));return[0,1].map(j=>{const g=G(4,{cx:j?248:82,cy:100,h:68,num:0}),f=j?[FX,R90]:[R90,FX],st=(i,u)=>f[i]===R90?Rt(90*u):lm(f[i],u),A=st(0,1),N=k<=1?st(0,k):mm(st(1,k-1),A);return g.s+flag(g,I2,'m',{w:1.3,dash:1})+flag(g,N,j?'o':'p')+cr(g.P(...ap(N,[3,2])),3.5,'r')+tx([g.cx,13],j?'B：先翻，再轉':'A：先轉，再翻',10,j?'o':'p')+(k>=2&&tag?tx([g.cx,190],'C 在 '+(j?'(2, 3)':'(−2, −3)'),10,'r'):'')}).join('')+ln([165,30],[165,180],'l',1)};
D.order=dm('同樣兩步，順序不同',{v:'0 0 330 200',s:{t:0},loop:['t',0,2.8,.5],d:s=>duo(s.t,1),i:s=>[['現在',s.t<=0?'出發':s.t<1?'第一步':s.t<2?'第二步':'做完了']],note:'看兩邊的紅點：同樣兩步、順序不同，停在不同位置，所以 AB 和 BA 一般不相等。'});
F.order=dfig(D.order,{t:2});
D.askOrder=ask('先轉再翻、先翻再轉，一樣嗎？',{q:'A：先轉 $90^\\circ$，再對 $x$ 軸鏡射。B：順序對調。結果呢？',o:['完全一樣','形狀不同','位置不同'],a:2,ms:4000,v:'0 0 330 200',d:t=>duo(t*2,t==1),r:'形狀和大小一樣，位置不同。旗尖 $C$ 一個在 $(-2,-3)$，一個在 $(2,3)$。'});
const two=(A,B,t)=>()=>{const g=G(4,{cx:100,cy:100,h:88});return svg('0 0 200 195',g.s+flag(g,I2,'m',{w:1.4,dash:1})+flag(g,A,'o',{w:1.6})+flag(g,mm(B,A),'p'),t)};
F.ab=['(1) 先轉 90°，再對 x 軸鏡射',two(R90,FX,'先旋轉再鏡射')];
F.ba=['(2) 先對 x 軸鏡射，再轉 90°',two(FX,R90,'先鏡射再旋轉')];
/* 兩次鏡射 */
D.two=dm('連續兩次鏡射',{v:V,s:{p:20,q:65,u:2},play:['u',0,2,.55],sl:[['p','第一條線 <i>α</i>',0,175,5,v=>v+'°'],['q','第二條線 <i>β</i>',0,175,5,v=>v+'°']],ed:s=>{s.u=2},
 d:s=>{const A=Mr(s.p),B=Mr(s.q),C=mm(B,A),g=G(4),two=s.u>1,N=two?mm(lm(B,s.u-1),A):lm(A,s.u);let h=g.s+mline(g,s.p,'b',1.3)+mline(g,s.q,'g',1.3)+flag(g,I2,'m',{w:1.8});if(two)h+=flag(g,A,'o',{w:1.8,dash:1});h+=flag(g,N,two?'p':'o');return h+(s.u>=2?mx(270,48,C,'合起來的矩陣','p','p'):tx([270,48],two?'第二次鏡射':'第一次鏡射',10,'k'))+tx([270,94],'藍線：第一次',9,'b')+tx([270,110],'綠線：第二次',9,'g')+tx([270,138],'灰：原圖',8.5,'m')+tx([270,154],'橘：鏡射一次',8.5,'o')+tx([270,170],'紫：鏡射兩次',8.5,'p')},
 i:s=>{const d=((2*(s.q-s.p))%360+360)%360;return[['兩線夾角 β−α',(s.q-s.p)+'°'],['合起來是逆時針轉',d+'°']]},note:'按「播放」看旗子翻兩次。'});
F.two=dfig(D.two,{p:20,q:65});
D.spin=dm('兩面鏡子一起轉，結果會動嗎？',{v:V,s:{a:0,d:45},loop:['a',0,180,22],sl:[['d','兩線夾角',15,75,15,v=>v+'°']],
 d:s=>{const A=Mr(s.a),C=Rt(2*s.d),g=G(4);return g.s+mline(g,s.a,'b',1.4)+mline(g,s.a+s.d,'g',1.4)+flag(g,I2,'m',{w:1.6})+flag(g,A,'o',{w:1.8,dash:1})+flag(g,C,'p')+tx([270,40],'藍線：第一次',9,'b')+tx([270,56],'綠線：第二次',9,'g')+tx([270,84],'橘虛線：翻一次',9,'o')+tx([270,100],'一直在跑',9,'o')+tx([270,128],'紫：翻兩次',9,'p')+tx([270,144],'停在原處',9,'p')},
 i:s=>[['兩線夾角',s.d+'°'],['翻兩次等於逆時針轉',2*s.d+'°']],note:'看紫旗：兩面鏡子一起轉，橘旗跟著跑，紫旗不動。結果只和兩線夾角有關。'});
F.spin=dfig(D.spin,{a:20});
/* n 次方 */
const PM=[Rt(30),R90,Mr(45),[[1,.5],[0,1]],[[1.2,0],[0,1.2]]];
const pw=(M,n)=>{let C=I2;for(let i=0;i<n;i++)C=mm(M,C);return C};
D.pow=dm('同一個變換重複做 n 次',{v:V,s:{m:0,n:4},ch:[['m',['轉 30°','轉 90°','鏡射','推移 0.5','放大 1.2 倍']]],sl:[['n','次數 <i>n</i>',0,12,1,v=>Math.floor(v+1e-9)+' 次']],play:['n',0,12,2],
 d:s=>{const n=Math.floor(s.n),M=PM[s.m],C=pw(M,n),Q=[];for(let i=0;i<=n;i++)FL.forEach(p=>Q.push(ap(pw(M,i),p)));const g=G(autoR(Q,4));let h=g.s;for(let i=0;i<n;i++)h+=flag(g,pw(M,i),'#b8c2cc',{w:1});return h+flag(g,C,'o')+mx(270,60,C,'M 的 '+n+' 次方','b','g')+tx([270,120],'橘：做完 '+n+' 次',9,'o')+tx([270,138],'灰：中間的過程',8.5,'m')},
 i:s=>['轉 $12$ 次剛好 $360^\\circ$，回到原位。','轉 $4$ 次回到原位。','鏡射 $2$ 次回到原位。','右上角的數字每次加 $0.5$，愈推愈斜。','每次邊長變 $1.2$ 倍，愈來愈大。'][s.m],note:'看灰色足跡：每做一次就在前一次的結果上再動一次，做 n 次旋轉就是角度加 n 遍。'});
F.pow=dfig(D.pow,{m:0,n:5});
/* 行列式 */
D.det=dm('面積放大幾倍',{v:V,s:{a:2,b:1,c:0,d:1.5},drag:dragB,
 b:[['面積不變',setM(1,1,0,1)],['翻面',setM(0,1,1,0)],['壓扁',setM(2,1,1,.5)],['還原',setM(1,0,0,1),'pri']],
 d:s=>{const M=Ms(s),g=G(5),q=[[0,0],[s.a,s.c],[s.a+s.b,s.c+s.d],[s.b,s.d]],k=s.a*s.d-s.b*s.c;return g.s+poly(g,[[0,0],[1,0],[1,1],[0,1]],'n','m',1.4,DS)+poly(g,q,k<0?'#f7d9ae':'#c9d9fb','k',1.2,'fill-opacity=".75"')+bases(g,M)+cr(g.P(s.a,s.c),5,'b')+cr(g.P(s.b,s.d),5,'g')+mx(270,55,M,'矩陣')+tx([270,102],'ad−bc＝'+nf(k),12,'k','middle','n')+tx([270,126],'面積 '+nf(Math.abs(k))+' 倍',11,'k')+tx([270,148],Math.abs(k)<1e-9?'壓成線段或點':k<0?'翻面了（橘色）':'沒有翻面（藍色）',9.5,k<0?'o':'b')},
 i:s=>`$ad-bc=(${s.a})\\times(${s.d})-(${s.b})\\times(${s.c})=${Math.round((s.a*s.d-s.b*s.c)*100)/100}$\n虛線的正方形面積是 $1$，塗色的平行四邊形是它的像。`});
F.det=dfig(D.det,{a:2,b:1,c:0,d:1.5});
/* 推兩次變長方形 */
const CUTS=[[3,1,1,2],[2,1,1,3],[4,2,1,3]];
D.cut=dm('平行四邊形推成長方形',{v:'0 0 330 200',s:{t:0,m:0},loop:['t',0,2.8,.45],ch:[['m',['例一','例二','例三']]],ed:s=>{s.t=0},
 d:s=>{const u=33,P=p=>[40+p[0]*u,182-p[1]*u],[a,b,c,d]=CUTS[s.m],k1=c1(s.t),k2=c1(s.t-1.2),h2=d-b*c/a,U=[a,c*(1-k2)],W=[b*(1-k1),d-b*c/a*k1],Q=[[0,0],U,[U[0]+W[0],U[1]+W[1]],W];let h='';for(let i=0;i<=6;i++)h+=ln(P([i,0]),P([i,5]),'l',.6);for(let i=0;i<=5;i++)h+=ln(P([0,i]),P([6,i]),'l',.6);h+=pg([[0,0],[a,c],[a+b,c+d],[b,d]].map(P),'n','m',1,DS);
 if(s.t>0&&s.t<1.2)h+=ln(P([b-b*1.15,d-c*b/a*1.15]),P([b+a*1.05,d+c*1.05]),'r',1,DS);if(s.t>=1.2&&s.t<2.2)h+=ln(P([a,-.1]),P([a,c+h2+.3]),'r',1,DS);h+=pg(Q.map(P),'#c9d9fb','b',2,'fill-opacity=".8"')+arw(P([0,0]),P(U),'b',2.6)+arw(P([0,0]),P(W),'g',2.6);
 return h+tx([290,30],`(a, c)＝(${a}, ${c})`,9.5,'b')+tx([290,48],`(b, d)＝(${b}, ${d})`,9.5,'g')+tx([290,82],s.t<=0?'原來的圖形':s.t<1.2?'推第一次':s.t<2?'推第二次':'變成長方形',10,'k')+(s.t>=2?tx([290,108],'寬 '+a,10,'b')+tx([290,126],'高 '+nf(h2),10,'g')+tx([290,150],'面積 '+(a*d-b*c),12,'r'):'')},
 i:s=>{const[a,b,c,d]=CUTS[s.m];return`寬 $a=${a}$，高 $d-\\dfrac{bc}{a}=${d}-\\dfrac{${b*c}}{${a}}$，相乘是 $ad-bc=${a*d-b*c}$。`},note:'看紅虛線：頂點沿著和底邊平行的線滑動，高不變，面積不變。推成長方形後，寬乘高就是 ad−bc。'});
F.cut=dfig(D.cut,{t:2.5});
F.detp=()=>{const u=36,O=[80,180],P=(x,y)=>[O[0]+x*u,O[1]-y*u],R=(x,y,w,h,f)=>pg([P(x,y),P(x+w,y),P(x+w,y+h),P(x,y+h)],f,'m',.8);const a=3,b=1,c=1,d=2;
 return svg(V,R(0,0,a+b,c+d,'n')+pg([P(0,0),P(a,0),P(a,c)],'#f6e3c5','m',.8)+pg([P(b,d+c),P(a+b,c+d),P(b,d)],'#f6e3c5','m',.8)+pg([P(0,0),P(b,d),P(0,d)],'#d3ecd9','m',.8)+pg([P(a,c),P(a+b,c),P(a+b,c+d)],'#d3ecd9','m',.8)+R(a,0,b,c,'#e3e8ee')+R(0,d,b,c,'#e3e8ee')+pg([P(0,0),P(a,c),P(a+b,c+d),P(b,d)],'#c9d9fb','b',2)+cr(P(a,c),3.5,'b')+cr(P(b,d),3.5,'g')+tx([P(a,c)[0]+25,P(a,c)[1]-2],'(a, c)',10,'b')+tx([P(b,d)[0]-22,P(b,d)[1]-2],'(b, d)',10,'g')+tx([P(a/2,0)[0],O[1]+11],'a',11)+tx([P(a+b/2,0)[0],O[1]+11],'b',11)+tx([O[0]-10,P(0,d/2)[1]],'d',11)+tx([O[0]-10,P(0,d+c/2)[1]],'c',11)+tx([P(2,1.5)[0],P(2,1.5)[1]],'面積？',11,'b'),'大長方形扣掉周圍六塊，剩下平行四邊形')};
/* 反方陣 */
const MI=[[2,1],[1,1]],MIv=[[1,-1],[-1,2]];
F.inv=()=>{const g=G(8,{cx:112,cy:105});return svg(V,g.s+flag(g,I2,'m',{w:2})+flag(g,MI,'o')+vec(g,ap(MI,[3,2]),[3.25,2.15],'p',1.4)+mx(270,45,MI,'M：灰到橘','o','o')+mx(270,125,MIv,'反方陣：橘回灰','p','p')+tx([270,175],'紫箭頭：C′ 回到 C',8.5,'p'),'矩陣把旗子搬走，反方陣把它搬回來')};
/* 壓扁以後兩點疊在一起 */
const SQ=[[[2,1],[1,.5]],[[2,1],[1,1]]];
D.squash=dm('兩個不同的點，搬完會不會疊在一起？',{v:V,s:{t:0,m:0},loop:['t',0,1.7,.3],ch:[['m',['行列式是 0','行列式不是 0']]],
 d:s=>{const M=SQ[s.m],u=c1(s.t),N=lm(M,u),g=G(5),P=ap(N,[1,0]),Q=ap(N,[0,2]),same=s.m==0&&u==1;let h=g.s+lines(g,N)+flag(g,N,'o',{w:1.8})+cr(g.P(...P),6,'r')+cr(g.P(...Q),6,'n','p',2.6)+tx([g.P(...P)[0]+10,g.P(...P)[1]+10],'P',11,'r')+tx([g.P(...Q)[0]-10,g.P(...Q)[1]-9],'Q',11,'p');return h+mx(270,55,M,'矩陣')+tx([270,104],'P 原本在 (1, 0)',9.5,'r')+tx([270,121],'Q 原本在 (0, 2)',9.5,'p')+(u==1?tx([270,150],same?'都到了 (2, 1)':'P 到 (2, 1)',10,'k')+(same?tx([270,168],'分不出誰是誰',10,'k'):tx([270,168],'Q 到 (2, 2)',10,'k')):'')},
 i:s=>[['行列式',s.m?'1':'0'],['能搬回去嗎',s.m?'能':'不能']],note:'看 P 和 Q：行列式是 0 時整張紙壓成一條線，兩點疊在一起，之後分不出來，所以沒有反方陣。'});
F.squash=dfig(D.squash,{t:1});
const LM=[Rt(120),Mr(60),SH,[[1.5,0],[0,1.5]]];
D.len=dm('搬完以後，邊長有沒有變？',{v:V,s:{t:0,m:0},loop:['t',0,1.7,.3],ch:[['m',['旋轉','鏡射','推移','放大 1.5 倍']]],
 d:s=>{const u=c1(s.t),N=s.m==0?Rt(120*u):lm(LM[s.m],u),g=G(6),Q=FL.map(p=>ap(N,p)),L=(i,j)=>Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]);return g.s+flag(g,I2,'m',{dash:1,w:1.6})+flag(g,N,'o')+seg(g,Q[0],Q[1],'r',3)+seg(g,Q[1],Q[2],'p',3)+tx([270,45],'紅邊原長 3',10,'r')+tx([270,64],'現在 '+fx(L(0,1),1),11,'r')+tx([270,104],'紫邊原長 2.2',10,'p')+tx([270,123],'現在 '+fx(L(1,2),1),11,'p')+tx([270,166],'虛線：原來',8.5,'m')},
 i:s=>['旋轉的過程中，邊長一直沒變。','翻面途中旗子立起來看會變窄；翻完和原來一樣長。','紅邊變長、紫邊變短，形狀變了，面積沒變。','每一邊都變成 $1.5$ 倍。'][s.m],note:'看紅邊和紫邊的數字：旋轉和鏡射搬完長度不變，推移和放大會改變長度。'});
F.len=dfig(D.len,{t:1,m:2});
/* 搬走再搬回來 */
D.undo=dm('反方陣把旗子搬回原位',{v:V,s:{t:0},loop:['t',0,2.8,.5],d:s=>{const go=c1(s.t),back=c1(s.t-1.4),N=s.t<1.4?lm(MI,go):mm(lm(MIv,back),MI),g=G(8),P=ap(N,[3,2]);return g.s+lines(g,N)+flag(g,I2,'m',{w:1.6,dash:1})+flag(g,N,s.t<1.4?'o':'p')+cr(g.P(...P),4,'r')+(s.t<1.4?mx(270,55,MI,'先乘 M','o','o'):mx(270,55,MIv,'再乘反方陣','p','p'))+tx([270,112],s.t<1?'搬走中':s.t<1.4?'搬到了':s.t<2.4?'搬回來中':'回到原位',10,'k')+tx([270,140],'紅點是 C',9,'r')},note:'看紅點和格線：乘 M 時整張紙拉斜，再乘反方陣時沿原路攤回去，所以兩個矩陣合起來等於什麼都沒做。'});
/* 長度 */
F.iso=()=>{const g=G(4,{cx:165,cy:105});return svg(V,g.s+flag(g,I2,'m',{w:2})+flag(g,Rt(140),'o')+flag(g,Mr(-20),'p')+tx([46,30],'橘：旋轉',9,'o')+tx([46,46],'紫：鏡射',9,'p')+tx([46,62],'灰：原圖',9,'m'),'旋轉和鏡射後的旗子大小形狀都不變')};
/* 上課：只有原圖 */
F.q1=()=>{const g=G(4,{cx:165,cy:105});return svg(V,g.s+flag(g,I2,'k',{lab:['A','B','C(3, 2)','D'],off:[[9,9],[-9,-3],[24,0],[-9,3]]})+vec(g,[0,0],[1,0],'b')+vec(g,[0,0],[0,1],'g'),'方格紙上的小旗子和兩個單位箭頭')};
/* ===== 講義 ===== */
const paper=(R,w,al,lab=1)=>{const g=G(R,{cx:100,cy:100,h:90});return svg('0 0 200 198',g.s+flag(g,I2,'k',lab?{lab:['A','B','C','D'],w:2}:{w:2})+vec(g,[0,0],[1,0],'b',2.6)+vec(g,[0,0],[0,1],'g',2.6),al)};
H.paper=()=>paper(4,300,'描圖用的方格紙');
H.small=()=>paper(4,200,'畫圖用的方格紙',0);
const blank=(x,t)=>{const q=(a,b)=>ln(a,b,'k',1.4),y=42,W=40,h=26;let s=q([x-W,y-h],[x-W,y+h])+q([x-W,y-h],[x-W+6,y-h])+q([x-W,y+h],[x-W+6,y+h])+q([x+W,y-h],[x+W,y+h])+q([x+W,y-h],[x+W-6,y-h])+q([x+W,y+h],[x+W-6,y+h]);for(const i of[-1,1])for(const j of[-1,1])s+=rc(x+i*18-13,y+j*12-9,26,18,'#ffffff','m',.8);return s+tx([x,81],t,11,'k')};
const row=T=>()=>svg(`0 0 ${T.length*120} 92`,T.map((t,i)=>blank(60+i*120,t)).join(''),'待填的二階方陣');
H.mx4=row(['轉 90°','對 x 軸鏡射','對 y＝x 鏡射','x 放大 2 倍','x 推移']);
H.mx3=row(['轉 30°','轉 180°','對 30° 線鏡射','y 放大 3 倍','y 推移 2']);
H.mx2=row(['先轉再鏡射','先鏡射再轉']);
H.rotp=()=>{const g=G(1.35,{cx:100,cy:100,h:88,num:0}),t=35,c=Math.cos(t*RD),s=Math.sin(t*RD),O=g.P(0,0);return svg('0 0 200 198',g.s+cr(O,g.u,'n','m',1,DS)+vec(g,[0,0],[1,0],'k',1.4)+vec(g,[0,0],[0,1],'k',1.4)+vec(g,[0,0],[c,s],'b',2.4)+vec(g,[0,0],[-s,c],'g',2.4)+arc(O,24,0,t,'k',1.2)+arc(O,30,90,90+t,'k',1.2)+tx([O[0]+32,O[1]-9],'θ',11)+tx([O[0]-12,O[1]-37],'θ',11)+tx([g.P(c,s)[0]+9,g.P(c,s)[1]-5],'P',11)+tx([g.P(-s,c)[0]-9,g.P(-s,c)[1]-4],'Q',11),'單位圓上的兩個向量')};
H.sq=()=>{const g=G(5,{cx:100,cy:100,h:90});return svg('0 0 200 198',g.s+poly(g,[[0,0],[1,0],[1,1],[0,1]],'#c9d9fb','k',1.6),'方格紙與單位正方形')};
H.guess=()=>{const g=G(6,{cx:105,cy:105,h:95});return svg('0 0 215 208',g.s+flag(g,I2,'m',{lab:['A','B','C','D'],off:[[9,9],[-9,-3],[10,-2],[9,7]]})+flag(g,MQ,'k',{lab:LAB2,off:[[10,-4],[-10,0],[2,-9],[-11,2]]}),'灰色旗子變成黑色旗子')};H.detp=F.detp;
F.abba=()=>{const g=G(4,{cx:100,cy:98,h:88});return svg('0 0 200 202',g.s+flag(g,I2,'m',{w:1.4,dash:1})+flag(g,mm(FX,R90),'p')+flag(g,mm(R90,FX),'o')+tx([56,175],'A：先轉再翻',10,'p')+tx([144,20],'B：先翻再轉',10,'o'),'兩種順序的結果畫在同一張圖')};

/* ===== 練習與互動 ===== */
const tm=M=>`\\begin{bmatrix}${M[0][0]}&${M[0][1]}\\\\${M[1][0]}&${M[1][1]}\\end{bmatrix}`;
const tp=v=>`(${v[0]},${v[1]})`,par=v=>v<0?`(${v})`:String(v);
const opts=(a,wr)=>{const o=[a];for(const x of wr)if(o.length<4&&!o.includes(x))o.push(x);return o};
const rM=()=>[[rint(-2,3),rint(-2,3)],[rint(-2,3),rint(-2,3)]];
/* 可拖曳 */
{const ang=(p,cx,cy)=>Math.atan2(cy-p[1],p[0]-cx)/RD;
 D.vec.cfg.drag=(s,p)=>{const M=VM[s.m],R=autoR([ap(M,[s.x,s.y]),[M[0][0]*s.x,M[1][0]*s.x],[s.x,s.y]],4),g=G(R),q0=g.P(s.x,s.y);if(Math.hypot(p[0]-q0[0],p[1]-q0[1])>18)return null;return q=>{const f=v=>Math.max(-3,Math.min(3,Math.round(v)));s.x=f((q[0]-g.cx)/g.u);s.y=f((g.cy-q[1])/g.u)}};
 D.rot.cfg.drag=(s,p)=>{if(Math.hypot(p[0]-112,p[1]-105)>105)return null;let last=ang(p,112,105);let acc=s.t;return q=>{const a=ang(q,112,105);acc+=((a-last+540)%360)-180;last=a;s.t=((Math.round(acc/5)*5%360)+360)%360}};
 D.ref.cfg.drag=(s,p)=>{if(Math.hypot(p[0]-112,p[1]-105)>105)return null;const set=q=>{if(Math.hypot(q[0]-112,q[1]-105)<8)return;let t=Math.round(ang(q,112,105)/5)*5;s.t=((t%180)+180)%180};set(p);return set};}
/* 照片疊圖：湖面倒影就是鏡射 */
D.phLake=pho('ph-6-6-lake','湖面倒影：把山稜線翻下去',{o:t=>{if(t<=0)return'';const ax=x=>556-.019*x,R=[[380,81],[410,91],[440,106],[470,129],[500,147],[530,164],[560,185],[590,204],[620,220],[650,240],[680,253],[710,269]],u=c1((t-.4)/.55),k=Math.cos(Math.PI*u),F1=R.map(([x,y])=>[x,ax(x)+(y-ax(x))*k]);
 let h=hl(hp(R,t/.25),'b',7);if(t>.25)h+=hl(hp([[0,ax(0)],[900,ax(900)]],(t-.25)/.15),'r',6);if(t>.4)h+=hl(F1,'o',7);
 if(u>=1){const x=470,y=129,m=ax(x),y2=2*m-y;h+=arw([x,m],[x,y+14],'b',6)+arw([x,m],[x,y2-14],'o',6)+cr([x,y],10,'b')+cr([x,y2],10,'o')+ht([575,115],'(x, y)',46,'b')+ht([585,y2+40],'(x, −y)',46,'o')+ht([250,ax(250)-24],'鏡射軸',42,'r')}return h},note:'看橘線：藍色山稜線沿紅線翻下去，大約貼住倒影的邊。高度變號、左右位置不變，就是對 x 軸鏡射。照片有透視，只能說大約。'});

});
