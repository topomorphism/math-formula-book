U('4-1',(D,F,H)=>{
const PH=(1+Math.sqrt(5))/2,FB=[0,1,1];for(let i=3;i<30;i++)FB.push(FB[i-1]+FB[i-2]);
const PC=['#c9d9fb','#f7dfc6','#d3ecd9','#e6d9f3','#fbe9a9','#cfe8ee','#f5cfd0','#dde3ea'];
/* 樓梯 */
const stairsPic=()=>{let h='',P=[[20,150]];for(let i=0;i<7;i++){const x=20+i*38,y=150-(i+1)*17;h+=rc(x,y,38,150-y,'#eef3fd','b',1.2)+tx([x+19,y+10],String(i+1),9,'m')}
 const hop=(a,b,c,t)=>{const A=[20+a*38-19,150-a*17-3],B=[20+b*38-19,150-b*17-3],m=[(A[0]+B[0])/2,Math.min(A[1],B[1])-22];return `<path d="M${a?A[0]:8} ${a?A[1]:147}Q${a?m[0]:14} ${m[1]} ${B[0]} ${B[1]}" fill="none" stroke="${cl(c)}" stroke-width="2.2"/>`+cr(B,3,c)+tx([m[0]-8,m[1]+3],t,9,c)};
 return h+hop(0,1,'b','一階')+hop(1,3,'o','兩階')+ln([8,150],[300,150],'k',1.4)};
F.stairs=()=>svg('0 0 310 162',stairsPic(),'樓梯，藍色走一階，橘色走兩階');
const ways=n=>n==0?[[]]:n<0?[]:[...ways(n-1).map(w=>[1,...w]),...ways(n-2).map(w=>[2,...w])];
F.bars=()=>{let h='';for(let i=1;i<=10;i++){const v=FB[i],H=v*2.2,x=16+(i-1)*29;h+=rc(x,140-H,20,H,'#c9d9fb','b',1)+tx([x+10,132-H],String(v),9,'k')+tx([x+10,151],String(i),9,'m')}return svg('0 0 310 162',h+ln([10,140],[304,140],'k',1.2),'費氏數列前十項')};
/* 比值 */
const rat=(P,L,last)=>{let h=ln(P(0,PH),P(14.5,PH),'r',1.2,DS)+tx([P(14,PH)[0],P(14,PH)[1]-9],'φ',11,'r','middle','n');const Q=L.map((v,i)=>P(i+1,v));h+=pt(Q,'l',1.2);Q.forEach((q,i)=>h+=cr(q,i==last?5:3.2,i==last?'o':'b'));return h};
const ratPlot=(f)=>plt({x:[0,15],y:[.8,2.2],w:310,h:180,L:34,xt:[2,4,6,8,10,12,14],yt:[1,1.2,1.4,1.6,1.8,2],xl:'n',yl:'比值',ax:0,ay:.8},f);
D.ratio=dm('相鄰兩項的比值',{v:'0 0 310 180',s:{n:6},sl:[['n','算到第幾個',1,14]],d:s=>ratPlot(P=>rat(P,Array.from({length:s.n},(_,i)=>FB[i+2]/FB[i+1]),s.n-1)),i:s=>{const a=FB[s.n+1],b=FB[s.n],v=a/b;return[['比值',`$\\dfrac{${a}}{${b}}$`],['小數',fx(v,4)],['和 $\\varphi$ 的差',Math.abs(v-PH)<5e-5?'不到 0.0001':fx(v-PH,4)]]}});
F.ratio=dfig(D.ratio,{n:10});F.rblank=()=>svg('0 0 310 180',ratPlot(()=>''),'空白的比值坐標圖');
F.phi=()=>plot({x:[.8,2.4],y:[.8,2.4],w:260,h:190,L:30,xt:[1,1.5,2],yt:[1,1.5,2],ax:.8,ay:.8},(P,fn)=>fn(x=>x,'m',.8,2.4,1.4)+fn(x=>1+1/x,'b',.8,2.4,2)+cr(P(PH,PH),4.5,'r')+ln(P(PH,.8),P(PH,PH),'r',1,DS)+tx([P(PH,.8)[0],P(PH,.95)[1]],'  φ',11,'r','start','n')+tx([P(2.15,2.3)[0],P(2.15,2.3)[1]],'y＝x',10,'m','end','n')+tx([P(2.3,1.27)[0],P(2.3,1.27)[1]],'y＝1＋1／x',10,'b','end','n'),'直線與曲線交於 φ');
/* 任意起始值 */
const gseq=(a,b)=>{const G=[a,b];while(G.length<12)G.push(G.at(-1)+G.at(-2));return G};
D.gen=dm('換兩個起始值',{v:'0 0 310 180',s:{a:2,b:1},sl:[['a','第 1 項',1,20],['b','第 2 項',1,20]],d:s=>{const G=gseq(s.a,s.b),R=G.slice(1,11).map((v,i)=>v/G[i]);return plt({x:[0,11],y:[0,3],w:310,h:180,L:30,xt:[2,4,6,8,10],yt:[1,2,3],xl:'n',yl:'比值'},P=>{let h=ln(P(0,PH),P(10.6,PH),'r',1.2,DS)+tx([P(10.6,PH)[0],P(10.6,PH)[1]-9],'φ',11,'r','middle','n');const Q=R.map((v,i)=>v<=3?P(i+1,v):null);h+=pt(Q.filter(x=>x),'l',1.2);Q.forEach((q,i)=>{if(q)h+=cr(q,3.4,'b');else h+=tx([P(i+1,3)[0]+4,16],'↑'+fx(R[i],0),9,'b','start')});return h})},i:s=>{const G=gseq(s.a,s.b);return[['前八項',G.slice(0,8).join('、')],['第 10 項 ÷ 第 9 項',fx(G[9]/G[8],3)]]}});
F.gen=dfig(D.gen,{});
/* 費氏正方形 */
const fibSq=n=>{const S=[{x:0,y:0,s:1,c:[1,1],a:180}];let x0=0,x1=1,y0=0,y1=1;for(let k=2;k<=n;k++){const d=(k-2)%4,s=FB[k];if(d==0){S.push({x:x1,y:y0,s,c:[x1,y0+s],a:270});x1+=s}else if(d==1){S.push({x:x0,y:y1,s,c:[x0,y1],a:0});y1+=s}else if(d==2){S.push({x:x0-s,y:y0,s,c:[x0,y0],a:90});x0-=s}else{S.push({x:x0,y:y0-s,s,c:[x1,y0],a:180});y0-=s}}return{S,x0,x1,y0,y1}};
const drawSq=(n,sp,W=330,H=180,lab=1)=>{const{S,x0,x1,y0,y1}=fibSq(n),k=Math.min((W-20)/(x1-x0),(H-20)/(y1-y0)),ox=(W-(x1-x0)*k)/2,oy=(H-(y1-y0)*k)/2,P=(x,y)=>[ox+(x-x0)*k,oy+(y1-y)*k];let h='';S.forEach((q,i)=>{const p=P(q.x,q.y+q.s);h+=rc(p[0],p[1],q.s*k,q.s*k,PC[i%8],'k',1);if(lab&&q.s*k>=12)h+=tx([p[0]+q.s*k/2,p[1]+q.s*k/2],String(q.s),Math.min(14,Math.max(9,q.s*k/3)),'k','middle','n')});if(sp)S.forEach(q=>h+=arc(P(...q.c),q.s*k,q.a,q.a+90,'r',2.2));return h};
D.gold=dm('費氏正方形與螺線',{v:'0 0 330 190',s:{n:6,k:1},sl:[['n','正方形個數',2,9]],ch:[['k',['只看正方形','加上螺線']]],d:s=>drawSq(s.n,s.k,330,190,!s.k),i:s=>[['長方形',`${FB[s.n+1]} × ${FB[s.n]}`],['長寬比',fx(FB[s.n+1]/FB[s.n],3)],['和 $\\varphi$ 的差',fx(FB[s.n+1]/FB[s.n]-PH,3)]]});
F.gs=['(2) 費氏正方形畫弧',()=>svg('0 0 180 120',drawSq(6,1,180,120,0),'費氏螺線')];
F.gr=['(1) 黃金矩形切掉正方形',()=>{const h=90,w=h*PH;return svg('0 0 180 120',rc(17,12,w,h,'#ffffff','k',1.6)+rc(17,12,h,h,'#c9d9fb','b',1.4)+tx([17+h/2,12+h/2],'1',13,'k','middle','n')+tx([17+h+(w-h)/2,12+h/2],'剩下',10)+tx([17+w/2,113],'長 φ，寬 1',10),'黃金矩形切掉一個正方形')}];
F.sqf=()=>svg('0 0 260 170',drawSq(6,0,260,170),'六個費氏正方形拼成長方形');
/* 剪拼 */
const CC=['#c9d9fb','#f7dfc6','#d3ecd9','#e6d9f3'];
const cutP=(n,rect,W,H,num=1)=>{const a=FB[n-2],b=FB[n-1],c=FB[n];const P=rect?[[[0,0],[c,0],[c,a]],[[c+b,b],[b,b],[b,b-a]],[[c,0],[c+b,0],[c+b,b],[c,a]],[[0,0],[b,b-a],[b,b],[0,b]]]:[[[0,0],[c,0],[c,a]],[[c,a],[0,a],[0,0]],[[0,a],[b,a],[a,c],[0,c]],[[b,a],[c,a],[c,c],[a,c]]];
 const w=rect?b+c:c,h=rect?b:c,k=Math.min((W-40)/w,(H-34)/h),ox=(W-w*k)/2,oy=(H-h*k)/2,T=p=>[ox+p[0]*k,oy+(h-p[1])*k];let s=rc(ox,oy,w*k,h*k,'#ffffff','k',1);for(let i=1;i<w;i++)s+=ln(T([i,0]),T([i,h]),'l',.5);for(let j=1;j<h;j++)s+=ln(T([0,j]),T([w,j]),'l',.5);
 P.forEach((q,i)=>s+=pg(q.map(T),CC[i],'k',1.1,'fill-opacity=".85"'));if(num)s+=tx([ox+w*k/2,oy+h*k+9],String(w),10,'k','middle','n')+tx([ox-9,oy+h*k/2],String(h),10,'k','middle','n');return s};
D.cut=dm('剪拼後面積去哪了',{v:'0 0 330 200',s:{n:6,k:1},sl:[['n','正方形邊長用第幾個費氏數',5,8,1,v=>'邊長 '+FB[v]]],ch:[['k',['剪開的正方形','拼成長方形']]],d:s=>cutP(s.n,s.k,330,200),i:s=>{const c=FB[s.n],b=FB[s.n-1],d=b*FB[s.n+1]-c*c;return[['正方形面積',`${c} × ${c}＝${c*c}`],['長方形面積',`${b} × ${FB[s.n+1]}＝${b*FB[s.n+1]}`],['中間',d>0?'有面積 1 的縫隙':'有面積 1 的重疊']]}});
F.cut1=['(1) 8×8 剪成四塊',()=>svg('0 0 170 140',cutP(6,0,170,140),'八乘八正方形剪成四塊')];F.cut2=['(2) 拼成 5×13',()=>svg('0 0 260 130',cutP(6,1,260,130),'拼成五乘十三的長方形')];
H.cut1=F.cut1[1];H.cut2=F.cut2[1];H.sqf=F.sqf;
/* 葉序 */
const phyl=(ang,N=220)=>{let h='';for(let i=1;i<=N;i++){const t=i*ang*RD,r=5.6*Math.sqrt(i);h+=cr([165+r*Math.cos(t),90-r*Math.sin(t)],2.7,'b')}return h};
D.phyl=dm('每次轉幾度',{v:'0 0 330 180',s:{a:137.5},sl:[['a','每次轉的角度',130,145,.1,v=>(+v).toFixed(1)+'°']],b:[['135°',s=>{s.a=135}],['137.5°',s=>{s.a=137.5},'pri'],['144°',s=>{s.a=144}]],d:s=>phyl(s.a),i:s=>Math.abs(s.a-137.5)<.06?'接近黃金角，點排得很均勻，能看到兩組方向不同的螺旋。':'改變角度，看看出現幾條臂，空隙有多大。'});
F.phy=dfig(D.phyl,{a:137.5});
/* 測量數據（示例） */
const OB=[['信用卡大小',1.59],['名片',1.67],['A4 紙',1.41],['課本',1.36],['黑板',3.10],['窗戶',1.22],['門',2.33],['投影幕',1.60],['手機螢幕',2.17],['平板',1.43],['電視',1.78],['便利貼',1.00]];
const msel=k=>k?OB.filter(o=>Math.abs(o[1]/PH-1)<=.05):OB,mst=L=>{const m=sumA(L.map(o=>o[1]))/L.length;return[m,Math.sqrt(sumA(L.map(o=>(o[1]-m)**2))/L.length)]};
D.meas=dm('長寬比的分布（示例數據）',{v:'0 0 330 190',s:{k:0},ch:[['k',['全部都算','只挑接近的']]],d:s=>{const X=v=>100+(v-1)*100,L=msel(s.k),[m,sd]=mst(L);let h=rc(X(m-sd),14,2*sd*100,148,'#eef3fd','n')+ln([X(PH),10],[X(PH),162],'r',1.4,DS)+ln([X(m),14],[X(m),162],'b',1.6);OB.forEach((o,i)=>{const y=20+i*12,on=L.includes(o);h+=tx([8,y],o[0],8.5,on?'k':'m','start')+cr([X(o[1]),y],3.6,on?'b':'#d5dde5')});for(const v of[1,1.5,2,2.5,3])h+=tx([X(v),171],String(v),8,'m');return h+ln([95,163],[318,163],'m',1)+tx([X(PH),183],'紅虛線 φ　藍線平均',8.5,'m')},i:s=>{const L=msel(s.k),[m,sd]=mst(L);return[['個數',String(L.length)],['平均 $\\mu$',fx(m,2)],['標準差 $\\sigma$',fx(sd,2)]]},note:'示例數據，不是實際調查。淺藍色區域是平均加減一個標準差。「只挑接近的」只留和 φ 相差 5% 以內的物品。'});
F.meas=dfig(D.meas,{});
/* 隨機長度 */
const best=L=>{let b=null,n=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const r=Math.max(L[i],L[j])/Math.min(L[i],L[j]);if(Math.abs(r/PH-1)<=.02)n++;if(!b||Math.abs(r-PH)<Math.abs(b[0]-PH))b=[r,i,j]}return{b,n}};
const draw1=s=>{s.L=Array.from({length:s.k},()=>10+Math.random()*90)},tryN=(s,m)=>{for(let t=0;t<m;t++){draw1(s);s.N++;if(best(s.L).n)s.H++}};
D.many=dm('隨機長度裡找黃金比',{v:'0 0 330 180',s:{k:6,N:0,H:0,L:[34,62,19,88,55,41]},sl:[['k','量幾段',3,10,1,v=>v+' 段']],ed:s=>{s.N=0;s.H=0;draw1(s)},b:[['抽一次',s=>tryN(s,1),'pri'],['抽一百次',s=>tryN(s,100)],['重來',s=>{s.N=0;s.H=0}]],d:s=>{const{b}=best(s.L);return s.L.map((v,i)=>{const y=10+i*16.5,on=i==b[1]||i==b[2];return rc(30,y,v*2.7,11,on?'#f7dfc6':'#c9d9fb',on?'o':'b',1.2)+tx([16,y+5.5],String(i+1),9,'m')+tx([40+v*2.7,y+5.5],fx(v,0),9,'k','start')}).join('')},i:s=>{const{b,n}=best(s.L);return[['比值個數',String(s.k*(s.k-1)/2)],['最接近 $\\varphi$ 的',fx(b[0],2)],['本次在 $\\pm2\\%$ 內',n+' 個'],['累積找到比例',s.N?fx(s.H/s.N*100,0)+'%（'+s.N+' 次）':'尚未抽']]}});
F.many=dfig(D.many,{});
F.dots=()=>{const P=[[40,110],[95,30],[150,85],[230,22],[280,105]];let h='';for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)h+=ln(P[i],P[j],'m',1);P.forEach((p,i)=>h+=cr(p,5,'b')+tx([p[0],p[1]+(p[1]<60?-12:13)],'ABCDE'[i],11,'k','middle','n'));return svg('0 0 320 134',h,'五個點可以連出十段線段')};
/* 盲選 */
const RS=[1.5,1,2,PH,1.25,16/9,Math.SQRT2];
const blindPic=(o={})=>{let h='';RS.forEach((r,i)=>{const row=i<4?0:1,cx=row?85+(i-4)*85:42+i*82,cy=row?122:40,w=42*Math.sqrt(r),hh=42/Math.sqrt(r);h+=rc(cx-w/2,cy-hh/2,w,hh,'#c9d9fb','b',1.4)+tx([cx,cy+34],'ABCDEFG'[i]+(o.rev?'　'+fx(r,2):''),10,'k','middle','n')+(o.c?tx([cx,cy+48],o.c[i]+' 票',9,'r'):'')});return h};
/* 自己盲選 10 次 */
const PERM=(()=>{let z=19;return Array.from({length:10},()=>{const L=[0,1,2,3,4,5,6];for(let i=6;i>0;i--){z=(z*16807)%2147483647;const j=z%(i+1);[L[i],L[j]]=[L[j],L[i]]}return L})})();
const pos7=i=>{const row=i<4?0:1;return[row?85+(i-4)*85:42+i*82,row?112:42]};
D.vote=dm('自己盲選 10 次',{v:'0 0 330 180',s:{p:[]},tap:(s,q)=>{if(s.p.length>=10)return;const i=[0,1,2,3,4,5,6].findIndex(i=>{const c=pos7(i);return Math.abs(q[0]-c[0])<=40&&Math.abs(q[1]-c[1])<=32});if(i>=0)s.p=[...s.p,PERM[s.p.length][i]]},b:[['重來',s=>{s.p=[]}]],d:s=>{const n=s.p.length;let o='';if(n<10){PERM[n].forEach((k,i)=>{const r=RS[k],[x,y]=pos7(i),w=42*Math.sqrt(r),h=42/Math.sqrt(r);o+=rc(x-w/2,y-h/2,w,h,'#c9d9fb','b',1.4)});return o+tx([165,162],'第 '+(n+1)+' 次：點你覺得最好看的',11,'m')}const c=RS.map((_,k)=>s.p.filter(x=>x==k).length),M=Math.max(...c);RS.forEach((r,k)=>{const x=22+k*42,w=20*Math.sqrt(r),h=20/Math.sqrt(r);o+=rc(x+12-w/2,138-h/2,w,h,c[k]==M?'#f7dfc6':'#c9d9fb',c[k]==M?'o':'b',1.2)+rc(x,108-c[k]*9,24,c[k]*9,c[k]==M?'#f7dfc6':'#c9d9fb',c[k]==M?'o':'b',1)+tx([x+12,100-c[k]*9],c[k]+' 次',9)+tx([x+12,166],fx(r,2),9)});return o+tx([165,12],'你的 10 次（下面是長寬比）',10,'m')},i:s=>[['已選',s.p.length+' 次'],['完全沒偏好時，每個約','1.4 次']],note:'選滿 10 次才顯示比值。看最高的那根：再和下面亂點的結果比，才知道算不算偏愛。'});
/* 亂點 10 次，重複 1000 回 */
const RUNS=(()=>{let z=5;const r=()=>(z=(z*16807)%2147483647)/2147483647;return Array.from({length:1000},()=>{const c=[0,0,0,0,0,0,0];for(let i=0;i<10;i++)c[Math.floor(r()*7)]++;return Math.max(...c)})})();
D.luck=dm('電腦亂點 10 次，重複 1000 回',{v:'0 0 330 180',s:{t:0},loop:['t',0,1.3,.14],d:s=>{const n=Math.round(Math.min(1,s.t)**2*1000),h=[0,0,0,0,0];for(let i=0;i<n;i++)h[Math.min(6,Math.max(2,RUNS[i]))-2]++;let o=ln([30,146],[310,146],'k',1);h.forEach((v,i)=>{const x=46+i*54,H=n?v/n*190:0;o+=rc(x,146-H,30,H,'#c9d9fb','b',1.2)+tx([x+15,138-H],n?Math.round(v/n*100)+'%':'',10)+tx([x+15,158],(i+2)+(i==4?' 次以上':' 次'),10)});return o+tx([165,12],'已經亂點 '+n+' 回',10,'m')+tx([165,174],'每一回裡，被點最多的形狀是幾次',9,'m')},note:'看哪根最高：亂點也常讓某個形狀中 3 次左右。你的結果要明顯超過它，才算偏愛。'});
F.luck=dfig(D.luck,{t:1});
F.vote=dfig(D.vote,{p:[]});
F.blind=()=>svg('0 0 330 162',blindPic(),'七個面積相同的長方形，代號 A 到 G');H.blind=F.blind;
/* 講義 */
H.stairs=F.stairs;
H.spir=()=>{const c=[92,104],k=7.2,P=[];for(let i=0;i<=360;i++){const t=i/360*3,a=t*2*Math.PI,r=k*Math.pow(3,t);P.push([c[0]+r*Math.cos(a),c[1]-r*Math.sin(a)])}const A=[c[0]+k*3,c[1]],B=[c[0]+k*9,c[1]],C=[c[0]+k*27,c[1]];return svg('-28 8 332 252',pt(P,'k',1.6)+ln(c,[C[0]+6,c[1]],'k',.8,DS)+cr(c,3,'k')+[A,B,C].map((p,i)=>cr(p,3.2,'k')+tx([p[0]+2,p[1]-11],'ABC'[i],13,'k','middle','n')).join('')+tx([c[0]-4,c[1]+13],'O',13,'k','middle','n'),'螺線與中心 O、交點 A B C')};

