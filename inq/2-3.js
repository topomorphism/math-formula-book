U('2-3',(D,F,H)=>{
const OX=90,OY=206,SZ=176,W=p=>[OX+p[0]*SZ,OY-p[1]*SZ],Wi=q=>[(q[0]-OX)/SZ,(OY-q[1])/SZ],SQ=[[0,0],[1,0],[1,1],[0,1]],V1='0 0 330 224';
const lb=(p,l,s=11,c='k')=>tx(p,l.replace('′','<tspan style="font-style:normal;font-family:sans-serif">′</tspan>'),s,c,'middle','v');
const nrm=a=>{const l=Math.hypot(...a);return[a[0]/l,a[1]/l]},d2=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* 摺痕：直線 n·x=c；rf 是對稱點 */
const rf=(p,L)=>{const k=2*(L.n[0]*p[0]+L.n[1]*p[1]-L.c);return[p[0]-k*L.n[0],p[1]-k*L.n[1]]};
const bis=(a,b)=>{const n=nrm([b[0]-a[0],b[1]-a[1]]);return{n,c:n[0]*(a[0]+b[0])/2+n[1]*(a[1]+b[1])/2}};
const clip=(P,L,s)=>{const o=[],f=p=>s*(L.n[0]*p[0]+L.n[1]*p[1]-L.c);P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=f(a),v=f(b);if(u>=-1e-9)o.push(a);if(u*v<-1e-12)o.push([a[0]+(b[0]-a[0])*u/(u-v),a[1]+(b[1]-a[1])*u/(u-v)])});return o};
const crease=(L,c='r',w=1.6)=>{const P=clip(SQ,L,1).filter(p=>Math.abs(L.n[0]*p[0]+L.n[1]*p[1]-L.c)<1e-7);return P.length<2?'':ln(W(P[0]),W(P[P.length-1]),c,w,'stroke-dasharray="7 3"')};
const paper=()=>pg(SQ.map(W),'#f7f9fd','k',1.2);
/* side＝+1 留下的部分，-1 那一側摺過去 */
const folded=L=>pg(clip(SQ,L,1).map(W),'#f7f9fd','k',1.2)+pg(clip(SQ,L,-1).map(W),'n','m',.8,DS)+pg(clip(SQ,L,-1).map(p=>W(rf(p,L))),'#cfdcf8','b',1.1,'fill-opacity=".72"');
const dot_=(p,l,c='k',dx=8,dy=-8,s=11)=>cr(W(p),2.8,c)+(l?lb([W(p)[0]+dx,W(p)[1]+dy],l,s,c):'');
const ang=p=>Math.atan2(p[1],p[0])/RD,pol=(r,a)=>[r*Math.cos(a*RD),r*Math.sin(a*RD)];
const ray=(a,len,c='k',w=1.3,x='')=>{let t=len;const u=pol(1,a);if(u[0]>1e-9)t=Math.min(t,1/u[0]);if(u[1]>1e-9)t=Math.min(t,1/u[1]);return ln(W([0,0]),W([u[0]*t,u[1]*t]),c,w,x)};
const hh=t=>Math.min(.24,.85*Math.tan(t/3*RD));
const abe=(t,h)=>{const a=t/3,L=h/Math.sin(a*RD),Lc={n:pol(1,a),c:L/2};return{a,L,Lc,B1:rf([0,0],Lc),G1:rf([0,h],Lc),E1:rf([0,2*h],Lc),h}};
const hline=(y,c,w,l,r)=>ln(W([0,y]),W([1,y]),c,w,'')+(l?tx([OX-9,W([0,y])[1]],l,11):'')+(r?tx([OX+SZ+9,W([0,y])[1]],r,11):'');
const corners=()=>tx([OX-9,OY+8],'B',11)+tx([OX+SZ+9,OY+8],'C',11);
const Plab=t=>{const u=pol(1,t),k=Math.min(1/Math.max(u[0],1e-9),1/u[1]);return dot_([u[0]*k,u[1]*k],'P','k',8,-7)};

/* 1 弦三等分 */
D.chord=dm('把弦分成三等分，角有沒有三等分？',{v:'0 0 330 200',s:{t:90},sl:[['t','角度 <i>θ</i>',30,150,5,v=>v+'°']],d:s=>{const r=122,t=s.t,O=[165-r*(Math.cos(t*RD)+0)/2*(t<90?1:.3)-20,160],P=(a,k=r)=>[O[0]+k*Math.cos(a*RD),O[1]-k*Math.sin(a*RD)],A=P(0),B=P(t),C=[1,2].map(i=>[A[0]+(B[0]-A[0])*i/3,A[1]+(B[1]-A[1])*i/3]);
let h=ln(O,A,'k',1.6)+ln(O,B,'k',1.6)+arc(O,r,0,t,'m',1,DS)+ln(A,B,'b',1.6);C.forEach(c=>h+=ln(O,[O[0]+(c[0]-O[0])*r/d2(O,c),O[1]+(c[1]-O[1])*r/d2(O,c)],'r',1.6)+cr(c,3,'b'));[1,2].forEach(i=>h+=ln(O,P(t*i/3),'g',1.2,DS));
return h+cr(O,2.8,'k')+tx([O[0]-9,O[1]+4],'O',11)+tx([A[0]+9,A[1]+4],'X',11)+tx([B[0],B[1]-10],'Y',11)+ln([30,182],[52,182],'r',1.8)+tx([56,182],'分弦的線',10,'r','start')+ln([140,182],[162,182],'g',1.4,DS)+tx([166,182],'真正的三等分線',10,'g','start')},
i:s=>{const a=Math.atan2(Math.sin(s.t*RD),2+Math.cos(s.t*RD))/RD;return[['左、右兩個角',fx(a,1)+'°'],['中間的角',fx(s.t-2*a,1)+'°'],['應該是',fx(s.t/3,1)+'°']]},note:'紅線通過弦 XY 的三等分點。角愈大，中間的角偏得愈多。'});
F.chord=dfig(D.chord,{t:120});
H.chord=()=>{const O=[60,150],r=130,P=a=>[O[0]+r*Math.cos(a*RD),O[1]-r*Math.sin(a*RD)],A=P(0),B=P(90);return svg('0 0 220 170',ln(O,A)+ln(O,B)+ln(A,B,'k',1)+[1,2].map(i=>cr([A[0]+(B[0]-A[0])*i/3,A[1]+(B[1]-A[1])*i/3],2.8,'k')).join('')+tx([O[0]-10,O[1]+5],'O',12)+tx([A[0]+10,A[1]+5],'X',12)+tx([B[0]-11,B[1]],'Y',12),'直角與弦的三等分點')};

