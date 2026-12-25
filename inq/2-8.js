U('2-8',(D,F,H)=>{
/* 摺紙龍 */
const seqS=n=>{let s='';for(let i=0;i<n;i++)s=s+'R'+[...s].reverse().map(c=>c=='R'?'L':'R').join('');return s};
const kthT=k=>{while(k%2==0)k/=2;return k%4==1?'R':'L'};
const RL=c=>c=='R'?'右':'左';
/* (√2)^n 的精確寫法 */
const rt2=n=>n%2?(n==1?'':2**((n-1)/2))+'√2':''+2**(n/2);
/* 畫面座標 y 向下：右轉 (dx,dy)->(-dy,dx)。turn 是每個摺痕轉的角度 */
const walk=(s,turn=90,h=0)=>{let a=h*RD,p=[0,0];const P=[p];for(let i=0;i<=s.length;i++){p=[p[0]+Math.cos(a),p[1]+Math.sin(a)];P.push(p);if(i<s.length)a+=(s[i]=='R'?1:-1)*turn*RD}return P};
const fitF=(P,x,y,w,h,max=999)=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y),k=Math.min(w/(b-a||1),h/(d-c||1),max);return p=>[x+w/2+(p[0]-(a+b)/2)*k,y+h/2+(p[1]-(c+d)/2)*k]};
/* 轉角削一小段，才看得出只是碰到角 */
const chamf=(Q,f=.16)=>{if(Q.length<3)return Q;const o=[Q[0]];for(let i=1;i<Q.length-1;i++){const a=Q[i-1],b=Q[i],c=Q[i+1];o.push([b[0]+(a[0]-b[0])*f,b[1]+(a[1]-b[1])*f],[b[0]+(c[0]-b[0])*f,b[1]+(c[1]-b[1])*f])}o.push(Q[Q.length-1]);return o};
const lw=n=>n<=4?3:n<=6?2.4:n<=8?1.8:n<=10?1.2:.8;
/* 成長 */
const growFig=(n,t)=>{const P=walk(seqS(n)),F_=fitF(P,14,14,302,192,44),Q=P.map(F_),m=Math.max(0,Math.min(1,t))*(Q.length-1),i=Math.floor(m),u=m-i;const part=Q.slice(0,i+1);if(u>0&&i<Q.length-1)part.push([Q[i][0]+(Q[i+1][0]-Q[i][0])*u,Q[i][1]+(Q[i+1][1]-Q[i][1])*u]);
 return pt(chamf(part),'r',lw(n))+cr(Q[0],4,'k')+cr(part[part.length-1],4.5,'b')};
D.grow=dm('看著龍一段一段畫出來',{v:'0 0 330 220',s:{n:5,t:1},sl:[['n','對摺次數',1,12,1,v=>v+' 次'],['t','畫到哪裡',0,1,.01,v=>Math.round(v*100)+'%']],play:['t',0,1,.14],
 d:s=>growFig(s.n,s.t),i:s=>[['紙段數',2**s.n],['摺痕數',2**s.n-1]],note:'黑點是起點，藍點是現在畫到的地方。為了看得清楚，每個直角削掉一小段。'});
/* 對摺的側面圖 */
const stripFig=(q)=>{let h='';const row=(y,t)=>h+=tx([8,y],t,10,'k','start');
 row(24,'紙條');h+=ln([80,24],[300,24],'b',4)+arw([296,12],[120,12],'o',1.4);
 row(68,'對摺 1 次');h+=pt([[190,62],[80,62]],'b',4)+pt([[80,62],[72,68],[80,74],[190,74]],'b',4);
 row(118,'對摺 2 次');h+=pt([[136,106],[82,106],[70,118],[82,130],[136,130]],'b',4)+pt([[136,114],[84,114],[80,118],[84,122],[136,122]],'b',4);
 row(160,'打開');h+=q?tx([190,160],'摺痕會怎麼轉？',13,'r'):pt([[90,160],[280,160]],'b',4);return h};
