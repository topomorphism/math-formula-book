U('16-3',(D,F,H)=>{
/* 16-3 一條線分不開怎麼辦 */
const TAU=2*Math.PI,ON='#ef8a34',OFF='#4a5568',HAND='#ffcb3d';
const PTS=[[0,0],[1,0],[0,1],[1,1]],TAR=[0,1,1,0],NM=['(0,0)','(1,0)','(0,1)','(1,1)'];
const step=v=>v>0?1:0,relu=v=>Math.max(0,v),sm=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
const neg=v=>(''+v).replace('-','−');
/* 單位正方形的坐標系：回傳 P(x,y) */
const frame=(cx,cy,K)=>(x,y)=>[cx+(x-.5)*K,cy-(y-.5)*K];
const axes=(P,lo=-.35,hi=1.45)=>ln(P(lo,0),P(hi,0),'l',1.2)+ln(P(0,lo),P(0,hi),'l',1.2)+tx(P(hi,-.12),'x',10,'m')+tx(P(-.12,hi-.12),'y',10,'m');
const dots=(P,o={})=>PTS.map((p,i)=>{const q=P(p[0],p[1]);return cr(q,7,TAR[i]?ON:OFF,'#fff',1.5)+(o.ring?cr(q,11,'n',o.ring(i)?'b':'r',2.6):'')+(o.lab===0?'':tx([q[0]+(p[0]?24:-24),q[1]+(p[1]?-14:14)],NM[i],9,'k'))}).join('');
const legend=(x,y)=>cr([x,y],5,ON)+tx([x+16,y],'亮',10,'k')+cr([x+36,y],5,OFF)+tx([x+52,y],'暗',10,'k');
/* 直線 ax+by+c=0 在方框內的線段，與亮側色塊 */
const clip=(f,lo=-.35,hi=1.45)=>{let Q=[[lo,lo],[hi,lo],[hi,hi],[lo,hi]],out=[];Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length],a=f(p),b=f(q);if(a>0)out.push(p);if((a>0)!=(b>0)){const t=a/(a-b);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return out};
const half=(P,f,col='#fbe3cc')=>{const C=clip(f);return C.length>2?pg(C.map(p=>P(p[0],p[1])),col,'n',0):''};
const lineOf=(P,a,b,c,col='k',w=2,lo=-.35,hi=1.45)=>{const L=[];[[lo,lo,hi,lo],[hi,lo,hi,hi],[hi,hi,lo,hi],[lo,hi,lo,lo]].forEach(([x1,y1,x2,y2])=>{const u=a*x1+b*y1+c,v=a*x2+b*y2+c;if((u>0)!=(v>0)){const t=u/(u-v);L.push(P(x1+(x2-x1)*t,y1+(y2-y1)*t))}});return L.length>1?ln(L[0],L[1],col,w):''};

/* 1 先猜 */
D.askXor=ask('先猜：一條線分得開嗎',{q:'橘色是亮、深灰是暗。能不能畫一條直線，讓亮的都在一邊、暗的都在另一邊？',o:['可以','不可以','看線有多斜'],a:1,ms:4200,v:'0 0 330 190',
 d:t=>{const P=frame(165,97,100);let h=axes(P);if(t){const a=-2.4+(Math.PI/4+2.4)*sm(t),n=[Math.cos(a),Math.sin(a)],c=-(n[0]*.5+n[1]*.5)+.35,f=p=>n[0]*p[0]+n[1]*p[1]+c;h+=half(P,f)+axes(P)+lineOf(P,n[0],n[1],c);const ok=PTS.map((p,i)=>(f(p)>0)==!!TAR[i]);h+=dots(P,{ring:i=>ok[i]})+tx([285,40],'分對 '+ok.filter(x=>x).length+' 個',12,'k')}else h+=dots(P);return h+legend(20,18)},
 r:'怎麼轉、怎麼移，最多分對 $3$ 個。下面會用不等式證明為什麼。'});
/* 2 拖直線 */
D.drag=dm('拖兩個把手，移動直線',{v:'0 0 330 210',s:{p:[-.2,.75],q:[1.25,.2],f:1},b:[['換亮的那一側',s=>{s.f=-s.f},'']],
 init:s=>{s.p=s.p.slice();s.q=s.q.slice()},
 drag:(s,pos)=>{const P=frame(140,108,100);for(const k of['p','q']){const q=P(...s[k]);if(Math.hypot(q[0]-pos[0],q[1]-pos[1])<22)return m=>{const x=Math.max(-.35,Math.min(1.45,(m[0]-140)/100+.5)),y=Math.max(-.35,Math.min(1.45,.5-(m[1]-108)/100)),o=s[k=='p'?'q':'p'];if(Math.hypot(x-o[0],y-o[1])>.1)s[k]=[x,y]}}return null},
 d:s=>{const P=frame(140,108,100),[x1,y1]=s.p,[x2,y2]=s.q,a=-(y2-y1)*s.f,b=(x2-x1)*s.f,c=-(a*x1+b*y1),f=p=>a*p[0]+b*p[1]+c;const ok=PTS.map((p,i)=>(f(p)>1e-9)==!!TAR[i]);return axes(P)+half(P,f)+axes(P)+lineOf(P,a,b,c)+dots(P,{ring:i=>ok[i]})+[s.p,s.q].map(q=>cr(P(...q),9,HAND,'k',1.4)).join('')+tx([285,60],'分對',11,'m')+tx([285,88],ok.filter(x=>x).length+' 個',20,'k')+legend(245,135)+tx([285,160],'橘底＝亮側',9,'m')},
 note:'藍圈表示分對，紅圈表示分錯。試試看能不能四個都是藍圈。'});
F.sum=()=>{const P=frame(150,95,105);return svg('0 0 300 180',axes(P)+ln(P(1,0),P(0,1),ON,2.4)+ln(P(0,0),P(1,1),OFF,2.4)+dots(P)+cr(P(.5,.5),6,HAND,'k',1.4)+tx([238,86],'兩條對角線',9,'k')+tx([238,101],'中點相同',9,'k'),'兩個亮點連線與兩個暗點連線在中點相交')};
/* 3 兩條線 */
const H1=p=>step(p[0]+p[1]-.5),H2=p=>step(p[0]+p[1]-1.5);
D.two=dm('兩條線，兩個問題',{v:'0 0 330 200',s:{m:0},ch:[['m',['第一條線','第二條線','合起來']]],
 d:s=>{const P=frame(130,103,100);let h='';const f1=p=>p[0]+p[1]-.5,f2=p=>p[0]+p[1]-1.5;if(s.m==0)h+=half(P,f1,'#dfe8fb');if(s.m==1)h+=half(P,f2,'#dfe8fb');if(s.m==2){const C=clip(f1),C2=clip(f2);h+=pg(C.map(p=>P(...p)),'#fbe3cc','n',0)+pg(C2.map(p=>P(...p)),'#fff','n',0)}
 h+=axes(P);if(s.m!=1)h+=lineOf(P,1,1,-.5,'b',2.2)+tx(P(1.05,-.3),'線①',10,'b');if(s.m!=0)h+=lineOf(P,1,1,-1.5,'g',2.2)+tx(P(1.45,.3),'線②',10,'g');h+=dots(P);PTS.forEach(p=>{const q=P(...p),v=s.m==0?H1(p):s.m==1?H2(p):step(H1(p)-H2(p)-.5);h+=tx([q[0]+(p[0]?26:-26),q[1]+(p[1]?2:-2)],s.m==2?(v?'亮':'暗'):(v?'是':'否'),11,s.m==2?'k':s.m?'g':'b')});return h+tx([280,80],['至少一個','兩個都是','夾在中間'][s.m],11,'k')+tx([280,98],['往上？','往上？','才亮'][s.m],11,'k')},
 i:s=>[['現在看',['線① x+y=0.5','線② x+y=1.5','兩線之間亮'][s.m]]],note:'依序按三個按鈕。兩個答案合起來，正好圍出中間那一條帶子。'});
F.two=dfig(D.two,{m:2});
F.lines2=()=>{const P=frame(150,100,100);return svg('0 0 300 200',axes(P)+lineOf(P,1,1,-.5,'b',2.2)+lineOf(P,1,1,-1.5,'g',2.2)+tx(P(1.05,-.3),'線①',11,'b')+tx(P(1.45,.3),'線②',11,'g')+dots(P)+legend(14,14),'兩條平行直線和四個點')};
/* 4 搬家 */
const HP=PTS.map(p=>[H1(p),H2(p)]);
D.move=dm('把點搬到新坐標',{v:'0 0 330 200',s:{t:0},loop:['t',0,1.7,.3],
 d:s=>{const u=sm((s.t-.2)/.9),P=frame(150,100,105);let h=axes(P)+(u>=1?half(P,p=>p[0]-p[1]-.5):'')+(u>=1?axes(P)+lineOf(P,1,-1,-.5,'k',2.2):'');PTS.forEach((p,i)=>{const x=p[0]+(HP[i][0]-p[0])*u,y=p[1]+(HP[i][1]-p[1])*u;h+=ln(P(...p),P(x,y),'m',1,DS)+cr(P(x,y),i==2&&u>.98?5:8,TAR[i]?ON:OFF,'#fff',1.5)});PTS.forEach((p,i)=>{if(u<.5)h+=tx([P(...p)[0]+(p[0]?26:-26),P(...p)[1]+(p[1]?-14:14)],NM[i],9,'k')});if(u>=1)h+=tx([P(1,0)[0]+6,P(1,0)[1]+26],'兩個亮點',9,'k')+tx([P(1,1)[0]+14,P(1,1)[1]-14],'暗',10,'k')+tx([P(0,0)[0]-16,P(0,0)[1]+14],'暗',10,'k');return h+tx([285,40],u<.02?'原本 (x, y)':u>=1?'新坐標':'搬家中',11,'k')+(u>=1?tx([285,60],'(h₁, h₂)',11,'k'):'')},
 i:s=>{const u=(s.t-.2)/.9;return[['橫軸',u>=1?'h₁':u>0?'x → h₁':'x'],['縱軸',u>=1?'h₂':u>0?'y → h₂':'y']]},note:'看兩個橘點：搬完後疊在一起。這時一條直線就能分開橘點和灰點。'});
F.move=dfig(D.move,{t:1.4});
/* 5 神經元 */
const NB=[[-3,3,1],[-3,3,1],[-3,3,.5]];
D.neuron=dm('調三個數字，看哪幾點過關',{v:'0 0 330 190',s:{a:1,b:1,c:-15,t:0},sl:[['a','權重 <i>w</i>₁',-2,2,1,neg],['b','權重 <i>w</i>₂',-2,2,1,neg],['c','偏差 <i>b</i>',-25,25,5,v=>neg((v/10).toFixed(1))]],
 d:s=>{const P=frame(235,95,88),c=s.c/10,f=p=>s.a*p[0]+s.b*p[1]+c;let h=half(P,f)+axes(P)+(s.a||s.b?lineOf(P,s.a,s.b,c):'');PTS.forEach(p=>{const on=f(p)>0,q=P(...p);h+=cr(q,8,on?ON:OFF,'#fff',1.5)+tx([q[0]+(p[0]?17:-17),q[1]+(p[1]?-12:12)],on?'1':'0',11,'k')});
 const nx=30,O=[105,95];h+=arw([nx+8,55],[O[0]-20,O[1]-8],'b',Math.abs(s.a)+.6)+arw([nx+8,135],[O[0]-20,O[1]+8],'g',Math.abs(s.b)+.6)+cr([nx,55],11,'f','b',1.4)+tx([nx,55],'x',11)+cr([nx,135],11,'f','g',1.4)+tx([nx,135],'y',11)+cr(O,19,'#fff3cc','k',1.4)+tx(O,'z>0?',10)+arw([O[0]+20,O[1]],[O[0]+48,O[1]],'k',1.6)+tx([72,58],neg(s.a),11,'b')+tx([72,134],neg(s.b),11,'g')+tx([105,132],'b='+neg(c.toFixed(1)),10,'k');return h},
 i:s=>{const c=s.c/10,on=PTS.map((p,i)=>s.a*p[0]+s.b*p[1]+c>0?NM[i]:'').filter(x=>x);return[['z 的式子',`${neg(s.a)}x ${s.b<0?'−':'+'} ${Math.abs(s.b)}y ${c<0?'−':'+'} ${Math.abs(c).toFixed(1)}`],['輸出 1 的點',on.length?on.join(' '):'沒有']]},note:'試著做出「只有 (1,1) 輸出 1」，再做出「只有 (0,0) 輸出 0」。'});
F.neuron=dfig(D.neuron,{});
D.prNeuron=pr('練習：神經元的輸出',()=>{const w1=pick([-2,-1,1,2,3]),w2=pick([-2,-1,1,2,3]),b=pick([-3.5,-2.5,-1.5,-.5,.5,1.5,2.5]),x=rint(0,3),y=rint(0,3),z=w1*x+w2*y+b,o=z>0?1:0;
 return{q:`$w_1=${w1}$、$w_2=${w2}$、$b=${b}$，輸入 $(${x},${y})$。輸出是 $0$ 還是 $1$？`,a:o,s:`$z=${w1}\\times${x}${w2<0?'-':'+'}${Math.abs(w2)}\\times${y}${b<0?'-':'+'}${Math.abs(b)}=${z}$，${z>0?'大於':'不超過'} $0$，輸出 $${o}$。`}});
/* 6 三角形 */
const TF=[p=>p[0]-1,p=>p[1]-1,p=>7-p[0]-p[1]];
D.tri=dm('點一下，看三個神經元怎麼回答',{v:'0 0 330 190',s:{x:2.4,y:2.2},tap:(s,p)=>{const x=(p[0]-30)/27,y=(175-p[1])/27;if(x>=0&&x<=6.5&&y>=0&&y<=6.2){s.x=x;s.y=y}},
 d:s=>{const P=(x,y)=>[30+x*27,175-y*27],h3=TF.map(f=>step(f([s.x,s.y]))),n=h3[0]+h3[1]+h3[2];let h=pg([P(1,1),P(6,1),P(1,6)],'#fbe3cc','n',0)+ln(P(0,0),P(6.5,0),'m',1)+ln(P(0,0),P(0,6.4),'m',1)+ln(P(1,0),P(1,6.4),'b',2)+ln(P(0,1),P(6.5,1),'g',2)+ln(P(.6,6.4),P(6.5,.5),'p',2)+cr(P(s.x,s.y),7,n==3?ON:OFF,HAND,3);
 ['b','g','p'].forEach((c,i)=>{const o=[232,45+i*42];h+=cr(o,13,h3[i]?HAND:'#fff',c,2)+tx(o,''+h3[i],12,'k')+arw([o[0]+14,o[1]],[285,87],'m',1)+tx([o[0]-24,o[1]],'線'+'①②③'[i],10,c)});h+=cr([300,87],15,n==3?ON:'#fff','k',2)+tx([300,87],n==3?'1':'0',13,'k')+tx([300,118],'和−2.5',9,'m')+tx([265,170],'三個和＝'+n,11,'k');return h},
 i:s=>{const n=TF.reduce((a,f)=>a+step(f([s.x,s.y])),0);return[['回答的和',n+'−2.5＝'+neg((n-2.5).toFixed(1))],['輸出',n==3?'1（在三角形裡）':'0']]},note:'在圖上點不同的位置。只有三個神經元都說「是」，右邊才會亮。'});
F.tri=dfig(D.tri,{});
/* 7 折線開關 */
D.relu=dm('平移和伸縮折線開關',{v:'0 0 330 190',s:{a:0,k:1},sl:[['a','轉折點 <i>a</i>',-3,3,1,neg],['k','倍率 <i>k</i>',-3,3,1,neg]],
 d:s=>{const P=(x,y)=>[165+x*27,120-y*14];const C=[];for(let x=-5;x<=5.001;x+=.25)C.push(P(x,s.k*relu(x-s.a)));let h=ln(P(-5.6,0),P(5.6,0),'m',1)+ln(P(0,-4),P(0,7.6),'m',1);[-4,-2,2,4].forEach(x=>h+=tx([P(x,0)[0],P(x,0)[1]+11],neg(x),9,'m'));h+=pt(C.filter(p=>p[1]>6&&p[1]<186),'r',3)+cr(P(s.a,0),5,HAND,'k',1.2);return h+tx([270,20],'k f(x−a)',12,'r')},
 i:s=>[['函數',`${neg(s.k)}·max(0, x ${s.a<0?'+':'−'} ${Math.abs(s.a)})`],['轉折後斜率',neg(s.k)]],note:'黃點是轉折點。改 a 只左右移，改 k 只改斜的程度和方向。'});
F.relu=dfig(D.relu,{a:1,k:1});
/* 8 帳篷 */
const hat=(x,n=3)=>[relu(x),-2*relu(x-1),relu(x-2)].slice(0,n).reduce((a,b)=>a+b,0);
D.hat=dm('三支折線，一支一支加上去',{v:'0 0 330 190',s:{t:0},loop:['t',0,4.6,.9],
 d:s=>{const n=Math.min(3,Math.floor(s.t)+1),u=sm(s.t-n+1),P=(x,y)=>[60+x*70,120-y*40],g=x=>n==1?hat(x,1)*u:hat(x,n-1)+(hat(x,n)-hat(x,n-1))*u;let h=ln(P(-.7,0),P(3.6,0),'m',1)+ln(P(0,-1.3),P(0,2.6),'m',1);[1,2,3].forEach(x=>h+=tx([P(x,0)[0],P(x,0)[1]+11],''+x,9,'m'));h+=tx([P(0,1)[0]-9,P(0,1)[1]],'1',9,'m')+ln(P(-.08,1),P(.08,1),'m',1);
 const C=[];for(let x=-.6;x<=3.4001;x+=.05)C.push(P(x,g(x)));const F=[x=>relu(x),x=>-2*relu(x-1),x=>relu(x-2)][n-1];const G=[];for(let x=-.6;x<=3.4001;x+=.05){const q=P(x,F(x));if(q[1]>6&&q[1]<178)G.push(q)}h+=pt(G,['b','g','p'][n-1],1.6,DS)+pt(C.filter(p=>p[1]>6&&p[1]<178),'r',3);return h+tx([165,184],['加上 f(x)：開始上坡','加上 −2f(x−1)：轉成下坡','加上 f(x−2)：拉回水平'][n-1],11,['b','g','p'][n-1])},
 i:s=>[['已加幾支',Math.min(3,Math.floor(s.t)+1)+' 支'],['紅線','目前的總和']],note:'虛線是這次要加的那一支，紅線是加完的總和。'});
F.hat=dfig(D.hat,{t:3.5});
D.prRelu=pr('練習：折線相加',()=>{const a=rint(1,2),b=a+rint(1,2),k=pick([1,2,3]),m=pick([-3,-2,-1,1,2]),x=rint(-1,6),v=k*relu(x-a)+m*relu(x-b);
 return{q:`$g(x)=${k==1?'':k}f(x-${a})${m<0?'-':'+'}${Math.abs(m)==1?'':Math.abs(m)}f(x-${b})$，其中 $f(x)=\\max(0,x)$。求 $g(${x})$。`,a:v,s:`$f(${x-a})=${relu(x-a)}$、$f(${x-b})=${relu(x-b)}$。\n$g(${x})=${k}\\times${relu(x-a)}${m<0?'-':'+'}${Math.abs(m)}\\times${relu(x-b)}=${v}$。`}});
/* 9 逼近 */
const NS=[1,2,4,8];
D.sq=dm('段數愈多，愈貼近曲線',{v:'0 0 330 200',s:{t:0},loop:['t',0,4,.55],
 d:s=>{const k=Math.min(3,Math.floor(s.t)),n=NS[k],P=(x,y)=>[55+x*170,180-y*165];const C=[],G=[];for(let i=0;i<=60;i++)C.push(P(i/60,(i/60)**2));for(let i=0;i<=n;i++)G.push(P(i/n,(i/n)**2));let h=ln(P(0,0),P(1.08,0),'m',1)+ln(P(0,0),P(0,1.06),'m',1)+tx(P(1,-.08),'1',9,'m')+tx(P(-.05,1),'1',9,'m');h+=pg(G.concat(C.slice().reverse()),'#fbe3cc','n',0)+pt(C,'k',1.6)+pt(G,'r',2.4)+G.map(p=>cr(p,3,'r')).join('');return h+tx([285,70],n+' 段',18,'r')+tx([285,100],'黑：y=x²',10,'k')+tx([285,118],'紅：折線',10,'r')},
 i:s=>{const n=NS[Math.min(3,Math.floor(s.t))];return[['段數 n',''+n],['最大誤差',n==1?'1/4':'1/'+4*n*n]]},note:'橘色是折線和曲線之間的空隙。段數每加倍，最寬的地方變成四分之一。'});
F.sq=dfig(D.sq,{t:2.5});
F.err=()=>{const P=(x,y)=>[30+x*240,150-y*220],p=.2,q=.8,C=[];for(let i=0;i<=50;i++){const x=p+(q-p)*i/50;C.push(P(x,x*x))}const m=(p+q)/2;return svg('0 0 300 165',pg(C.concat([P(p,p*p)]),'#fbe3cc','n',0)+pt(C,'k',2)+ln(P(p,p*p),P(q,q*q),'r',2.4)+cr(P(p,p*p),3.5,'r')+cr(P(q,q*q),3.5,'r')+ln(P(m,m*m),P(m,(p+q)*m-p*q),'b',2.4)+tx([P(p,p*p)[0],P(p,p*p)[1]+14],'x=p',10)+tx([P(q,q*q)[0]+22,P(q,q*q)[1]],'x=q',10)+tx([P(m,.25)[0]-48,P(m,(p+q)*m-p*q)[1]-12],'中點差最多',10,'b')+tx([P(.86,.34)[0],P(.86,.34)[1]],'直線',10,'r')+tx([P(.45,.1)[0],P(.45,.1)[1]],'曲線 y=x²',10,'k'),'一段內接線段和拋物線，中點的鉛直差距最大')};
/* 11 疊層 */
const tent=x=>x<=.5?2*x:2-2*x,tk=(x,k)=>{for(let i=0;i<k;i++)x=tent(x);return x};
D.fold=dm('同一個帳篷函數疊好幾次',{v:'0 0 330 190',s:{t:0},loop:['t',0,5,.55],
 d:s=>{const k=Math.min(5,Math.floor(s.t)+1),P=(x,y)=>[35+x*220,160-y*135],C=[];for(let i=0;i<=256;i++)C.push(P(i/256,tk(i/256,k)));let h=ln(P(0,0),P(1.04,0),'m',1)+ln(P(0,0),P(0,1.06),'m',1)+tx(P(1,-.09),'1',9,'m')+tx(P(-.05,1),'1',9,'m');for(let i=1;i<1<<k;i++)h+=ln(P(i/(1<<k),0),P(i/(1<<k),1),'l',.6);return h+pt(C,'r',2)+tx([295,60],'疊 '+k+' 次',14,'k')+tx([295,90],(1<<k)+' 段',18,'r')},
 i:s=>{const k=Math.min(5,Math.floor(s.t)+1);return[['用了幾個折線開關',2*k+' 個'],['段數',''+(1<<k)],['排一層最多',2*k+1+' 段']]},note:'看段數：每多疊一次就加倍，開關只多 2 個。'});
F.fold=dfig(D.fold,{t:2.5});
/* 12 傳數字 */
const chainVals=x=>[x,2*x,2*x+3,(2*x+3)**2];
D.chain=dm('起點改一點點，一路傳下去',{v:'0 0 330 170',s:{x:10,t:0},loop:['t',0,5,.9],sl:[['x','起點 <i>x</i>',0,30,5,v=>(v/10).toFixed(1)]],ed:s=>{s.t=0},
 d:s=>{const x=s.x/10,A=chainVals(x),B=chainVals(x+.01),n=Math.min(3,Math.floor(s.t)),X=[35,120,205,292],L=['x','u=2x','v=u+3','y=v²'];let h='';const r=v=>(Math.round(v*100)/100);X.forEach((cx,i)=>{const on=i<=n;h+=rc(cx-30,50,60,62,on?(i==n&&s.t<4?'#fff3cc':'#dfe8fb'):'#fff','b',1.2)+tx([cx,38],L[i],10,'k')+(on?tx([cx,66],'原 '+r(A[i]),11,'k')+tx([cx,84],'新 '+(Math.round(B[i]*10000)/10000),10,'b')+tx([cx,101],'差 '+(Math.round((B[i]-A[i])*10000)/10000),10,'r'):'');if(i){h+=arw([X[i-1]+31,80],[cx-31,80],'k',1.4)+(on?tx([(X[i-1]+cx)/2,128],'×'+['2','1',neg(r(2*A[2]))][i-1],13,'r'):'')}});if(s.t>=4)h+=tx([165,152],'總倍率約 2×1×'+r(2*A[2])+'＝'+r(4*A[2]),12,'k');return h},
 i:s=>{const v=2*s.x/10+3;return[['x 改變','0.01'],['y 大約改變',s.t>=3?(4*v*.01).toFixed(2):'？']]},note:'黃色是目前走到的一站。每過一站，改變量乘上那一站的倍率。'});
F.chain=dfig(D.chain,{t:4.5});
F.gear=()=>{const gear=(x,y,r,c)=>{let h='';const n=Math.round(r/3);for(let i=0;i<n;i++){const a=TAU*i/n;h+=ln([x+r*Math.cos(a),y+r*Math.sin(a)],[x+(r+5)*Math.cos(a),y+(r+5)*Math.sin(a)],c,4)}return h+cr([x,y],r,'f',c,2)+cr([x,y],3,c)};return svg('0 0 300 130',gear(55,65,36,'b')+gear(150,65,20,'g')+gear(225,65,30,'p')+tx([55,120],'第一級 ×2',11,'b')+tx([150,120],'第二級 ×1',11,'g')+tx([228,120],'第三級 ×2v',11,'p')+tx([150,14],'每一級有自己的倍率',11,'k')+tx([283,65],'相乘',11,'r'),'齒輪組：倍率一級一級相乘')};
D.prChain=pr('練習：倍率相乘',()=>{const a=rint(2,4),x=rint(1,4),b=rint(Math.max(-3,1-a*x),5),v=a*x+b,g=2*v*a;
 return{q:`$v=${a}x${b<0?'-'+-b:b?'+'+b:''}$，$y=v^2$。在 $x=${x}$ 時，起點改一點點，$y$ 的改變量大約是它的幾倍？`,a:g,s:`$v=${v}$。\n第一級倍率 $${a}$，平方級倍率 $2v=${2*v}$。\n整體 $${a}\\times${neg(2*v).replace('−','-')}=${g}$。`}});
/* 13 倒著算 */
D.back=dm('正著走記數字，倒著走乘倍率',{v:'0 0 330 190',s:{t:0},loop:['t',0,9,1.1],
 d:s=>{const k=Math.floor(s.t),N={x:[30,75],h:[130,75],y:[230,75],L:[305,75],w:[80,160],v:[180,160]};let h='';
 [['x','h'],['w','h'],['h','y'],['v','y'],['y','L']].forEach(([a,b])=>h+=ln(N[a],N[b],'m',1.4));
 const fwd={x:'2',w:'1',h:'3',v:'2',y:'6',L:'16'},fo=['x','w','h','v','y','L'];const bk={y:['−8',5],v:['−24',6],h:['−16',7],w:['−32',8]};
 fo.forEach((n,i)=>{const on=k>=Math.min(4,[0,0,1,1,2,3][i]),b=bk[n],bon=b&&s.t>=b[1]-.999;h+=cr(N[n],17,bon&&k==b[1]-1?HAND:on?'#dfe8fb':'#fff','b',1.4)+tx([N[n][0],N[n][1]-4],n,10,'m')+tx([N[n][0],N[n][1]+7],on?fwd[n]:'?',11,'k');if(bon)h+=tx([N[n][0],N[n][1]+(N[n][1]>100?-28:-27)],'責任 '+b[0],10,'r')});
 if(k>=4)h+=arw([290,30],[230,30],'r',2)+tx([260,17],'倒著走',10,'r');else h+=arw([30,30],[120,30],'b',2)+tx([75,17],'正著走',10,'b');return h},
 i:s=>{const k=Math.floor(s.t);return[['階段',k<4?'正著算數值':'倒著算責任'],['現在乘的倍率',k<4?'—':['起點：2(y−10)＝−8','v 的倍率是 h＝3','h 的倍率是 v＝2','w 的倍率是 x＝2','全部算完'][Math.min(4,k-4)]]]},note:'藍字是正著算出的數值，紅字是倒著傳回來的責任。'});
F.back=dfig(D.back,{t:8.5});
/* 14 更新 */
const netSvg=(w,b,v,c,x,show)=>{const O=[[45,70],[165,70],[285,70]];let h=arw([O[0][0]+22,70],[O[1][0]-24,70],'k',1.6)+arw([O[1][0]+22,70],[O[2][0]-24,70],'k',1.6);O.forEach((p,i)=>h+=cr(p,22,i==1?'#fff3cc':'#dfe8fb','b',1.6));h+=tx(O[0],x,13,'k')+tx(O[1],show?show[0]:'h',13,'k')+tx(O[2],show?show[1]:'y',13,'k')+tx([105,55],'w='+w,11,'b')+tx([105,90],'b='+b,11,'b')+tx([225,55],'v='+v,11,'g')+tx([225,90],'c='+c,11,'g')+tx([45,112],'輸入 x',10,'m')+tx([165,112],'h=f(wx+b)',10,'m')+tx([285,112],'y=vh+c',10,'m');return h};
F.net=()=>svg('0 0 330 130',netSvg('1','1','2','0','2'),'兩層小網路');
H.net=F.net;
D.upd=st('一步一步更新一次',{v:'0 0 330 130',s:[
 {t:'正著算：$h=f(1\\times2+1)=3$，$y=2\\times3+0=6$，$L=(6-10)^2=16$。',d:()=>netSvg('1','1','2','0','2',['3','6'])},
 {t:'終點的責任：$y$ 改一點，$L$ 改 $2(y-10)=-8$ 倍。'},
 {t:'$v$ 和 $c$：$y=vh+c$，倍率是 $h=3$ 和 $1$，責任 $-24$、$-8$。'},
 {t:'傳回中間站：$h$ 的倍率是 $v=2$，責任 $-16$。'},
 {t:'$w$ 和 $b$：開關開著（倍率 $1$），責任 $-16\\times2=-32$、$-16$。'},
 {t:'全部往反方向走 $0.01$ 倍：$w=1.32$、$b=1.16$、$v=2.24$、$c=0.08$。',d:()=>netSvg('1.32','1.16','2.24','0.08','2')},
 {t:'再正著算：$h=3.8$、$y\\approx8.59$、$L\\approx1.98$。錯誤量從 $16$ 降到約 $2$。',d:()=>netSvg('1.32','1.16','2.24','0.08','2',['3.8','8.59'])}]});
/* 15 訓練 */
const TR=(()=>{let r=15;const R=()=>(r=(r*48271)%2147483647)/2147483647*2-1;const W=[0,1,2].map(()=>[R(),R(),R()*.5]),V=[R(),R(),R(),R()*.3],S=[];
 const net=(x,y)=>W.reduce((a,w,j)=>a+relu(w[0]*x+w[1]*y+w[2])*V[j],V[3]);
 for(let s=0;s<=800;s++){const gW=W.map(()=>[0,0,0]),gV=[0,0,0,0];let L=0;PTS.forEach((x,i)=>{const z=W.map(w=>w[0]*x[0]+w[1]*x[1]+w[2]),h=z.map(relu),y=net(...x),d=y-TAR[i];L+=d*d/4;const g=2*d/4;h.forEach((v,j)=>{gV[j]+=g*v;const gh=g*V[j]*(z[j]>0);gW[j][0]+=gh*x[0];gW[j][1]+=gh*x[1];gW[j][2]+=gh});gV[3]+=g});
  if(s%10==0){const cells=[];for(let i=0;i<20;i++)for(let j=0;j<20;j++){const x=-.35+1.8*(i+.5)/20,y=-.35+1.8*(j+.5)/20;cells.push(net(x,y)>.5?1:0)}S.push({s,L,cells})}
  W.forEach((w,j)=>w.forEach((_,k)=>w[k]-=.1*gW[j][k]));V.forEach((_,k)=>V[k]-=.1*gV[k])}return S})();
D.train=dm('看分界線自己長出來',{v:'0 0 330 200',s:{t:0},loop:['t',0,1.3,.12],
 d:s=>{const F=TR[Math.min(80,Math.floor(Math.min(1,s.t)*80))],P=frame(115,100,100),d=1.8/20;let h='';for(let i=0;i<20;i++){let j=0;while(j<20){const v=F.cells[i*20+j];let e=j;while(e<20&&F.cells[i*20+e]==v)e++;const a=P(-.35+i*d,-.35+e*d),b=P(-.35+(i+1)*d,-.35+j*d);h+=rc(a[0],a[1],b[0]-a[0]+.4,b[1]-a[1]+.4,v?'#fbd7b3':'#e3e7ee','n',0);j=e}}h+=dots(P);
 const Q=(i,v)=>[232+i*1.1,150-v*130/.7];h+=ln(Q(0,0),Q(80,0),'m',1)+ln(Q(0,0),Q(0,.7),'m',1)+pt(TR.slice(0,F.s/10+1).map((q,i)=>Q(i,Math.min(.7,q.L))),'r',2)+cr(Q(F.s/10,Math.min(.7,F.L)),3.5,'r')+tx([276,166],'步數',10,'m')+tx([276,14],'錯誤量',10,'r');return h},
 i:s=>{const F=TR[Math.min(80,Math.floor(Math.min(1,s.t)*80))];return[['步數',''+F.s],['錯誤量',F.L.toFixed(2)]]},note:'橘底是網路判「亮」的地方。看它怎麼一步步包住兩個橘點。'});
F.train=dfig(D.train,{t:1});
const run=e=>{let w=1,b=1,v=2,c=0;const L=[16];for(let i=0;i<8;i++){const h=relu(w*2+b),y=v*h+c,g=2*(y-10),dh=g*v*(w*2+b>0);const nv=v-e*g*h,nc=c-e*g;w-=e*dh*2;b-=e*dh;v=nv;c=nc;L.push((v*relu(w*2+b)+c-10)**2)}return L};
const ETA=[.002,.01,.02,.05],LR=ETA.map(run);
D.lr=dm('步伐大小不同會怎樣',{v:'0 0 330 180',s:{e:1},ch:[['e',['η=0.002','η=0.01','η=0.02','η=0.05']]],
 d:s=>{const L=LR[s.e];let h=ln([35,150],[320,150],'m',1)+tx([180,172],'更新次數',10,'m')+tx([60,12],'錯誤量（超過 20 的畫到頂）',9,'m','start');L.forEach((v,i)=>{const x=48+i*31,hh=Math.min(20,v)*6;h+=rc(x-9,150-hh,18,hh,v>16.001?'#f3b4b4':'#b9ccf5',v>16.001?'r':'b',1)+tx([x,160],''+i,9,'m')+tx([x,141-hh],v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2),9,'k')});return h},
 i:s=>[['步伐 η',''+ETA[s.e]],['1 次後的錯誤量',LR[s.e][1].toFixed(2)]],note:'步伐太小走得慢；太大會跳過頭，錯誤量反而變大。'});
F.pts=()=>{const P=frame(150,110,120);return svg('0 0 300 210',axes(P)+dots(P)+legend(14,14),'四個點')};
H.pts=()=>{const P=frame(150,115,130);return svg('0 0 300 225',axes(P)+PTS.map((p,i)=>{const q=P(...p);return cr(q,7,TAR[i]?'k':'#fff','k',1.8)+tx([q[0]+(p[0]?26:-26),q[1]+(p[1]?-14:14)],NM[i],10)}).join('')+tx([170,220],'黑點＝亮　白點＝暗',10,'k'),'四個點')};
const gridH=(xs,ys,X,Y,al)=>{const x0=40,y0=190,kx=240/(X[1]-X[0]),ky=170/(Y[1]-Y[0]),P=(x,y)=>[x0+(x-X[0])*kx,y0-(y-Y[0])*ky];let h='';xs.forEach(([v,t])=>h+=ln(P(v,Y[0]),P(v,Y[1]),'l',1)+tx([P(v,Y[0])[0],y0+12],t,10,'k'));ys.forEach(([v,t])=>h+=ln(P(X[0],v),P(X[1],v),'l',1)+tx([x0-12,P(X[0],v)[1]],t,10,'k'));return svg('0 0 300 215',h+ln(P(X[0],Math.max(0,Y[0])),P(X[1],Math.max(0,Y[0])),'k',1.4)+ln(P(Math.max(0,X[0]),Y[0]),P(Math.max(0,X[0]),Y[1]),'k',1.4),al)};
H.blankh=()=>gridH([[0,'0'],[1,'1']],[[0,'0'],[1,'1']],[-.5,1.5],[-.5,1.5],'空白坐標圖，橫軸 h1 縱軸 h2').replace('</svg>',tx([285,176],'h₁',12,'k')+tx([140,14],'h₂',12,'k')+'</svg>');
H.blankf=()=>gridH([[-2,'−2'],[-1,'−1'],[0,'0'],[1,'1'],[2,'2'],[3,'3'],[4,'4']],[[0,'0'],[1,'1'],[2,'2'],[3,'3']],[-2,4],[-.5,3],'空白坐標圖');
H.blanksq=()=>gridH([[0,'0'],[.25,'¼'],[.5,'½'],[.75,'¾'],[1,'1']],[[0,'0'],[.25,'¼'],[.5,'½'],[.75,'¾'],[1,'1']],[0,1.05],[0,1.05],'空白坐標圖');

});