/* 2 摺痕是中垂線 */
D.bis=dm('拖曳 A 或 A′，看摺痕怎麼變',{v:V1,s:{a:[.2,.2],b:[.7,.75],u:35},drag:(s,p)=>{const i=nearP([W(s.a),W(s.b)],p,22);if(i<0)return null;const k=i?'b':'a';return q=>{const v=Wi(q),n=v.map(x=>Math.max(.03,Math.min(.97,x)));if(d2(n,s[k=='a'?'b':'a'])>.15)s[k]=n}},sl:[['u','摺痕上的點 <i>Q</i>',0,100,1,v=>'位置 '+v]],
d:s=>{const L=bis(s.a,s.b),P=clip(SQ,L,1).filter(p=>Math.abs(L.n[0]*p[0]+L.n[1]*p[1]-L.c)<1e-7),a=P[0],b=P[P.length-1],t=.05+.9*s.u/100,Q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
return paper()+crease(L)+ln(W(s.a),W(s.b),'m',1,DS)+ln(W(Q),W(s.a),'b',1.4)+ln(W(Q),W(s.b),'g',1.4)+dot_(s.a,'A','b',-10,9)+dot_(s.b,'A′','g',11,-8)+dot_(Q,'Q','r',10,6)},
i:s=>{const L=bis(s.a,s.b),P=clip(SQ,L,1).filter(p=>Math.abs(L.n[0]*p[0]+L.n[1]*p[1]-L.c)<1e-7),a=P[0],b=P[P.length-1],t=.05+.9*s.u/100,Q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return[['QA',fx(d2(Q,s.a)*15)+' 公分'],['QA′',fx(d2(Q,s.b)*15)+' 公分']]},note:'紙張邊長 15 公分。紅色虛線是把 A 摺到 A′ 的摺痕。'});
F.bis=dfig(D.bis,{u:75});H.bis=()=>svg(V1,paper()+dot_([.2,.25],'A','k',-10,8)+dot_([.75,.7],'A′','k',12,-8),'紙上的兩個點');

/* 基本摺法 */
F.f45=['(1) 對摺兩邊：角平分線',()=>{const L={n:pol(1,-55),c:0},u=pol(1,70);return svg('60 0 240 224',paper()+ray(70,1.4,'k',1.6)+ray(0,1,'k',1.6)+crease({n:pol(1,125),c:0})+tx([OX-9,OY+8],'B',12)+arc(W([0,0]),34,0,35,'r')+arc(W([0,0]),42,35,70,'r')+dot_(pol(1,0),'','k'),'把角的一邊摺到另一邊')}];
F.f60=['(2) 摺到中線：60°',()=>{const L={n:pol(1,-60),c:0},L2=bis([1,0],[.5,Math.sqrt(3)/2]);const Q=[.5,Math.sqrt(3)/2];return svg('60 0 240 224',paper()+ln(W([.5,0]),W([.5,1]),'m',1,DS)+crease(L2)+ln(W([0,0]),W(Q),'b',1.8)+ln(W([1,0]),W(Q),'m',1,DS)+dot_(Q,'C′','b',-13,-4)+dot_([1,0],'C','k',9,8)+tx([OX-9,OY+8],'B',12)+arc(W([0,0]),30,0,60,'r')+tx([OX+46,OY-20],'60°',12,'r'),'把右下角摺到中線上')}];

/* 3 摺法步驟 */
const stepD=s=>{const t=s.t,h=hh(t),A=abe(t,h),k=s.k;let o='';
if(k<3){o+=paper()+ray(t,2,'k',1.5);if(k>=1)o+=hline(2*h,'b',1.3,'E','F')+hline(h,'t',1.3,'G','H');o+=corners()+Plab(t);if(k==2)o+=ray(t,2,'p',2.6)+hline(h,'p',2.6)+dot_([0,2*h],'','r')+dot_([0,0],'','r')}
if(k==3){o+=folded(A.Lc)+ray(t,2,'k',1.5)+hline(h,'t',1.3,'G','H')+corners()+Plab(t)+ln(W(A.E1),W(A.B1),'b',1.8)+crease(A.Lc)+dot_(A.B1,'B′','r',9,10)+dot_(A.G1,'G′','r',13,3)+dot_(A.E1,'E′','r',-4,-11)+dot_([0,0],'','k')}
if(k>=4){o+=paper()+ray(t,2,'k',1.5)+hline(2*h,'l',1,'E')+hline(h,'t',1.1,'G','H')+corners()+Plab(t)+ray(A.a*2,2,'r',2)+ray(A.a,2,'r',2)+dot_(A.B1,'B′','r',6,10)+dot_(A.G1,'G′','r',-6,-10)}
return o};
const STEP=['在左下角 B 摺出或畫出 ∠PBC。','橫著摺一次得到 EF，再把底邊 BC 摺到 EF，得到 GH。這時 EG = GB。','目標：同時讓 E 落在 BP 上、B 落在 GH 上。','對準後壓平。記下 B′、G′ 的位置（用筆尖或針輕點）。','打開紙，連 BB′ 和 BG′。兩條紅線把 ∠PBC 分成三等分。'];
D.steps=dm('阿部恒三等分法',{v:V1,s:{t:66,k:0},sl:[['t','要三等分的角',40,85,1,v=>v+'°']],b:[['上一步',s=>{s.k--},'',s=>s.k<=0],['下一步',s=>{s.k++},'pri',s=>s.k>=4]],d:stepD,i:s=>`步驟 ${s.k+1}／5：${STEP[s.k]}`});
F.steps=['(1) 兩條橫摺痕',dfig(D.steps,{k:1})];F.step3=['(2) 兩點同時對準',dfig(D.steps,{k:3})];F.step5=['(3) 打開，連線',dfig(D.steps,{k:4})];
F.abe=dfig(D.steps,{k:3});F.angle=dfig(D.steps,{k:0});
H.angle=()=>svg(V1,paper()+ray(66,2,'k',1.5)+corners()+Plab(66),'紙上的角');
H.s2=dfig(D.steps,{k:1});