F.strip=()=>svg('0 0 330 178',stripFig(0),'紙條一直往同一邊對摺的側面圖');
F.ask=()=>svg('0 0 330 178',stripFig(1),'紙條對摺兩次，打開後是什麼形狀');
/* 打開 */
const openFig=(n,a,lab)=>{const s=seqS(n),P=walk(s,a),F_=fitF(P,30,26,270,152,n==1?100:60),Q=P.map(F_);let h=pt(Q,'b',3)+cr(Q[0],4,'k')+tx([Q[0][0],Q[0][1]+13],'起點',9);
 const C=Q.reduce((q,p)=>[q[0]+p[0]/Q.length,q[1]+p[1]/Q.length],[0,0]);
 for(let i=1;i<Q.length-1;i++){h+=cr(Q[i],3,'o');if(lab&&a>30&&a<150){const u=[Q[i-1][0]-Q[i][0],Q[i-1][1]-Q[i][1]],v=[Q[i+1][0]-Q[i][0],Q[i+1][1]-Q[i][1]],L=Math.hypot(u[0]+v[0],u[1]+v[1])||1,o=[Q[i][0]-(u[0]+v[0])/L*11,Q[i][1]-(u[1]+v[1])/L*11];h+=tx(o,RL(s[i-1]),n>3?9:11,s[i-1]=='R'?'r':'g')}}
 return h};
D.open=dm('慢慢打開紙條',{v:'0 0 330 200',s:{n:2,a:90,m:0},sl:[['n','對摺次數',1,4,1,v=>v+' 次'],['a','每個摺痕轉',0,180,5,v=>Math.round(v)+'°']],ch:[['m',['先不標左右','標出左右']]],play:['a',0,90,45],
 d:s=>openFig(s.n,s.a,s.m),i:s=>[['摺痕數',2**s.n-1],['狀態',s.a==0?'攤平':s.a==180?'完全摺回':s.a==90?'直角':'打開中']],note:'從黑點出發沿紙條走，橘點是摺痕。'});
F.open1=()=>svg('0 0 330 200',openFig(1,90,1),'對摺 1 次打開成直角，摺痕是右轉');
F.openQ=()=>svg('0 0 330 200',openFig(2,90,0),'對摺 2 次打開成直角');
F.how=()=>svg('0 0 330 136',pt([[40,110],[40,50],[140,50]],'b',3)+cr([40,50],3.5,'o')+arw([52,104],[52,66],'k',1.4)+tx([90,32],'在摺痕右轉',11,'r')+tx([40,126],'起點',9)+pt([[190,110],[250,110],[250,50]],'b',3)+cr([250,110],3.5,'o')+arw([196,98],[232,98],'k',1.4)+tx([225,32],'在摺痕左轉',11,'g')+tx([190,126],'起點',9),'右轉與左轉');
/* 段數 */
F.layers=()=>{let h='';[[0,1],[1,2],[2,4],[3,8]].forEach(([n,m],i)=>{const x=20+i*78;for(let k=0;k<m;k++)h+=rc(x,110-k*9,54,6,'f','b',1);h+=tx([x+27,132],n+' 次',10)+tx([x+27,148],m+' 層',10,'b')});return svg('0 0 330 160',h,'對摺次數和層數')};
/* 遞迴 */
const recFig=(k,n=3)=>{const s=seqS(n),m=(s.length-1)/2;let h='',w=300/s.length;[...s].forEach((c,i)=>{const x=15+i*w,part=i<m?0:i==m?1:2,show=k>=part||k<0;h+=rc(x+1,44,w-2,30,part==1?'o':part==0?'f':'n',part==2?'g':'b',1.4)+tx([x+w/2,59],show?RL(c):'?',13,part==1?'n':c=='R'?'r':'g')});
  h+=tx([15+w*m/2,28],'舊序列',11,'b')+tx([165,28],'中',11,'o')+tx([15+w*(m+1+m/2),28],'倒過來、左右互換',11,'g');return h};
