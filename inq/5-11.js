U('5-11',(D,F,H)=>{
const cmb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const bp=(n,k,p)=>{let l=0;for(let i=1;i<=k;i++)l+=Math.log((n-k+i)/i);return Math.exp(l+k*Math.log(p)+(n-k)*Math.log(1-p))};
const dist=(n,p)=>Array.from({length:n+1},(_,k)=>bp(n,k,p));
const zeros=n=>Array(n).fill(0);
/* 釘子與格子 */
const pins=(n,cx,top,dx,dy,r=2.2)=>{let s='';for(let i=0;i<n;i++)for(let j=0;j<=i;j++)s+=cr([cx+(j-i/2)*dx,top+i*dy],r,'m');return s};
const at=(cx,top,dx,dy,i,r)=>[cx+(r-i/2)*dx,top+i*dy];
const walk=(m,cx,top,dx,dy)=>{let r=0,P=[[cx,top]];m.forEach((b,i)=>{r+=b;P.push(at(cx,top,dx,dy,i+1,r))});return P};
const slots=(n,cx,dx,y0,y1)=>{let s=ln([cx-(n+1)*dx/2,y1],[cx+(n+1)*dx/2,y1],'k',1.2);for(let j=0;j<=n+1;j++)s+=ln([cx+(j-(n+1)/2)*dx,y0],[cx+(j-(n+1)/2)*dx,y1],'l',1);return s};
const board=(path)=>{const n=6,cx=165,top=20,dx=36,dy=19;let s=pins(n,cx,top,dx,dy,3);s+=slots(n,cx,dx,136,166);for(let k=0;k<=n;k++)s+=tx([cx+(k-n/2)*dx,176],String(k),10,'m');if(path){const P=walk(path,cx,top-5,dx,dy);P[P.length-1][1]=154;s+=pt(P,'r',2)+cr(P[P.length-1],6,'r')}else s+=cr([cx,8],6,'r');return s};
F.board=()=>svg('0 0 330 184',board([1,0,1,1,0,1]),'六層落珠板與一條路徑');
F.board0=()=>svg('0 0 330 184',board(),'六層落珠板，彈珠在最上方');
/* 落珠動畫：釘子、飛行中的珠子、格子裡的長條 */
const dropReset=s=>{s.gen=(s.gen||0)+1;s.c=zeros(s.n+1);s.fly=[];s.q=0;s.run=0};
const dropGo=(s,m)=>{const left=3000-sumA(s.c)-s.fly.length-s.q;m=Math.min(m,left);if(m<=0)return;s.q+=m;s.rel=Math.ceil(s.q/60);if(s.run)return;s.run=1;const g=s.gen;
 const tick=()=>{if(g!==s.gen||!s.alive())return;for(let i=0;i<s.rel&&s.q>0;i++){s.q--;s.fly.push({m:Array.from({length:s.n},()=>Math.random()<s.p/100?1:0),t:-1-i/s.rel*.5})}
  s.fly.forEach(b=>b.t+=.5);s.fly=s.fly.filter(b=>{if(b.t<s.n)return true;s.c[sumA(b.m)]++;return false});
  if(s.q>0||s.fly.length)setTimeout(tick,45);else s.run=0;s.up()};setTimeout(tick,45)};
D.drop=dm('落珠板：彈珠落進哪一格？',{v:'0 0 330 204',s:{n:8,p:50,th:0},
 init:s=>{if(!s.c)dropReset(s);else{s.fly=[];s.q=0}},
 sl:[['n','釘子層數',4,12],['p','向右的機率（板子傾斜）',20,80,5,v=>fx(v/100)]],ed:s=>dropReset(s),
 b:[['落 1 顆',s=>dropGo(s,1),'pri'],['落 100 顆',s=>dropGo(s,100)],['落 500 顆',s=>dropGo(s,500)],['重來',s=>dropReset(s)],['理論值',s=>{s.th^=1}]],
 d:s=>{const n=s.n,cx=165,top=16,dx=Math.min(28,300/(n+1)),dy=88/n;let o=pins(n,cx,top,dx,dy,2);o+=slots(n,cx,dx,116,188);const N=sumA(s.c),P=dist(n,s.p/100),mx=Math.max(8,...s.c,...(s.th?P.map(q=>q*N):[])),H=60;
  s.c.forEach((c,k)=>{const x=cx+(k-n/2)*dx,h=c/mx*H;if(c)o+=rc(x-dx*.38,188-h,dx*.76,h,'#8fb0f5','b',.8)+tx([x,188-Math.max(h,s.th?P[k]*N/mx*H:0)-6],String(c),7,'k');if(s.th&&N)o+=ln([x-dx*.46,188-P[k]*N/mx*H],[x+dx*.46,188-P[k]*N/mx*H],'r',2);o+=tx([x,196],String(k),8,'m')});
  s.fly.slice(0,45).forEach(b=>{if(b.t<0){o+=cr([cx,top-10*Math.min(1,-b.t)-3],3,'r');return}const i=Math.floor(b.t),f=b.t-i;let r=0;for(let j=0;j<i;j++)r+=b.m[j];const a=at(cx,top,dx,dy,i,r),c=at(cx,top,dx,dy,i+1,r+b.m[i]);o+=cr([a[0]+(c[0]-a[0])*f,a[1]+(c[1]-a[1])*f-3],3,'r')});
  if(!N&&!s.fly.length)o+=cr([cx,6],3.5,'r');o+=tx([8,12],'已落下 '+N+' 顆',10,'k','start','z')+tx([8,27],'理論平均 '+fx(n*s.p/100,1),9,'m','start','z');if(N)o+=tx([8,41],'實驗平均 '+fx(sumA(s.c.map((c,k)=>c*k))/N,1),9,'m','start','z');if(s.th)o+=tx([322,12],'紅線：理論值',9,'r','end','z');return o}});
/* 硬幣 */
const coinReset=s=>{s.c=zeros(9);s.last=null};
const coinGo=(s,m)=>{for(let t=0;t<m&&sumA(s.c)<3000;t++){s.last=Array.from({length:8},()=>rnd(2));s.c[sumA(s.last)]++}};
D.coin=dm('八枚硬幣的落珠板',{v:'0 0 330 190',s:{th:0},init:s=>{if(!s.c)coinReset(s)},
 ch:[['th',['只看實驗','加上理論值']]],b:[['擲一次',s=>coinGo(s,1),'pri'],['擲 100 次',s=>coinGo(s,100)],['重來',coinReset]],
 d:s=>{let o='';for(let i=0;i<8;i++){const x=28+i*39,v=s.last?s.last[i]:-1;o+=cr([x,22],14,v==1?'#fbe9a9':'#ffffff',v==1?'o':'m',1.4)+tx([x,22],v<0?'?':v?'正':'反',12,'k')}
  o+=tx([165,46],s.last?`正面 ${sumA(s.last)} 枚，落在第 ${sumA(s.last)} 格`:'正面幾枚，就落在第幾格',10,'r','middle','z');const N=sumA(s.c),P=dist(8,.5),mx=Math.max(5,...s.c,...(s.th?P.map(q=>q*N):[]));
  o+=ln([18,170],[312,170],'k',1.2);s.c.forEach((c,k)=>{const x=37+k*32,h=c/mx*98;if(c)o+=rc(x-12,170-h,24,h,'#8fb0f5','b',1)+tx([x,170-Math.max(h,s.th?P[k]*N/mx*98:0)-7],String(c),8.5);if(s.th&&N)o+=ln([x-15,170-P[k]*N/mx*98],[x+15,170-P[k]*N/mx*98],'r',2);o+=tx([x,180],String(k),9,'m')});return o},
 i:s=>[['做了',sumA(s.c)+' 次'],['中間 3～5 格占',sumA(s.c)?fx((s.c[3]+s.c[4]+s.c[5])/sumA(s.c)):'尚無']]});
/* 路徑 */
const pathsOf=(n,k)=>{const L=[];for(let m=0;m<1<<n;m++){const a=Array.from({length:n},(_,i)=>(m>>(n-1-i))&1);if(sumA(a)==k)L.push(a)}return L};
const tri=(n,cx,top,dx,dy,r,lab,fs=9)=>{let o='';for(let i=0;i<n;i++)for(let j=0;j<=i;j++){const a=at(cx,top,dx,dy,i,j);o+=ln(a,at(cx,top,dx,dy,i+1,j),'l',1)+ln(a,at(cx,top,dx,dy,i+1,j+1),'l',1)}for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){const a=at(cx,top,dx,dy,i,j);o+=lab?cr(a,r,'#ffffff','b',1)+(lab(i,j)===''?'':tx(a,String(lab(i,j)),fs)):cr(a,3,'m')}return o};
D.paths=dm('走到第 k 格的每一條路',{v:'0 0 330 200',s:{n:4,k:2,j:0,num:0},
 sl:[['n','層數',2,8],['k','目標格號',0,8]],tap:(s,p)=>{const n=s.n,dx=Math.min(48,300/(n+1)),dy=Math.min(36,152/n),k=Math.round((p[0]-165)/dx+n/2);if(Math.abs(p[1]-(14+n*dy))<20&&k>=0&&k<=n){s.k=k;s.j=0}},note:'也可以點最下面的格子選目標。',ed:s=>{s.k=Math.min(s.k,s.n);s.j=0},
 b:[['下一條路',s=>{s.j=(s.j+1)%cmb(s.n,s.k)},'pri'],['路徑數開關',s=>{s.num^=1}]],
 d:s=>{const n=s.n,cx=165,top=14,dx=Math.min(48,300/(n+1)),dy=Math.min(36,152/n),m=pathsOf(n,s.k)[s.j],P=walk(m,cx,top,dx,dy);let o=tri(n,cx,top,dx,dy,9,null);o+=pt(P,'r',3);
  if(s.num)for(let i=0;i<=n;i++)for(let j=0;j<=i;j++){const a=at(cx,top,dx,dy,i,j);o+=cr(a,9,'#ffffff','b',1)+tx(a,String(cmb(i,j)),cmb(i,j)>9?8.5:9.5)}
  o+=cr(at(cx,top,dx,dy,n,s.k),s.num?10:6,'n','r',2)+tx([cx,188],'這條路：'+m.map(b=>b?'右':'左').join(' '),10,'r','middle','z');return o+tx([8,12],'第 '+(s.j+1)+' 條',10,'k','start','z')+(s.num?tx([322,12],'共 '+cmb(n,s.k)+' 條',10,'b','end','z'):'')}});
F.pas=()=>svg('0 0 330 176',tri(4,165,18,58,37,13,cmb,11),'路徑數三角形');
H.tri=()=>svg('0 0 250 180',tri(4,125,18,50,37,14,(i,j)=>j==0||j==i?1:'',12),'待填的路徑數三角形');
/* 長條圖 */
const bars=(P,o={})=>{const n=P.length-1,X=o.x??16,W=o.w??298,Y=o.y??150,H=o.h??120,mx=o.mx??Math.max(...P),w=W/(n+1);let s=ln([X,Y],[X+W,Y],'k',1.1);P.forEach((v,k)=>{const x=X+w*k,h=v/mx*H;s+=rc(x+w*.1,Y-h,w*.8,h,o.fill?o.fill(k):'#8fb0f5','b',.8);if(o.val)s+=tx([x+w/2,Y-h-7],o.val(v,k),o.vs||8);if(o.lab!==0&&k%(o.step||1)==0)s+=tx([x+w/2,Y+9],String(k),o.ls||8.5,'m')});return s};
F.bar8=()=>svg('0 0 330 166',bars(dist(8,.5),{y:150,h:122,val:v=>String(Math.round(v*256))+'/256'}),'八層的機率分布');
F.half=['(1) p＝0.5',()=>svg('0 0 170 130',bars(dist(8,.5),{x:6,w:158,y:114,h:100,mx:.3}),'p 等於 0.5 的分布')];
F.tilt=['(2) p＝0.7',()=>svg('0 0 170 130',bars(dist(8,.7),{x:6,w:158,y:114,h:100,mx:.3,fill:()=>'#f7c98a'}),'p 等於 0.7 的分布')];
F.ratio=()=>{const P=dist(8,.5),w=298/9;let o=bars(P,{y:150,h:100});['8','3.5','2','1.25','0.8','0.5','0.29','0.13'].forEach((t,k)=>{const x=16+w*(k+1),y=150-Math.max(P[k],P[k+1])/P[4]*100-(k==3||k==4?16:11);o+=tx([x,y],'×'+t,8.5,k<4?'g':'r')});return svg('0 0 330 166',o,'相鄰兩格的倍數')};
F.md=()=>{const P=dist(16,.5),w=298/17,X=k=>16+w*(k+.5);return svg('0 0 330 180',bars(P,{y:150,h:112,fill:k=>k>=6&&k<=10?'#8fb0f5':'#e4ebf8'})+ln([X(8),24],[X(8),150],'r',1.4,DS)+tx([X(8),15],'平均 8',10,'r')+arw([X(8),170],[X(10),170],'o',1.6)+arw([X(8),170],[X(6),170],'o',1.6)+tx([X(11.6),170],'σ＝2',10,'o','middle','n'),'十六層的平均與標準差')};
const prop=(n,t)=>[t,()=>{const P=dist(n,.5),mx=Math.max(...P);let o=ln([8,104],[162,104],'k',1.1);P.forEach((v,k)=>{const x=15+140*k/n,w=Math.max(1.6,140/n*.8),h=v/mx*86;o+=rc(x-w/2,104-h,w,h,'#8fb0f5','b',n>30?.3:.8)});[0,.5,1].forEach(q=>o+=tx([15+140*q,114],String(q),9,'m'));return svg('0 0 170 124',o+tx([85,9],'橫軸：向右的比例',9,'m'),'比例的分布')}];
F.s4=prop(4,'(1) 4 層');F.s16=prop(16,'(2) 16 層');F.s64=prop(64,'(3) 64 層');
/* 常態曲線 */
const bell=(blank)=>{const X=z=>165+z*42,Y=z=>140-108*Math.exp(-z*z/2);const area=(a,f)=>{const P=[[X(-a),140]];for(let i=0;i<=60;i++){const z=-a+2*a*i/60;P.push([X(z),Y(z)])}P.push([X(a),140]);return pg(P,f,'n')};let o=blank?'':area(3,'#eef3fd')+area(2,'#d3e0fb')+area(1,'#adc5f7');const C=[];for(let i=0;i<=120;i++){const z=-3.6+7.2*i/120;C.push([X(z),Y(z)])}o+=pt(C,'b',1.8)+ln([10,140],[320,140],'k',1.1);
 [-3,-2,-1,0,1,2,3].forEach(z=>{o+=ln([X(z),Y(z)],[X(z),140],'m',.8,DS)+tx([X(z),150],z==0?'μ':(z<0?'μ−':'μ＋')+(Math.abs(z)>1?Math.abs(z):'')+'σ',9,'k','middle','n')});
 [[1,166,'68%'],[2,185,'95%'],[3,204,'99.7%']].forEach(([a,y,t])=>{o+=ln([X(-a),y],[X(a),y],'r',1.2)+ln([X(-a),y-4],[X(-a),y+4],'r',1.2)+ln([X(a),y-4],[X(a),y+4],'r',1.2)+rc(142,y-8,46,16,'#ffffff',blank?'k':'n',1)+(blank?'':tx([165,y],t,10,'r'))});return o};
F.norm=()=>svg('0 0 330 214',bell(),'常態曲線的 68、95、99.7 比例');
H.hnorm=()=>svg('0 0 330 214',bell(1),'待填比例的常態曲線');
D.rule=dm('長條和鐘形曲線',{v:'0 0 330 178',s:{n:8,p:50,m:0,cu:0},sl:[['n','層數 n',4,100,4],['p','向右的機率 p',20,80,5,v=>fx(v/100)]],
 ch:[['m',['±1σ','±2σ','±3σ']],['cu',['只看長條','加常態曲線']]],
 d:s=>{const n=s.n,p=s.p/100,mu=n*p,sg=Math.sqrt(n*p*(1-p)),a=Math.max(0,Math.floor(mu-4*sg)),b=Math.min(n,Math.ceil(mu+4*sg)),w=308/(b-a+1),X=k=>11+w*(k-a+.5),P=dist(n,p),f=x=>Math.exp(-((x-mu)**2)/(2*sg*sg))/(sg*Math.sqrt(2*Math.PI)),mx=Math.max(...P,f(mu)),Y=v=>155-v/mx*132,m=s.m+1;let o='';
  for(let k=a;k<=b;k++){const inn=Math.abs(k-mu)<=m*sg+1e-9;o+=rc(X(k)-w*.45,Y(P[k]),w*.9,155-Y(P[k]),inn?'#5f86e0':'#dfe8fb','b',w<8?.4:.8)}
  o+=ln([11,155],[319,155],'k',1.1);const st=Math.max(1,Math.ceil((b-a+1)/10));for(let k=a;k<=b;k+=st)o+=tx([X(k),165],String(k),8.5,'m');
  if(s.cu){const C=[];for(let i=0;i<=160;i++){const x=a-.5+(b-a+1)*i/160;C.push([X(x),Y(f(x))])}o+=pt(C,'r',1.8)}let tot=0;P.forEach((v,k)=>{if(Math.abs(k-mu)<=m*sg+1e-9)tot+=v});return o+tx([8,10],'深色：平均 ±'+m+'σ 以內',9,'k','start','z')+tx([8,24],'實際 '+fx(tot*100,1)+'%',10,'b','start','z')+tx([8,38],'常態 '+['68%','95%','99.7%'][s.m],10,'r','start','z')+tx([322,10],'平均 '+fx(mu,1),9,'m','end','z')+tx([322,24],'σ＝'+fx(sg,1),9,'m','end','n')}});
/* 實驗與理論 */
const NS=[50,500,3000];
const errReset=s=>{s.c=null;s.h=[]};
F.rec=()=>{let o=ln([10,150],[320,150],'k',1.4);for(let j=0;j<=9;j++)o+=ln([12+j*34,20],[12+j*34,150],'l',1);for(let k=0;k<9;k++)o+=tx([29+k*34,161],String(k),11,'m');return svg('0 0 330 186',o+tx([165,11],'正面幾枚，就在那一格畫一筆',10,'m')+tx([165,178],'格號（正面個數）',10,'m'),'空白記錄格')};

/* 互動：猜測、配對、步驟、練習 */
const gcdB=(a,b)=>b?gcdB(b,a%b):a,frB=(a,b)=>{const g=gcdB(a,b);return`\\dfrac{${a/g}}{${b/g}}`};
/* ===== 會動的圖 ===== */
const rng=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296};
/* 引發：100 顆落下 */
const AF=(()=>{for(let sd=1;;sd++){const r=rng(sd),P=Array.from({length:100},()=>Array.from({length:6},()=>r()<.5?1:0)),c=zeros(7);P.forEach(m=>c[sumA(m)]++);if(c[3]>=29&&c[3]<=33&&c[2]<c[3]&&c[4]<c[3]&&c[2]>=20&&c[4]>=20&&c[0]<=3&&c[6]<=3)return P}})();
D.askFall=ask('100 顆彈珠落下',{q:'落很多顆，哪裡最多？',o:['兩端最多','每格差不多','中間最多'],a:2,ms:5200,v:'0 0 330 200',
 d:t=>{const cx=165,top=14,dx=36,dy=14;let h=pins(6,cx,top,dx,dy,2.6)+slots(6,cx,dx,100,188);const c=zeros(7),T=t*118;AF.forEach((m,i)=>{const a=T-i;if(t>=1||a>=18){c[sumA(m)]++;return}if(a<0||t<=0)return;const u=Math.min(6,a/3),k=Math.min(5,Math.floor(u)),f=u-k,r=sumA(m.slice(0,k)),p=at(cx,top,dx,dy,k,r),q=at(cx,top,dx,dy,k+1,r+m[k]);h+=cr([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f-4],3.4,'r')});
  c.forEach((v,k)=>{const x=cx+(k-3)*dx;if(v)h+=rc(x-13,188-v*2.4,26,v*2.4,'#8fb0f5','b',.8)+tx([x,188-v*2.4-6],String(v),9)});if(t<=0)h+=cr([cx,6],4,'r');return h+tx([8,12],t>0?`${sumA(c)} 顆到底`:'6 層釘子，7 個格子',10,'k','start','z')},
 r:'中間最多。下面幾頁用「數路」說明原因。'});