/* 4 量量看 */
D.tri=dm('換角度、換摺痕高度，三個角還相等嗎',{v:V1,s:{t:66,f:80,m:0},ch:[['m',['先自己量','顯示角度']]],sl:[['t','∠<i>PBC</i>',35,88,1,v=>v+'°'],['f','橫摺痕的高度',40,100,5,v=>v+'%']],d:s=>{const h=hh(s.t)*s.f/100,A=abe(s.t,h);return paper()+hline(2*h,'l',1,'E')+hline(h,'t',1.1,'G','H')+crease(A.Lc)+ray(s.t,2,'k',1.5)+ray(A.a*2,2,'r',2)+ray(A.a,2,'r',2)+dot_(A.B1,'B′','r',6,10)+dot_(A.G1,'G′','r',-6,-10)+dot_(A.E1,'E′','r',-8,-8)+corners()+Plab(s.t)},
i:s=>{const h=hh(s.t)*s.f/100,A=abe(s.t,h),x=ang(A.B1),y=ang(A.G1);const v=a=>s.m?fx(a,1)+'°':'？';return[['∠B′BC',v(x)],['∠G′BB′',v(y-x)],['∠PBG′',v(s.t-y)],['GB',fx(h*15,1)+' 公分']]}});
F.tri=dfig(D.tri,{t:75});

/* 5 全等 */
const congD=(s,mark=1)=>{const t=75,h=.24,A=abe(t,h),B=[0,0],B1=A.B1,G1=A.G1,E1=A.E1,Dp=[B1[0],0],K=2.1,O=[54,212],V=p=>[O[0]+p[0]*SZ*1.55,O[1]-p[1]*SZ*1.55];
const T=[[B,E1,G1,'#f6d8b0'],[B,G1,B1,'#bcd0f8'],[B,B1,Dp,'#bfe4cc']];let o='';T.forEach((q,i)=>{const on=s.k==i||s.k==3;o+=pg(q.slice(0,3).map(V),on?q[3]:'n','k',on?1.6:.8)});
o+=ln(V(B),V(pol(.76,t)),'k',1.2)+ln(V([0,0]),V([.95,0]),'k',1.2)+ln(V([0,h]),V([.95,h]),'t',1,DS);
const rt=(p,q,r)=>{const u=nrm([q[0]-p[0],q[1]-p[1]]),v=nrm([r[0]-p[0],r[1]-p[1]]),m=.035;return pt([V([p[0]+u[0]*m,p[1]+u[1]*m]),V([p[0]+(u[0]+v[0])*m,p[1]+(u[1]+v[1])*m]),V([p[0]+v[0]*m,p[1]+v[1]*m])],'k',1)};
o+=(mark?rt(G1,B,B1):'')+rt(Dp,B,B1);
if(mark){[[E1,G1],[G1,B1],[B1,Dp]].forEach(([a,b])=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],u=nrm([b[0]-a[0],b[1]-a[1]]),q=V(m),v=[u[1],u[0]];o+=ln([q[0]-v[0]*5,q[1]-v[1]*5],[q[0]+v[0]*5,q[1]+v[1]*5],'r',1.8)})}
const lab=(p,l,dx,dy)=>cr(V(p),2.6,'k')+lb([V(p)[0]+dx,V(p)[1]+dy],l,12);
return o+lab(B,'B',-9,4)+lab(E1,'E′',-12,-4)+lab(G1,'G′',13,-6)+lab(B1,'B′',11,-6)+lab(Dp,'D',2,11)+tx([V(pol(.76,t))[0]+9,V(pol(.76,t))[1]+4],'P',12)+tx([V([.97,h])[0]-4,V([.97,h])[1]-8],'H',11,'t')+tx([V([.97,0])[0]-2,V([.97,0])[1]+9],'C',11)};
D.cong=dm('三個全等的直角三角形',{v:'0 0 330 238',s:{k:3},ch:[['k',["△BE'G'","△BB'G'","△BB'D",'三個一起']]],d:s=>congD(s),i:s=>['$\\angle E\'G\'B=90^\\circ$，$E\'G\'$ 是 $EG$ 摺過去的，長度是 $h$。','$\\angle BG\'B\'=90^\\circ$，$G\'B\'$ 是 $GB$ 摺過去的，長度是 $h$。','$\\angle BDB\'=90^\\circ$，$B\'$ 在 $GH$ 上，所以 $B\'D=h$。','紅色短線表示三段一樣長，都是 $h$。'][s.k]});
F.cong=dfig(D.cong,{});H.cong=()=>svg('0 0 330 238',congD({k:-1},0),'摺好後的三個三角形');

/* 6 鈍角 */
D.obt=dm('鈍角：先對摺，再處理銳角',{v:'0 0 330 190',s:{t:132,k:0},sl:[['t','鈍角 <i>θ</i>',92,176,2,v=>v+'°']],ch:[['k',['① 對摺成兩半','② 每半三等分','③ 兩格合一格']]],d:s=>{const O=[165,165],r=135,P=(a,k=r)=>[O[0]+k*Math.cos(a*RD),O[1]-k*Math.sin(a*RD)],a0=90-s.t/2,q=s.t/6;let o='';
if(s.k==2)[0,2,4].forEach((i,j)=>{const S=[O];for(let m=0;m<=12;m++)S.push(P(a0+q*(i+2*m/12),r*.82));o+=pg(S,['#dfe8fb','#f6d8b0','#bfe4cc'][j],'n')});
o+=ln(O,P(a0),'k',1.8)+ln(O,P(a0+s.t),'k',1.8);o+=ln(O,P(90),'b',1.6,DS);
if(s.k==1)[1,2,4,5].forEach(i=>o+=ln(O,P(a0+q*i),'r',1.4));
if(s.k==2)[2,4].forEach(i=>o+=ln(O,P(a0+q*i),'r',2.2));
if(s.k==1)[0,1,2,3,4,5].forEach(i=>o+=tx(P(a0+q*(i+.5),r*.72),String(i+1),11,'m'));
return o+cr(O,2.8,'k')+tx([O[0],O[1]+13],'B',11)},
i:s=>s.k==0?`對摺得到兩個銳角，各是 $${s.t/2}^\\circ$。`:s.k==1?`每個銳角用前面的方法三等分，每一格是 $\\theta/6=${fx(s.t/6,1)}^\\circ$。`:`每兩格合成一份，每份是 $\\theta/3=${fx(s.t/3,1)}^\\circ$。`});
F.obt=dfig(D.obt,{k:2});