F.rec=()=>svg('0 0 330 90',recFig(-1),'三次對摺的序列分成三部分');
F.recQ=()=>svg('0 0 330 128',[['1 次','右'],['2 次','右右左'],['3 次','右右左右右左左'],['4 次','？']].map(([a,s],i)=>tx([20,22+i*28],a,11,'k','start')+[...s].map((c,k)=>tx([90+k*24,22+i*28],c,14,c=='右'?'r':c=='左'?'g':'o')).join('')).join(''),'對摺 1 到 3 次的序列');
/* 插入 */
const insFig=(n,m,t=1)=>{const s=seqS(n),N=s.length,w=306/N,M=(N-1)/2,u=Math.min(1,t/.5),v=Math.max(0,Math.min(1,(t-.55)/.45));let h='';[...s].forEach((c,i)=>{const odd=i%2==0;if(odd&&t<=.55)return;const j=(i-1)/2,x=odd?12+i*w:12+(1-u)*(153-M*w/2+j*w)+u*i*w,y=odd?36-(1-v)*12:36,on=m==0||(m==1&&odd)||(m==2&&!odd);h+=`<g opacity="${X6(odd?.2+.8*v:1)}">`+rc(x+.5,y,w-1,30,on?(odd?'f':'o'):'l','n',0);if(N<=31)h+=tx([x+w/2,y+15],RL(c),N>15?7.5:12,on?'k':'m');else h+=rc(x+.5,y+(c=='R'?4:16),w-1,10,on?(c=='R'?'r':'g'):'m','n',0);h+='</g>'});
 return h+tx([165,14],t<.55?'舊序列先散開，讓出空位':t<1?'右、左輪流插進空位':m==1?'奇數位置：右左右左交替':m==2?'偶數位置：就是前一代':'藍底是奇數位置，橘底是偶數位置',11)+tx([12,82],'第 1 個',9,'m','start')+tx([318,82],'第 '+N+' 個',9,'m','end')};
D.ins=dm('奇數位置和偶數位置',{v:'0 0 330 92',s:{n:3,m:0,t:1},ch:[['m',['全部','只看奇數位','只看偶數位']]],sl:[['n','對摺次數',2,5,1,v=>v+' 次']],play:['t',0,1,.3],d:s=>insFig(s.n,s.m,s.t),i:s=>[['前一代',seqS(s.n-1).split('').map(RL).join('').slice(0,15)]],note:'按「播放」看舊序列怎麼被新摺痕隔開。'});
F.ins=dfig(D.ins,{n:3,m:0});
/* 紙厚 */
F.thick=()=>{let h='';[[5,3.2],[7,12.8],[8,25.6],[9,51.2],[10,102.4]].forEach(([n,v],i)=>{const y=14+i*24;h+=tx([48,y+8],n+' 次',10,'k','end')+rc(56,y,v*2,16,'o','n')+tx([62+v*2,y+8],v+' 公釐',10,'k','start','n')});return svg('0 0 330 134',h,'厚 0.1 毫米的紙對摺後的厚度')};
D.gsThick=gs('先猜厚度',{q:'一張厚 $0.1$ 公釐的紙，假設能一直對摺。摺 $12$ 次後大約多厚？',min:1,max:100,step:1,a:41,s:10,tol:5,f:v=>v+' 公分',r:'$0.1\\times2^{12}=409.6$ 公釐，約 $41$ 公分。'});
/* 旋轉 */
const rotFig=(x,y)=>{const O=[165,100],P=[O[0]+x,O[1]-y],Q=[O[0]-y,O[1]-x],r=Math.hypot(x,y);let h=ln([20,100],[310,100],'l',1)+ln([165,8],[165,192],'l',1)+cr(O,r,'n','l',1,DS)+ln(O,P,'b',2.4)+ln(O,Q,'r',2.4)+cr(O,3.5,'k')+cr(P,7,'b')+cr(Q,6,'r');
 return h+tx([P[0],P[1]-13],'P',12,'b')+tx([Q[0],Q[1]-13],'Q',12,'r')+tx([176,111],'O',10)};
D.rot=dm('拖曳 P，看它轉 90°',{v:'0 0 330 200',s:{x:70,y:30},drag:(s,p)=>q=>{const x=q[0]-165,y=100-q[1],k=Math.min(1,82/(Math.hypot(x,y)||1));s.x=Math.round(x*k/10)*10;s.y=Math.round(y*k/10)*10},
 d:s=>rotFig(s.x,s.y),i:s=>[['P',`(${s.x/10}, ${s.y/10})`],['Q',`(${-s.y/10}, ${s.x/10})`]],note:'Q 是 P 繞 O 逆時針轉 90° 的結果。坐標以 10 個畫面單位為 1。'});