/* 先猜：10 階 */
D.gstair=gs('10 階有幾種走法',{q:'每步一階或兩階，$10$ 階樓梯有幾種走法？先猜，不要算。',min:10,max:150,step:1,a:89,tol:5,f:v=>v+' 種',
  r:'共有 $89$ 種。接下來從 $1$ 階開始數，找出規律。',v:'0 0 310 162',d:()=>stairsPic()});
/* 換數字練習 */
D.prFib=pr('練習：往後推兩項',()=>{const a=rint(2,30),b=a+rint(1,25),w=rint(3,5),G=[a,b];while(G.length<w)G.push(G.at(-1)+G.at(-2));
  return{q:`某數列從第 $3$ 項起，每項是前兩項的和。第 $1$、$2$ 項是 $${a}$、$${b}$，第 $${w}$ 項是多少？`,a:G[w-1],s:`依序是 $${G.join(',\\ ')}$。`}});
D.prCas=pr('練習：卡西尼恆等式',()=>{const n=rint(4,13),F=FB[n],v=F*F+(n%2?-1:1);
  return{q:`已知 $F_{${n}}=${F}$。$F_{${n-1}}F_{${n+1}}$ 是多少？`,a:v,s:`$F_{${n-1}}F_{${n+1}}=F_{${n}}^2+(-1)^{${n}}$。\n$${F*F}${n%2?'-':'+'}1=${v}$。`}});