/* 8 尺規開根號 */
F.sqrt=()=>{const u=44,a=4,O=[35,140],A=[O[0]+a*u,140],E=[A[0]+u,140],M=[(O[0]+E[0])/2,140],r=(E[0]-O[0])/2,H_=[A[0],140-2*u];return svg('0 0 300 172',arc(M,r,0,180,'b',1.8)+ln(O,E,'k',1.6)+ln(A,H_,'r',2.2)+ln(O,H_,'m',1,DS)+ln(H_,E,'m',1,DS)+cr(M,2.4,'m')+[O,A,E,H_].map(p=>cr(p,2.8,'k')).join('')+tx([(O[0]+A[0])/2,151],'a',12)+tx([(A[0]+E[0])/2,151],'1',12)+tx([A[0]-20,H_[1]+46],'√a',13,'r'),'用半圓作出 a 的平方根')};
H.sqrt=()=>F.sqrt().replace('√a','?');F.cong0=()=>svg('0 0 330 238',congD({k:-1},0),'摺好後的三個三角形');

/* 10 有理根 */
F.root=(blank)=>plot({x:[-1.1,1.1],y:[-3.5,2],w:300,h:180,xt:[-1,-.5,.5,1],yt:[-3,-2,-1,1]},(P,fn)=>fn(x=>8*x*x*x-6*x-1,'b',-1.1,1.1,2)+[20,140,260].map(a=>cr(P(Math.cos(a*RD),0),3.6,'r')).join('')+tx([P(.94,0)[0]-4,P(0,0)[1]-12],'cos 20°',10,'r','end')+(blank===true?'':tx([P(.5,-3)[0],P(0,-2.6)[1]],'y = 8x³ − 6x − 1',10,'b')),'y=8x³−6x−1 的圖形');

/* 11 邊滑邊找 */
const slideG=s=>{const t=[45,60,75][s.a],h=.2,x=s.x/100,B1=[x,h],L=bis([0,0],B1),E1=rf([0,.4],L),u=pol(1,t);return{t,h,x,B1,L,E1,d:u[0]*E1[1]-u[1]*E1[0],best:h/Math.tan(t/3*RD)}};
D.slide=dm('讓 B′ 在 GH 上滑動，找出 E′ 落在 BP 的位置',{v:V1,s:{a:1,x:85,m:0},ch:[['a',['∠PBC＝45°','60°','75°']]],sl:[['x','<i>B′</i> 的位置',24,100,1,v=>fx(v*.15,1)+' 公分']],b:[['顯示／隱藏所有摺痕',s=>{s.m=1-s.m}]],
d:s=>{const g=slideG(s);let o=s.m?paper():folded(g.L);if(s.m){for(let v=4;v<=100;v+=4)o+=crease(bis([0,0],[v/100,g.h]),'#9fb4e6',.8)}o+=ray(g.t,2,'k',1.5)+hline(g.h,'t',1.2,'G','H')+corners()+Plab(g.t)+crease(g.L,'r',1.8)+dot_(g.B1,'B′','r',9,10)+dot_([0,.4],'E','k',-11,0);
const E=g.E1;return o+dot_(E,'E′',Math.abs(g.d)<.008?'g':'p',-12,-8)},
i:s=>{const g=slideG(s),d=Math.abs(g.d)*15;return `E′ 到直線 BP：${fx(d,1)} 公分（${d<.12?'幾乎對準了':g.d>0?'在上方':'在下方'}）。∠B′BC＝${fx(ang(g.B1),1)}°。`}});
F.par=()=>{const h=.4,S=110,P=p=>[165+p[0]*S,88-p[1]*S];let o='';
for(let i=-10;i<=10;i++){const v=i*.11,L=bis([0,0],[v,h]),f=x=>(L.c-L.n[0]*x)/L.n[1];let a=-1.35,b=1.35;const xs=y=>(L.c-L.n[1]*y)/L.n[0];if(Math.abs(L.n[0])>1e-9){const u=xs(.7),w=xs(-.9);a=Math.max(a,Math.min(u,w));b=Math.min(b,Math.max(u,w))}o+=ln(P([a,f(a)]),P([b,f(b)]),'#8ea6dc',.8)+cr(P([v,h]),1.8,'t')}
const Q=[];for(let i=0;i<=60;i++){const x=-.98+1.96*i/60;Q.push(P([x,(h*h-x*x)/(2*h)]))}
o+=ln(P([-1.35,h]),P([1.35,h]),'t',1.4)+pt(Q,'r',2.4)+cr(P([0,0]),3.6,'k')+tx([P([0,0])[0],P([0,0])[1]+12],'B',11)+tx([P([1.42,h])[0],P([1.42,h])[1]],'H',11)+tx([P([-1.42,h])[0],P([-1.42,h])[1]],'G',11);return svg('0 0 330 200',o,'摺痕圍出拋物線')};

/* 12 芳賀定理 */
D.haga=dm('把左下角摺到上邊',{v:V1,s:{m:50},sl:[['m','<i>M</i> 在上邊的位置 <i>m</i>',20,80,1,v=>v+'%']],d:s=>{const m=s.m/100,M=[m,1],L=bis([0,0],M),Q=[1,1-2*m/(1+m)],K=[0,(1+m*m)/2];
return folded(L)+crease(L)+pg([[0,1],K,M].map(W),'n','o',2)+pg([[1,1],M,Q].map(W),'n','g',2)+dot_(M,'M','r',0,-10)+dot_(Q,'Q','r',10,0)+dot_(K,'K','k',-10,0)+dot_([0,1],'D','k',-9,-6)+dot_([1,1],'T','k',9,-6)+tx([OX-9,OY+8],'B',11)+tx([OX+SZ+9,OY+8],'C',11)},
i:s=>{const m=s.m/100;return[['DM',fx(m,2)],['DK',fx((1-m*m)/2,2)],['TQ',fx(2*m/(1+m),2)]]},note:'正方形邊長當作 1。M 在中點時，TQ 剛好是 2/3。'});
F.haga=dfig(D.haga,{});
H.haga=()=>svg(V1,paper()+dot_([.5,1],'M','k',0,-10)+dot_([0,1],'D','k',-9,-6)+dot_([1,1],'T','k',9,-6)+tx([OX-9,OY+8],'B',12)+tx([OX+SZ+9,OY+8],'C',12),'正方形與上邊中點');