F.rot=dfig(D.rot,{x:70,y:30});
/* 下一代 */
const copyFig=(n,a,cur=1)=>{const P=walk(seqS(n-1)),M=P[P.length-1],c=Math.cos(a*RD),s=Math.sin(a*RD),
 rot=p=>{const u=p[0]-M[0],v=p[1]-M[1];return[M[0]+u*c+v*s,M[1]-u*s+v*c]};
 const all=[...P];for(let t=0;t<=90;t+=15){const C=Math.cos(t*RD),S_=Math.sin(t*RD);P.forEach(p=>{const u=p[0]-M[0],v=p[1]-M[1];all.push([M[0]+u*C+v*S_,M[1]-u*S_+v*C])})}
 const F_=fitF(all,16,14,298,182,56),A=P.map(F_),B=P.map(p=>F_(rot(p))),m=F_(M);
 return pt(chamf(A),'b',lw(n))+(cur?pt(chamf(B),'r',lw(n)):'')+cr(A[0],4,'k')+tx([A[0][0],A[0][1]+12],'起點',9)+cr(m,5,'o','k',1)+tx([m[0]+10,m[1]-10],'M',11,'o')};
D.copy=dm('複製舊的龍，繞尾端轉 90°',{v:'0 0 330 210',s:{n:5,a:0},sl:[['n','做出第幾代',1,10,1,v=>'第 '+v+' 代'],['a','複製品轉了',0,90,1,v=>Math.round(v)+'°']],play:['a',0,90,45],
 d:s=>copyFig(s.n,s.a),i:s=>[['藍色','前一代'],['紅色',s.a==90?'拼成新一代':'轉動中的複製品']],note:'紅色一開始和藍色完全重疊。M 是藍色的尾端。'});
F.copy=dfig(D.copy,{n:4,a:90});
/* 頭尾距離 */
const chordFig=(n,lab=1)=>{const P=walk(seqS(n)),F_=fitF(P,22,20,286,170,48),Q=P.map(F_),a=Q[0],b=Q[Q.length-1];return pt(chamf(Q),'m',lw(n))+ln(a,b,'r',2.4,DS)+cr(a,4,'k')+cr(b,4,'r')+(lab?tx([a[0],a[1]+13],'起點',9)+tx([b[0],b[1]-12],'終點',9,'r'):'')};
const ang=n=>{let d=(n*45)%360;return d};
D.chord=dm('頭尾距離和方向',{v:'0 0 330 210',s:{n:3},sl:[['n','第幾代',0,11,1,v=>'第 '+v+' 代']],d:s=>chordFig(s.n),
 i:s=>[['頭尾距離（紙段長 1）',s.n%2?`${2**((s.n-1)/2)}√2 ≈ ${fx(Math.SQRT2**s.n,2)}`:2**(s.n/2)],['和第一段的夾角（順時針）',ang(s.n)+'°']],note:'圖會自動縮放，比較下方的數字。'});
F.chord=dfig(D.chord,{n:3});
F.tri=()=>svg('0 0 330 148',ln([70,120],[170,120],'b',3)+ln([170,120],[170,20],'r',3)+ln([70,120],[170,20],'o',2,DS)+pt([[158,120],[158,108],[170,108]],'k',1)+cr([70,120],4,'k')+cr([170,120],4,'o')+cr([170,20],4,'r')+tx([120,136],'舊的頭尾距離 d',10,'b')+tx([178,70],'轉 90° 的 d',10,'r','start')+tx([96,58],'新的 √2 d',11,'o')+tx([96,112],'45°',9)+tx([184,128],'M',11,'o'),'兩段等長且垂直，拼成等腰直角三角形');
F.triQ=()=>svg('0 0 330 148',ln([70,120],[170,120],'b',3)+ln([170,120],[170,20],'r',3)+ln([70,120],[170,20],'o',2,DS)+pt([[158,120],[158,108],[170,108]],'k',1)+cr([70,120],4,'k')+cr([170,120],4,'o')+cr([170,20],4,'r')+tx([120,136],'舊的頭尾距離 d',10,'b')+tx([178,70],'轉 90° 的 d',10,'r','start')+tx([96,58],'新的 ？',11,'o')+tx([184,128],'M',11,'o'),'舊的頭尾線段和轉 90° 的線段');
/* 固定頭尾 */
const fixFig=n=>{const P=walk(seqS(n)),e=P[P.length-1],L=Math.hypot(...e),c=e[0]/L,s=e[1]/L,Q=P.map(p=>[95+(p[0]*c+p[1]*s)/L*160,108+(-p[0]*s+p[1]*c)/L*160]);return pt(n>10?Q:chamf(Q),'b',lw(n))+cr([95,108],4,'k')+cr([255,108],4,'r')+ln([95,190],[255,190],'m',1)+tx([175,202],'頭尾距離固定是 1',10,'m')};
D.fix=dm('頭尾固定，一代一代變細',{v:'0 0 330 212',s:{n:2},sl:[['n','第幾代',0,12,1,v=>'第 '+Math.round(v)+' 代']],play:['n',0,12,2],
 d:s=>fixFig(Math.round(s.n)),i:s=>{const n=Math.round(s.n);return[['每段長','1/'+rt2(n)],['總長',fx(Math.SQRT2**n,2)]]}});