/* 一步一步看 */
/* ===== 會動的圖 ===== */
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
/* 一種一種走，依第一步分兩堆 */
D.climb=dm('一種一種走，依第一步分兩堆',{v:'0 0 330 196',s:{t:0,n:4},ch:[['m',['3 階','4 階','5 階']]],ed:s=>{s.n=3+s.m;s.t=0},init:s=>{s.m??=s.n-3},loop:['t',0,1.15,.08],d:s=>{const n=s.n,W=ways(n),N=W.length,u=Math.min(.999999,s.t)*N,i=Math.floor(u),f=Math.min(1,(u-i)/.85),w=W[i],w1=ways(n-1).length;const sw=34,sh=13,X=k=>54+k*sw,Y=k=>92-k*sh;let o='';for(let k=1;k<=n;k++)o+=rc(X(k-1),Y(k),sw,92-Y(k),'#eef3fd','b',1)+tx([X(k-1)+sw/2,Y(k)+8],String(k),8,'m');o+=ln([10,92],[320,92],'k',1.2);
 const P=[0];w.forEach(a=>P.push(P.at(-1)+a));const pos=k=>k?[X(k-1)+sw/2,Y(k)]:[30,92],m=w.length,j=Math.min(m-1,Math.floor(f*m)),g=Math.min(1,f*m-j),A=pos(P[j]),B=pos(P[j+1]),p=lerp(A,B,g);o+=PX.man(p[0],p[1]-Math.sin(Math.PI*g)*12,30,{c:w[0]==1?'b':'o',leg:[-30*Math.sin(Math.PI*g),30*Math.sin(Math.PI*g)]});
 [[1,120,'第一步走一階','b'],[2,159,'第一步走兩階','o']].forEach(([st,y,l,c])=>{o+=tx([8,y],l,9,c,'start');const L=W.map((q,k)=>[q,k]).filter(x=>x[0][0]==st);L.forEach(([q,k],r)=>{if(k>i||(k==i&&f<1))return;const x=84+(r%5)*48,yy=y+Math.floor(r/5)*18;o+=rc(x,yy-8,44,15,st==1?'#c9d9fb':'#f7dfc6',c,1)+tx([x+22,yy],q.join(''),9,'k','middle','n')})});const done=s.t>=1;o+=tx([165,188],done?`${N}＝${w1}＋${N-w1}，就是走 ${n-1} 階和走 ${n-2} 階的種數`:'正在走第 '+(i+1)+' 種',10,done?'g':'m');return o},note:'看下面兩堆：上排是先走一階的，下排是先走兩階的。兩堆加起來就是全部，所以 $W_n=W_{n-1}+W_{n-2}$。'});