/* 硬幣對應到路 */
const CW=[[1,0,1,1,0,0,1,1],[0,0,1,0,1,0,0,1],[1,1,0,1,0,1,1,0],[0,1,0,0,1,1,0,0]];
D.coinWalk=dm('一枚硬幣，就是一根釘子',{v:'0 0 330 204',s:{t:0},loop:['t',0,43.9,3],d:s=>{const g=Math.min(3,Math.floor(s.t/11)),u=s.t-g*11,m=CW[g],k=Math.min(8,Math.floor(u)),cx=165,top=50,dx=30,dy=15;let h='';m.forEach((b,i)=>{const x=32+i*38,on=i<k;h+=cr([x,18],13,on?(b?'#fbe9a9':'#e8edf5'):'#ffffff',on?(b?'o':'m'):'l',1.4)+tx([x,18],on?(b?'正':'反'):'?',11,on?'k':'m')});
  h+=pins(8,cx,top,dx,dy,2)+slots(8,cx,dx,172,188);for(let i=0;i<=8;i++)h+=tx([cx+(i-4)*dx,197],String(i),9,'m');const P=walk(m.slice(0,k),cx,top,dx,dy);let e=P[P.length-1];if(k<8&&u>0){const n=at(cx,top,dx,dy,k+1,sumA(m.slice(0,k+1))),f=u-k;e=[e[0]+(n[0]-e[0])*f,e[1]+(n[1]-e[1])*f]}
  const done=u>=8.6,r=sumA(m.slice(0,k));if(done)e=[cx+(r-4)*dx,181];h+=pt(done?[...P,e]:[...P,e],'r',2)+cr(e,5.5,'r');return h+tx([8,44],`正面 ${r} 枚`,12,'r','start','z')+(done?tx([322,44],`落在第 ${r} 格`,12,'r','end','z'):'')},note:'看硬幣和紅線：每一枚決定一層往左或往右。最後的格號就是正面枚數。'});