F.fix=dfig(D.fix,{n:10});
/* 四條龍 */
const COL=['r','b','g','p'];
const fourFig=(n,k,t=1)=>{const P=walk(seqS(n)),R=Math.max(...P.map(p=>Math.max(Math.abs(p[0]),Math.abs(p[1])))),u=Math.min(100/R,40);let h='';for(let i=0;i<k;i++){const Q=P.map(p=>{let[x,y]=p;for(let j=0;j<i;j++)[x,y]=[-y,x];return[165+x*u,108+y*u]});const m=Math.max(1,Math.round(t*(Q.length-1)));h+=pt(chamf(Q.slice(0,m+1),.14),COL[i],lw(n))}return h+cr([165,108],4,'k')};
D.four=dm('四條龍從同一點出發',{v:'0 0 330 216',s:{n:5,k:3,t:1},ch:[['k',['1 條','2 條','3 條','4 條']]],sl:[['n','第幾代',1,10,1,v=>'第 '+v+' 代'],['t','畫到哪裡',0,1,.01,v=>Math.round(v*100)+'%']],play:['t',0,1,.16],
 d:s=>fourFig(s.n,s.k+1,s.t),i:s=>[['龍的條數',s.k+1],['用掉的格線段',(s.k+1)*2**s.n]],note:'四條分別朝右、下、左、上出發。'});
F.four=dfig(D.four,{n:9,k:3,t:1});F.four1=dfig(D.four,{n:4,k:0,t:1});
/* 兩個小龍 */
const twoFig=(n,m)=>{const P=walk(seqS(n)),F_=fitF(P,22,22,286,168,48),Q=P.map(F_),h2=2**(n-1),a=Q[0],b=Q[h2],c=Q[Q.length-1];let h=pt(chamf(Q.slice(0,h2+1)),'b',lw(n))+pt(chamf(Q.slice(h2)),'r',lw(n));
 if(m)h+=ln(a,b,'b',2,DS)+ln(b,c,'r',2,DS)+ln(a,c,'k',2,DS);return h+cr(a,4,'k')+cr(b,4,'o','k',1)+cr(c,4,'k')};
D.two=dm('一條大龍是兩條小龍',{v:'0 0 330 210',s:{n:8,m:1},ch:[['m',['只看龍','加上頭尾連線']]],sl:[['n','第幾代',2,11,1,v=>'第 '+v+' 代']],d:s=>twoFig(s.n,s.m),i:s=>[['小龍頭尾 ÷ 大龍頭尾','1/√2 ≈ 0.71'],['小龍個數','2']]});
F.two=dfig(D.two,{n:9,m:1});
F.dim=()=>{let h=ln([40,30],[120,30],'b',3)+ln([160,30],[200,30],'b',3)+ln([204,30],[244,30],'r',3)+tx([80,14],'線段',10)+tx([202,14],'2 個 1/2',10);h+=rc(50,56,60,60,'f','b')+[0,1,2,3].map(i=>rc(180+i%2*31,56+(i>>1)*31,29,29,'f','r')).join('')+tx([80,132],'正方形',10)+tx([210,132],'4 個 1/2',10)+tx([285,30],'維度 1',11,'k')+tx([285,86],'維度 2',11,'k');return svg('0 0 330 144',h,'縮小一半的份數和維度')};
/* 換數字練習 */
D.prKth=pr('練習：第 k 個摺痕',()=>{const k=rint(5,200);let a=0,b=k;while(b%2==0){b/=2;a++}const r=b%4==1?'右':'左';return{q:`第 $${k}$ 個摺痕是右轉還是左轉？（摺的次數夠多）`,o:[r=='右'?'右轉':'左轉',r=='右'?'左轉':'右轉'],s:`$${k}=2^{${a}}\\times${b}$。\n$${b}$ 除以 $4$ 餘 $${b%4}$，故是${r}轉。`}});
/* 講義 */
const grid=(cols,rows,c,sx,sy,w,extra='')=>{let h='';for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++)h+=cr([10+i*c,10+j*c],1.3,'m');return svg(`0 0 ${w} ${rows*c+20}`,h+cr([10+sx*c,10+sy*c],4,'k')+ln([10+sx*c,10+sy*c],[10+(sx+1)*c,10+sy*c],'k',2.4)+extra,'方格點')};
H.grid=()=>grid(14,13,20,8,10,300);
H.grid4=()=>grid(14,14,20,7,7,300);
F.gridS=H.grid;F.gen6=dfig(D.grow,{n:6,t:1});