F.climb=dfig(D.climb,{t:1});
/* 蛛網圖：比值為什麼停下來 */
const WB=x0=>{const L=[x0];for(let i=0;i<8;i++)L.push(1+1/L[i]);return L};
D.web=dm('這次的比值決定下一次',{v:'0 0 330 190',s:{t:0,a:2},sl:[['a','起始比值',2,6,1,v=>fx(v/2,1)]],ed:s=>{s.t=0},loop:['t',0,9.5,1],d:s=>{const L=WB(s.a/2),X=v=>24+(v-.8)*68,Y=v=>166-(v-.8)*68,k=Math.min(8,Math.floor(s.t)),f=s.t>=8?1:s.t-k;let o=ln([X(.8),Y(.8)],[X(3.1),Y(.8)],'k',1)+ln([X(.8),Y(.8)],[X(.8),Y(3.1)],'k',1)+ln([X(.9),Y(.9)],[X(3),Y(3)],'m',1.2)+pt(Array.from({length:101},(_,i)=>{const x=.9+2.1*i/100;return[X(x),Y(1+1/x)]}),'b',2)+tx([X(2.75),Y(2.95)],'y＝x',9,'m','end','n')+tx([X(2.5),Y(1.22)],'y＝1＋1／x',9,'b','middle','n')+cr([X(PH),Y(PH)],3.5,'r');
 [1,2,3].forEach(v=>o+=tx([X(v),Y(.8)+10],String(v),8,'m'));
 const seg=i=>{const a=L[i],b=L[i+1];return[[X(a),Y(i?a:.8)],[X(a),Y(b)],[X(b),Y(b)]]};let P=[];for(let i=0;i<k;i++)P.push(...seg(i));if(s.t<8){const g=seg(k);P.push(g[0],lerp(g[0],g[1],Math.min(1,f*2)));if(f>.5)P.push(lerp(g[1],g[2],(f-.5)*2))}o+=pt(P,'o',1.6)+cr(P.at(-1),3.5,'o');
 const U=v=>206+v*14,V=v=>166-(v-.8)*68;o+=ln([200,166],[324,166],'k',1)+ln([200,V(PH)],[324,V(PH)],'r',1,DS)+tx([322,V(PH)-8],'φ',10,'r','end','n');const n=s.t>=8?8:k;const Q=L.slice(0,n+1).map((v,i)=>[U(i),V(v)]);o+=pt(Q,'l',1.2);Q.forEach(q=>o+=cr(q,3,'o'));return o+tx([262,180],'第幾次',9,'m')+tx([104,9],'橘線：直走到曲線，橫走到直線',9,'o')},i:s=>{const L=WB(s.a/2),k=Math.min(8,Math.floor(s.t));return[['第 '+k+' 次的比值',fx(L[k],3)],['和 φ 的距離',fx(Math.abs(L[k]-PH),3)]]},note:'看橘線：一大一小繞著交點往裡收。交點滿足 $x=1+1／x$，所以比值停在 $\\varphi$。'});