/* 把路分下去 */
D.flow=dm('每根釘子，一半往左一半往右',{v:'0 0 330 204',s:{t:0,n:4},sl:[['n','層數',2,8]],ed:(s,k)=>{if(k=='n')s.t=0},play:['t',0,8,1.1],d:s=>{const n=s.n,cx=165,top=22,dx=Math.min(48,300/(n+1)),dy=Math.min(36,150/n),t=Math.min(n,s.t),k=Math.floor(t),f=t-k;let h=tri(n,cx,top,dx,dy,3,null);
  for(let i=0;i<=k;i++)for(let j=0;j<=i;j++){const a=at(cx,top,dx,dy,i,j),v=cmb(i,j)*2**(n-i),show=i==k&&f>0?v:v;h+=cr(a,10,i==k?'#fde3c4':'#ffffff',i==k?'o':'b',1.2)+tx(a,String(show),show>99?8:9.5)}
  if(k<n&&f>0)for(let j=0;j<=k;j++)for(const d of[0,1]){const a=at(cx,top,dx,dy,k,j),b=at(cx,top,dx,dy,k+1,j+d),p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],v=cmb(k,j)*2**(n-k-1);h+=cr(p,7.5,d?'#f7c98a':'#bccdf5')+tx(p,String(v),v>99?7:8.5)}
  return h+tx([8,10],`${2**n} 顆彈珠`,10,'k','start','z')+(t>=n?tx([322,10],'底下就是路徑數',11,'r','end','z'):'')},i:s=>[['走到第幾層',Math.floor(Math.min(s.n,s.t))],['這一層合計',2**s.n+' 顆']],note:'看每根釘子：珠子分成兩半往下，下一根收到左上加右上。所以底下的數字就是路徑數。'});