/* ===== 會動的圖 ===== */
/* 側面看對摺：右半繞中點翻到左半上面 */
const foldFig=t=>{const k=Math.min(3,Math.floor(t)),f=Math.min(1,(t-k)/.75),done=t>=3,n=done?3:k,q=done?0:f*f*(3-2*f)*Math.PI,m=2**n,L=260/m,g=Math.min(8,44/m),H=(m-.5)*g,x0=35,mid=x0+L/2,Y=158;let h=ln([20,Y+6],[310,Y+6],'l',3);
 for(let i=0;i<m;i++){const y=i*g;if(done){h+=ln([x0,Y-y],[x0+L,Y-y],'b',Math.min(3,g*.6));continue}const R=u=>[mid+u*Math.cos(q)-(y-H)*Math.sin(q),Y-(H+u*Math.sin(q)+(y-H)*Math.cos(q))];h+=ln([x0,Y-y],[mid,Y-y],'b',Math.min(3,g*.6))+pt([[mid,Y-y],R(0),R(L/2)],'r',Math.min(3,g*.6))}
 return h+tx([165,180],done?'對摺 3 次：8 層':f<1?`第 ${k+1} 次對摺中`:`對摺 ${k+1} 次：${2*m} 層`,12)};
D.fold=dm('側面看：一直往同一邊對摺',{v:'0 0 330 192',s:{t:0},loop:['t',0,3.8,.55],d:s=>foldFig(s.t),note:'紅色是正在翻過去的那一半。側面示意圖，紙的厚度有放大。'});
/* 兩個人從兩端走向中點 */
const mirFig=(n,t)=>{const s=seqS(n),P=walk(s),N=P.length-1,half=N/2,F_=fitF(P,30,16,270,134,34),Q=P.map(F_),m=Math.min(1,t)*half,i=Math.floor(m),u=m-i,at=(a,b)=>[Q[a][0]+(Q[b][0]-Q[a][0])*u,Q[a][1]+(Q[b][1]-Q[a][1])*u];
 const A=Q.slice(0,i+1),B=[];for(let k=N;k>=N-i;k--)B.push(Q[k]);let p=A[A.length-1],q=B[B.length-1];if(i<half){p=at(i,i+1);q=at(N-i,N-i-1);A.push(p);B.push(q)}
 let h=pt(chamf(Q),'l',5)+pt(chamf(A),'b',2.6)+pt(chamf(B),'r',2.6)+cr(Q[half],5,'o','k',1)+tx([Q[half][0]+11,Q[half][1]-9],'M',11,'o')+cr(Q[0],4,'k')+tx([Q[0][0],Q[0][1]+12],'起點',9)+cr(Q[N],4,'k')+tx([Q[N][0],Q[N][1]+12],'終點',9)+cr(p,5.5,'b','n')+cr(q,5.5,'r','n');
 const c=Math.min(i,half-1),w=Math.min(20,250/(half-1)),row=(y,lab,col)=>{let r=tx([8,y],lab,10,col,'start');for(let k=0;k<half-1;k++)r+=rc(66+k*w,y-9,w-2,18,k<c?'f':'n','l',1)+(k<c?tx([66+k*w+w/2-1,y],RL(s[k]),Math.min(11,w-4),s[k]=='R'?'r':'g'):'');return r};
 return h+row(174,'從起點走','b')+row(198,'從終點走','r')+tx([165,222],t>=1?'兩列完全相同':'兩人同時出發，記下左右轉',11,'k')};