/* 13 立方倍積 */
const dblG=s=>{const p=s.p/1000,C=[1,0],P=[0,p],L=bis(C,P);return{p,P,L,R:[1,1/3],R1:rf([1,1/3],L)}};
D.dbl=dm('把 C 摺到左邊，讓 R 落在上面的三等分線',{v:V1,s:{p:300},sl:[['p','<i>C′</i> 的高度',200,700,1,v=>fx(v/10,1)+'%']],d:s=>{const g=dblG(s),R=g.R1;return folded(g.L)+crease(g.L)+hline(1/3,'t',1.1)+hline(2/3,'t',1.4)+dot_(g.P,'C′','r',-12,0)+dot_(g.R,'R','k',10,0)+dot_(R,'R′',Math.abs(R[1]-2/3)<.003?'g':'p',11,-9)+dot_([1,0],'C','k',9,9)+tx([OX-9,OY+8],'B',11)+dot_([0,1],'A','k',-9,-6)},
i:s=>{const g=dblG(s),e=(g.R1[1]-2/3)*15;return[['R′ 離上面的三等分線',Math.abs(e)<.05?'剛好在線上':fx(Math.abs(e),1)+' 公分（'+(e>0?'上方':'下方')+'）'],['AC′ ÷ C′B',fx((1-g.p)/g.p,2)]]},note:'紙張邊長 15 公分。R′ 落在線上時，看看 AC′ ÷ C′B 是多少。∛2 約 1.26。'});
F.dbl=dfig(D.dbl,{p:442});
/* 動手前的圖：只有角與三等分的弦 */
F.chord0=()=>{const O=[60,170],r=130,A=[O[0]+r,O[1]],B=[O[0],O[1]-r],C=[1,2].map(i=>[A[0]+(B[0]-A[0])*i/3,A[1]+(B[1]-A[1])*i/3]);return svg('0 0 240 200',ln(O,A,'k',1.8)+ln(O,B,'k',1.8)+ln(A,B,'b',1.8)+C.map(p=>cr(p,3.6,'b')).join('')+tx([O[0]-10,O[1]+10],'O',12)+tx([A[0]+10,A[1]+8],'X',12)+tx([B[0]-10,B[1]-6],'Y',12),'九十度的角與三等分的弦')};

/* 上課用空白版 */
F.root0=()=>F.root(true);F.bis0=()=>H.bis();
F.obt0=()=>{const O=[165,150],r=130,P=a=>[O[0]+r*Math.cos(a*RD),O[1]-r*Math.sin(a*RD)];return svg('0 0 330 175',ln(O,P(24),'k',1.8)+ln(O,P(156),'k',1.8)+arc(O,30,24,156,'r')+tx([O[0],O[1]-44],'θ',13,'r')+cr(O,2.8,'k')+tx([O[0],O[1]+13],'B',11),'一個鈍角')};

D.sixty=dm('拖曳 C′：什麼時候落在中線上？',{v:V1,s:{p:40},sl:[['p','摺過去後的 ∠<i>C′BC</i>',30,85,1,v=>v+'°']],
drag:(s,p)=>{if(d2(p,W(pol(1,s.p)))>24)return null;return q=>{const v=Wi(q);s.p=Math.max(30,Math.min(85,Math.round(Math.atan2(v[1],v[0])/RD)))}},
d:s=>{const L={n:pol(1,s.p/2+90),c:0},Q=pol(1,s.p),on=s.p==60;return folded(L)+crease(L)+ln(W([.5,0]),W([.5,1]),'t',1.2,DS)+ln(W([0,0]),W(Q),'b',1.8)+ln(W([1,0]),W(Q),'g',1.6)+ln(W([0,0]),W([1,0]),'k',1.4)+dot_(Q,'C′',on?'g':'r',13,-7)+dot_([1,0],'C','k',9,9)+tx([OX-9,OY+8],'B',11)},
i:s=>[['C′B',fx(15,1)+' 公分'],['C′C',fx(30*Math.sin(s.p/2*RD),1)+' 公分'],['C′ 到中線',fx(Math.abs(Math.cos(s.p*RD)-.5)*15,1)+' 公分']],note:'紙張邊長 15 公分。虛線是紙的中線，摺痕通過 B。'});

D.stCong=st('一步一步找全等',{v:'0 0 330 238',s:[
{t:'摺過去長度不變，$E\'G\'$ 來自 $EG$，$G\'B\'$ 來自 $GB$，所以 $E\'G\'=G\'B\'=h$。',d:()=>congD({k:-1},1)},
{t:'$\\angle BGB\'=90^\\circ$ 摺過去是 $\\angle B\'G\'B$，所以 $\\overline{BG\'}\\perp\\overline{E\'B\'}$。'},
{t:'$\\triangle BE\'G\'\\cong\\triangle BB\'G\'$：兩邊和夾角相等（SAS）。',d:()=>congD({k:0},1)},
{t:'$B\'$ 在 $GH$ 上，所以 $B\'D=h=B\'G\'$。',d:()=>congD({k:2},1)},
{t:'$\\triangle BB\'G\'\\cong\\triangle BB\'D$：直角、斜邊、一股相等（RHS）。',d:()=>congD({k:1},1)},
{t:'三個頂角相等，合起來是 $\\angle PBC$，故每個是 $\\dfrac13\\angle PBC$。',d:()=>congD({k:3},1)}]});

/* ===== 會動的圖 ===== */
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const inner=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
/* 翻摺中的點：f＝0 原位，f＝1 落到對稱點 */
const fp=(p,L,f)=>{const q=rf(p,L),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],c=Math.cos(Math.PI*f);return[m[0]+(p[0]-m[0])*c,m[1]+(p[1]-m[1])*c]};
const flap=(L,f)=>pg(clip(SQ,L,1).map(W),'#f7f9fd','k',1.2)+pg(clip(SQ,L,-1).map(W),'n','m',.8,DS)+pg(clip(SQ,L,-1).map(p=>W(fp(p,L,f))),f>.5?'#cfdcf8':'#e9effc','b',1.3,'fill-opacity=".85"');
/* 阿部恒：t 由 0 到 5 */
const abeAnim=(t,th=66)=>{const h=hh(th),A=abe(th,h),f=sm((t-1)/1.4)*(1-sm((t-3)/.9)),r=sm((t-4)/.8),E=[0,2*h],G=[0,h],B=[0,0];
 let o=(f>0?flap(A.Lc,f):paper())+ray(th,2,'k',1.5)+Plab(th);
 if(t>.3)o+=hline(h,'t',1.4,'G','H')+hline(2*h,'l',1,'E');
 const q=p=>f>0?fp(p,A.Lc,f):p;
 if(t>.5&&t<4){o+=ln(W(q(E)),W(q(B)),'p',2.4);o+=dot_(q(E),f>.95?'E′':'','r',-9,-9)+dot_(q(G),'','r')+dot_(q(B),f>.95?'B′':'','r',9,11)}
 if(t>=3)o+=crease(A.Lc,'m',1.2)+dot_(A.B1,'B′','r',9,10)+dot_(A.G1,'G′','r',-7,-10);
 if(r>0){const k=p=>[p[0]*(1+r*.75),p[1]*(1+r*.75)];o+=ln(W(B),W(k(A.B1)),'r',2.2)+ln(W(B),W(k(A.G1)),'r',2.2)}
 return o+tx([OX-9,OY+8],'B',11)+tx([OX+SZ+9,OY+8],'C',11)};