/* 板子歪了 */
D.lean=dm('板子慢慢往右歪',{v:'0 0 330 196',s:{t:0},play:['t',0,1,.2],d:s=>{const p=.5+.2*Math.min(1,s.t),a=(p-.5)*55,P=dist(8,p),cx=165;let h=`<g transform="rotate(${X6(a*.6)} 165 50)">`+pins(6,cx,18,30,13,2.4)+rc(62,8,206,84,'n','m',1.4,'rx="6"')+'</g>';h+=bars(P,{y:182,h:74,mx:.32});const w=298/9,mu=16+w*(8*p+.5);return h+ln([mu,102],[mu,182],'r',1.6,DS)+tx([mu,101],'平均 '+fx(8*p,1),9,'r')+tx([8,108],'向右機率 '+fx(p,2),11,'k','start','z')+tx([322,108],'8 層',10,'m','end','z')},i:s=>{const p=.5+.2*Math.min(1,s.t),P=dist(8,p);return[['向右機率 p',fx(p,2)],['最高的格',P.indexOf(Math.max(...P))],['平均 np',fx(8*p,1)]]},note:'看紅色平均線：板子愈歪，每層向右的機會愈大，整座山跟著往右搬。歪的角度經過放大。'});
/* 一層一層散開 */
const DR=(()=>{const r=rng(8);return Array.from({length:240},()=>{let c=0;return[0,...Array.from({length:36},()=>c+=r()<.5?1:0)]})})();
D.drift=dm('一層一層往下，散開多快？',{v:'0 0 330 190',s:{t:0},loop:['t',0,44,6],d:s=>{const t=Math.min(36,s.t),k=Math.floor(t),f=t-k,sg=Math.sqrt(t)/2,X=v=>165+(v-t/2)*13,Y=18+t/36*128;let h='';const L=[],R=[],M=[];for(let i=0;i<=36;i++){const y=18+i/36*128;M.push([165,y]);L.push([165-Math.sqrt(i)/2*13,y]);R.push([165+Math.sqrt(i)/2*13,y])}
  h+=ln([165,18],[165,146],'m',1,DS)+pt(L.slice(0,k+1),'o',1.6)+pt(R.slice(0,k+1),'o',1.6);const c={};DR.forEach(d=>{const v=d[k];c[v]=(c[v]||0)+1});for(const v in c){const x=165+(+v-k/2)*13;if(x>8&&x<322)h+=rc(x-5,178-c[v]*.5,10,c[v]*.5,'#8fb0f5','b',.6)}
  h+=ln([10,178],[320,178],'k',1.1)+ln([165-sg*13,Y],[165+sg*13,Y],'r',2.4)+cr([165,Y],4,'r');return h+tx([8,12],`第 ${k} 層`,11,'k','start','z')+tx([322,12],'橘線：±1 個標準差',9,'o','end','z')+tx([165,187],'240 顆在這一層的位置（以目前中心對齊）',9,'m')},i:s=>{const k=Math.floor(Math.min(36,s.t));return[['層數 n',k],['中心向右移了',fx(k/2,1)+' 格'],['標準差',fx(Math.sqrt(k)/2,1)+' 格']]},note:'看橘線寬度：層數 4 倍時中心移 4 倍遠，寬度只有 2 倍，因為左右會抵消。'});