D.mirror=dm('兩個人從兩端走向中點',{v:'0 0 330 232',s:{n:4,t:0},loop:['t',0,1.5,.17],sl:[['n','第幾代',2,5,1,v=>'第 '+v+' 代']],d:s=>mirFig(s.n,s.t),note:'藍色從起點走，紅色從終點倒著走。兩人各自記自己的左手邊、右手邊。'});
/* 紙疊的實際長寬 */
const thickFig=t=>{const n=Math.min(7,Math.floor(t)),L=1000/2**n,T=.1*2**n,k=Math.min(270/L,104/T),w=L*k,h_=Math.max(.8,T*k),x=165-w/2,y=130-h_;let h=rc(x,y,w,h_,'o','n')+ln([20,131],[310,131],'l',2);
 if(h_>12)for(let i=1;i<8;i++)h+=ln([x,y+h_*i/8],[x+w,y+h_*i/8],'n',.6,'stroke-opacity="0"');
 return h+tx([165,148],`長約 ${L>=100?Math.round(L/10)+' 公分':fx(L,L<100?0:1)+' 公釐'}`,12,'b')+tx([165,166],`厚 ${fx(T,1)} 公釐`,12,'r')+tx([165,14],n?`對摺 ${n} 次，${2**n} 層`:'還沒摺：1 層',12)};
D.thick=dm('這一疊紙的長和厚怎麼變',{v:'0 0 330 178',s:{t:0},loop:['t',0,8.6,.8],sl:[['t','對摺次數',0,7,1,v=>Math.floor(v)+' 次']],d:s=>thickFig(s.t),note:'紙條原長 1 公尺、厚 0.1 公釐。長和厚用同一個比例畫，圖會自動縮放。'});
/* 一代接一代：舊龍複製後轉 90°，看頭尾線段 */
const spanFig=(t,lab)=>{const k=Math.min(4,Math.floor(t)),a=Math.min(1,Math.max(0,(t-k-.1)/.65))*90,P=walk(seqS(k)),M=P[P.length-1],rot=(p,d)=>{const c=Math.cos(d*RD),s=Math.sin(d*RD),u=p[0]-M[0],v=p[1]-M[1];return[M[0]+u*c+v*s,M[1]-u*s+v*c]};
 const all=[...P];for(let d=0;d<=90;d+=15)P.forEach(p=>all.push(rot(p,d)));const F_=fitF(all,30,26,270,142,60),A=P.map(F_),B=P.map(p=>F_(rot(p,a))),o=A[0],m=F_(M),e=B[0],full=a>=90;
 let h=pt(chamf(A),'m',lw(k+1))+pt(chamf(B),'r',lw(k+1))+ln(o,m,'b',3)+ln(m,e,'r',3,DS);if(full)h+=ln(o,e,'o',3);h+=cr(o,4,'k')+cr(m,5,'o','k',1)+cr(e,4,'r')+tx([m[0]+10,m[1]+11],'M',11,'o');
 return h+tx([165,13],full?`第 ${k+1} 代：兩段等長，夾直角`:`第 ${k} 代複製一條，繞 M 轉動`,11)+tx([60,192],lab?'舊距離 '+rt2(k):'舊距離 d',11,'b')+tx([240,192],full?(lab?'新距離 '+rt2(k+1):'新距離 ？'):'',11,'o')};
D.span=dm('頭尾距離怎麼一代一代變長',{v:'0 0 330 202',s:{t:0,m:0},loop:['t',0,5,.33],ch:[['m',['不標長度','標出長度']]],d:s=>spanFig(s.t,s.m),note:'藍色實線是舊龍的頭尾距離，紅色虛線是轉過去的那一份，橘色是新的頭尾距離。'});
/* 引發：第 10 代 */
D.askShape=ask('第 10 代打開成直角，會是什麼樣子？',{q:'猜一個，再看它一段一段畫出來。',o:['一團亂線','整齊的樓梯','彎曲有分支的龍','一圈一圈的螺旋'],a:2,ms:5000,v:'0 0 330 220',d:t=>t<=0?openFig(2,90,0)+tx([270,110],'？',40,'o'):growFig(10,t),r:'圖形捲成一條龍的樣子，有大大小小相似的彎。這叫做龍形曲線。'});

