U('4-3',(D,F,H)=>{
const BC=['#c9d9fb','#f7dfc6','#d3ecd9','#e6d9f3','#fbe9a9'],EPS=.004;
const hs=n=>{let s=0;for(let i=1;i<=n;i++)s+=1/i;return s};
/* x[i]：第 i+1 本（由上數）右端超出桌緣幾個書長 */
const best=(n,p=1)=>{const x=[];let s=0;for(let i=n;i>=1;i--){s+=p/(2*i);x[i-1]=s}return x};
const judge=x=>{const n=x.length,L=[];let bad=0,crit=0,sum=0;for(let k=1;k<=n;k++){sum+=x[k-1]-.5;const com=sum/k,a=x[k-1],b=k<n?x[k]:0,lo=Math.max(a-1,k<n?b-1:-9),hi=Math.min(a,b);const f=com>hi+EPS||com<lo-EPS;L.push({k,com,lo,hi,f});if(f&&!bad)bad=k;if(!f&&(Math.abs(com-hi)<=EPS||Math.abs(com-lo)<=EPS))crit=1}return{L,bad,crit}};
const table=(E,y,x0=6,h=26)=>rc(x0,y,E-x0,8,'#d8bd94','k',1)+rc(x0+10,y+8,7,h-8,'#d8bd94','k',1)+rc(E-20,y+8,7,h-8,'#d8bd94','k',1);
const book=(E,L,xr,y,t,f,s=1)=>rc(E+(xr-1)*L,y,L,t,f,'k',s);
const eline=(E,y1,y2)=>ln([E,y1],[E,y2],'m',1,DS);
/* 一疊書：o={E,L,y,t,num,dots,fall,f} */
const stack=(x,o)=>{const{E,L,y,t}=o,n=x.length,J=judge(x),B=i=>{const Y=y-(n-i)*t;return book(E,L,x[i],Y,t,o.f?o.f(i):BC[i%5],n>12?.4:1)+(o.num&&t>=11?tx([E+(x[i]-.5)*L,Y+t/2],String(i+1),Math.min(10,t-4),'m','middle','n'):'')};let base='',top='';const k=o.fall===0?0:J.bad;for(let i=n-1;i>=0;i--)if(i<k)top+=B(i);else base+=B(i);
 if(k){const q=J.L[k-1],right=q.com>(q.lo+q.hi)/2,px=E+(right?q.hi:q.lo)*L,py=y-(n-k)*t;top=`<g transform="rotate(${right?13:-13} ${X6(px)} ${X6(py)})">${top}</g>`}
 let d='';if(o.dots)J.L.forEach(q=>{d+=cr([E+q.com*L,y-(n-q.k)*t],2.8,q.f?'r':'k')});return base+top+d};
/* 尺寸標線 */
const dim=(a,b,y,s,c='r')=>ln([a,y],[b,y],c,1.2)+ln([a,y-3],[a,y+3],c,1.2)+ln([b,y-3],[b,y+3],c,1.2)+tx([(a+b)/2,y-8],s,10,c);

/* 規則 */
F.rule=()=>{const x=[.62,.36,.2,.1],E=150,L=110,y=130,t=18;return svg('0 0 330 165',table(E,y)+stack(x,{E,L,y,t,num:1,fall:0})+eline(E,30,y+28)+eline(E+x[0]*L,30,y-4*t)+dim(E,E+x[0]*L,40,'伸出長度')+tx([E+8,y+22],'桌緣',9,'m','start')+tx([250,110],'每層只放一本',10,'k'),'伸出長度從桌緣量到最遠的書角')};
F.al=()=>{const E=170,L=110,y=130,t=18;return svg('0 0 330 165',table(E,y)+stack([0,0,0,0],{E,L,y,t,num:1})+eline(E,30,y+28)+tx([E+8,y+22],'桌緣',9,'m','start')+tx([252,70],'能讓整本',11)+tx([252,88],'伸到桌外嗎？',11),'四本書對齊桌緣')};
H.al=F.al;
H.rec=()=>{const E=150,L=110,y=100,t=15;return svg('0 0 330 130',table(E,y)+stack([0,0,0,0],{E,L,y,t})+eline(E,14,y+28)+tx([E+8,y+22],'桌緣',9,'m','start')+arw([E+2,28],[E+90,28],'k',1.2)+tx([E+50,17],'往這邊伸',9),'疊書起點')};

/* 一本書 */
D.one=dm('一本書能伸多遠',{v:'0 0 330 150',s:{e:30},loop:['e',0,75,13],sl:[['e','伸出（書長的百分比）',0,75,1,v=>Math.round(v)+'%']],note:'看紅點：它超過桌緣的那一刻書就翻，所以最多伸一半。',d:s=>{const E=150,L=130,y=100,t=22,e=Math.round(s.e*2)/2,c=e/100-.5,f=c>EPS,bk=book(E,L,e/100,y-t,t,BC[0]);return table(E,y)+(f?`<g transform="rotate(${X6(Math.min(30,(e-50)*1.6))} ${E} ${y})">${bk}</g>`:bk)+eline(E,40,y+28)+(f?'':cr([E+c*L,y-t/2],4,'r')+tx([E+c*L,y-t-10],'重心',10,'r'))+tx([250,30],f?'會倒':Math.abs(c)<=EPS?'剛好平衡':'不會倒',14,f?'r':'g')},i:s=>{const e=Math.round(s.e);return[['伸出',e+'% 書長'],['重心位置',e<50?'桌緣內側 '+(50-e)+'%':e==50?'正好在桌緣':'桌緣外側 '+(e-50)+'%']]}});
F.one=()=>{const E=150,L=130,y=80,t=22;return svg('0 0 330 120',table(E,y)+stack([.5],{E,L,y,t})+eline(E,20,y+28)+cr([E,y-t/2],4,'r')+tx([E,y-t-10],'重心在桌緣正上方',10,'r')+dim(E,E+L/2,y+18,'L／2'),'一本書伸出一半')};
H.one=()=>{const E=150,L=130,y=60,t=20;return svg('0 0 330 95',table(E,y)+book(E,L,.3,y-t,t,'#ffffff')+eline(E,14,y+28),'一本書')};

/* 每層伸一樣多 */
D.even=dm('每層伸一樣多',{note:'看圓點：最下面的合重心最先碰到桌緣，它決定每層最多伸多少。',v:'0 0 330 180',s:{n:4,d:15},play:['d',1,35,6],sl:[['n','本數',2,8],['d','每層伸出（書長的 %）',1,35,1,v=>Math.floor(v)+'%']],d:s=>{const E=100,L=80,y=150,t=Math.min(18,120/s.n),x=Array.from({length:s.n},(_,i)=>Math.floor(s.d)/100*(s.n-i)),J=judge(x);return table(E,y)+stack(x,{E,L,y,t,num:1,dots:1})+eline(E,20,y+28)+tx([270,16],J.bad?'會倒':J.crit?'剛好平衡':'不會倒',14,J.bad?'r':'g')},i:s=>{const d=Math.floor(s.d);return[['總伸出',fx(s.n*d/100)+' 書長'],['每層伸出',d+'% 書長'],['判斷',judge(Array.from({length:s.n},(_,i)=>d/100*(s.n-i))).bad?'會倒':'不會倒']]}});
F.even=()=>{const E=130,L=100,y=130,t=20,x=[.8,.6,.4,.2];return svg('0 0 330 165',table(E,y)+stack(x,{E,L,y,t,num:1})+eline(E,20,y+28)+dim(E,E+80,28,'4/5 書長')+tx([272,100],'每層 1/5',10),'四本書每層伸出五分之一')};

/* 重心 */
D.com=dm('兩個重物的平衡點',{note:'看紅三角：它總是靠近重的那邊，因為重量乘距離兩邊要相等。',v:'0 0 330 150',s:{a:2,b:8,m:3},loop:['b',3,10.99,1.6],sl:[['a','甲的位置',0,10],['b','乙的位置',0,10,1,v=>Math.floor(v)],['m','乙的質量（甲的幾倍）',1,5,1,v=>v+' 倍']],d:s=>{const B=Math.floor(s.b),X=u=>30+u*27,c=(s.a+s.m*B)/(1+s.m),h=12+s.m*8;let o=ln([X(0),90],[X(10),90],'k',3);for(let i=0;i<=10;i++)o+=ln([X(i),90],[X(i),95],'k',1)+tx([X(i),104],String(i),9,'m','middle','n');return o+rc(X(s.a)-10,68,20,20,'#c9d9fb','b',1.4)+tx([X(s.a),58],'甲',11,'b')+rc(X(B)-10,88-h,20,h,'#f7dfc6','o',1.4)+tx([X(B),78-h],'乙',11,'o')+pg([[X(c),112],[X(c)-10,130],[X(c)+10,130]],'r','n')+tx([X(c),141],'重心',10,'r')},i:s=>{const B=Math.floor(s.b);return[['重心位置',fx((s.a+s.m*B)/(1+s.m))],['算式',`$\\dfrac{${s.a}+${s.m}\\times${B}}{1+${s.m}}$`]]}});
F.com=dfig(D.com,{a:1,b:9,m:3});
H.com=()=>{const X=u=>25+u*28;let o=ln([X(0),50],[X(10),50],'k',2.5);for(let i=0;i<=10;i++)o+=ln([X(i),50],[X(i),56],'k',1)+tx([X(i),66],String(i),10,'k','middle','n');return svg('0 0 330 76',o+rc(X(2)-10,29,20,20,'#ffffff','k',1.2)+tx([X(2),18],'1 份',10)+rc(X(8)-10,12,20,37,'#ffffff','k',1.2)+tx([X(8)+28,24],'3 份',10),'數線上的兩個重物')};

/* 自由拖動 */
D.stack=dm('拖動每一本書，看看會不會倒',{v:'0 0 330 138',s:{n:4,m:0,x:[0,0,0,0]},ch:[['m',['只動這一本','連上面一起動']]],b:[['最遠疊法',s=>{s.x=best(s.n)},'pri'],['留一點餘量',s=>{s.x=best(s.n,.9)}],['全部對齊',s=>{s.x=Array(s.n).fill(0)}],['少一本',s=>{s.n--;s.x=Array(s.n).fill(0)},'',s=>s.n<=1],['加一本',s=>{s.n++;s.x=Array(s.n).fill(0)},'',s=>s.n>=5]],drag:(s,p)=>{const E=150,L=100,y=108,t=17,n=s.x.length,i=n-Math.ceil((y-p[1])/t);if(i<0||i>=n||p[0]<E+(s.x[i]-1)*L-6||p[0]>E+s.x[i]*L+6)return null;const x0=s.x.slice(),p0=p[0];return q=>{let d=(q[0]-p0)/L;const I=s.m?Array.from({length:i+1},(_,j)=>j):[i];d=Math.max(d,-.4-Math.min(...I.map(j=>x0[j])));d=Math.min(d,1.6-Math.max(...I.map(j=>x0[j])));d=Math.round(d*200)/200;I.forEach(j=>s.x[j]=x0[j]+d)}},d:s=>{const E=150,L=100,y=108,t=17,J=judge(s.x);return table(E,y)+stack(s.x,{E,L,y,t,num:1,dots:1})+eline(E,8,y+28)+tx([48,24],J.bad?'會倒':J.crit?'剛好平衡':'不會倒',15,J.bad?'r':'g')},i:s=>{const J=judge(s.x);return[['最遠伸出',fx(Math.max(0,...s.x))+' 書長'],['判斷',J.bad?`上面 ${J.bad} 本超出支撐`:'重心都撐得住']]}});
F.stack=dfig(D.stack,{x:best(4,.9)});
F.ok=['(1) 重心在支撐面內：不倒',()=>svg('0 0 160 110',table(80,76,4)+stack([.45,.15],{E:80,L:70,y:76,t:18,dots:1})+eline(80,16,104),'兩本書不倒')];
F.ng=['(2) 上面 2 本的重心超出桌緣：倒',()=>svg('0 0 160 110',table(80,76,4)+stack([.95,.55],{E:80,L:70,y:76,t:18,dots:1,fall:0})+eline(80,16,104)+arw([134,40],[140,72],'r',1.6),'兩本書會倒')];

/* 由上往下推 */
F.p1=['(1) 第 1 本最多伸出 L／2',()=>svg('0 0 180 100',book(100,90,0,54,18,'#e3e8ee')+book(100,90,.5,36,18,BC[0])+eline(100,14,88)+cr([100,54],3.2,'r')+dim(100,145,26,'L／2')+tx([55,86],'第 2 本',9,'m'),'第一本伸出一半')];
F.p2=['(2) 第 2 本最多伸出 L／4',()=>svg('0 0 180 100',book(100,90,0,72,18,'#e3e8ee')+book(100,90,.25,54,18,BC[1])+book(100,90,.75,36,18,BC[0])+eline(100,14,92)+cr([100,72],3.2,'r')+dim(100,122.5,26,'L／4'),'第二本伸出四分之一')];
D.step=dm('由上往下，一本一本推',{v:'0 0 330 180',s:{k:2},sl:[['k','第幾本 k',1,6]],d:s=>{const E=115,L=110,t=18,y=140,k=s.k,x=best(k);let o=book(E,L,0,y,t,'#e3e8ee')+tx([E-L/2,y+t/2],'第 '+(k+1)+' 本或桌面',9,'m');for(let i=k-1;i>=0;i--)o+=book(E,L,x[i],y-(k-i)*t,t,BC[i%5])+tx([E+(x[i]-.5)*L,y-(k-i)*t+t/2],String(i+1),10,'m','middle','n');const d=1/(2*k),com=x.reduce((a,v)=>a+v-.5,0)/k;return o+eline(E,20,y+t+8)+cr([E+com*L,y],3.8,'r')+ln([E+d*L,y-t],[E+d*L,y+t+4],'r',.8,DS)+dim(E,E+d*L,y+t+14,'')+tx([E+d*L+8,y+t+14],`伸出 L／${2*k}`,10,'r','start')+tx([262,30],`上面 ${k} 本`,11)+tx([262,48],'重心在紅點',11,'r')},i:s=>[[`第 ${s.k} 本伸出`,`$\\dfrac{L}{${2*s.k}}$`],['上面各本合計',`$${fx(hs(s.k)/2)}L$`]]});
F.step=dfig(D.step,{k:3});
H.step=()=>{const E=130,L=120,t=20,y=110;return svg('0 0 330 140',book(E,L,0,y,t,'#ffffff')+tx([E-L/2,y+t/2],'第 k＋1 本',10)+book(E,L,.18,y-t,t,'#ffffff')+tx([E+.18*L-L/2,y-t/2],'第 k 本',10)+book(E,L,.68,y-2*t,t,'#ffffff')+tx([E+.68*L-L/2,y-1.5*t],'上面 k－1 本',10)+eline(E,30,y+t+6)+cr([E+.18*L,y-t],3.5,'k')+tx([232,42],'黑點：上面 k－1 本',10,'k','start')+tx([232,57],'的重心',10,'k','start')+dim(E,E+.18*L,y+14,''),'第 k 本的推理圖')};

/* 四本 */
F.four=()=>{const E=122,L=130,y=130,t=20,x=best(4);let o=table(E,y)+stack(x,{E,L,y,t,num:1,fall:0})+eline(E,20,y+28)+eline(E+L,30,y);['L／2','L／4','L／6','L／8'].forEach((s,i)=>o+=tx([E+x[i]*L+22,y-(4-i)*t+t/2],s,10,'r'));return svg('0 0 330 165',o+dim(E,E+x[0]*L,28,'25L／24')+tx([E+L+4,y+14],'一個書長',9,'m'),'四本書的最遠疊法')};
H.four=()=>{const E=130,L=130,y=120,t=20,x=best(4);return svg('0 0 330 150',table(E,y)+stack(x,{E,L,y,t,num:1,fall:0,f:()=>'#ffffff'})+eline(E,14,y+28),'四本書')};

/* 總伸出量 */
D.sum=dm('放愈多本，能伸多遠',{v:'0 0 330 165',s:{n:1},play:['n',1,250,32],sl:[['n','本數',1,250,1,v=>Math.floor(v)]],b:[['4 本',s=>{s.n=4}],['31 本',s=>{s.n=31}],['227 本',s=>{s.n=227}],['多 1 本',s=>{s.n=Math.min(250,Math.floor(s.n)+1)},'pri']],d:s=>{const n=Math.floor(s.n),E=60,L=75,y=140,t=Math.min(16,120/n),x=best(n);let o=table(E,y,6,22);for(let i=n-1;i>=0;i--)o+=book(E,L,x[i],y-(n-i)*t,t,BC[i%5],n>100?.08:n>40?.25:.8);for(let k=1;k<=3;k++)o+=eline(E+k*L,16,y)+tx([E+k*L,9],k+' 個書長',9,'m');return o+eline(E,16,y+22)},i:s=>{const n=Math.floor(s.n);return[['本數',n],['伸出',fx(Math.floor(hs(n)*50)/100)+' 書長'],['最下面那本伸出',`$\\dfrac{1}{${2*n}}$`]]},note:'伸出量用無條件捨去到小數第 2 位，超過整數時才看得準。'});
F.sum=dfig(D.sum,{n:31});
F.curve=()=>plot({x:[0,40],y:[0,2.5],w:320,h:180,xt:[10,20,30,40],yt:[.5,1,1.5,2,2.5],xl:'本數',yl:'書長'},(P)=>{let o=ln(P(0,1),P(40,1),'m',1,DS)+ln(P(0,2),P(40,2),'m',1,DS);let s=0;for(let n=1;n<=40;n++){s+=1/n;o+=cr(P(n,s/2),2.2,n==4||n==31?'r':'b')}return o+tx([P(6,.8)[0],P(6,.8)[1]],'4 本',9,'r')+tx([P(31,2.25)[0],P(31,2.25)[1]],'31 本',9,'r')},'伸出量隨本數增加');

/* 分組 */
const GC=['#8fb0f5','#f2b680','#8fd0a5','#cbb0e0','#f3df7a','#a9d8e2'];
D.group=dm('分組看調和級數',{v:'0 0 330 180',s:{m:3},sl:[['m','分到第幾組',1,5]],d:s=>{const N=2**s.m,w=290/N,Y=v=>150-v*120;let o='';for(let k=1;k<=N;k++){const g=Math.ceil(Math.log2(k)-1e-9),x=28+(k-1)*w;o+=rc(x,Y(1/k),w,150-Y(1/k),GC[g],'k',N>16?.4:.8)}for(let g=1;g<=s.m;g++){const a=2**(g-1),b=2**g;o+=rc(28+a*w,Y(1/b),(b-a)*w,150-Y(1/b),'n','r',1.6);if((b-a)*w>30)o+=tx([28+(a+b)/2*w,164],'≥ 1／2',10,'r')}if(w>12)o+=tx([28+w/2,164],'1',10,'k','middle','n');return o+ln([24,150],[322,150],'k',1)+tx([18,Y(1)],'1',9,'m','middle','n')+tx([17,Y(.5)],'1/2',8,'m','middle','n')+tx([220,34],'同一個顏色是一組',10,'m')},i:s=>[['項數',`$2^{${s.m}}=${2**s.m}$`],['實際的和',fx(hs(2**s.m))],['保證至少',`$1+\\dfrac{${s.m}}{2}=${1+s.m/2}$`]],note:'紅框是把一組裡的每一項都換成組內最小的那一項，面積剛好是 1／2。'});
F.group=dfig(D.group,{m:3});
H.group=()=>{const w=290/8,Y=v=>112-v*90;let o='';for(let k=1;k<=8;k++){const x=28+(k-1)*w;o+=rc(x,Y(1/k),w,112-Y(1/k),'#ffffff','k',1)+tx([x+w/2,123],k==1?'1':'1/'+k,10,'k','middle','n')}return svg('0 0 330 132',o,'八個長條')};

/* 成長 */
F.ln=()=>plot({x:[0,6],y:[0,8],w:320,h:180,xt:[1,2,3,4,5,6],yt:[2,4,6,8],fx:v=>['1','10','100','1000','10⁴','10⁵','10⁶'][v],xl:'本數',yl:'書長'},(P)=>{let o='',S=[];for(let i=0;i<=60;i++){const e=i/10,n=Math.max(1,Math.round(10**e)),h=n<2000?hs(n):Math.log(n)+.5772;S.push(P(Math.log10(n),h/2))}o+=pt(S,'b',2.4);[[1,.5],[10,1.46],[100,2.59],[1000,3.74],[1e6,7.2]].forEach(([n,v])=>{const q=P(Math.log10(n),v);o+=cr(q,3,'r')+tx([q[0]-(n>1e5?14:2),q[1]-10],String(v),9,'r','middle','n')});return o},'伸出量成長很慢');

/* 和等比比較 */
F.cmp=()=>plot({x:[0,30],y:[0,2.5],w:320,h:180,xt:[5,10,15,20,25,30],yt:[.5,1,1.5,2],xl:'項數',yl:'伸出'},(P)=>{let o=ln(P(0,1),P(30,1),'m',1,DS),s=0;for(let n=1;n<=30;n++){s+=1/n;o+=cr(P(n,s/2),2.4,'b')+rc(P(n,1-2**-n)[0]-2.2,P(n,1-2**-n)[1]-2.2,4.4,4.4,'o','n')}return o+tx(P(20,2.15),'調和（圓點）',10,'b')+tx(P(20,.75),'等比（方點）',10,'o')},'調和級數與等比級數的部分和');

/* 誤差模擬 */
const trial=s=>{const x=best(s.n,s.p/100).map(v=>v+(Math.random()*2-1)*s.e/100);s.x=x;s.cnt++;if(!judge(x).bad)s.ok++};
D.err=dm('手放不準，還站得住嗎（模擬）',{v:'0 0 330 180',s:{n:5,p:90,e:2,cnt:0,ok:0,x:null},sl:[['n','本數',3,10],['p','伸出取理想值的幾 %',70,100,1,v=>v+'%'],['e','每本放歪最多（書長的 %）',0,5,1,v=>v+'%']],ed:s=>{s.cnt=0;s.ok=0;s.x=null},b:[['疊一次',s=>trial(s),'pri'],['疊一百次',s=>{for(let i=0;i<100;i++)trial(s)}],['重來',s=>{s.cnt=0;s.ok=0;s.x=null}]],d:s=>{const E=130,L=100,y=150,t=Math.min(17,120/s.n),x=s.x||best(s.n,s.p/100),J=judge(x);return table(E,y)+stack(x,{E,L,y,t,num:1})+eline(E,20,y+28)+tx([282,28],s.x?(J.bad?'倒了':'站住了'):'設計圖',14,s.x&&J.bad?'r':'g')},i:s=>[['設計伸出',fx(hs(s.n)/2*s.p/100)+' 書長'],['模擬次數',s.cnt],['站住的比例',s.cnt?fx(s.ok/s.cnt*100,0)+'%':'尚未模擬']],note:'這是電腦模擬：每本書的位置在設計值左右隨機偏移。不是實驗數據。'});
F.err=dfig(D.err,{});

/* 反壓 */
const j3=(b,l,r,has)=>{const top=has?[l,r]:[r];let bad=top.some(a=>{const lo=Math.max(a,b)-1,hi=Math.min(a,b),c=a-.5;return hi<lo-EPS||c>hi+EPS||c<lo-EPS});const c=(top.reduce((q,a)=>q+a-.5,0)+b-.5)/(top.length+1);if(c>Math.min(0,b)+EPS||c<b-1-EPS)bad=true;return{bad,c}};
const three=(b,l,r,has,o={})=>{const E=150,L=100,y=130,t=24,J=j3(b,l,r,has),B=(a,Y,f,n)=>book(E,L,a,Y,t,f)+tx([E+(a-.5)*L,Y+t/2],n,11,'k');return table(E,y)+B(b,y-t,BC[2],'丙')+(has?B(l,y-2*t,BC[1],'甲'):'')+B(r,y-2*t,BC[0],'乙')+eline(E,30,y+28)+(o.dot===0?'':cr([E+J.c*L,y],3.6,J.bad?'r':'k'))};
D.counter=dm('用一本書壓住另一邊',{v:'0 0 330 165',s:{b:.2,l:-.3,r:.7,m:0},ch:[['m',['三本','拿掉甲']]],b:[['伸出一個書長',s=>{s.b=.5;s.l=0;s.r=1;s.m=0},'pri'],['重來',s=>{s.b=.2;s.l=-.3;s.r=.7;s.m=0}]],drag:(s,p)=>{const E=150,L=100,y=130,t=24;let k=null;const hit=a=>p[0]>E+(a-1)*L-4&&p[0]<E+a*L+4;if(p[1]>=y-t&&p[1]<=y+4&&hit(s.b))k='b';else if(p[1]>=y-2*t-4&&p[1]<y-t){if(hit(s.r))k='r';else if(!s.m&&hit(s.l))k='l'}if(!k)return null;const a0=s[k],p0=p[0];return q=>{let v=Math.round((a0+(q[0]-p0)/L)*100)/100;const lim=k=='b'?[-.4,1.2]:k=='l'?[-.4,s.r-1]:[s.m?-.4:s.l+1,1.6];s[k]=Math.max(lim[0],Math.min(lim[1],v))}},d:s=>{const J=j3(s.b,s.l,s.r,!s.m);return three(s.b,s.l,s.r,!s.m)+tx([44,24],J.bad?'會倒':'不會倒',15,J.bad?'r':'g')},i:s=>{const n=s.m?[s.r,s.b]:[s.l,s.r,s.b];return[['最遠伸出',fx(Math.max(0,...n))+' 書長'],['比較：三本一層一本','11/12 書長']]},note:'左右拖動三本書。下方圓點是全部書的重心。'});
F.counter=dfig(D.counter,{b:.5,l:0,r:1});
F.zig=()=>{const E=170,L=110,y=130,t=18,x=[-.05,.2,-.05,.2,-.05];let o=table(E,y)+stack(x,{E,L,y,t,num:1,fall:0})+eline(E,20,y+28);return svg('0 0 330 165',o+dim(E,E+.2*L,24,'伸出不多')+tx([262,80],'一左一右',11),'交錯疊法')};
H.counter=()=>{const E=150,L=100,y=70,t=22;return svg('0 0 330 105',table(E,y)+book(E,L,.5,y-t,t,'#ffffff')+tx([E,y-t/2],'丙',11)+book(E,L,0,y-2*t,t,'#ffffff')+tx([E-50,y-1.5*t],'甲',11)+book(E,L,1,y-2*t,t,'#ffffff')+tx([E+50,y-1.5*t],'乙',11)+eline(E,12,y+28),'反壓疊法')};
H.zig=F.zig;H.cmp=F.cmp;H.ln=F.ln;
H.p1=()=>svg('0 0 180 100',book(100,90,0,54,18,'#ffffff')+book(100,90,.25,36,18,'#ffffff')+eline(100,20,88)+tx([55,63],'第 2 本',11)+tx([78,45],'第 1 本',11),'上面一本');
H.p2=()=>svg('0 0 180 100',book(100,90,0,72,18,'#ffffff')+book(100,90,.15,54,18,'#ffffff')+book(100,90,.45,36,18,'#ffffff')+eline(100,20,92)+tx([96,45],'第 1 本',11)+tx([69,63],'第 2 本',11)+tx([55,81],'第 3 本',11),'上面兩本');
/* 上課用：兩本先對齊桌緣，不洩漏答案 */
F.two=()=>{const E=170,L=130,y=110,t=22;return svg('0 0 330 145',table(E,y)+stack([0,0],{E,L,y,t,num:1})+eline(E,20,y+28)+tx([250,60],'各能多伸多少？',11),'兩本書對齊桌緣')};

/* 由上往下，一次推一層 */
const EZ=t=>t<0?0:t>1?1:t*t*(3-2*t);
D.push=dm('從最上面開始，一層一層往外推',{v:'0 0 330 180',s:{n:2,u:0},play:['u',0,8,.6],sl:[['n','本數',2,6,1,v=>v+' 本']],ed:s=>{s.u=0},
 d:s=>{const n=s.n,u=Math.min(s.u,n),E=130,L=120,y=146,t=Math.min(20,104/n),x=Array(n).fill(0);let k=0,f=0;
  for(let j=1;j<=n;j++){const p=Math.min(1,Math.max(0,u-(j-1))/.75);if(u>j-1){k=j;f=p}for(let i=0;i<j;i++)x[i]+=EZ(p)/(2*j)}
  let h=table(E,y)+stack(x,{E,L,y,t,num:1,fall:0})+eline(E,18,y+26);
  if(k){const com=x.slice(0,k).reduce((a,v)=>a+v-.5,0)/k,Y=y-(n-k)*t,top=y-n*t;h+=rc(E+(x[0]-1)*L-3,top-2,0,0,'n','n')+ln([E+com*L,Y-k*t/2],[E+com*L,Y],'r',1.4,DS)+cr([E+com*L,Y],4,'r')+tx([10,16],`推上面 ${k} 本`,12,'k','start')+tx([10,34],f<1?'紅點還沒到邊緣':'紅點到邊緣，停',10,'r','start')+tx([10,50],`這次推 L／${2*k}`,10,'m','start')}
  else h+=tx([10,16],'先全部對齊桌緣',12,'k','start');
  return h+(u>=n?dim(E,E+x[0]*L,14,'最上面右端'):'')},
 i:s=>{const n=s.n,u=Math.min(s.u,n);let a=0;for(let j=1;j<=n;j++)a+=EZ(Math.min(1,Math.max(0,u-(j-1))/.75))/(2*j);return[['已伸出',fx(a)+' 書長'],['紅點','上面幾本合起來的重心']]},note:'看紅點：它是上面幾本的重心，推到下面的邊緣就得停，所以第 k 次只能推 L／2k。'});
/* 哪一疊會倒 */
D.askTip=ask('兩疊書各兩本，哪一疊會倒？',{q:'甲兩層都伸出書長的 $40\\%$。乙上層多伸 $48\\%$，下層只伸 $20\\%$。',o:['只有甲倒','只有乙倒','兩疊都倒','兩疊都不倒'],a:0,ms:2600,v:'0 0 330 150',
 d:t=>{const one=(E,x,name,tip)=>{const L=66,y=104,hh=18;let g=book(E,L,x[1],y-hh,hh,BC[1])+book(E,L,x[0],y-2*hh,hh,BC[0]);const com=(x[0]+x[1]-1)/2;if(t>0)g+=cr([E+com*L,y],4,'r');const a=tip?EZ((t-.4)/.6)*42:0;return table(E,y,E-76,34)+(a?`<g transform="rotate(${X6(a)} ${E} ${y})">${g}</g>`:g)+eline(E,40,y+30)+tx([E-38,20],name,13)+(t>=1?tx([E+14,20],tip?'會倒':'不倒',13,tip?'r':'g','start'):'')};
  return one(98,[.8,.4],'甲',1)+one(248,[.68,.2],'乙',0)+(t>0?tx([165,143],'紅點：兩本合起來的重心',10,'r'):'')},
 r:'甲兩本合起來的重心跑到桌外 $0.1$ 個書長，所以倒。乙的上層伸得多、下層少伸一點，重心留在桌內，最上面反而站得住。'});
/* 要幾本書 */
const HN=(()=>{const a=[0];for(let i=1;i<=240;i++)a[i]=a[i-1]+1/(2*i);return a})();
D.askN=ask('要伸出 3 個書長，最少要幾本書？',{q:'$4$ 本可以超過 $1$ 個書長。$3$ 個呢？',o:['約 12 本','約 30 本','約 100 本','超過 200 本'],a:3,ms:5200,v:'0 0 330 180',
 d:t=>plt({x:[0,250],y:[0,3.5],w:330,h:180,xt:[50,100,150,200,250],yt:[1,2,3],xl:'本數',yl:'書長'},P=>{const N=t>0?Math.max(4,Math.round(t*240)):4;let h=ln(P(0,3),P(250,3),'r',1,DS)+pt(Array.from({length:N},(_,i)=>P(i+1,HN[i+1])),'b',2.4)+cr(P(N,HN[N]),4,'b')+cr(P(4,HN[4]),3,'o')+tx([P(12,.8)[0],P(12,.8)[1]],'4 本',9,'o','start');
  if(t>0)h+=tx(P(150,.9),N+' 本',13,'k');[[31,2],[227,3]].forEach(([n,v])=>{if(N>=n)h+=cr(P(n,v),4,'r')+ln(P(n,0),P(n,v),'r',.9,DS)+tx([P(n,v)[0]-(n>200?6:-6),P(n,v)[1]+(n>200?-10:11)],n+' 本',10,'r',n>200?'end':'start')});return h}),
 r:'超過 $2$ 個書長要 $31$ 本，超過 $3$ 個書長要 $227$ 本。多一個書長，本數大約乘上 $7$ 倍多。'});
/* 每一組壓平後，都是一塊一樣大的 1/2 */
D.groupRun=dm('每一組都換得到一塊 1/2',{v:'0 0 330 180',s:{u:0},loop:['u',0,5.2,.7],
 d:s=>{const u=s.u,w=14,H=116,B=146,X=8,bh=w*H/2/62,TX=258;let h=ln([X,B],[X+16*w,B],'k',1)+ln([TX-4,B],[TX+66,B],'k',1)+rc(TX,B-2*bh,62,2*bh,'#d5dde5','k',.8)+tx([TX+31,B-bh],'1',10);
  h+=rc(X,B-H,w,H,'#d5dde5','k',.8)+tx([X+w/2,B-H-8],'1',9);let n=0;
  for(let g=0;g<4;g++){const a=2**g,b=2**(g+1),p=u-g,q=EZ((p-.4)/.55),mh=H/b;
   for(let k=a+1;k<=b;k++){const x=X+(k-1)*w,top=H/k,cut=(top-mh)*(1-EZ(p/.35));if(cut>.3)h+=rc(x,B-mh-cut,w,cut,GC[g],'k',.6,'fill-opacity=".45"');if(p<=.4)h+=rc(x,B-mh,w,mh,GC[g],'k',.6)}
   if(p>.4){h+=rc(X+a*w,B-mh,a*w,mh,'n',GC[g],1,DS);const x0=X+a*w,y0=B-mh,W0=a*w,y1=B-2*bh-(g+1)*bh;h+=rc(x0+(TX-x0)*q,y0+(y1-y0)*q,W0+(62-W0)*q,mh+(bh-mh)*q,GC[g],'k',.8);if(q>=1){n++;h+=tx([TX+31,y1+bh/2],'1/2',9)}}}
  return h+tx([X+8*w,162],'長條高 1／k，一組一組壓到同樣高',10,'m')+tx([TX+31,162],'收集到的量',10,'m')+tx([TX+31,24],'至少 '+(1+n/2),13)},
 i:s=>{const n=Math.max(0,Math.min(4,Math.floor(s.u+.05)));return[['收集了幾塊',n+' 塊'],['用到第幾項',String(2**n)],['和至少',String(1+n/2)]]},note:'看右邊：每一組壓平後都是 1/2，組數沒有盡頭，所以和沒有上限。'});
/* 拿掉壓在後面的那本 */
D.takeA=dm('拿掉甲，會發生什麼事？',{v:'0 0 330 165',s:{u:0},loop:['u',0,3.6,.6],
 d:s=>{const u=s.u,E=150,L=100,y=130,t=24,up=EZ(u-1),a=EZ((u-2)/.8)*28,B=(x,Y,f,n)=>book(E,L,x,Y,t,f)+tx([E+(x-.5)*L,Y+t/2],n,11,'k'),com=up>=1?.25:0;
  const g=B(.5,y-t,BC[2],'丙')+B(1,y-2*t,BC[0],'乙')+cr([E+com*L,y],4,up>=1?'r':'k');
  return table(E,y)+(a?`<g transform="rotate(${X6(a)} ${E} ${y})">${g}</g>`:g)+(up<1?`<g transform="translate(${X6(-20*up)} ${X6(-52*up)})" opacity="${X6(1-up)}">${B(0,y-2*t,BC[1],'甲')}</g>`:'')+eline(E,30,y+28)+tx([10,16],u<1?'三本：站得住':u<2?'拿掉甲':'重心跑到桌外，倒了',12,u<2?'k':'r','start')},
 i:s=>[['重心位置',s.u<2?'桌緣正上方':'桌外 0.25 書長']],note:'看下方圓點：少了甲，重心跑出桌緣，所以甲是把重心拉回桌內的配重。'});

/* 第 k 本的槓桿：支點往右移到剛好平衡 */
D.lever=dm('第 k 本的支撐邊緣要放哪裡？',{v:'0 0 330 180',s:{k:3,u:0},loop:['u',0,1.5,.25],sl:[['k','第幾本 k',1,6,1,v=>v+' ']],
 d:s=>{const k=s.k,L=220,R=280,q=EZ(s.u),from=L/2,to=L/(2*k),d=from+(to-from)*q,fx0=R-d,ang=Math.max(0,Math.min(9,((k-1)*d-(L/2-d))*.12)),y=92;
  let g=rc(R-L,y-20,L,20,BC[0],'k',1.2)+tx([R-L+28,y-10],'第 '+k+' 本',10);
  for(let i=0;i<k-1;i++)g+=rc(R-22,y-20-(i+1)*11,22,10,BC[1],'k',.8);
  if(k>1)g+=tx([R-28,y-27-(k-1)*5.5],'上面 '+(k-1)+' 份',10,'o','end');
  g+=arw([R-L/2,y-10],[R-L/2,y+18],'b',2)+tx([R-L/2,y+36],'自己 1 份',10,'b');if(k>1)g+=arw([R,y-20],[R,y+18],'o',2);
  return `<g transform="rotate(${X6(ang)} ${X6(fx0)} ${y})">${g}</g>`+pg([[fx0,y+1],[fx0-12,y+24],[fx0+12,y+24]],'r','n')+dim(fx0,R,152,'d')+tx([165,14],q>=1?'平衡：d = L／'+2*k:'支點往右移…',12,q>=1?'r':'k')},
 i:s=>{const k=s.k,q=EZ(s.u);return q<1?[['支點','移動中'],['要找','兩邊剛好抵消']]:[['左右相抵',`$${k-1}\\times d=1\\times(\\frac L2-d)$`],['解出',`$d=\\dfrac{L}{${2*k}}$`]]},note:'看支點：上面的份數愈多，支點愈要靠近右端才撐得平，所以 d 愈小。'});
/* H_n 和 ln：多出來的小塊全部塞得進第一格 */
D.lnArea=dm('調和級數為什麼和 ln 差不多？',{v:'0 0 330 180',s:{u:0},loop:['u',0,1.5,.2],
 d:s=>{const X=x=>24+(x-1)*36,Y=v=>150-v*120,q=EZ(s.u-.2);let h=ln([20,150],[320,150],'k',1);
  for(let k=1;k<=8;k++){const P=[];for(let i=0;i<=12;i++)P.push([X(k+i/12),Y(1/(k+i/12))]);h+=pg([[X(k),150],...P,[X(k+1),150]],'f','n',0);const T=[[X(k),Y(1/k)],[X(k+1),Y(1/k)],...P.slice().reverse().map(p=>p)];h+=`<g transform="translate(${X6(-(X(k)-X(1))*q)} 0)">`+pg(T,'o','o',.6)+'</g>'+rc(X(k),Y(1/k),36,150-Y(1/k),'n','l',.8)+tx([X(k)+18,161],'1/'+k,8,'m','middle','n')}
  const C=[];for(let i=0;i<=80;i++){const x=1+i/10;C.push([X(x),Y(1/x)])}return h+pt(C,'b',2)+tx([210,40],'藍色：曲線下面積 ln 9',10,'b')+tx([210,58],'橘色：長條多出的部分',10,'o')+tx([210,76],q>=1?'全塞進第一格，不到 1':'往左推',10,'k')},
 i:s=>[['8 根長條 H₈',fx(hs(8))],['ln 9',fx(Math.log(9))],['橘色合計',fx(hs(8)-Math.log(9))]],note:'看橘色：它們高低不重疊，都推進第一格，所以總和不到 1。Hₙ 就是 ln n 加一個固定的小數，n 愈大愈接近 0.58。'});
/* 兩種級數同時累加 */
D.geo=dm('每次減半和每次照順序除，差在哪裡？',{v:'0 0 330 150',s:{u:1},loop:['u',0,36,4.5],
 d:s=>{const n=Math.max(0,Math.min(31,Math.floor(s.u))),X=v=>20+v*135;let h='';for(let v=0;v<=2;v++)h+=ln([X(v),22],[X(v),128],v?'m':'k',1,v?DS:'')+tx([X(v),138],String(v),10,'m','middle','n');
  let a=0,b=0;for(let k=1;k<=n;k++){const x=2**-k,y=1/(2*k);h+=rc(X(a),38,x*135,22,BC[(k-1)%5],'k',x*135>3?.8:0)+rc(X(b),90,y*135,22,BC[(k-1)%5],'k',.6);a+=x;b+=y}
  return h+tx([22,28],'每次減半：永遠到不了 1',10,'o','start')+tx([22,80],'1/2、1/4、1/6、…：會一直超過去',10,'b','start')},
 i:s=>{const n=Math.max(0,Math.min(31,Math.floor(s.u)));return[['項數',n],['減半的和',fx(n?Math.floor((1-2**-n)*100)/100:0)],['調和一半的和',fx(Math.floor(hs(n)*50)/100)]]},note:'看上排：每次只填掉剩下空位的一半，所以過不了 1。下排沒有這個限制。'});

/* ===== 換數字練習與推理互動 ===== */
D.prSum=pr('練習：整疊最遠伸幾公分',()=>{const[n,L]=pick([[2,12],[2,16],[2,20],[2,24],[2,28],[2,32],[3,12],[3,24],[3,36],[4,24],[4,48],[6,40]]),P=Array.from({length:n},(_,i)=>L/(2*(i+1))),a=Math.round(P.reduce((q,v)=>q+v,0));
  return{q:`$${n}$ 本長 $${L}$ 公分的書，每層一本。\n最遠可伸出桌緣幾公分？`,a,u:'公分',s:`各層由上而下最多多伸出 $${P.map(v=>Number.isInteger(v)?v:'\\dfrac{'+L+'}{'+2*(P.indexOf(v)+1)+'}').join(',\\ ')}$ 公分。\n相加得 $${a}$ 公分。`}});

/* ===== 照片疊圖 ===== */
D.phArch=pho('ph-4-3-arch','兩側石塊每一層往中間多伸多少？',{o:t=>{if(t<=0)return'';const L=[[222,660],[420,135]],R=[[655,655],[478,135]],N=6,u=Math.min(1,t*1.5),v=Math.max(0,Math.min(1,(t-.55)/.45));let h='';
 [L,R].forEach(([a,b],side)=>{const P=[a],T=i=>[a[0]+(b[0]-a[0])*i/N,a[1]+(b[1]-a[1])*i/N];for(let i=1;i<=N;i++){P.push([T(i)[0],T(i-1)[1]],T(i))}h+=hl(hp(P,u),'r',7);if(v>0)for(let i=1;i<=N;i++){const y=T(i-1)[1]+17,x0=T(i-1)[0],x1=T(i-1)[0]+(T(i)[0]-T(i-1)[0])*v;h+=hl([[x0,y],[x1,y]],'b',5)}});
 return h+(v>.97?ht([450,70],'每層伸出量大約一樣',38,'r'):'')},note:'紅色階梯是示意的分層，藍線是每層往中間多伸的量。斜邊很直，表示每層伸得大約一樣多。照片由下往上拍，有透視變形。'});
D.phSee=pho('ph-4-3-seesaw','兩邊放上重量，重心落在哪？',{s:{t:0,m:2},sl:[['m','右邊重量是左邊的幾倍',.5,3,.1,v=>fx(v,1)+' 倍']],o:(t,s)=>{if(t<=0)return'';const P=535,xl=298,xr=748,c=(xl+s.m*xr)/(1+s.m),d=c-P,u=Math.min(1,t*1.6);
 let h=hl([[P,250],[P-(P-xl)*u,250]],'b',7)+hl([[P,250],[P+(xr-P)*u,250]],'o',7)+pg([[P,292],[P-28,335],[P+28,335]],'r','n');
 if(t>.65)h+=ht([(P+xl)/2,228],'左臂',34,'b')+ht([(P+xr)/2,228],'右臂',34,'o')+cr([c,250],14,'r','#fff',4)+ht([c,180],Math.abs(d)<8?'重心在支點：持平':d>0?'重心偏右：右邊下沉':'重心偏左：左邊下沉',36,'r');return h},
 i:s=>[['持平需要','1.1 倍'],['現在是',fx(s.m,1)+' 倍']],note:'看紅點：它是兩邊重量的加權平均。照片裡右臂略短，而且底下有彈簧幫忙撐住；長度從照片量，只是大約。'});

});