/* 格號變寬、比例變窄 */
D.grow=dm('層數變多：變寬還是變窄？',{v:'0 0 330 196',s:{t:0},loop:['t',0,19,2.4],d:s=>{const n=4+4*Math.min(15,Math.floor(s.t)),P=dist(n,.5),mx=Math.max(...P);let h=tx([10,12],'橫軸用格號：山愈來愈寬',10,'b','start','z')+tx([10,108],'橫軸用向右比例：山愈來愈窄',10,'o','start','z');
  P.forEach((v,k)=>{const a=v/mx*62,x=18+k*4.6;h+=rc(x-1.9,88-a,3.8,a,'#8fb0f5','b',.3);const w=Math.max(1.4,290/n*.8),x2=20+290*k/n;h+=rc(x2-Math.min(w,26)/2,180-a,Math.min(w,26),a,'#f7c98a','o',.3)});
  h+=ln([14,88],[320,88],'k',1)+[0,16,32,48,64].map(v=>tx([18+v*4.6,96],String(v),8.5,'m')).join('')+ln([14,180],[320,180],'k',1)+[0,.5,1].map(v=>tx([20+290*v,188],String(v),8.5,'m')).join('');return h+tx([322,30],`n＝${n}`,13,'r','end','n')},i:s=>{const n=4+4*Math.min(15,Math.floor(s.t));return[['層數 n',n],['格號的標準差',fx(Math.sqrt(n)/2,1)],['比例的標準差',fx(50/Math.sqrt(n),1)+'%']]},note:'上下比較：格號的山愈來愈寬，換成比例卻愈來愈窄。寬度長得比層數慢。'});