F.web=dfig(D.web,{t:8});
/* 一直切正方形 */
const cutSq=(x,y,w,h,k)=>{const Q=[];let r=[x,y,w,h];for(let i=0;i<k;i++){const[a,b,c,d]=r;if(c<.8||d<.8)break;const m=Math.min(c,d),dir=i%4;let q;if(c>=d-1e-6){q=dir==2?[a+c-m,b,m,m]:[a,b,m,m];r=dir==2?[a,b,c-m,d]:[a+m,b,c-m,d]}else{q=dir==3?[a,b+d-m,m,m]:[a,b,m,m];r=dir==3?[a,b,c,d-m]:[a,b+m,c,d-m]}Q.push(q)}return{Q,r}};
D.slice=dm('一直切正方形，誰切得完？',{v:'0 0 330 176',s:{t:0},loop:['t',0,8,.9],d:s=>{const k=Math.min(7,Math.floor(s.t));let o='';[[10,PH*88,'黃金矩形',1],[178,1.6*88,'8×5 長方形',0]].forEach(([x,w,l,g])=>{const{Q,r}=cutSq(x,30,w,88,k);o+=rc(x,30,w,88,'#ffffff','k',1.4);Q.forEach((q,i)=>o+=rc(q[0],q[1],q[2],q[3],PC[i%8],'k',.8));const done=r[2]<.8||r[3]<.8;if(!done)o+=rc(...r,'n','r',2);const ra=done?0:Math.max(r[2],r[3])/Math.min(r[2],r[3]);o+=tx([x+w/2,18],l,10)+tx([x+w/2,136],done?'剛好切完':'紅框長短邊比 '+fx(ra,2),10,done?'g':'r')});return o+tx([165,162],'已經切了 '+k+' 刀',10,'m')},note:'看紅框：左邊的長短邊比一直是 $1.62$，永遠能再切；右邊幾刀就切完。'});
F.slice=dfig(D.slice,{t:4});
/* 正方形一塊一塊長出來 */
D.tile=dm('正方形一塊一塊接上去',{v:'0 0 330 196',s:{t:0},loop:['t',0,7,.8],d:s=>{const all=fibSq(6),S=all.S,k=10.5,ox=(330-(all.x1-all.x0)*k)/2,oy=(158-(all.y1-all.y0)*k)/2,T=(x,y)=>[ox+(x-all.x0)*k,oy+(all.y1-y)*k];const n=Math.min(6,Math.floor(s.t)+1),g=ease((s.t-(n-1))*1.6);let o='';S.slice(0,n).forEach((q,i)=>{const z=i==n-1&&s.t<6?g:1,c=T(q.x+q.s/2,q.y+q.s/2),w=q.s*k*z;o+=rc(c[0]-w/2,c[1]-w/2,w,w,PC[i%8],'k',1);if(q.s>=2&&z>.9)o+=tx(c,q.s+'²',Math.min(14,q.s*k/3),'k','middle','n')});const sum=Array.from({length:n},(_,i)=>FB[i+1]**2).join('＋');return o+tx([165,170],sum+'＝'+FB[n]*FB[n+1],10,'k','middle','n')+tx([165,186],'長方形是 '+FB[n+1]+' × '+FB[n],10,'r')},note:'看新的正方形：邊長剛好是目前的長邊，接上去仍是長方形。所以平方和＝長×寬。'});
F.tile=dfig(D.tile,{t:6});
/* 引發：剪拼 */
const SQP=[[[0,0],[8,0],[8,3]],[[8,3],[0,3],[0,0]],[[0,3],[5,3],[3,8],[0,8]],[[5,3],[8,3],[8,8],[3,8]]],RCP=[[[0,0],[8,0],[8,3]],[[13,5],[5,5],[5,2]],[[0,5],[0,0],[5,2],[5,5]],[[13,5],[8,3],[8,0],[13,0]]],ROT=[0,0,-90,-90];
const cen2=P=>[sumA(P.map(p=>p[0]))/P.length,sumA(P.map(p=>p[1]))/P.length];
const moveP=t=>{return SQP.map((P,i)=>{const a=cen2(P),b=cen2(RCP[i]),c=lerp(a,b,t),th=ROT[i]*t*RD,C=Math.cos(th),S=Math.sin(th);return P.map(p=>{const d=[p[0]-a[0],p[1]-a[1]];return[c[0]+d[0]*C-d[1]*S,c[1]+d[0]*S+d[1]*C]})})};
D.askArea=ask('拼成 5×13 後，紙的面積是多少？',{q:'$8\\times8$ 剪成四塊，拼成 $5\\times13$。四塊紙合起來的面積是多少？',o:['還是 64','變成 65','變成 63'],a:0,ms:4200,v:'0 0 330 200',d:t=>{const u=ease(Math.min(1,t/.75)),k=19,ox=89+(41.5-89)*u,oy=176+(148-176)*u,T=p=>[ox+p[0]*k,oy-p[1]*k];let o='';moveP(u).forEach((P,i)=>o+=pg(P.map(T),CC[i],'k',1.2));if(t>.78)o+=pg([[0,0],[8,3],[13,5],[5,2]].map(T),'#c62f2f','r',1);return o+tx([165,190],t<=0?'8 × 8＝64':t<1?'搬過去拼':'紅色是縫隙，面積 1',10,t>=1?'r':'m')},r:'看四塊怎麼搬：大小都沒變，和還是 $64$。長方形是 $65$，差的 $1$ 就是紅色細縫。'});
/* 一顆一顆長出來 */
D.seed=dm('新的果實從中心長出來',{v:'0 0 330 190',s:{t:0,a:1375},ch:[['m',['137.5°','135°','144°','90°']]],ed:s=>{s.a=[1375,1350,1440,900][s.m];s.t=0},init:s=>{s.m??=0},loop:['t',0,1.3,.12],d:s=>{const N=Math.max(1,Math.round(Math.min(1,s.t)*180)),a=s.a/10*RD;let o=cr([165,95],3,'m');for(let i=1;i<=N;i++){const r=6.6*Math.sqrt(N-i+.6),p=[165+r*Math.cos(i*a),95-r*Math.sin(i*a)];if(i==N)o+=ln([165,95],p,'r',1.4);o+=cr(p,2.8,i>N-2?'r':'b')}return o},i:s=>[['每次轉',fx(s.a/10,1)+'°'],['已經長出',Math.max(1,Math.round(Math.min(1,s.t)*180))+' 顆']],note:'看紅色新點的方向：轉 $137.5^\\circ$ 時很少正好對齊舊點，空位一直被填滿。'});
F.seed=dfig(D.seed,{t:1});
/* 兩兩相除，總會碰到 */
const HL=[34,62,19,88,55,41],HP=HL.flatMap((a,i)=>HL.slice(i+1).map((b,j)=>[i,i+1+j]));
D.hunt=dm('六段長度兩兩相除',{v:'0 0 330 190',s:{t:0},loop:['t',0,18,2.2],d:s=>{const k=Math.min(15,Math.floor(s.t)+1),[i,j]=HP[k-1],rv=([p,q])=>Math.max(HL[p],HL[q])/Math.min(HL[p],HL[q]),X=v=>20+(v-1)*78;let o='';HL.forEach((v,m)=>{const y=8+m*15,on=m==i||m==j;o+=rc(40,y,v*2.6,10,on?'#f7dfc6':'#c9d9fb',on?'o':'b',1.1)+tx([48+v*2.6,y+5],String(v),9,'k','start')});o+=rc(X(PH*.98),118,X(PH*1.02)-X(PH*.98),40,'#f5cfd0','n')+ln([14,150],[318,150],'k',1)+[1,2,3,4].map(v=>tx([X(v),162],String(v),9,'m')).join('')+tx([X(PH),112],'φ±2%',9,'r','middle','n');HP.slice(0,k).forEach((p,m)=>{const v=rv(p),hit=Math.abs(v/PH-1)<=.02;if(v<=4.8)o+=cr([X(v),146-(m%4)*7],m==k-1?4.5:3,hit?'r':'b')});const v=rv(HP[k-1]),n=HP.slice(0,k).filter(p=>Math.abs(rv(p)/PH-1)<=.02).length,big=Math.max(HL[i],HL[j]),sm=Math.min(HL[i],HL[j]);return o+tx([165,180],`第 ${k} 組：${big}÷${sm}＝${fx(v,2)}　目前找到 ${n} 個`,10,Math.abs(v/PH-1)<=.02?'r':'k')},note:'看紅色區域：組數愈多，掉進去的機會愈多。所以事後找比值不能當證據。'});
F.hunt=dfig(D.hunt,{t:15});
/* 蜜蜂家族樹 */
const BEE=(()=>{let G=[[{m:1,x:0}]];for(let g=1;g<6;g++){const L=[];G[g-1].forEach((b,i)=>{if(b.m)L.push({m:0,p:i});else L.push({m:1,p:i},{m:0,p:i})});L.forEach((b,i)=>b.x=(i+.5)/L.length);G.push(L)}G[0][0].x=.5;return G})();
D.bee=dm('一隻雄蜂的祖先有幾隻？',{v:'0 0 330 200',s:{t:0},loop:['t',0,8,1],d:s=>{const n=Math.min(6,Math.floor(s.t)+1),P=(g,b)=>[34+b.x*286,182-g*31];let o='';for(let g=0;g<n;g++){BEE[g].forEach(b=>{if(g)o+=ln(P(g-1,BEE[g-1][b.p]),P(g,b),'l',1.4)})}for(let g=0;g<n;g++){BEE[g].forEach(b=>o+=cr(P(g,b),7,b.m?'#c9d9fb':'#f7dfc6',b.m?'b':'o',1.4)+tx(P(g,b),b.m?'雄':'雌',8));o+=tx([14,182-g*31],String(BEE[g].length),12,'r','middle','n')}return o},i:s=>{const n=Math.min(6,Math.floor(s.t)+1);return[['往上第幾代',String(n-1)],['這一代的隻數',String(BEE[n-1].length)]]},note:'看左邊的紅字：往上一代，雌蜂和這一代的總數一樣多，雄蜂和這一代的雌蜂一樣多，所以等於前兩代相加。'});
F.bee=dfig(D.bee,{t:6});
/* 卡西尼：切掉共同部分，剩下的是上一層 */
D.cass=dm('正方形和長方形疊在一起比',{v:'0 0 330 180',s:{t:0,n:6},sl:[['n','第幾項 n',4,7,1,v=>String(v)]],ed:s=>{s.t=0},loop:['t',0,1.35,.14],d:s=>{const n=s.n,a=FB[n],b=FB[n+1],c=FB[n-1],d=FB[n-2],k=Math.min(150/b,120/a),x0=20,y0=150,u=ease((s.t-.35)/.5),R=(x,y,w,h,f,st,q='')=>rc(x0+x*k,y0-(y+h)*k,w*k,h*k,f,st,1.2,q);let o=R(0,0,a,c,'#dfe8fb','b');o+=R(0,c,a,d,'#f7dfc6','o')+R(a,0,c,c,'#d3ecd9','g');o+=rc(x0,y0-a*k,a*k,a*k,'n','b',2)+rc(x0,y0-c*k,b*k,c*k,'n','k',1.6,DS);o+=tx([x0+a*k/2,y0-c*k/2],'共同部分',9,'m')+tx([x0+a*k/2,y0-a*k-9],'正方形 '+a+'×'+a,10,'b','middle','z')+tx([x0+b*k/2,y0+12],'虛線長方形 '+b+'×'+c,10,'k','middle','z');if(u>0){const K=k,X=222,Y=132;o+=rc(X,Y-u*c*K,c*K,c*K,'#d3ecd9','g',1.4,`opacity="${u}"`)+rc(X,Y-c*K-18-d*K,a*K,d*K,'#f7dfc6','o',1.4,`opacity="${u}"`)+(u<1?'':tx([X,Y+12],'綠 '+c+'×'+c+'＝'+c*c,10,'g','start')+tx([X,Y-c*K-26-d*K],'橘 '+d+'×'+a+'＝'+d*a,10,'o','start'))}return o+tx([165,174],s.t<.85?'比較兩個形狀多出來的部分':`綠－橘＝${c*c-d*a}，和上一項的差正好反號`,10,s.t<.85?'m':'r')},i:s=>{const n=s.n;return[['長方形－正方形',String(FB[n-1]*FB[n+1]-FB[n]**2)],['上一項的同一個差',String(FB[n-2]*FB[n]-FB[n-1]**2)]]},note:'看多出來的兩塊：橘色是正方形獨有的，綠色是長方形獨有的。它們又是上一項的「正方形和長方形」，只是角色互換，所以差每次變號。'});
F.cass=dfig(D.cass,{t:1});
/* 標準差：把每個差畫成正方形 */
const SG=[1.4,1.5,1.6,1.7,1.9];
D.sig=dm('標準差在量什麼？',{v:'0 0 330 190',s:{t:0,w:2},sl:[['w','分散程度',1,4,1,v=>['很小','小','中','大','很大'][v]]],loop:['t',0,7.5,1],d:s=>{const V=SG.map(v=>1.62+(v-1.62)*s.w/2),m=sumA(V)/5,X=v=>165+(v-m)*330,n=Math.min(5,Math.floor(s.t)+1),av=sumA(V.map(v=>(v-m)**2))/5,sd=Math.sqrt(av);let o=ln([10,120],[320,120],'k',1)+ln([X(m),20],[X(m),130],'r',1.4,DS)+tx([X(m),138],'平均',9,'r');V.slice(0,n).forEach((v,i)=>{const L=Math.abs(v-m)*330;o+=rc(Math.min(X(v),X(m)),120-L,L,L,'#8fb0f5','b',1,'fill-opacity=".3"')+cr([X(v),120],4,'b')});if(s.t>=5){const L=sd*330;o+=rc(20,180-Math.min(L,40),Math.min(L,40),Math.min(L,40),'#f7dfc6','o',1.4)+tx([70,170],'正方形面積取平均，邊長就是 σ＝'+fx(sd,2),10,'o','start')}return o},note:'看藍色正方形：離平均愈遠，面積大得愈快。把面積平均再開根號，就是標準差。（示例數據）'});
F.sig=dfig(D.sig,{t:6});