const ABT=['畫出兩條橫摺痕','讓 E 落在 BP、B 落在 GH','記下 B′、G′ 的位置','打開','連線：三等分完成'];
D.abeMove=dm('整個摺法看一次',{v:V1,s:{t:0},loop:['t',0,6,.6],d:s=>abeAnim(s.t),i:s=>[['現在',ABT[s.t<1?0:s.t<2.6?1:s.t<3?2:s.t<4?3:4]]],note:'紫色線段是紙左邊的 E、G、B。摺過去時長度不變。'});
D.askFold=ask('一張紙能把角分成三等分嗎？',{q:'只能摺，不能用量角器。',o:['摺得出來','只能大概','一定做不到'],a:0,ms:6000,v:V1,d:t=>abeAnim(t*5),r:'摺得出來，而且是剛剛好的三等分。為什麼剛好，第二節要證明。'});
/* 摺起來看 QA＝QA′ */
D.foldQ=dm('摺起來，兩段線會重合',{v:V1,s:{t:0,u:70},loop:['t',0,1.8,.4],sl:[['u','摺痕上的點 <i>Q</i>',0,100,1,v=>'位置 '+v]],d:s=>{const a=[.2,.22],b=[.72,.74],L=bis(a,b),P=clip(SQ,L,1).filter(p=>Math.abs(L.n[0]*p[0]+L.n[1]*p[1]-L.c)<1e-7),k=.05+.9*s.u/100,Q=[P[0][0]+(P[P.length-1][0]-P[0][0])*k,P[0][1]+(P[P.length-1][1]-P[0][1])*k],f=sm(s.t),m=fp(a,L,f);
 return flap(L,f)+crease(L)+ln(W(Q),W(b),'g',5,'stroke-opacity=".55"')+ln(W(Q),W(m),'b',2.2)+dot_(b,'A′','g',12,-9)+dot_(m,f>.9?'':'A','b',-10,10)+dot_(Q,'Q','r',11,6)},i:s=>{const a=[.2,.22],b=[.72,.74],L=bis(a,b),P=clip(SQ,L,1).filter(p=>Math.abs(L.n[0]*p[0]+L.n[1]*p[1]-L.c)<1e-7),k=.05+.9*s.u/100,Q=[P[0][0]+(P[P.length-1][0]-P[0][0])*k,P[0][1]+(P[P.length-1][1]-P[0][1])*k],d=fx(d2(Q,a)*15,1)+' 公分';return[['藍線 QA',d],['綠線 QA′',d],['現在',s.t<1?'正在摺':'完全重合']]},note:'A 摺到 A′ 時，Q 在摺痕上沒有動，藍線整條蓋到綠線上。紙張邊長 15 公分。'});
/* 弦三等分：角度掃過去 */
const chA=t=>Math.atan2(Math.sin(t*RD),2+Math.cos(t*RD))/RD;
D.chordGrow=dm('角愈張愈大，三個角差多少？',{v:'0 0 330 196',s:{t:0},loop:['t',0,1.25,.16],d:s=>{const th=30+120*Math.min(1,s.t),O=[122,168],r=100,P=a=>[O[0]+r*Math.cos(a*RD),O[1]-r*Math.sin(a*RD)],A=P(0),B=P(th),C=[1,2].map(i=>[A[0]+(B[0]-A[0])*i/3,A[1]+(B[1]-A[1])*i/3]),a=chA(th),v=[a,th-2*a,a],col=['#bcd0f8','#f6d8b0','#bcd0f8'],Q=[A,...C,B];
 let h='';for(let i=0;i<3;i++)h+=pg([O,Q[i],Q[i+1]],col[i],'n');h+=ln(O,A,'k',1.6)+ln(O,B,'k',1.6)+ln(A,B,'b',2)+C.map(c=>ln(O,c,'r',1.6)+cr(c,3,'b')).join('')+cr(O,2.8,'k')+tx([O[0],O[1]+13],'O',11)+tx([A[0]+9,A[1]+4],'X',11)+tx([B[0]-7,B[1]-8],'Y',11);
 const y0=168,k=1.25;v.forEach((x,i)=>{const X=250+i*25;h+=rc(X,y0-x*k,18,x*k,col[i],'k',1)+tx([X+9,y0+10],['右','中','左'][i],9.5)});h+=ln([244,y0-th/3*k],[324,y0-th/3*k],'g',1.8,DS)+tx([284,y0-Math.max(th/3,th-2*a)*k-9],'綠線：θ/3',9.5,'g');return h},i:s=>{const th=30+120*Math.min(1,s.t),a=chA(th);return[['角度 θ',Math.round(th)+'°'],['左、右',fx(a,1)+'°'],['中間',fx(th-2*a,1)+'°']]},note:'弦被分成一樣長的三段，中間那段離 O 最近，看起來的角就最大。'});
/* 先猜：中間的角 */
D.askMid=ask('中間的角會是幾度？',{q:'直角、弦三等分。先猜中間的角。',o:['比 30° 大','剛好 30°','比 30° 小'],a:0,ms:1800,v:'0 0 240 200',d:t=>{let h=inner(F.chord0());const O=[60,170];if(t>0){h+=[1,2].map(i=>{const c=[60+130*(1-i/3),170-130*i/3];return ln(O,[60+(c[0]-60)*1.35,170+(c[1]-170)*1.35],'r',1.8)}).join('')+arc(O,58,0,26.6*sm(t*3),'b',2)+arc(O,50,26.6,26.6+36.9*sm(t*3-1),'o',3)+arc(O,58,63.4,63.4+26.6*sm(t*3-2),'b',2);if(t>.9)h+=tx([152,152],'26.6°',11,'b')+tx([122,104],'36.9°',12,'o')+tx([84,66],'26.6°',11,'b')}return h},r:'中間約 $36.9^\\circ$，兩邊各約 $26.6^\\circ$。弦等分了，角沒有。'});
/* 量起來像，不代表對 */
D.askZoom=ask('量起來都是 10 度，算成功嗎？',{q:'有人把 $30^\\circ$ 分成三份，用量角器量，三個都像 $10^\\circ$。',o:['成功了','還不能確定','一定失敗'],a:1,ms:2600,v:'0 0 330 190',d:t=>{const O=[20,170],r=280,P=(a,k=r)=>[O[0]+k*Math.cos(a*RD),O[1]-k*Math.sin(a*RD)],a=chA(30),c=[0,a,30-a,30];let h=c.map((x,i)=>ln(O,P(x),i==0||i==3?'k':'r',1.6)).join('')+cr(O,3,'k');
 [0,1,2].forEach(i=>{const m=(c[i]+c[i+1])/2,w=c[i+1]-c[i];h+=tx(P(m,200),t>.8?fx(w,1)+'°':'約 10°',13,t>.8&&i==1?'o':'k')});
 if(t>0){const u=sm(t/.8);h+=arc(O,240,c[1],c[1]+(c[2]-c[1])*u,'o',5)+arc(O,240,c[0],c[1]*u,'b',5)+arc(O,240,c[2],c[2]+(30-c[2])*u,'b',5)}
 if(t>.8)h+=tx([120,24],'弦三等分做出來的',12,'r');return h},r:'這是弦的三等分法，中間多了約 $0.2^\\circ$，量角器看不出來。看起來對，要靠證明才能確定。'});