/* 愈落愈穩 */
const ST=(()=>[11,23,37].map(sd=>{const r=rng(sd);let hit=0;return Array.from({length:3000},(_,i)=>{let k=0;for(let j=0;j<8;j++)k+=r()<.5?1:0;hit+=k==4?1:0;return hit/(i+1)})}))();
D.settle=dm('正中間格的比例會停在哪裡？',{v:'0 0 330 180',s:{t:0},play:['t',0,1,.1],d:s=>{const N=s.t>0?Math.max(1,Math.round(3000**Math.min(1,s.t))):0,X=n=>36+Math.log(n)/Math.log(3000)*282,Y=v=>152-Math.max(0,Math.min(.6,v))/.6*132;let h=ln([36,152],[322,152],'k',1.1)+ln([36,152],[36,16],'k',1.1)+[1,10,100,1000,3000].map(n=>tx([X(n),162],String(n),8.5,'m')).join('')+[0,20,40,60].map(v=>tx([22,Y(v/100)],v+'%',8.5,'m')).join('')+tx([180,174],'落下顆數',9,'m');
  if(N){h+=ln([36,Y(70/256)],[322,Y(70/256)],'r',1.4,DS)+tx([300,Y(70/256)-9],'理論 27%',9,'r');ST.forEach((a,i)=>{const L=[];for(let n=1;n<=N;n=Math.max(n+1,Math.round(n*1.04)))L.push([X(n),Y(a[n-1])]);L.push([X(N),Y(a[N-1])]);h+=pt(L,['b','g','p'][i],1.6)})}else h+=tx([180,80],'三次實驗各自一直落，按「播放」',11,'m');return h},
 i:s=>{const N=s.t>0?Math.max(1,Math.round(3000**Math.min(1,s.t))):0;return[['顆數',N],['三次的比例',N?ST.map(a=>Math.round(a[N-1]*100)+'%').join('、'):'尚無']]},note:'看三條線：開頭差很多，顆數多了都擠到紅線旁。每一顆在總數裡愈來愈不重要。'});

