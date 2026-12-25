U('13-3',(D,F,H)=>{
const FB=[0,1,1,2,3,5,8,13,21,34,55,89];
const COL=['#8fb0f5','#bfe3cc','#f5b46b','#d9c2ef'];
/* a 正方形邊長、b=前一個費氏數、c=a−b */
const sqP=(a,b,c)=>[[[0,0],[a,0],[a,c]],[[0,0],[a,c],[0,c]],[[0,c],[b,c],[c,a],[0,a]],[[b,c],[a,c],[a,a],[c,a]]];
const MV=(a,b,c)=>[[0,[0,0]],[0,[b,b-c]],[90,[2*a,0]],[90,[a,-c]]];
const mv=(p,deg,t)=>{const r=deg*Math.PI/180;return[p[0]*Math.cos(r)-p[1]*Math.sin(r)+t[0],p[0]*Math.sin(r)+p[1]*Math.cos(r)+t[1]]};
const rcP=(a,b,c)=>sqP(a,b,c).map((P,i)=>P.map(p=>mv(p,...MV(a,b,c)[i])));
const gapP=(a,b,c)=>[[0,0],[a,c],[a+b,b],[b,b-c]];
const mp=(x0,y0,u)=>p=>[x0+p[0]*u,y0-p[1]*u];
const draw=(Ps,T,o={})=>Ps.map((P,i)=>pg(P.map(T),o.blank?'#ffffff':COL[i],'k',o.w||1.2)).join('');
const gridl=(T,w,h)=>{let s='';for(let i=0;i<=w;i++)s+=ln(T([i,0]),T([i,h]),'m',.4);for(let j=0;j<=h;j++)s+=ln(T([0,j]),T([w,j]),'m',.4);return s};
const sqFig=(o={})=>{const T=mp(o.x??16,o.y??150,o.u??17);return gridl(T,8,8)+draw(sqP(8,5,3),T,o)+(o.blank?gridl(T,8,8)+sqP(8,5,3).map(P=>pg(P.map(T),'n','k',2)).join(''):'')};
F.sq=()=>svg('0 0 170 180',sqFig()+tx([84,166],'8 × 8 正方形',10),'8×8 正方形剪成四塊');
F.rect=()=>{const T=mp(16,98,16);return svg('0 0 240 122',draw(rcP(8,5,3),T,{w:2.4})+gridl(T,13,5)+tx([120,111],'5 × 13 長方形',10),'四塊拼成 5×13')};
F.pair=()=>{const A=mp(8,100,10),B=mp(130,82,14);return svg('0 0 320 122',draw(sqP(8,5,3),A,{w:1.4})+draw(rcP(8,5,3),B,{w:2.2})+arw([95,62],[122,62],'m',1.8)+tx([48,113],'8 × 8',10,'k','middle','n')+tx([221,100],'5 × 13',10,'k','middle','n'),'8×8 正方形和 5×13 長方形')};
D.move=dm('把四塊搬過去',{v:'0 0 330 190',s:{t:0},sl:[['t','搬到長方形',0,100,1,v=>Math.round(Math.min(100,v))+'%']],loop:['t',0,150,28],d:s=>{const k=Math.min(1,s.t/100),u=17,Ps=sqP(8,5,3),M=MV(8,5,3),x0=20+75*(1-k),y0=170-10*(1-k);const T=mp(x0+(1-k)*0,y0,u);return Ps.map((P,i)=>{const c=[0,1].map(j=>sumA(P.map(p=>p[j]))/P.length),e=mv(c,...M[i]),m=[0,1].map(j=>c[j]+(e[j]-c[j])*k),r=M[i][0]*k*Math.PI/180;return pg(P.map(p=>{const d=[p[0]-c[0],p[1]-c[1]];return T([m[0]+d[0]*Math.cos(r)-d[1]*Math.sin(r),m[1]+d[0]*Math.sin(r)+d[1]*Math.cos(r)])}),COL[i],'k',1.6)}).join('')},i:s=>[['現在的形狀',s.t<1?'8 × 8 正方形':s.t>=100?'5 × 13 長方形':'搬動中'],['算出的面積',s.t<1?64:s.t>=100?65:'？']],note:'看每一塊的大小：只有平移和旋轉，沒有翻面、沒有變大。所以紙的總面積還是 64。'});
/* 放大鏡 */
D.lens=dm('拖曳放大鏡看斜線',{v:'0 0 330 200',s:{x:5,y:2},drag:(s,p)=>q=>{s.x=Math.max(0,Math.min(13,(q[0]-10)/11));s.y=Math.max(0,Math.min(5,(70-q[1])/11))},d:s=>{const T=mp(10,70,11),c=[s.x,s.y],Z=mp(250-c[0]*55,130+c[1]*55,55);const body=T2=>draw(rcP(8,5,3),T2,{w:1})+pg(gapP(8,5,3).map(T2),'#ffffff','r',.8);const P=T(c);return body(T)+`<defs><clipPath id="lz13"><circle cx="250" cy="130" r="62"/></clipPath></defs>`+`<g clip-path="url(#lz13)">${rc(186,66,130,130,'#ffffff','n')+body(Z)}</g>`+cr([250,130],62,'n','k',2)+cr(P,7,'n','r',2)+tx([90,100],'拖曳紅圈',11,'r')+tx([90,120],'右邊是放大 5 倍的圖',9,'m')},i:s=>`放大鏡中心約在（${fx(s.x,1)}，${fx(s.y,1)}）。沿著斜線移動，看看兩邊的紙有沒有貼在一起。`});
D.area=dm('一塊一塊把面積加起來',{v:'0 0 240 140',s:{t:0},play:['t',0,4,.7],sl:[['t','放了幾塊',0,4,1,v=>Math.floor(v+1e-9)+' 塊']],d:s=>{const T=mp(16,98,16),P=rcP(8,5,3),n=Math.floor(s.t+1e-9),A=[12,12,20,20];let o=gridl(T,13,5),sum=0;for(let i=0;i<n;i++){o+=pg(P[i].map(T),COL[i],'k',1.6);const c=[0,1].map(j=>sumA(P[i].map(q=>q[j]))/P[i].length);o+=tx(T(c),String(A[i]),12);sum+=A[i]}return o+rc(16,18,208,80,'n','k',1.2)+tx([120,115],n?'已經蓋住 '+A.slice(0,n).join(' + ')+' = '+sum+' 格':'長方形有 5 × 13 = 65 格',11)+(n==4?tx([120,132],'65 格裡有 1 格沒蓋到',11,'r'):'')},note:'按「播放」一塊一塊放進長方形，看蓋住的格數。'});
/* 同一起點的兩個斜度 */
D.two=dm('兩個斜度，走遠一點就分開',{v:'0 0 330 190',s:{t:0},loop:['t',0,1.4,.18],sl:[['t','往右走',0,1,.025,v=>Math.round(40*Math.min(1,v))+' 格']],d:s=>{const x=40*Math.min(1,s.t),u=6.4,T=(a,b)=>[18+a*u,166-b*u],m=3/8,n=2/5;let o='';for(let i=0;i<=40;i+=8)o+=ln(T(i,0),T(i,17),'l',.8)+tx([T(i,0)[0],177],String(i),9,'m');o+=ln(T(0,0),T(40,0),'k',1)+ln(T(0,0),T(x,m*x),'b',2.4)+ln(T(0,0),T(x,n*x),'o',2.4)+ln(T(x,m*x),T(x,n*x),'r',3)+cr(T(x,m*x),3,'b')+cr(T(x,n*x),3,'o');const d=(n-m)*x;o+=rc(40,22,16,56,'n','k',1)+rc(40,78-56*d,16,56*d,'r','n')+tx([48,13],'差距放大看',9)+tx([64,22],'1 格',9,'k','start')+tx([64,78],'0',9,'k','start');return o+tx([170,20],'藍：每走 8 升 3',10,'b')+tx([170,36],'橘：每走 5 升 2',10,'o')},i:s=>{const x=40*Math.min(1,s.t);return[['藍色升了',fx(x*3/8,1)+' 格'],['橘色升了',fx(x*2/5,1)+' 格'],['相差',fx(x/40,1)+' 格']]},note:'紅色是兩條線的高度差。走 40 格才差到 1 格，走 8 格只差 0.2 格。'});
/* 平行四邊形推正：面積一直是 1 */
const SH=[[[8,3],[5,2]],[[3,1],[5,2]],[[3,1],[2,1]],[[1,0],[2,1]],[[1,0],[0,1]]];
D.shear=dm('把縫推成一個方格',{v:'0 0 330 160',s:{t:0},play:['t',0,4,.45],sl:[['t','推了幾步',0,4,.05,v=>fx(v,1)+' 步']],d:s=>{const i=Math.min(3,Math.floor(s.t)),f=Math.min(1,s.t-i),[A,B]=SH[i],[C,D2]=SH[i+1],a=[0,1].map(j=>A[j]+(C[j]-A[j])*f),b=[0,1].map(j=>B[j]+(D2[j]-B[j])*f),T=mp(22,140,22);let o=gridl(T,13,5);const P=[[0,0],a,[a[0]+b[0],a[1]+b[1]],b];if(s.t>0&&s.t<4){const moveA=A[0]!=C[0]||A[1]!=C[1],fix=moveA?B:A,far=moveA?A:B,end=moveA?C:D2,q=[far,[far[0]+fix[0],far[1]+fix[1]],end,[end[0]+fix[0],end[1]+fix[1]]];const xs=q.slice().sort((x,y)=>x[0]-y[0]);o+=ln(T(xs[0]),T(xs[3]),'b',1.2,DS)+ln(T([0,0]),T(fix),'b',3.6)}o+=pg(P.map(T),'r','r',1.6,'fill-opacity=".55"');return o+tx([165,13],s.t<=0?'這是長方形裡的那條縫':s.t>=4?'推成 1 個小方格，面積就是 1':'藍色底邊不動，對邊沿虛線滑',11)},note:'底邊不動，對邊沿著和底邊平行的直線滑，高不變，所以面積不變。'});
/* 斜率 */
const slopeFig=()=>{const T=mp(16,96,17);return pg([[0,0],[8,0],[8,3]].map(T),COL[0],'k',1.4)+tx([84,106],'8',10,'k','middle','n')+tx([161,71],'3',10,'k','middle','n')+pg([[10,0],[15,0],[15,5],[10,3]].map(T),COL[2],'k',1.4)+tx([228,106],'5',10,'k','middle','n')+tx([178,71],'3',10,'k','middle','n')+tx([279,56],'5',10,'k','middle','n')};
F.slope=()=>svg('0 0 290 116',slopeFig(),'三角形和梯形的斜邊');
F.lines=()=>{const T=mp(20,130,20);return svg('0 0 300 150',gridl(T,13,5)+pg(gapP(8,5,3).map(T),'#f5cfd0','n')+ln(T([0,0]),T([13,5]),'m',1,DS)+pt([[0,0],[8,3],[13,5]].map(T),'b',1.6)+pt([[0,0],[5,2],[13,5]].map(T),'r',1.6)+[[0,0,-8,7,'O'],[8,3,8,9,'P'],[13,5,8,-6,'Q'],[5,2,-4,-10,'R']].map(([x,y,dx,dy,n])=>{const p=T([x,y]);return cr(p,2.6,'k')+tx([p[0]+dx,p[1]+dy],n,11)}).join(''),'兩條折線之間的平行四邊形')};
H.lines=()=>{const T=mp(20,130,20);return svg('0 0 300 150',gridl(T,13,5)+[[0,0,'O'],[8,3,'P'],[13,5,'Q'],[5,2,'R']].map(([x,y,n])=>{const p=T([x,y]);return cr(p,3,'k')+tx([p[0]+8,p[1]-8],n,11)}).join(''),'方格紙上的四個點')};
H.sq=()=>svg('0 0 170 170',sqFig({blank:1,x:12,y:158,u:18}),'方格紙上的 8×8 正方形');
H.slope=F.slope;
F.width=()=>{const T=mp(20,130,20),P=[8,3],d=Math.hypot(13,5),f=(8*13+3*5)/(d*d),P2=[13*f,5*f],f2=(5*13+2*5)/(d*d),R2=[13*f2,5*f2];const ex=(p,q)=>[q[0]+(p[0]-q[0])*6,q[1]+(p[1]-q[1])*6];return svg('0 0 300 150',pg([[0,0],ex(P,P2),[13,5],ex([5,2],R2)].map(T),'#f5cfd0','r',1.2)+ln(T([0,0]),T([13,5]),'k',1.2,DS)+ln(T(ex(P,P2)),T(P2),'b',1.6)+ln(T(ex([5,2],R2)),T(R2),'b',1.6)+tx([T(ex(P,P2))[0]+6,T(ex(P,P2))[1]+9],'P',11)+tx([T(ex([5,2],R2))[0]-6,T(ex([5,2],R2))[1]-9],'R',11)+tx([T([0,0])[0],142],'O',11)+tx([T([13,5])[0]+8,26],'Q',11)+tx([205,125],'圖中寬度誇大 6 倍',9,'m'),'縫的寬度示意')};
/* 換尺寸 */
const rectFig=(a,b,c,k)=>{const W=a+b,u=290/W,T=mp(20,20+b*u,u),d=Math.hypot(W,b);const g=gapP(a,b,c).map((p,i)=>{if(i%2==0)return p;const f=(p[0]*W+p[1]*b)/(d*d),q=[W*f,b*f];return[q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k]});return draw(rcP(a,b,c),T,{w:1})+pg(g.map(T),'r','r',1,'fill-opacity=".75"')};
D.size=dm('換一個邊長再拼',{v:'0 0 330 160',s:{m:1,k:0},ch:[['m',['5×5','8×8','13×13','21×21']],['k',['原比例','寬度誇大 4 倍']]],d:s=>{const n=s.m+5;return rectFig(FB[n],FB[n-1],FB[n-2],s.k?4:1)},i:s=>{const n=s.m+5,a=FB[n],A=FB[n-1]*FB[n+1];return[['正方形面積',a*a],['長方形',`${FB[n-1]} × ${FB[n+1]} = ${A}`],['紅色部分',A>a*a?'是縫（多 1）':'是重疊（少 1）']]},note:'紅色的平行四邊形就是縫或重疊的地方。'});
F.size5=['5×5 拼成 3×8：重疊',()=>svg('0 0 330 160',rectFig(5,3,2,1),'3×8 有重疊')];
F.size13=['13×13 拼成 8×21：重疊',()=>svg('0 0 330 160',rectFig(13,8,5,1),'8×21 有重疊')];
F.size8=dfig(D.size,{m:1,k:1});
/* 兩邊剪掉一樣的部分，一路縮到 1×2 和 1×1 */
D.ind=dm('兩邊剪掉一樣大，差還是一樣',{v:'0 0 330 170',s:{t:0},loop:['t',0,5,.42],sl:[['t','剪到第幾步',0,4.9,.05,v=>'第 '+(Math.min(4,Math.floor(v))+1)+' 步']],d:s=>{const i=Math.min(4,Math.floor(s.t)),f=i<4?s.t-i:0,n=6-i,u=13,gone=f>.75,hi=f>.35;const F1=FB[n-1],F0=FB[n],F2=FB[n-2],Fp=FB[n+1],odd=i%2;
const box=(x0,h,w,col)=>{let o=rc(x0,30,w*u,h*u,col,'k',1.4);for(let k=1;k<w;k++)o+=ln([x0+k*u,30],[x0+k*u,30+h*u],'m',.4);for(let k=1;k<h;k++)o+=ln([x0,30+k*u],[x0+w*u,30+k*u],'m',.4);return o+tx([x0+w*u/2,44+h*u],h+' × '+w+' = '+h*w,11)};
/* 左、右各是 [高,寬] */
const L=odd?[F0,F0]:[F1,Fp],Rr=odd?[FB[n-1],FB[n+1]]:[F0,F0];const lx=14,rx=205;
const sq=[F0,F0],re=[F1,Fp],left=odd?sq:re,right=odd?re:sq;let o=box(lx,left[0],left[1],'#bfe3cc')+box(rx,right[0],right[1],'#8fb0f5');
if(n>2&&hi){const h=F1,w=F0,q=x=>rc(x,30,w*u,h*u,gone?'#ffffff':'#d5dde5','r',1.6,DS)+tx([x+w*u/2,30+h*u/2],gone?'剪掉':h+' × '+w,11,'r');o+=q(lx)+q(rx)}
return o+tx([165,13],n==2?'最後剩 1×2 和 1×1，差 1 格':gone?'兩邊剪掉一樣大，面積差不變':hi?'找出兩邊一樣大的部分':'比較左右兩塊的面積',11)},i:s=>{const i=Math.min(4,Math.floor(s.t)),n=6-i,d=FB[n-1]*FB[n+1]-FB[n]**2;return[['長方形 − 正方形',(d>0?'+':'−')+'1'],['相差格數','1']]},note:'剪掉後，原來的正方形那邊變成長方形，長方形那邊變成正方形，所以正負號每次交換。'});
D.ratio=dm('調整邊長比例',{v:'0 0 330 160',s:{r:150},sl:[['r','p 除以 q',120,220,1,v=>fx(v/100)]],play:['r',140,185,7],b:[['黃金比',s=>{s.r=161.8},'pri'],['5 比 3',s=>{s.r=167}]],d:s=>{const r=s.r/100,p=3*r;return rectFig(p+3,p,3,4)},i:s=>{const r=s.r==161.8?(1+Math.sqrt(5))/2:s.r/100,d=r*r-r-1;return[['三角形斜率',fx(1/(r+1),3)],['梯形斜邊斜率',fx((r-1)/r,3)],['結果',Math.abs(d)<.001?'剛好拼滿':d>0?'有縫':'重疊']]},note:'紅色寬度誇大 4 倍。q 固定，改變 p。'});
F.ratio=dfig(D.ratio,{r:161.8});
D.sizeB=dm('換一個邊長再拼',{...D.size.cfg,s:{m:0,k:0},ch:[['m',['5×5','8×8','13×13','21×21']],['k',['原比例','寬度誇大 4 倍']]],i:undefined});

const gapBig=(a,b,c,k,x0,y0,u)=>{const W=a+b,T=mp(x0,y0,u),d=Math.hypot(W,b);const g=gapP(a,b,c).map((p,i)=>{if(i%2==0)return p;const f=(p[0]*W+p[1]*b)/(d*d),q=[W*f,b*f];return[q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k]});return draw(rcP(a,b,c),T,{w:1})+pg(g.map(T),'r','r',1,'fill-opacity=".8"')};
D.askGap=ask('多出的一格是哪來的？',{q:'同樣四塊，$64$ 格變成 $65$ 格。猜一個，再看放大。',o:['紙片有重疊','中間有縫','面積會自己變大'],a:1,ms:2400,v:'0 0 330 170',d:t=>{const A=mp(8,110,10),B=mp(128,95,14.5);if(t<=0)return draw(sqP(8,5,3),A,{w:1.4})+draw(rcP(8,5,3),B,{w:2.2})+arw([92,72],[122,72],'m',1.8)+tx([48,125],'8 × 8',11,'k','middle','n')+tx([222,112],'5 × 13',11,'k','middle','n');return gapBig(8,5,3,1+4*t,22,130,22)+tx([165,150],t<1?'把斜線附近拉寬看看':'紅色就是沒蓋住的地方（寬度放大 5 倍）',11,'r')},r:'紙沒有變大。中間有一條又細又長的縫，面積剛好 $1$ 格。'});
D.askSize=ask('13×13 拼成 8×21',{q:'$13\\times13=169$，$8\\times21=168$。斜線附近會怎樣？',o:['有一條縫','紙片重疊','剛好密合'],a:1,ms:2400,v:'0 0 330 170',d:t=>{if(t<=0){const T=mp(20,155,11);return draw(sqP(13,8,5),T,{w:1.4})+tx([232,85],'13 × 13',13,'k','middle','n')}return gapBig(13,8,5,1+4*t,20,135,13.8)+tx([165,155],t<1?'拼成 8 × 21，再把斜線附近拉寬':'紅色是兩層紙疊在一起（寬度放大 5 倍）',11,'r')},r:'重疊了 $1$ 格，所以拼出的 $168$ 格比 $169$ 少 $1$。'});

/* 照片疊圖：松果鱗片排成兩個方向的螺旋（點取自鱗片位置） */
const smooth=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<12;k++){const t=k/12,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);o.push([f(0),f(1)])}}o.push(P[P.length-1]);return o};
const SA=[[[378,437],[300,378],[265,285],[270,198]],[[455,525],[330,515],[225,455],[150,370]]],SB=[[[378,437],[330,515],[340,625],[300,765]],[[455,525],[465,605],[510,700],[515,800]]];
D.phCone=pho('ph-13-3-cone','松果的鱗片排成什麼樣子？',{o:(t,s)=>{if(t<=0)return'';let h='';const draw=(L,c,u)=>{if(u<=0)return;L.forEach(P=>{h+=hl(hp(smooth(P),u),c,9);P.forEach((p,i)=>{if(u>=i/(P.length-1))h+=cr(p,13,c)})})};draw(SA,'b',Math.min(1,t*2));draw(SB,'o',Math.max(0,Math.min(1,t*2-1)));if(t>.5)h+=ht([170,140],'一個方向',40,'b');if(t>=1)h+=ht([640,860],'另一個方向',40,'o');return h},note:'藍線和橘線沿著鱗片走，是兩個方向的螺旋。整顆松果各數一圈，兩個條數常是相鄰的費氏數。線是照鱗片位置描的大約路線。'});

});