/* 翻過去就重合 */
D.congFold=dm('把三角形翻過去，就蓋住另一個',{v:'0 0 330 238',s:{t:0},loop:['t',0,3,.45],d:s=>{const t=75,h=.24,A=abe(t,h),B=[0,0],B1=A.B1,G1=A.G1,O=[54,212],V=p=>[O[0]+p[0]*SZ*1.55,O[1]-p[1]*SZ*1.55];
 const mir=(p,a,b)=>{const u=nrm([b[0]-a[0],b[1]-a[1]]),k=(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1];return[2*(a[0]+u[0]*k)-p[0],2*(a[1]+u[1]*k)-p[1]]},fl=(p,a,b,f)=>{const q=mir(p,a,b),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],c=Math.cos(Math.PI*f);return[m[0]+(p[0]-m[0])*c,m[1]+(p[1]-m[1])*c]};
 let o=inner(svg('0 0 1 1',congD({k:-1},0)));o+=pg([B,G1,B1].map(V),'#bcd0f8','k',1.6);const f1=sm(s.t),f2=sm(s.t-1.3);
 if(f1>0)o+=pg([B,G1,fl(B1,B,G1,f1)].map(V),'#f6d8b0',f1<1?'r':'k',f1<1?2.2:1.6,'fill-opacity=".9"')+ln(V(B),V(G1),'p',3);
 if(f2>0)o+=pg([B,B1,fl(G1,B,B1,f2)].map(V),'#bfe4cc',f2<1?'r':'k',f2<1?2.2:1.6,'fill-opacity=".9"')+ln(V(B),V(B1),'p',3);
 [B,G1,B1].forEach(p=>o+=cr(V(p),2.6,'k'));return o},i:s=>[['翻的軸',s.t<1.3?'BG′':'BB′'],['三個頂角',s.t<1?'1 個':s.t<2.3?'2 個相等':'3 個相等']],note:'橘色是藍色沿 BG′ 翻過去的，綠色是藍色沿 BB′ 翻過去的。'});
/* θ 掃過去：圓上的角和三次曲線一起動 */
D.sweep=dm('θ 變大，交點怎麼走？',{v:'0 0 330 200',s:{t:0},loop:['t',0,1.25,.14],sl:[['t','θ',0,1,.01,v=>Math.round(v*180)+'°']],d:s=>{const th=180*Math.min(1,s.t),c=Math.cos(th*RD),x=Math.cos(th/3*RD),O=[58,104],r=46,P=a=>[O[0]+r*Math.cos(a*RD),O[1]-r*Math.sin(a*RD)];
 let h=cr(O,r,'n','m',1)+ln([O[0]-r-6,O[1]],[O[0]+r+6,O[1]],'m',.8)+ln(O,P(th),'g',2)+ln(O,P(th/3),'r',2.4)+ln(P(th/3),[P(th/3)[0],O[1]],'r',1,DS)+ln(O,[P(th/3)[0],O[1]],'r',3.5)+arc(O,16,0,th,'g',1.4)+arc(O,26,0,th/3,'r',1.8)+tx([58,170],'綠：θ　紅：θ/3',10);
 h+='<g transform="translate(118,0)">'+plt({x:[-1.25,1.25],y:[-1.3,1.3],w:212,h:200,xt:[-1,1],yt:[-1,1]},(Q,fn)=>fn(z=>4*z*z*z-3*z,'b',-1.15,1.15,2)+ln(Q(-1.15,c),Q(1.15,c),'g',1.8)+ln(Q(x,c),Q(x,0),'r',1,DS)+cr(Q(x,c),5,'r')+tx([Q(.55,1.15)[0],Q(0,1.22)[1]],'y = 4x³ − 3x',9.5,'b'))+'</g>';return h},i:s=>{const th=180*Math.min(1,s.t);return[['θ',Math.round(th)+'°'],['cos θ',fx(Math.cos(th*RD),2)],['紅點 x＝cos(θ/3)',fx(Math.cos(th/3*RD),2)]]},note:'右圖的綠線高度是 cos θ。紅點是最右邊的交點。'});
/* 尺規作 √3 */
D.sqBuild=dm('用圓規和直尺作出 √3',{v:'0 0 300 180',s:{t:1},play:['t',0,4,.7],d:s=>{const t=s.t,u=52,O=[46,138],A=[O[0]+3*u,138],E=[O[0]+4*u,138],M=[O[0]+2*u,138],H_=[A[0],138-Math.sqrt(3)*u],k=i=>sm(t-i);
 let h=ln(O,[O[0]+4*u*k(0),138],'k',1.8)+cr(O,2.8,'k');if(k(0)>.99)h+=cr(A,3,'k')+cr(E,2.8,'k')+tx([(O[0]+A[0])/2,151],'3',12)+tx([(A[0]+E[0])/2,151],'1',12);
 if(t>1){const a=180*k(1),P=[M[0]+2*u*Math.cos(a*RD),M[1]-2*u*Math.sin(a*RD)];h+=arc(M,2*u,0,a,'b',2)+cr(M,2.6,'m');if(a<179)h+=ln(M,P,'m',1.4)+cr(P,3,'b')}
 if(t>2)h+=ln(A,[A[0],138-(138-H_[1])*k(2)],'r',2.6);if(k(2)>.99)h+=cr(H_,3,'r');if(t>3)h+=ln(O,H_,'m',1,DS)+ln(H_,E,'m',1,DS)+tx([A[0]-20,H_[1]+52],'√3',14,'r');return h},i:s=>[['步驟',['畫長度 3＋1 的線段','以中點為圓心畫半圓','在分點作垂線','高就是 √3'][Math.min(3,Math.floor(s.t))]]]});