/* 往右一格，路數怎麼變 */
D.climb=dm('往右一格，路多了幾倍？',{v:'0 0 330 196',s:{t:0},loop:['t',0,8.6,.55],d:s=>{const k=Math.min(7,Math.floor(s.t)),f=Math.min(1,s.t-k),P=dist(8,.5);let h=tx([8,14],`向右 ${k} 次的一條路`,11,'k','start','z');for(let i=0;i<8;i++){const x=20+i*37,R=i<k;h+=rc(x,26,30,26,R?'#f7c98a':'#ffffff',R?'o':'b',R?1.4:2,'rx="4"')+tx([x+15,39],R?'右':'左',12)}
  h+=tx([165,66],`有 ${8-k} 個「左」可以改成「右」`,11,'b')+tx([165,82],`改完有 ${k+1} 個「右」，同一條路被做出 ${k+1} 次`,11,'o')+tx([165,100],`${cmb(8,k)} × ${8-k} ÷ ${k+1} ＝ ${cmb(8,k+1)}`,13,'r','middle','n');return h+bars(P,{y:180,h:62,fill:j=>j==k?'#8fb0f5':j==k+1&&f>.35?'#f7c98a':'#e4ebf8'})},
 i:s=>{const k=Math.min(7,Math.floor(s.t));return[['從第幾格',k+' 到 '+(k+1)],['倍數',fx((8-k)/(k+1),2)],['山勢',(8-k)>(k+1)?'往上':'往下']]},note:'看倍數：分子「可改的左」愈來愈少，分母愈來愈大。倍數一路變小，所以只有一座山。'});