/* 照片疊圖：松果底部的兩組螺旋（點是各鱗片中心，照片像素） */
{const K=[[720,595],[695,710],[590,780],[460,760],[355,700],[245,745],[830,570],[820,710],[700,840],[530,890],[385,835],[260,880],[940,640],[845,825],[675,965],[455,965],[365,1075],[1005,540],[1000,780],[840,990],[590,1075],[1135,580],[1050,990],[755,1190],[865,465],[1040,430],[890,380],[850,280],[720,320],[605,650],[530,725],[455,670],[380,585],[300,575],[720,460],[795,540]].map(p=>[p[0]/1.5,p[1]/1.5]),
sm=I=>{const P=I.map(i=>K[i]),R=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<8;j++){const t=j/8;R.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)))}}R.push(P.at(-1));return R},
S1=[[29,30,3,10,11],[0,1,8,14,20],[34,35,7,13,19,23]].map(sm),S2=[[32,4,10,15,20],[31,3,9,14,19],[30,2,8,13,18],[29,1,7,12,17]].map(sm);
D.phPine=pho('ph-4-1-pinecone','松果底部：沿著鱗片走出兩組螺旋',{o:t=>{if(t<=0)return'';let h='';S1.forEach(P=>h+=hl(hp(P,t*2),'r',7));if(t>.5)S2.forEach(P=>h+=hl(hp(P,t*2-1),'b',7));if(t>=1)h+=ht([180,70],'紅：一個方向','40','r')+ht([700,70],'藍：另一個方向','40','b');return h},note:'看鱗片怎麼接成線：紅線轉一個方向，藍線轉另一個方向，每片鱗片同時在兩組上。自己把沒畫的補完，再數兩組各幾條。'});}

});