/* 摺痕愈疊愈多，出現拋物線 */
D.envelope=dm('讓 B 一直摺到 GH 上',{v:'0 0 330 200',s:{t:0},loop:['t',0,1.35,.13],d:s=>{const h=.4,S=110,P=p=>[165+p[0]*S,88-p[1]*S],seg=v=>{const L=bis([0,0],[v,h]),f=x=>(L.c-L.n[0]*x)/L.n[1],xs=y=>(L.c-L.n[1]*y)/L.n[0];let a=-1.35,b=1.35;if(Math.abs(L.n[0])>1e-9){const u=xs(.7),w=xs(-.9);a=Math.max(a,Math.min(u,w));b=Math.min(b,Math.max(u,w))}return[P([a,f(a)]),P([b,f(b)])]};
 const u=Math.min(1,s.t),v=-1.1+2.2*u,n=Math.floor(u*40+1e-9);let o='';for(let i=0;i<=n;i++)o+=ln(...seg(-1.1+i*.055),'#8ea6dc',.8);o+=ln(P([-1.35,h]),P([1.35,h]),'t',1.4);
 if(s.t<=1)o+=ln(P([0,0]),P([v,h]),'m',1,DS)+ln(...seg(v),'r',2)+cr(P([v,h]),4,'r')+tx([P([v,h])[0],P([v,h])[1]-10],'B′',11,'r');
 else{const Q=[];for(let i=0;i<=60;i++){const x=-.98+1.96*i/60;Q.push(P([x,(h*h-x*x)/(2*h)]))}o+=pt(Q,'r',2.6,`stroke-opacity="${sm((s.t-1)/.2)}"`)}
 return o+cr(P([0,0]),3.6,'k')+tx([P([0,0])[0],P([0,0])[1]+12],'B',11)+tx([P([1.42,h])[0],P([1.42,h])[1]],'H',11)+tx([P([-1.42,h])[0],P([-1.42,h])[1]],'G',11)},i:s=>[['摺過的次數',(Math.floor(Math.min(1,s.t)*40+1e-9)+1)+' 次'],['看到什麼',s.t<=1?'摺痕愈來愈多':'邊界是拋物線']],note:'每一條藍線是一次摺痕。它們沒有畫到的區域，邊界剛好是紅色的拋物線。'});
/* 芳賀定理摺一次 */
D.hagaMove=dm('摺一次，右邊就出現三分點',{v:V1,s:{t:0},loop:['t',0,2.6,.45],d:s=>{const M=[.5,1],L=bis([0,0],M),Q=[1,1/3],f=sm(s.t/1.2),K=[0,.625];let o=flap(L,f)+crease(L)+dot_(M,'M','r',0,-10)+dot_([0,1],'D','k',-9,-6)+dot_([1,1],'T','k',9,-6);
 const b=fp([0,0],L,f);o+=dot_(b,f>.9?'':'B','b',-10,9)+dot_([1,0],'C','k',9,9);if(s.t>1.3)o+=pg([[0,1],K,M].map(W),'n','o',2.4)+pg([[1,1],M,Q].map(W),'n','g',2.4)+dot_(Q,'Q','r',11,0)+dot_(K,'K','k',-10,0);
 if(s.t>1.7){const k=sm((s.t-1.7)/.4);o+=ln(W([1,1]),W([1,1-2/3*k]),'r',4)+tx([W([1,.67])[0]+22,W([1,.67])[1]],'2/3',13,'r')}return o},i:s=>[['TQ',s.t>1.7?'2/3，約 0.67':'摺好才知道']],note:'正方形邊長當作 1。'});
/* 八個候選有理根，一個一個代進去 */
const CAND=[[1,1],[-1,1],[1,2],[-1,2],[1,4],[-1,4],[1,8],[-1,8]],CV=['1','−3','−3','1','−19/8','3/8','−111/64','−17/64'];
D.rootHunt=dm('候選的有理根，一個一個代代看',{v:'0 0 300 200',s:{t:0},loop:['t',0,9.5,.9],d:s=>plt({x:[-1.2,1.2],y:[-3.5,2],w:300,h:200,xt:[-1,-.5,.5,1],yt:[-3,-2,-1,1]},(P,fn)=>{const f=x=>8*x*x*x-6*x-1;let o=fn(f,'b',-1.1,1.1,2)+[20,140,260].map(a=>cr(P(Math.cos(a*RD),0),3.4,'g')).join('');CAND.forEach(([n,d],i)=>{if(s.t<=i)return;const x=n/d,k=sm((s.t-i)*1.4),y=f(x)*k;o+=ln(P(x,0),P(x,y),i==Math.floor(s.t)?'r':'m',1.4)+cr(P(x,y),i==Math.floor(s.t)?5:3,'r')});return o+tx([P(-.5,0)[0],P(0,-2.3)[1]],'y = 8x³ − 6x − 1',10,'b')}),i:s=>{const i=Math.min(7,Math.floor(s.t)),[n,d]=CAND[i];return[['代入 x',(n<0?'−':'')+Math.abs(n)+(d>1?'/'+d:'')],['得到的值',CV[i]],['是根嗎','不是']]},note:'紅點是代入候選值的結果，綠點是真正的三個根。紅點沒有一個落在綠點上。'});

/* 湖面倒影：山頂與倒影對稱於水面遠端那條線 */
const LK=x=>303+x*.005,LP=[[45,150,'b'],[525,215,'r'],[895,108,'p']];
D.phlake=pho('ph-2-3-lake','湖面是一條很大的摺痕',{o:t=>{if(t<=0)return'';const k=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));let h=hl(hp([[0,LK(0)],[900,LK(900)]],k(0,.3)),'o',7);LP.forEach(([x,y,c],i)=>{const u=k(.3+i*.18,.48+i*.18),m=LK(x),X=x>860?x-6:x;if(u<=0)return;h+=cr([X,y],9,c)+hl([[X,y],[X,y+(m-y)*Math.min(1,u*2)]],c,6);if(u>.5){h+=hl([[X,m],[X,m+(m-y)*(u*2-1)]],c,6)}if(u>=1)h+=cr([X,2*m-y],9,c)+[ (y+m)/2,(3*m-y)/2].map(v=>hl([[X-14,v],[X+14,v]],c,5)).join('')});return h+(t>=1?ht([450,LK(450)-18],'水面線',34,'o'):'')},note:'看三組線段：水面線上下兩段一樣長，所以水面線就是山頂和倒影連線的中垂線。照片是斜著拍的，位置是大約的。'});

});