/* 第 k 個摺痕：一代一代往回退 */
const kthFig=t=>{const chain=[[12,3],[6,2],[3,1]],n=Math.min(2,Math.floor(t));let h='';[[1,3],[2,2],[3,1]];
 [[3,'第 4 次',15],[2,'第 3 次',7],[1,'第 2 次',3]].forEach(([g,lab,N],r)=>{const s=seqS(g+1),y=40+r*52,w=19;h+=tx([6,y+10],lab,10,'m','start');if(r>n)return;const k=chain[r][0];for(let i=1;i<=N;i++){const x=42+(i-1)*w,on=i==k;h+=rc(x,y,w-2,20,on?'o':(i%2?'f':'n'),on?'r':'l',on?2:1)+tx([x+w/2-1,y+10],RL(s[i-1]),10,on?'#fff':'k')+(on?tx([x+w/2-1,y+29],'第 '+k+' 個',9,'r'):'')}});
 return h+tx([165,14],n==0?'要找第 12 個摺痕':n==1?'12 是偶數：退一代，看第 6 個':t<2.6?'6 是偶數：再退一代，看第 3 個':'3 除以 4 餘 3，所以是左轉',12)};
D.kth=dm('第 12 個摺痕，往回找它出生的地方',{v:'0 0 330 184',s:{t:0},loop:['t',0,3.6,.6],d:s=>kthFig(s.t),note:'藍底是奇數位置，右左交替。橘色是同一個摺痕在每一代的位置。'});
/* 維度：放大後需要幾份 */
const dimFig=t=>{const u=ease28(Math.min(1,t)),sq=36,S=sq*(1+u);let h=tx([66,14],'正方形放大 2 倍',11)+tx([230,14],'龍放大 √2 倍',11);const x=30,y=150;
 h+=rc(x,y-S,S,S,'f','b',1.6);if(u>=1){for(let i=0;i<4;i++)h+=rc(x+(i%2)*sq+1,y-sq*(1+(i>>1))+1,sq-2,sq-2,['f','n','n','f'][i],['b','r','g','p'][i],2)}
 const P=walk(seqS(8)),F_=fitF(P,148,34,170,108),Q=P.map(F_),Z=1/Math.SQRT2+(1-1/Math.SQRT2)*u,c=[233,88],R=Q.map(p=>[c[0]+(p[0]-c[0])*Z,c[1]+(p[1]-c[1])*Z]),m=128;
 h+=u>=1?pt(chamf(R.slice(0,m+1)),'b',1.6)+pt(chamf(R.slice(m)),'r',1.6):pt(chamf(R),'m',1.6);
 return h+tx([66,168],u>=1?'要 4 個原來的：4 = 2²':'',11,'b')+tx([233,168],u>=1?'要 2 條原來的：2 = (√2)²':'',11,'b')+tx([165,188],u>=1?'指數都是 2':'放大中',12)};
const ease28=v=>v*v*(3-2*v);
D.dim=dm('放大以後，要幾份原來的才拼得出來',{v:'0 0 330 196',s:{t:0},loop:['t',0,2.2,.4],d:s=>dimFig(s.t),note:'龍放大 √2 倍後，前半和後半各是一條原來大小的龍（第 7 代放大成第 8 代的樣子）。'});

/* 照片疊圖：街道上走 d、轉直角再走 d */
D.city=pho('ph-2-8-citygrid','沿街道走一段，轉彎再走一段',{o:t=>{if(t<=0)return'';const A=[310,414],M=[482,470],B=[600,354],u=Math.min(1,t/.35),v=Math.max(0,Math.min(1,(t-.35)/.3)),w=Math.max(0,Math.min(1,(t-.7)/.3));
 const at=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];let h=hl([A,at(A,M,u)],'b',9)+cr(A,9,'k');
 if(v>0){const p=at(M,A,.14),q=at(M,B,.18);h+=hl([M,at(M,B,v)],'r',9)+hl([p,[p[0]+q[0]-M[0],p[1]+q[1]-M[1]],q],'k',3)}
 if(w>0)h+=hl([A,at(A,B,w)],'o',9);
 if(u>=1)h+=ht([372,486],'直走 d',36,'b');if(v>=1)h+=ht([636,444],'轉彎再走 d',36,'r');if(w>=1)h+=ht([388,346],'直線約 √2 d',38,'o');return h},
 note:'看藍、紅兩段街道和橘色直線：走了 2d，離起點只有約 1.41 d。照片斜著拍，畫面上的長度和角度有變形。'});
F.city=dfig(D.city,{t:1});

});
