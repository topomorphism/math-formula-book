U('3-3',(D,F,H)=>{
/* 星螺島方格地圖：x 0～12、y 0～10，一格 1 公里 */
const ST={A:[2,2],B:[11,6],C:[1,9]},NM={A:'燈塔',B:'氣象站',C:'觀景台'},RR={A:5,B:6,C:5},CC={A:'b',B:'o',C:'g'},K=['A','B','C'],TP=[5,6];
let cid=0;
const M=(x,y)=>[20+20*x,216-20*y],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const inter=(a,r,b,s)=>{const d=dist(a,b);if(!d||d>r+s+1e-9||d<Math.abs(r-s)-1e-9)return[];const x=(r*r-s*s+d*d)/(2*d),h=Math.sqrt(Math.max(0,r*r-x*x)),u=[(b[0]-a[0])/d,(b[1]-a[1])/d],m=[a[0]+x*u[0],a[1]+x*u[1]];return h<1e-6?[m]:[[m[0]-h*u[1],m[1]+h*u[0]],[m[0]+h*u[1],m[1]-h*u[0]]]};
const clip=(x,y,w,h,g)=>{const id='c33_'+(cid++)+'_'+Math.floor(performance.now()%1e6);return`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${g}</g>`};
const isle=[[.3,1.6],[1.6,.4],[4.5,.8],[7,.3],[10,1.5],[11.7,4],[11.8,7],[10,8.3],[8,9.6],[5,9.2],[3,9.8],[.5,9.6],[.2,6.5],[1,4.5]];
const grid=(o={})=>{let h='';if(o.isle!==0)h+=pg(isle.map(p=>M(...p)),'#eef6ea','g',1.2);for(let x=0;x<=12;x++)h+=ln(M(x,0),M(x,10),'#c9d3dd',.6)+tx([M(x,0)[0],M(x,0)[1]+10],String(x),8,'m');for(let y=0;y<=10;y++)h+=ln(M(0,y),M(12,y),'#c9d3dd',.6)+(y?tx([12,M(0,y)[1]],String(y),8,'m'):'');return h};
const sta=(k,lab=1)=>{const p=M(...ST[k]);return rc(p[0]-3.5,p[1]-3.5,7,7,CC[k])+(lab?tx([p[0]+(k=='B'?-4:6),p[1]+(k=='C'?-9:11)],k+' '+NM[k],9,'k',k=='B'?'middle':'start'):'')};
const circ=(c,r,col,w=1.6,x='')=>cr(M(...c),r*20,'n',col,w,x);
const inmap=g=>clip(20,16,240,200,g);
const map=(inner='',o={})=>grid(o)+inmap(inner)+K.map(k=>sta(k)).join('');
const star=(p,c='r')=>pg(Array.from({length:10},(_,i)=>{const r=i%2?3:7,a=(90+36*i)*RD;return[p[0]+r*Math.cos(a),p[1]-r*Math.sin(a)]}),c,'n');
const MV='0 0 280 236';
F.island=()=>svg(MV,map(),'星螺島方格地圖與三個測站');
/* 一個圓 */
D.one=dm('只知道到一個測站的距離',{v:MV,s:{k:0,r:5},ch:[['k',['燈塔 A','氣象站 B','觀景台 C']]],sl:[['r','距離',1,9,1,v=>v+' 公里']],d:s=>map(circ(ST[K[s.k]],s.r,CC[K[s.k]],2.2)),i:s=>`圓上每一點到${NM[K[s.k]]}都是 $${s.r}$ 公里，所以位置還不能確定。`});
F.one=dfig(D.one,{});
/* 兩個圓 */
const two=(d,a,b)=>{const k=12,x0=165-d*k/2,A=[x0,95],B=[x0+d*k,95],P=inter([0,0],a,[d,0],b);return cr(A,a*k,'n','b',1.8)+cr(B,b*k,'n','o',1.8)+ln(A,B,'m',1,DS)+cr(A,3,'b')+cr(B,3,'o')+P.map(p=>cr([x0+p[0]*k,95-p[1]*k],4,'r')).join('')+tx([165,182],'d = '+d+'　r₁ = '+a+'　r₂ = '+b,10,'k','middle','n')};
const nint=(d,a,b)=>inter([0,0],a,[d,0],b).length;
D.two=dm('兩個圓有幾個交點',{v:'0 0 330 190',s:{d:7,a:5,b:4},sl:[['d','圓心距 <i>d</i>',1,12,1],['a','半徑 <i>r</i>₁',1,6,1],['b','半徑 <i>r</i>₂',1,6,1]],d:s=>two(s.d,s.a,s.b),i:s=>`$|r_1-r_2|=${Math.abs(s.a-s.b)}$，$r_1+r_2=${s.a+s.b}$，交點 $${nint(s.d,s.a,s.b)}$ 個。`});
const mini=(d,a,b)=>{const k=8,x0=70-d*k/2,P=inter([0,0],a,[d,0],b);return svg('0 0 140 90',cr([x0,45],a*k,'n','b',1.8)+cr([x0+d*k,45],b*k,'n','o',1.8)+cr([x0,45],2.4,'b')+cr([x0+d*k,45],2.4,'o')+P.map(p=>cr([x0+p[0]*k,45-p[1]*k],3.6,'r')).join(''),'兩圓的位置關係')};
F.n0=['(1) 0 個交點',()=>mini(10,4,4)];F.n1=['(2) 1 個交點',()=>mini(8,4,4)];F.n2=['(3) 2 個交點',()=>mini(5,4,4)];
/* 三圓定位 */
D.tri=dm('一次加一個圓',{v:MV,s:{k:0},ch:[['k',['只用 A','加上 B','再加 C']]],d:s=>{let h='';K.slice(0,s.k+1).forEach(k=>h+=circ(ST[k],RR[k],CC[k],2));let m=map(h);if(s.k==1)inter(ST.A,5,ST.B,6).forEach(p=>m+=cr(M(...p),4.5,'r'));if(s.k==2)m+=star(M(...TP));return m},i:s=>['可能的位置是整個圓。','兩個圓交於兩點，還要再挑一個。','三個圓只共同通過一點 $(5,6)$。'][s.k]});
F.tri=dfig(D.tri,{k:2});F.tri2=dfig(D.tri,{k:1});
/* 誤差三角形（放大圖） */
const Z=(x,y)=>[165+(x-5)*62,110-(y-6)*62];
const near=(i,j,R)=>inter(ST[i],R[i],ST[j],R[j]).sort((a,b)=>dist(a,TP)-dist(b,TP))[0];
const zoom=(R,o={})=>{let h='';for(let x=3;x<=7;x+=.5)h+=ln([Z(x,0)[0],4],[Z(x,0)[0],216],'l',x%1?.4:.9);for(let y=4.5;y<=7.5;y+=.5)h+=ln([4,Z(0,y)[1]],[326,Z(0,y)[1]],'l',y%1?.4:.9);let g='';const V=[near('A','B',R),near('B','C',R),near('A','C',R)];if(o.fill!==0&&V.every(x=>x))g+=pg(V.map(p=>Z(...p)),'#f8d7d2','n',0);K.forEach(k=>g+=cr(Z(...ST[k]),R[k]*62,'n',CC[k],2));V.forEach(p=>{if(p)g+=cr(Z(...p),3.4,'k')});if(o.star!==0)g+=star(Z(...TP));K.forEach(k=>{const y=k=='A'?Math.min(6.9,ST.A[1]+R.A-.3):7.3,w=Math.sqrt(R[k]**2-(y-ST[k][1])**2),p=Z(ST[k][0]+(k=='B'?-w:w),y);g+=tx([p[0]+(k=='B'?-9:9),p[1]-3],k,12,CC[k],'middle','n')});return h+clip(4,4,322,212,g)+tx([12,206],'格子邊長 0.5 公里',9,'k','start')};
const Re=s=>({A:5+s.a/10,B:6+s.b/10,C:5+s.c/10});
const tside=R=>{const V=[near('A','B',R),near('B','C',R),near('A','C',R)];return V.every(x=>x)?Math.max(dist(V[0],V[1]),dist(V[1],V[2]),dist(V[0],V[2])):null};
const sg=v=>(v>0?'+':'')+Math.round(v*100)+' 公尺';
D.err=dm('量錯一點點，會怎樣',{v:'0 0 330 220',s:{a:4,b:-3,c:3},sl:[['a','A 的誤差',-6,6,1,sg],['b','B 的誤差',-6,6,1,sg],['c','C 的誤差',-6,6,1,sg]],d:s=>zoom(Re(s)),i:s=>{const t=tside(Re(s));return t==null?'有兩個圓沒有交點。':t<.005?'三個圓交於同一點。':`紅色三角形最長的邊約 $${Math.round(t*100)*10}$ 公尺。星號是真正的位置。`}});
F.err=dfig(D.err,{});
/* 圓的標準式 */
F.circ=()=>svg('0 0 260 232',plt({w:260,h:232,x:[-3,10],y:[-4,8],xt:[-2,2,4,6,8],yt:[-2,2,4,6]},P=>{const O=P(3,2),Q=P(6,6),r=P(8,2)[0]-O[0];return cr(O,r,'n','b',2)+ln(O,Q,'r',1.8)+ln(O,[Q[0],O[1]],'m',1,DS)+ln([Q[0],O[1]],Q,'m',1,DS)+cr(O,3,'k')+cr(Q,3,'r')+tx([O[0]-4,O[1]+10],'(h, k)',10,'k','end')+tx([Q[0]+6,Q[1]-6],'(x, y)',10,'k','start')+tx([(O[0]+Q[0])/2-8,(O[1]+Q[1])/2-5],'r',11,'r')}),'圓心 (3,2)、半徑 5 的圓');
/* 相減得直線 */
const G=(x,y)=>[75+9*x,103-9*y];
const axisDraw=(a,b,r,o={})=>{let h='';for(let x=-6;x<=16;x+=2)h+=ln(G(x,-10.5),G(x,10.5),'l',.5);for(let y=-10;y<=10;y+=2)h+=ln(G(-7,y),G(17,y),'l',.5);h+=arw(G(-7,0),G(18,0),'m',1)+arw(G(0,-10.8),G(0,11),'m',1)+tx(G(18.4,-.9),'x',9,'m')+tx(G(.9,10.7),'y',9,'m');h+=cr(G(0,0),45,'n','b',1.8)+cr(G(a,b),r*9,'n','o',1.8)+cr(G(0,0),2.6,'b')+cr(G(a,b),2.6,'o');h+=ln(G(0,0),G(a,b),'m',1,DS);if(o.line!==0){const c=(a*a+b*b-r*r+25)/2,n=a*a+b*b,f=[c*a/n,c*b/n],l=Math.sqrt(n),v=[-b/l,a/l];h+=clip(12,5,230,196,ln(G(f[0]+v[0]*30,f[1]+v[1]*30),G(f[0]-v[0]*30,f[1]-v[1]*30),'r',1.6))}inter([0,0],5,[a,b],r).forEach(p=>h+=cr(G(...p),3.6,'r'));return h};
const term=(v,x,first)=>v==0?'':(v<0?'-':first?'':'+')+(Math.abs(v)==1&&x?'':Math.abs(v))+x;
const leq=(a,b,r)=>{let p=2*a,q=2*b,c=a*a+b*b-r*r+25;const g=(x,y)=>y?g(y,x%y):Math.abs(x),k=g(g(p,q),c)||1;p/=k;q/=k;c/=k;return term(p,'x',1)+term(q,'y',!p)+'='+c};
D.axis=dm('兩圓方程式相減',{v:'0 0 250 210',s:{a:7,b:1,r:5},sl:[['a','第二圓心 <i>x</i>',1,9,1],['b','第二圓心 <i>y</i>',-4,4,1],['r','第二圓半徑',2,6,1]],d:s=>axisDraw(s.a,s.b,s.r),i:s=>`相減得 $${leq(s.a,s.b,s.r)}$，兩圓有 $${inter([0,0],5,[s.a,s.b],s.r).length}$ 個交點。`,note:'第一個圓固定是 x² + y² = 25。紅線是相減得到的直線。'});
F.axis=dfig(D.axis,{});
/* 三圓的三條直線 */
const radl=(p,q,rp,rq)=>{const a=2*(q[0]-p[0]),b=2*(q[1]-p[1]),c=rp*rp-rq*rq+q[0]*q[0]+q[1]*q[1]-p[0]*p[0]-p[1]*p[1],n=a*a+b*b,f=[a*c/n,b*c/n],l=Math.sqrt(n),v=[-b/l,a/l];return ln(M(f[0]+v[0]*30,f[1]+v[1]*30),M(f[0]-v[0]*30,f[1]-v[1]*30),'r',1.6)};
F.three=()=>{let h=K.map(k=>circ(ST[k],RR[k],CC[k],1.4)).join('')+radl(ST.A,ST.B,5,6)+radl(ST.A,ST.C,5,5)+radl(ST.B,ST.C,6,5);return svg(MV,map(h)+cr(M(...TP),4,'k')+tx([M(...TP)[0]+22,M(...TP)[1]-9],'(5, 6)',10),'三條公共弦所在直線交於一點')};
F.blank3=()=>svg(MV,map(K.map(k=>circ(ST[k],RR[k],CC[k],1.6)).join('')),'三個圓的地圖');
/* 訊號傳播 */
D.time=dm('訊號從衛星出發',{v:'0 0 330 130',s:{t:0},sl:[['t','經過時間',0,70,1,v=>fx(v,0)+' 毫秒']],play:['t',0,70,14],d:s=>{const x=40+s.t/70*250;return ln([40,70],[290,70],'m',1,DS)+clip(4,4,322,122,s.t>0?cr([40,70],x-40,'n','r',1.8):'')+rc(28,64,24,12,'b')+rc(10,67,16,6,'f')+rc(54,67,16,6,'f')+rc(286,62,12,18,'k')+tx([40,96],'衛星',10)+tx([292,96],'接收器',10)+tx([165,20],s.t>=70?'訊號到了':'訊號前進中',10)+tx([165,114],'距離 21000 公里（示例）',10)},i:s=>[['時間',fx(s.t,0)+' 毫秒'],['走過的距離',Math.round(s.t*300).toLocaleString()+' 公里']],note:'看紅色波前走到接收器的時間。距離＝光速 × 時間。動畫放慢很多，實際約 70 毫秒。'});
F.time=dfig(D.time,{t:42});
/* 時鐘誤差 */
const Rk=k=>({A:6-k,B:7-k,C:6-k});
D.clk=dm('每段距離都扣掉一樣多',{v:'0 0 330 220',s:{k:0},sl:[['k','每段扣掉',0,16,1,v=>fx(v/10,1)+' 公里']],d:s=>zoom(Rk(s.k/10),{star:s.k==10?1:0}),i:s=>{const t=tside(Rk(s.k/10));return t==null?'有兩個圓分開了。':t<.005?'三個圓交於一點：時鐘造成的誤差找到了。':`三角形最長的邊約 $${Math.round(t*100)*10}$ 公尺。`},note:'看紅色三角形：三段扣掉同樣長度，縮到一點時就找到鐘造成的誤差。所以它可以和位置一起解。'});
F.clk=dfig(D.clk,{k:0});
/* 距離差與雙曲線 */
const hb=d=>{const A=ST.A,B=ST.B,c=dist(A,B)/2,a=Math.abs(d)/2,b=Math.sqrt(c*c-a*a),u=[(B[0]-A[0])/c/2,(B[1]-A[1])/c/2],m=[(A[0]+B[0])/2,(A[1]+B[1])/2],g=Math.sign(d)||1;return Array.from({length:121},(_,i)=>{const t=(i-60)/15,x=g*a*Math.cosh(t),y=b*Math.sinh(t);return M(m[0]+x*u[0]-y*u[1],m[1]+x*u[1]+y*u[0])})};
D.hyp=dm('距離差固定的點',{v:MV,s:{d:-1,r:5},sl:[['d','<i>PA</i> − <i>PB</i>',-8,8,1,v=>v+' 公里'],['r','<i>PA</i>',1,12,1,v=>v+' 公里']],d:s=>{const r2=s.r-s.d;let h=pt(hb(s.d),'r',2.4)+circ(ST.A,s.r,'b',1.2,DS)+(r2>0?circ(ST.B,r2,'o',1.2,DS):'');let m=grid()+inmap(h)+sta('A')+sta('B');if(r2>0)inter(ST.A,s.r,ST.B,r2).forEach(p=>{if(p[0]>=0&&p[0]<=12&&p[1]>=0&&p[1]<=10)m+=cr(M(...p),4,'k')});return m},i:s=>[['PA（公里）',s.r],['PB（公里）',s.r-s.d>0?s.r-s.d:'不存在']],note:'兩個圓的交點（黑點）一定落在紅色曲線上。'});
F.hyp=dfig(D.hyp,{});
/* 球面 */
const SP=[[[0,0,0],7,'#2352c8'],[[8,0,0],9,'#b86a00'],[[0,6,0],7,'#19794a']];
const sphere=(n,s)=>{const q=prj(s,8.5,[165,116]),Q=p=>q(sub(p,[3,2,0]));let h='';SP.slice(0,n).forEach(([c,r,col])=>{h+=cr(Q(c),r*8.5,col,col,1.4,'fill-opacity=".07"');h+=pt(Array.from({length:61},(_,i)=>Q([c[0]+r*Math.cos(i*6*RD),c[1]+r*Math.sin(i*6*RD),c[2]])),col,.8,DS);h+=cr(Q(c),2.8,col)});const R=Math.sqrt(45);h+=pt(Array.from({length:73},(_,i)=>Q([2,R*Math.cos(i*5*RD),R*Math.sin(i*5*RD)])),'r',2.4);if(n==3)[[6,'P',-9],[-6,"P'",10]].forEach(([z,l,dy])=>{const p=Q([2,3,z]);h+=cr(p,5,'k')+tx([p[0]+11,p[1]+dy],l,12)});['S₁','S₂','S₃'].slice(0,n).forEach((l,i)=>{const p=Q(SP[i][0]);h+=tx([p[0]-9,p[1]+9],l,11,'k','middle','n')});return h};
D.sph=dm('球面的交集',{v:'0 0 330 232',s:{k:0,yaw:-35,pit:16},rot:1,ch:[['k',['兩個球面','三個球面']]],d:s=>sphere(s.k+2,s),i:s=>s.k?'紅色的圓和第三個球面交於 $P(2,3,6)$ 與 $P\\prime(2,3,-6)$。':'兩個球面交出紅色的圓，在平面 $x=2$ 上。',note:'拖曳可以旋轉。'});
F.sph2=dfig(D.sph,{k:0});F.sph3=dfig(D.sph,{k:1});
/* 衛星與地面 */
const satPic=(pos,lab)=>{let h=pg(Array.from({length:41},(_,i)=>{const a=(22+i*3.4)*RD;return[165+75*Math.cos(a),Math.min(198,205-75*Math.sin(a))]}),'#eef3fd','b',1.6)+tx([165,185],'地球',11);const P=[165,130];pos.forEach((p,i)=>{h+=ln(p,P,'m',1,DS)+rc(p[0]-7,p[1]-4,14,8,'b')+rc(p[0]-19,p[1]-3,10,6,'f')+rc(p[0]+9,p[1]-3,10,6,'f')+(lab?tx([p[0],p[1]-13],'衛星 '+(i+1),9):'')});return svg('0 0 330 200',h+star(P)+tx([180,122],'接收器 (x, y, z)',10,'k','start'),'衛星與地面接收器')};
F.sat=()=>satPic([[35,55],[115,20],[215,18],[298,60]],1);
/* 幾何分布 */
const geo=th=>{const e=14,a=th/2*RD,o=[165,105],u=[Math.cos(a),-Math.sin(a)],v=[Math.cos(a),Math.sin(a)],pp=(x,y)=>[o[0]+x,o[1]+y];const strip=(d,c)=>{const n=[-d[1],d[0]],L=260,q=(s,t)=>pp(d[0]*s+n[0]*t,d[1]*s+n[1]*t);return pg([q(-L,-e),q(L,-e),q(L,e),q(-L,e)],c,'n',0,'fill-opacity=".3"')+ln(q(-L,-e),q(L,-e),c,1)+ln(q(-L,e),q(L,e),c,1)};const P=e/Math.sin(a),R=e/Math.cos(a);return clip(4,4,322,202,strip(u,'b')+strip(v,'o'))+pg([pp(P,0),pp(0,R),pp(-P,0),pp(0,-R)],'#f8d7d2','r',1.8)+cr(o,3,'k')};
const half=th=>100/Math.sin(th/2*RD);
D.geo=dm('兩條帶子的重疊範圍',{v:'0 0 330 210',s:{t:90},sl:[['t','夾角 <i>θ</i>',10,150,5,v=>v+'°']],d:s=>geo(s.t)+tx([12,16],'每個距離誤差 ±100 公尺',9,'k','start'),i:s=>[['離中心最遠',Math.round(Math.max(half(s.t),100/Math.cos(s.t/2*RD)))+' 公尺'],['重疊面積',fx(4/Math.sin(s.t*RD),1)+' 萬平方公尺']],note:'θ 是從接收器看兩個測站的方向夾角。帶子很窄的一段，圓弧可以看成直線。'});
F.geo=dfig(D.geo,{});
F.g90=['(1) 夾角 90°',()=>svg('0 0 330 210',geo(90),'夾角 90 度')];F.g20=['(2) 夾角 20°',()=>svg('0 0 330 210',geo(20),'夾角 20 度')];
/* 講義圖 */
H.island=F.island;H.err=()=>svg('0 0 330 220',zoom(Re({a:4,b:-3,c:3}),{star:0,fill:0}),'誤差三角形放大圖');H.tri=F.tri;H.axis=()=>svg('0 0 250 210',axisDraw(7,1,5,{line:0}).replace(/<circle [^>]*fill="#c62f2f"[^>]*\/>/g,''),'兩個圓');H.sat=()=>satPic([[28,70],[70,36],[120,18],[210,18],[262,36],[302,70]],0);H.g90=F.g90[1];H.g20=F.g20[1];H.time=()=>svg('0 0 330 130',D.time.cfg.d({t:0}),'衛星與接收器');
H.campus=()=>{const P=(x,y)=>[20+20*(x+6),300-20*(y+6)];let h='';for(let x=-6;x<=13;x++)h+=ln(P(x,-6),P(x,8),x?'l':'m',x?.7:1.3)+(x%2==0?tx([P(x,0)[0],292+18],String(x),8,'m'):'');for(let y=-6;y<=8;y++)h+=ln(P(-6,y),P(13,y),y?'l':'m',y?.7:1.3)+(y%2==0?tx([11,P(0,y)[1]],String(y),8,'m'):'');[[0,0,'校門 A',8,11],[7,1,'圖書館 B',6,11],[0,8,'球場 C',8,-9]].forEach(a=>{const p=P(a[0],a[1]);h+=rc(p[0]-3.5,p[1]-3.5,7,7,'k')+tx([p[0]+a[3],p[1]+a[4]],a[2],9.5,'k','start')});return svg('0 0 410 320',h,'校園方格地圖')};
F.campus=H.campus;

const PL=(x,y)=>[150+12*x,110-12*y];
D.prStd=pr('練習：讀出圓心和半徑',()=>{const h=rint(-6,6),k=rint(-6,6),r=rint(2,9),F_=h*h+k*k-r*r,eq=`x^2+y^2${term(-2*h,'x')}${term(-2*k,'y')}${term(F_,'')}=0`,m=rint(0,2),ask=['半徑','圓心的 $x$ 坐標','圓心的 $y$ 坐標'][m];return{q:`圓 $${eq}$ 的${ask}是多少？`,a:[r,h,k][m],s:`配方得 $(x-(${h}))^2+(y-(${k}))^2=${r*r}$。\n圓心 $(${h},${k})$，半徑 $${r}$。`}});
const rad3=n=>{let h=K.map(k=>circ(ST[k],RR[k],CC[k],1.4)).join('');if(n>=1)h+=radl(ST.A,ST.B,5,6);if(n>=2)h+=radl(ST.A,ST.C,5,5);return map(h)+(n>=3?star(M(...TP)):'')};
D.why3=st('一步一步算出寶藏',{v:MV,s:[{t:'三個圓：\n$x^2+y^2-4x-4y-17=0$\n$x^2+y^2-22x-12y+121=0$\n$x^2+y^2-2x-18y+57=0$',d:()=>rad3(0)},{t:'第一式減第二式：$9x+4y=69$。',d:()=>rad3(1)},{t:'第一式減第三式：$-x+7y=37$。',d:()=>rad3(2)},{t:'解聯立得 $x=5$、$y=6$。',d:()=>rad3(3)},{t:'代回燈塔的圓：$(5-2)^2+(6-2)^2=25$，成立。'}]});
D.prSph=pr('練習：兩球相減',()=>{let a,r,s;do{a=rint(3,10);r=rint(4,9);s=rint(4,9)}while(!(Math.abs(r-s)<a&&a<r+s));const n=r*r-s*s+a*a,d=2*a,g=(x,y)=>y?g(y,x%y):Math.abs(x),k=g(n,d),N=n/k,M_=d/k,f=M_==1?String(N):(N<0?'-':'')+`\\dfrac{${Math.abs(N)}}{${M_}}`;return{q:`$x^2+y^2+z^2=${r*r}$ 和 $(x-${a})^2+y^2+z^2=${s*s}$ 的交圓在平面 $x=k$ 上。$k$ 是多少？\n（分數，或小數第二位）`,a:n/d,tol:.006,as:f,s:`兩式相減得 $${d}x-${a*a}=${r*r-s*s}$，所以 $x=${f}$。`}});
/* ===== 會動的圖 ===== */
const c01=x=>Math.max(0,Math.min(1,x)),cs=d=>Math.cos(d*RD),sn=d=>Math.sin(d*RD);
D.askOne=ask('只知道離燈塔 5 公里',{q:'登山客說：「我離燈塔剛好 $5$ 公里。」他可能在幾個地方？',o:['1 個','4 個','無限多個'],a:2,ms:3200,v:'0 0 330 200',d:t=>{const O=[165,104],r=76,a=360*t,P=[O[0]+r*cs(a),O[1]-r*sn(a)];let h=rc(0,0,330,200,'#eaf4fd','n');if(t>0)h+=pt(Array.from({length:91},(_,i)=>[O[0]+r*cs(a*i/90),O[1]-r*sn(a*i/90)]),'r',3);return h+ln(O,P,'b',2)+tx([(O[0]+P[0])/2,(O[1]+P[1])/2-9],'5 公里',11,'b')+PX.tower(O[0],O[1]+8,32)+tx([O[0],O[1]+19],'燈塔',11)+PX.man(P[0],P[1]+10,30,{c:'r'})+(t>=1?tx([262,24],'整個圓都可以',12,'r'):'')},r:'方向沒有限制，圓上每一點離燈塔都是 $5$ 公里。'});
D.slide=dm('圓心慢慢靠近',{v:'0 0 330 200',s:{t:0,a:5,b:4},loop:['t',0,1.1,.09],sl:[['a','半徑 <i>r</i>₁',2,6,1],['b','半徑 <i>r</i>₂',2,6,1]],d:s=>{const d=Math.round((12-12*c01(s.t))*10)/10,k=10,x0=165-d*k/2,A=[x0,76],B=[x0+d*k,76],P=inter([0,0],s.a,[d,0],s.b),X=v=>45+20*v,lo=Math.abs(s.a-s.b),hi=s.a+s.b;return cr(A,s.a*k,'n','b',2)+cr(B,s.b*k,'n','o',2)+ln(A,B,'m',1,DS)+cr(A,3,'b')+cr(B,3,'o')+P.map(p=>cr([x0+p[0]*k,76-p[1]*k],4.5,'r')).join('')+ln([X(0),166],[X(12),166],'k',1.4)+ln([X(lo),166],[X(Math.min(12,hi)),166],'r',6)+[0,lo,hi,12].filter((v,i,a)=>v<=12&&a.indexOf(v)===i).map(v=>ln([X(v),161],[X(v),171],'k',1)+tx([X(v),182],String(v),10,'m')).join('')+pg([[X(d),160],[X(d)-5,150],[X(d)+5,150]],'k','n')+tx([(X(lo)+X(Math.min(12,hi)))/2,194],'這一段有 2 個交點',10,'r')},i:s=>{const d=Math.round((12-12*c01(s.t))*10)/10;return[['圓心距 $d$',fx(d,1)],['交點',inter([0,0],s.a,[d,0],s.b).length+' 個']]},note:'看紅色交點和下面的數線：圓心距落在兩半徑的差與和之間才有 2 個交點。所以只要比三個數。'});
D.compass=dm('三個圓一個一個畫',{v:MV,s:{t:0},loop:['t',0,4,.55],d:s=>{let h='';K.forEach((k,i)=>{const f=c01(s.t-i);if(!f)return;const C=M(...ST[k]),r=RR[k]*20,a=360*f;h+=pt(Array.from({length:91},(_,j)=>[C[0]+r*cs(a*j/90),C[1]-r*sn(a*j/90)]),CC[k],2.2);if(f<1){const P=[C[0]+r*cs(a),C[1]-r*sn(a)];h+=ln(C,P,'k',1.2)+cr(P,3.5,'k')}});let m=map(h);if(s.t>=2&&s.t<3)inter(ST.A,5,ST.B,6).forEach(p=>m+=cr(M(...p),5,'r'));if(s.t>=3)m+=star(M(...TP));return m},i:s=>s.t<1?'第一個圓：整圈都可能。':s.t<2?'畫第二個圓。':s.t<3?'剩下兩個點（紅點）。':'第三個圓只通過其中一點。',note:'看紅點：兩個圓留下兩點，第三個圓只通過其中一點。所以第三個距離用來挑答案。'});
const lerpE=t=>{const u=c01(t/.4),v=c01((t-.65)/.3);return{a:4*u,b:3*u-6*v,c:3*u}};
D.askErr=ask('寶藏一定在小三角形裡嗎？',{q:'星號是寶藏真正的位置。三段距離都量錯幾百公尺時，星號一定在紅色小三角形裡面嗎？',o:['一定在','一定不在','不一定'],a:2,ms:6000,v:'0 0 330 220',d:t=>{const e=lerpE(t),m=v=>(v>0?'+':'')+Math.round(v)*100;return zoom(Re(e))+(t?rc(222,6,102,48,'#fff','m',1,'rx="5"')+tx([228,18],'A：'+m(e.a)+' 公尺',10,'b','start')+tx([228,31],'B：'+m(e.b)+' 公尺',10,'o','start')+tx([228,44],'C：'+m(e.c)+' 公尺',10,'g','start'):'')},r:'三段都偏長時，星號在三角形裡。B 改成偏短後，星號跑到外面。所以不一定。'});
D.walk=dm('沿紅線走，比兩邊的分數',{v:'0 0 330 210',s:{t:0},loop:['t',0,1,.12],d:s=>{const y=-7+14*(.5-.5*Math.cos(2*Math.PI*s.t)),x=(25-y)/7,f1=x*x+y*y-25,f2=(x-7)**2+(y-1)**2-25,P=G(x,y),bar=(px,v,c,l)=>rc(px,v>0?120-v*1.4:120,18,Math.abs(v)*1.4,c,'n')+tx([px+9,196],l,11,c);return axisDraw(7,1,5)+ln(P,G(0,0),'b',1.4)+ln(P,G(7,1),'o',1.4)+cr(P,5,'k')+tx([P[0]+11,P[1]-4],'P',12)+ln([264,120],[322,120],'k',1.2)+bar(270,f1,'b','甲')+bar(298,f2,'o','乙')+tx([293,20],'分數',11)},i:s=>{const y=-7+14*(.5-.5*Math.cos(2*Math.PI*s.t)),x=(25-y)/7;return[['甲圓分數',fx(x*x+y*y-25,1)],['乙圓分數',fx((x-7)**2+(y-1)**2-25,1)]]},note:'看右邊兩根長條：P 在紅線上時永遠一樣高，交點處都是 0。所以兩式相減就是這條線。'});
D.askUs=ask('鐘差 1 微秒，差多遠？',{q:'光每秒走約 $3\\times10^8$ 公尺。時間差 $1$ 微秒（百萬分之一秒），距離差多少？',o:['3 公尺','30 公尺','300 公尺'],a:2,ms:3000,v:'0 0 330 170',d:t=>{const X=m=>20+m*.96;let h=ln([20,110],[308,110],'k',1.6);for(const m of[0,100,200,300])h+=ln([X(m),105],[X(m),115],'k',1)+(t?tx([X(m),128],m+' m',10,'m'):'');h+=rc(20,34,66,26,'f','b',1.2,'rx="4"')+tx([53,47],fx(t,2)+' 微秒',11)+PX.phone(319,104,24);if(t>0){h+=ln([20,90],[X(300*t),90],'r',3)+cr([X(300*t),90],6,'r')}else h+=cr([20,90],6,'r')+tx([175,76],'光從這裡出發，1 微秒後在哪？',11);if(t>=1){for(let i=0;i<3;i++)h+=rc(X(i*100),140,95,16,'#dcefdc','g',1);h+=tx([165,166],'大約三座足球場的長度',10,'g')}return h},r:'$3\\times10^8\\times10^{-6}=300$ 公尺。'});
D.clk.cfg.play=['k',0,10,3];
{const d0=D.clk.cfg.d,i0=D.clk.cfg.i,R_=s=>({...s,k:Math.round(s.k)});D.clk.cfg.d=s=>d0(R_(s));D.clk.cfg.i=s=>i0(R_(s))}
D.clk.cfg.sl[0][5]=v=>fx(Math.round(v)/10,1)+' 公里';
D.clk=dm(D.clk.t,D.clk.cfg);
const hbPt=(d,t)=>{const L=hb(d).filter(p=>p[0]>=24&&p[0]<=256&&p[1]>=20&&p[1]<=212),u=(.5-.5*Math.cos(2*Math.PI*t))*(L.length-1),i=Math.min(L.length-2,Math.floor(u)),f=u-i,P=[L[i][0]+(L[i+1][0]-L[i][0])*f,L[i][1]+(L[i+1][1]-L[i][1])*f];return{P,pa:dist(P,M(...ST.A))/20,pb:dist(P,M(...ST.B))/20}};
D.hypRun=dm('沿曲線走，兩段距離一起變',{v:'0 0 330 236',s:{t:0,d:-3},loop:['t',0,1,.1],sl:[['d','<i>PA</i> − <i>PB</i>',-6,6,1,v=>v+' 公里']],d:s=>{const{P,pa,pb}=hbPt(s.d,s.t),bar=(x,v,c,l)=>rc(x,206-v*13,13,v*13,c,'n')+tx([x+6,218],l,10,c);return grid()+inmap(pt(hb(s.d),'r',2))+ln(P,M(...ST.A),'b',2)+ln(P,M(...ST.B),'o',2)+cr(P,5,'k')+sta('A')+sta('B')+tx([P[0],P[1]-11],'P',12)+bar(282,pa,'b','PA')+bar(305,pb,'o','PB')},i:s=>{const{pa,pb}=hbPt(s.d,s.t);return[['$PA$',fx(pa,1)],['$PB$',fx(pb,1)],['$PA-PB$',String(s.d)]]},note:'看兩根長條一起長高、相差不變。所以相減後鐘的誤差不見了，位置落在這條曲線上。'});
D.grow=dm('球一個一個長大',{v:'0 0 330 232',s:{t:0,yaw:-35,pit:16},rot:1,loop:['t',0,3,.3],d:s=>{const q=prj(s,8.5,[165,116]),Q=p=>q(sub(p,[3,2,0])),r1=7*(.3+.7*c01(s.t)),r2=9*(.3+.7*c01(s.t)),r3=7*c01((s.t-1.3)/.9);let h='';[[[0,0,0],r1,'#2352c8'],[[8,0,0],r2,'#b86a00'],[[0,6,0],r3,'#19794a']].forEach(([c,r,col])=>{if(r<.2)return;h+=cr(Q(c),r*8.5,col,col,1.4,'fill-opacity=".07"')+cr(Q(c),2.8,col)});const x=(r1*r1-r2*r2+64)/16,rr=r1*r1-x*x;if(r1+r2>8&&rr>0){const R=Math.sqrt(rr);h+=pt(Array.from({length:73},(_,i)=>Q([x,R*Math.cos(i*5*RD),R*Math.sin(i*5*RD)])),'r',2.4);const y=(r1*r1-r3*r3+36)/12,zz=rr-y*y;if(r3>.2&&zz>0)for(const z of[Math.sqrt(zz),-Math.sqrt(zz)])h+=cr(Q([x,y,z]),5,'k')}return h},i:s=>s.t<.3?'兩個球還小。':s.t<1.6?'兩球相交：一個紅色的圓。':s.t<2.2?'第三個球長大，切過紅圓。':'剩下兩個點（黑點）。',note:'看兩球先交出紅圈，第三球切過圈只剩兩個黑點。所以三顆衛星還要再分辨一次。可拖曳旋轉。'});
const geoTh=t=>10+140*(.5-.5*Math.cos(2*Math.PI*t));
D.geoRun=dm('夾角一直改變',{v:'0 0 330 170',s:{t:.25},loop:['t',0,1,.09],d:s=>{const th=Math.round(geoTh(s.t));return`<g transform="translate(0 30) scale(.52)">${geo(th)}</g>`+`<g transform="translate(172 8)">`+plt({x:[0,180],y:[0,25],w:155,h:155,L:24,xt:[30,90,150],yt:[5,10,20],xl:'θ',yl:'面積（萬 m²）'},(P,fn)=>fn(a=>4/Math.sin(a*RD),'r',10,170)+cr(P(th,4/Math.sin(th*RD)),4.5,'k'))+'</g>'+tx([86,20],'θ＝'+th+'°',12)},i:s=>{const th=Math.round(geoTh(s.t));return[['夾角',th+'°'],['重疊面積',fx(4/Math.sin(th*RD),1)+' 萬平方公尺']]},note:'看紅色菱形和右圖黑點：兩帶愈接近平行，菱形拉得愈長。所以衛星方向要分得開。'});
/* 圓的標準式：點繞一圈，兩股平方和不變 */
D.eqRun=dm('圓上的點走一圈',{v:'0 0 330 190',s:{t:0},loop:['t',0,1,.11],d:s=>{const O=[108,100],r=72,a=20+360*s.t,P=[O[0]+r*cs(a),O[1]-r*sn(a)],Q=[P[0],O[1]],X=25*cs(a)**2,Y=25*sn(a)**2,bar=(x,v,c,l)=>rc(x,160-v*5,26,v*5,c,'n')+tx([x+13,174],l,10,c);return cr(O,r,'n','k',1.6)+ln(O,Q,'b',3)+ln(Q,P,'o',3)+ln(O,P,'r',2)+cr(O,3.5,'k')+cr(P,5,'r')+tx([P[0]+(cs(a)<0?-10:10),P[1]-(sn(a)<0?-10:10)],'(x, y)',10)+tx([O[0]-8,O[1]+12],'(h, k)',10)+ln([214,160],[322,160],'k',1.2)+ln([214,35],[322,35],'r',1.4,DS)+bar(222,X,'b','橫²')+bar(268,Y,'o','直²')+tx([268,24],'和永遠是 r²＝25',10,'r')},i:s=>{const a=(20+360*s.t)*RD,X=Math.round(250*Math.cos(a)**2)/10;return[['$(x-h)^2$',fx(X,1)],['$(y-k)^2$',fx(25-X,1)],['相加','25.0']]},note:'看兩根長條：一根變高時另一根變矮，加起來固定是 25。所以圓上的點都滿足同一條方程式。'});

/* 照片疊圖：兩滴雨的波紋長大（照片斜拍，地面的圓畫成橢圓） */
const RK=.36,el=(c,r)=>Array.from({length:73},(_,i)=>[c[0]+r*cs(i*5),c[1]+RK*r*sn(i*5)]);
D.phRain=pho('ph-3-3-rain','兩圈波紋長大，什麼時候碰到？',{o:(t,s)=>{if(t<=0)return'';const A=[375,247],B=[538,277],r=40+110*c01(t/.85),gx=B[0]-A[0],gy=(B[1]-A[1])/RK,d=Math.hypot(gx,gy);let h=hl(el(A,r),'b',5,1)+hl(el(B,r),'o',5,1)+hl([A,B],'k',3)+cr(A,8,'b','#fff',3)+cr(B,8,'o','#fff',3);const q=inter([0,0],r,[gx,gy],r);q.forEach(p=>h+=cr([A[0]+p[0],A[1]+p[1]*RK],12,'r','#fff',4));return h+ht([450,520],q.length==2?'碰到以後：兩個交點':q.length?'剛好碰到：1 個點':'還沒碰到：0 個點',40,'r')},note:'看紅點：兩圈先分開，半徑和超過圓心距就交出兩點。照片斜拍，圓畫成橢圓，是示意。'});
F.phRain=dfig(D.phRain,{t:1});
/* 照片疊圖：窄巷裡的衛星方向 */
D.phCanyon=pho('ph-3-3-canyon','窄巷裡看得到哪些衛星？',{o:(t,s)=>{if(t<=0)return'';const L=[[420,0],[440,240],[420,480],[410,780],[405,1100]],R=[[675,0],[690,420],[716,1140]],S=[[545,120],[580,430],[525,700]],P=[555,1100];let h=hl(hp(L,t*2.5),'o',8)+hl(hp(R,t*2.5),'o',8);if(t>.4)h+=ht([558,290],'天空只剩一條',40,'k');if(t>.55)S.forEach(p=>h+=ln(P,p,'#fff',9)+ln(P,p,'b',5,'stroke-dasharray="18 12"')+cr(p,17,'r','#fff',5));if(t>.55)h+=cr(P,16,'k','#fff',5);if(t>.8)h+=ht([450,1060],'方向擠在一起',44,'r');return h},note:'看紅點（示意衛星）：收得到的都在同一條天空裡，各方向的距離線索太像，位置就容易飄。'});
F.phCanyon=dfig(D.phCanyon,{t:1});

});