/* 1000 顆落下，中間占多少 */
const BD=(()=>{const g=rng(41);return Array.from({length:1000},()=>{let k=0;for(let i=0;i<100;i++)k+=g()<.5?1:0;return k})})();
const inB=(n,m)=>BD.slice(0,n).filter(k=>Math.abs(k-50)<=5*m).length;
D.band=dm('落 1000 顆，中間占幾成？',{v:'0 0 330 180',s:{t:0},play:['t',0,1,.12],d:s=>{const n=s.t>0?Math.round(1000**Math.min(1,s.t)):0,c={};for(let i=0;i<n;i++)c[BD[i]]=(c[BD[i]]||0)+1;const mx=Math.max(4,...Object.values(c)),X=k=>165+(k-50)*9;let h=rc(X(39.5),24,X(60.5)-X(39.5),128,'#eef3fd','n')+rc(X(44.5),24,X(55.5)-X(44.5),128,'#d3e0fb','n');for(let k=34;k<=66;k++)if(c[k]){const v=c[k]/mx*122;h+=rc(X(k)-4,152-v,8,v,'#5f86e0','b',.5)}return h+ln([10,152],[320,152],'k',1.1)+[35,40,45,50,55,60,65].map(k=>tx([X(k),162],String(k),9,'m')).join('')+tx([165,14],'深底：±1σ　淺底：±2σ',10,'m')+tx([165,175],'100 層的格號',9,'m')},
 i:s=>{const n=s.t>0?Math.round(1000**Math.min(1,s.t)):0;return[['顆數',n],['45 到 55 格',n?fx(inB(n,1)/n*100,0)+'%':'尚無'],['40 到 60 格',n?fx(inB(n,2)/n*100,0)+'%':'尚無']]},note:'看兩個底色裡的比例：顆數多了就穩定下來。整格都算進去，所以比 68%、95% 稍大。'});

/* 照片疊圖：同一個起點，左右不同的兩條路（示意） */
const PB511=[[[438,348],[388,388],[430,428],[378,478],[342,535]],[[438,348],[488,390],[446,432],[492,480],[526,535]]];
D.phBall=pho('ph-5-11-bagatelle','同一個起點，為什麼停在不同地方？',{play:['t',0,1,.22],o:t=>{if(t<=0)return'';let h='';PB511.forEach((P,i)=>{const u=Math.max(0,Math.min(1,(t-i*.45)/.45));if(u<=0)return;const c=i?'b':'r';h+=hl(hp(P,u),c,8);for(let j=1;j<=4;j++)if(u>=j/4){const L=P[j][0]<P[j-1][0];h+=ht([(P[j][0]+P[j-1][0])/2+(i?44:-44),(P[j][1]+P[j-1][1])/2+12],L?'左':'右',34,c)}const e=hp(P,u),q=e[e.length-1];h+=cr(q,17,c,'#ffffff',4)});if(t>.92)h+=rc(170,8,560,56,'#ffffff','n',0,'fill-opacity=".88"')+ht([450,49],'每一步左或右，終點就不同',38);return h},note:'看紅、藍兩條線：起點相同，只要某一步左右不同，後面就分開了。路線是畫上去的示意，照片斜著拍。'});

});
