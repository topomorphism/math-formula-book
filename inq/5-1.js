U('5-1',(D,F,H)=>{
/* 街道有幾條捷徑 */
const Cb=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const GP=(c,ox,oy)=>(i,j)=>[ox+i*c,oy-j*c];
const streets=(P,a,b,col='#b9c4d2',w=2.2)=>{let h='';for(let i=0;i<=a;i++)h+=ln(P(i,0),P(i,b),col,w);for(let j=0;j<=b;j++)h+=ln(P(0,j),P(a,j),col,w);return h};
const route=(P,m,col='b',w=4,o=[0,0],x='')=>{let i=0,j=0;const L=[P(0,0)];for(const d of m){d=='E'?i++:j++;L.push(P(i,j))}return pt(L.map(p=>[p[0]+o[0],p[1]+o[1]]),col,w,x)};
const node=(p,t,o={})=>cr(p,o.r||10,o.f||'#ffffff',o.c||'m',o.w||1.2)+(t===''?'':tx(p,String(t),o.s||10,o.tc||'k'));
const ends=(P,a,b,o=15)=>tx([P(0,0)[0]-o,P(0,0)[1]+8],'A',13,'r')+tx([P(a,b)[0]+o,P(a,b)[1]-8],'B',13,'r');
const dots=(P,a,b,r=3)=>{let h='';for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)h+=cr(P(i,j),r,'m');return h};
const counts=(a,b,X=[])=>{const f=[];for(let i=0;i<=a;i++){f[i]=[];for(let j=0;j<=b;j++)f[i][j]=X.includes(i+','+j)?0:(!i&&!j)?1:(i?f[i-1][j]:0)+(j?f[i][j-1]:0)}return f};
const nums=(P,f,o={})=>{let h='';f.forEach((c,i)=>c.forEach((v,j)=>{h+=node(P(i,j),v,o)}));return h};
const hitN=(P,a,b,p,d=15)=>{let best=null;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const q=P(i,j),l=Math.hypot(q[0]-p[0],q[1]-p[1]);if(l<d){d=l;best=[i,j]}}return best};
const compass=(x,y)=>arw([x,y],[x+22,y],'m',1.2)+arw([x,y],[x,y-22],'m',1.2)+tx([x+31,y],'東',9,'m')+tx([x,y-29],'北',9,'m');

/* 1 畫路徑 */
const SZ=[[2,2],[3,2],[3,3]];
const push=(s,d)=>{const[a,b]=SZ[s.k];if(s.cur.length==a+b)s.cur=[];s.cur.push(d);s.msg='';if(s.cur.length==a+b){const w=s.cur.join('');if(s.L.includes(w))s.msg='這條畫過了';else{s.L.push(w);s.msg='新的路線'}}};
const room=(s,d)=>{const[a,b]=SZ[s.k];return s.cur.length<a+b&&s.cur.filter(x=>x==d).length>=(d=='E'?a:b)};
D.draw=dm('畫出每一條捷徑',{v:'0 0 340 200',s:{k:1,cur:[],L:[],msg:''},tap:(s,p)=>{const[a,b]=SZ[s.k],c=Math.min(40,120/a),P=GP(c,24,160),full=s.cur.length==a+b,x=full?0:s.cur.filter(v=>v=='E').length,y=full?0:s.cur.length-x,q=hitN(P,a,b,p,c*.6);if(!q)return;if(q[0]==x+1&&q[1]==y)push(s,'E');else if(q[0]==x&&q[1]==y+1)push(s,'N')},note:'也可以直接點圖上東邊或北邊相鄰的路口。',ch:[['k',['2×2 街區','3×2 街區','3×3 街區']]],ed:s=>{s.cur=[];s.L=[];s.msg=''},
b:[['往東走一格',s=>push(s,'E'),'pri',s=>room(s,'E')],['往北走一格',s=>push(s,'N'),'pri',s=>room(s,'N')],['退一步',s=>{const[a,b]=SZ[s.k];if(s.cur.length==a+b&&s.msg=='新的路線')s.L.pop();s.cur.pop();s.msg=''}],['全部清除',s=>{s.cur=[];s.L=[];s.msg=''}]],
d:s=>{const[a,b]=SZ[s.k],c=Math.min(40,120/a),P=GP(c,24,160);let h=streets(P,a,b)+route(P,s.cur,'r',5)+dots(P,a,b)+ends(P,a,b,13);const L=s.cur,i=L.filter(x=>x=='E').length;h+=cr(P(i,L.length-i),6,'r')+tx([83,188],'目前走的路',10,'m');
h+=ln([168,6],[168,194],'l',1);const m=Math.min(28/a,26/b);s.L.forEach((w,n)=>{const x=178+(n%4)*40,y=33+Math.floor(n/4)*39,Q=GP(m,x+(30-a*m)/2,y);h+=streets(Q,a,b,'#d5dde5',1)+route(Q,[...w],'b',2.2)});if(!s.L.length)h+=tx([255,100],'走到 B 就會記在這裡',10,'m');return h},
i:s=>[['走法紀錄',s.cur.map(x=>x=='E'?'東':'北').join('')||'從 A 出發'],['已記下',s.L.length+' 條'],['提醒',s.msg||'只能往東、往北']]});
F.two=()=>{const P=GP(42,82,152);return svg('0 0 330 180',streets(P,4,3)+route(P,[...'EENEENN'],'r',4.5,[-1.5,-1.5])+route(P,[...'NENEENE'],'b',3,[1.5,1.5],'stroke-dasharray="7 4"')+dots(P,4,3)+ends(P,4,3)+compass(16,160),'兩條不同的捷徑')};
F.blank=()=>{const P=GP(46,73,162);return svg('0 0 330 190',streets(P,4,3)+dots(P,4,3,3.6)+ends(P,4,3)+compass(16,172),'向東4格向北3格的街道')};

/* 2 累加 */
const ez=t=>t*t*(3-2*t);
D.flow=dm('走到路口就分身，兩邊會合相加',{v:'0 0 330 220',s:{t:0},play:['t',0,7,.8],sl:[['t','走到第幾步',0,7,1,v=>Math.floor(v)+' 步']],
d:s=>{const a=4,b=3,P=GP(52,61,188),k=Math.floor(s.t),u=ez(Math.min(1,(s.t-k)/.8)),f=counts(a,b);let h=streets(P,a,b);for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const on=i+j<=k;h+=node(P(i,j),on?f[i][j]:'',{r:13,s:11,f:on&&i+j==k&&k>0?'#ffe08a':'#ffffff'})}if(k<a+b)for(let i=0;i<=a;i++){const j=k-i;if(j<0||j>b)continue;if(u>0){if(i<a)h+=node(P(i+u,j),f[i][j],{r:9,s:9,f:'#dfe8fb',c:'b'});if(j<b)h+=node(P(i,j+u),f[i][j],{r:9,s:9,f:'#fbe3c6',c:'o'})}}return h+ends(P,a,b,21)},
i:s=>{const k=Math.floor(s.t);return k>=7?'走到 B 有 $35$ 種。':k==0?'A 只有 $1$ 種。按「播放」。':'看藍、橘兩個分身：從西邊來的和從南邊來的在同一路口會合，數字相加。'}});
F.add=()=>{const P=GP(62,72,160);return svg('0 0 330 190',streets(P,3,2)+nums(P,counts(3,2),{r:14,s:12})+ends(P,3,2,23),'3乘2街區每個路口的走法數')};

/* 3 巴斯卡三角形 */
const tri=(n,o={})=>{const dx=o.dx||28,dy=o.dy||19,x0=o.x||165,y0=o.y||14;let h='';for(let i=0;i<=n;i++)for(let k=0;k<=i;k++){const p=[x0+(k-i/2)*dx,y0+i*dy],st=o.st?o.st(i,k):{};const v=o.v?o.v(i,k):Cb(i,k);h+=cr(p,o.r||Math.min(dx,dy)*.49,st.f||'#eef3fd',st.c||'n',st.w||1.4)+(v===''?'':tx(p,String(v),o.s||(v>99?8.5:10),st.tc||'k'))}return h};
D.pas=dm('巴斯卡三角形',{v:'0 0 330 220',s:{n:6,m:0},ch:[['m',['只看數字','左右對稱','每列總和','斜線']]],sl:[['n','畫到第幾列',2,10,1,v=>'第 '+v+' 列']],
d:s=>{const n=s.n,x=s.m==2?148:165;let h=tri(n,{x,dx:27,dy:19.5,st:(i,k)=>s.m==1?(2*k==i?{f:'#ffe08a'}:2*k<i?{f:'#dfe8fb'}:{f:'#fbe3c6'}):s.m==3?(k==1||i-k==1?{f:'#ffe08a'}:k==2?{f:'#d5efdf'}:{}):{}});for(let i=0;i<=n;i++){const y=14+i*19.5;h+=tx([8,y],String(i),9,'m','start');if(s.m==2)h+=tx([324,y],'和 '+2**i,9.5,'r','end')}return h},
i:s=>['最左邊的小數字是列號，最上面是第 $0$ 列。',`第 $${s.n}$ 列和它的鏡像完全相同。\n左半藍色、右半橘色。`,`第 $${s.n}$ 列的和是 $${2**s.n}=2^{${s.n}}$。`,'黃色斜線是 $1,2,3,4,\\dots$。\n綠色斜線是 $1,3,6,10,\\dots$。'][s.m]});
D.spin45=dm('把街道圖轉一轉',{v:'0 0 330 220',s:{t:0},play:['t',0,1,.35],d:s=>{const e=ez(Math.min(1,s.t)),c=30,th=-135*e*RD,g=4*c/3,A=[125+40*e-g*(Math.cos(th)-Math.sin(th)),125-25*e+g*(Math.sin(th)+Math.cos(th))],P=(i,j)=>{const x=i*c,y=j*c;return[A[0]+x*Math.cos(th)-y*Math.sin(th),A[1]-(x*Math.sin(th)+y*Math.cos(th))]};let h='';for(let i=0;i<=4;i++)for(let j=0;i+j<4;j++)h+=ln(P(i,j),P(i+1,j),'#b9c4d2',2.2)+ln(P(i,j),P(i,j+1),'#b9c4d2',2.2);for(let i=0;i<=4;i++)for(let j=0;i+j<=4;j++)h+=node(P(i,j),Cb(i+j,i),{r:11,s:11,f:['#ffffff','#dfe8fb','#fbe3c6','#d5efdf','#ffe08a'][i+j]});return h+tx([A[0]-20,A[1]],'A',13,'r')},i:s=>'看同一個顏色的路口：它們和 A 一樣遠。轉完正好排成一列。'});
F.turn=()=>{const O=[165,22],dx=30,dy=34,P=(i,j)=>[O[0]+(i-j)*dx,O[1]+(i+j)*dy];let h='';for(let i=0;i<=4;i++)for(let j=0;i+j<=4;j++){if(i+j<4)h+=ln(P(i,j),P(i+1,j),'#b9c4d2',2.2)+ln(P(i,j),P(i,j+1),'#b9c4d2',2.2)}for(let i=0;i<=4;i++)for(let j=0;i+j<=4;j++)h+=node(P(i,j),Cb(i+j,i),{r:11,f:i+j==3?'#ffe08a':'#ffffff'});for(let n=0;n<=4;n++)h+=tx([14,22+n*dy],'第 '+n+' 列',9,'m','start');return svg('0 0 330 180',h+tx([188,16],'A',13,'r'),'把街道圖轉45度')};
F.pasb=()=>svg('0 0 330 176',tri(5,{dx:44,dy:28,y:16,r:13,s:12,v:(i,k)=>i==5?'?':Cb(i,k),st:i=>i==5?{f:'#ffffff',c:'o'}:{}}),'巴斯卡三角形，第5列空白');

/* 彈珠台：64 條路各走一次 */
const GT=(()=>{const R=[],done=Array(7).fill(0);for(let n=0;n<64;n++){const m=(n*37+11)%64;let k=0;const x=[0];for(let i=0;i<6;i++){k+=m>>i&1;x.push(k-(i+1)/2)}R.push({x,k,h:done[k]++})}return R})();
D.galton=dm('彈珠台：每碰一根釘子，往左或往右',{v:'0 0 330 230',s:{t:0},loop:['t',0,22,2.6],d:s=>{let h='';for(let i=0;i<6;i++)for(let k=0;k<=i;k++)h+=cr([165+(k-i/2)*40,30+i*18],3,'m');for(let k=0;k<=7;k++)h+=ln([25+k*40,148],[25+k*40,206],'m',1);h+=ln([25,206],[305,206],'m',1.4);const c=Array(7).fill(0);GT.forEach((b,n)=>{const u=s.t-n*.25;if(u<0)return;if(u<1.8){const q=u/.3,i=Math.min(5,Math.floor(q)),f=Math.min(1,q-i);h+=cr([165+(b.x[i]+(b.x[i+1]-b.x[i])*f)*40,30+i*18+f*18-Math.sin(f*Math.PI)*6],4,'r')}else{c[b.k]++;h+=cr([165+(b.k-3)*40-13.5+(b.h%4)*9,201-Math.floor(b.h/4)*9],4,'b')}});c.forEach((v,k)=>h+=tx([165+(k-3)*40,219],String(v),12,'b'));return h+tx([165,11],'上面一顆一顆放下，共 64 顆',9,'m')},i:s=>'看下面的格子：走到中間的路線最多，所以中間堆最高。64 條路各走一次，剛好是第 $6$ 列。'});
F.galton=dfig(D.galton,{t:22});

/* 4 封路 */
const BX=(s,i,j)=>{const k=i+','+j;if((i==0&&j==0)||(i==5&&j==4))return;const n=s.X.indexOf(k);n<0?s.X.push(k):s.X.splice(n,1)};
const G5=GP(50,40,224);
const blk=(X,o={})=>{const f=counts(5,4,X);let h=streets(G5,5,4);for(let i=0;i<=5;i++)for(let j=0;j<=4;j++){const p=G5(i,j);h+=X.includes(i+','+j)?cr(p,13,'#f8d7d2','r',1.6)+ln([p[0]-6,p[1]-6],[p[0]+6,p[1]+6],'r',2.6)+ln([p[0]-6,p[1]+6],[p[0]+6,p[1]-6],'r',2.6):node(p,o.blank?'':f[i][j],{r:13,s:11})}return h+ends(G5,5,4,21)};
D.block=dm('點路口封路，看走法怎麼變',{v:'0 0 330 248',s:{X:[]},tap:(s,p)=>{const q=hitN(G5,5,4,p,20);if(q)BX(s,...q)},
b:[['封住 (2,2)',s=>{s.X=['2,2']},'pri'],['隨機封三個',s=>{s.X=[];while(s.X.length<3)BX(s,rnd(6),rnd(5))}],['全部開放',s=>{s.X=[]}]],
d:s=>blk(s.X),i:s=>{const t=counts(5,4,s.X)[5][4];return[['封住的路口',s.X.length+' 個'],['A 到 B 的走法',t+' 條'],['比原來少',(126-t)+' 條']]},note:'點路口可以封住或重新開放。路口 (2,2) 表示 A 向東 2 格、向北 2 格。'});
F.blk=dfig(D.block,{X:['2,2']});

/* 5 必經 */
D.via=dm('點一個一定要經過的路口 P',{v:'0 0 330 248',s:{p:[2,2],t:0},play:['t',0,1,.12],tap:(s,p)=>{const q=hitN(G5,5,4,p,22);if(q){s.p=q;s.t=0}},
d:s=>{const[x,y]=s.p,P=G5;let h=rc(P(0,y)[0],P(0,y)[1],x*50,y*50,'#dfe8fb','n')+rc(P(x,4)[0],P(x,4)[1],(5-x)*50,(4-y)*50,'#fbe3c6','n')+streets(P,5,4)+dots(P,5,4,3.5);const A=combos(x+y,x),B=combos(9-x-y,5-x),n=Math.min(A.length*B.length-1,Math.floor(s.t*A.length*B.length));h+=route(P,[...A[Math.floor(n/B.length)]],'b',4.5)+route((i,j)=>P(i+x,j+y),[...B[n%B.length]],'o',4.5)+node(P(x,y),'P',{r:12,f:'#ffe08a',c:'o',s:13});return h+ends(P,5,4,21)},
i:s=>{const[x,y]=s.p,u=Cb(x+y,x),v=Cb(9-x-y,5-x),n=Math.min(u*v-1,Math.floor(s.t*u*v));return[['現在這一條',`前段第 ${Math.floor(n/v)+1} 配後段第 ${n%v+1}`],['A 到 P',u+' 條'],['P 到 B',v+' 條'],['經過 P',`${u} × ${v} = ${u*v}`],['不經過 P',`126 − ${u*v} = ${126-u*v}`]]},note:'按「播放」：藍色前段固定一條，橘色後段輪流接上，再換下一條前段。每條前段都配到全部後段，所以相乘。'});
F.via=dfig(D.via,{});
F.p55=()=>svg('0 0 330 248',(()=>{const P=G5;return streets(P,5,4)+dots(P,5,4,3.5)+node(P(2,2),'P',{r:12,f:'#ffe08a',c:'o',s:13})+ends(P,5,4,21)})(),'路口P在向東2向北2');

/* 6 組合與二項式 */
const combos=(n,k)=>{const R=[];const go=(w,e)=>{if(w.length==n){if(e==k)R.push(w);return}if(e<k)go(w+'E',e+1);if(n-w.length-1>=k-e)go(w+'N',e)};go('',0);return R};
const fit=s=>{s.k=Math.min(s.k,s.n);s.w='E'.repeat(s.k)+'N'.repeat(s.n-s.k)};
const nE=w=>w.split('E').length-1;
const step=(s,d)=>{const R=combos(s.n,s.k),i=R.indexOf(s.w);s.w=R[(i+d+R.length)%R.length]};
const boxX=(n,i)=>165+(i-(n-1)/2)*38;
D.word=dm('選哪幾步向東',{v:'0 0 330 230',s:{n:5,k:2,m:0,w:'EENNN'},init:fit,sl:[['n','總步數 n',2,8,1]],ed:s=>fit(s),
tap:(s,p)=>{for(let i=0;i<s.n;i++)if(Math.abs(p[0]-boxX(s.n,i))<19&&p[1]<72){s.w=s.w.slice(0,i)+(s.w[i]=='E'?'N':'E')+s.w.slice(i+1);s.k=nE(s.w)}},
b:[['下一種',s=>step(s,1),'pri'],['上一種',s=>step(s,-1)],['換說法：街道／二項式',s=>{s.m=1-s.m}]],
d:s=>{let h='';for(let i=0;i<s.n;i++){const x=boxX(s.n,i),e=s.w[i]=='E';h+=tx([x,14],s.m?'(x+y)':'第'+(i+1)+'步',s.m?9:9,'m')+rc(x-16,26,32,34,e?'#dfe8fb':'#fbe3c6',e?'b':'o',1.6)+tx([x,43],s.m?(e?'x':'y'):(e?'東':'北'),15,e?'b':'o')}const a=s.k,b=s.n-s.k,c=Math.min(30,130/Math.max(b,1),240/Math.max(a,1)),P=GP(c,165-a*c/2,148+b*c/2);return h+streets(P,a,b)+route(P,[...s.w],'r',4)+dots(P,a,b)+ends(P,a,b,13)},
i:s=>{const R=combos(s.n,s.k),j=R.indexOf(s.w)+1,c=R.length,mon=(v,e)=>e==0?'':e==1?v:v+'^'+e;const t=(mon('x',s.k)+mon('y',s.n-s.k))||'1';return s.m?[['這次選到的項',`$${t}$`],['同類項共有',`$C^{${s.n}}_{${s.k}}=${c}$`],['目前第幾個',j+' / '+c]]:[['向東的步',[...s.w].map((v,i)=>v=='E'?i+1:'').filter(x=>x).join('、')||'沒有'],['排法總數',`$C^{${s.n}}_{${s.k}}=${c}$`],['目前第幾種',j+' / '+c]]},note:'點方格換方向。'});
F.word=dfig(D.word,{});F.bin=dfig(D.word,{n:4,k:2,m:1,w:'EENN'});

const boxes=(w,y=26,n=w.length)=>w.map((v,i)=>{const x=boxX(n,i);return tx([x,y-12],'第'+(i+1)+'步',9,'m')+rc(x-16,y,32,34,v=='E'?'#dfe8fb':v=='N'?'#fbe3c6':'#ffffff',v=='E'?'b':v=='N'?'o':'m',1.6)+tx([x,y+17],v=='E'?'東':v=='N'?'北':'?',15,v=='E'?'b':v=='N'?'o':'m')}).join('');
D.askSame=ask('7 步裡挑哪一種比較多？',{q:'挑 4 步向東，和挑 3 步向北，哪個方法多？',o:['挑 4 步向東多','一樣多','挑 3 步向北多'],a:1,ms:3200,v:'0 0 330 190',d:t=>{const E=[0,2,3,5],N=[1,4,6],w=Array(7).fill('?');E.forEach((i,n)=>{if(t>(n+1)*.13)w[i]='E'});N.forEach((i,n)=>{if(t>.6+(n+1)*.1)w[i]='N'});const P=GP(30,105,170);let h=boxes(w)+streets(P,4,3)+dots(P,4,3)+ends(P,4,3,13);if(t>.95)h+=route(P,[...'ENEENEN'],'r',4);return h},r:'挑好 $4$ 步往東，剩下 $3$ 步自動往北。一種「挑東」正好配一種「挑北」，所以一樣多。'});
const XW=combos(4,2);
D.askBin=ask('x²y² 有幾個？',{q:'$(x+y)^4$ 展開後，$x^2y^2$ 出現幾次？',o:['6 次','8 次','12 次','16 次'],a:0,ms:4200,v:'0 0 330 190',d:t=>{let h=tx([165,16],'(x+y) (x+y) (x+y) (x+y)',15,'k');XW.forEach((w,n)=>{if(t<=(n+.3)/7)return;const x=30+(n%3)*105,y=40+Math.floor(n/3)*74;[...w].forEach((c,i)=>h+=rc(x+i*21,y,19,22,c=='E'?'#dfe8fb':'#fbe3c6',c=='E'?'b':'o',1.2)+tx([x+i*21+9.5,y+11],c=='E'?'x':'y',13,c=='E'?'b':'o'));const P=GP(14,x+28,y+58);h+=streets(P,2,2,'#d5dde5',1)+route(P,[...w],'r',2)});return h},r:'$4$ 個括號選 $2$ 個拿 $x$，有 $6$ 種。每一種對應一條向東 $2$、向北 $2$ 的捷徑。'});
/* 最後一步分兩堆 */
const LW=combos(5,3),LO=[3,7,0,9,4,1,8,5,2,6];
D.last=dm('10 條路，依最後一步分兩堆',{v:'0 0 330 190',s:{t:0},loop:['t',0,1.8,.25],d:s=>{const e=ez(Math.max(0,Math.min(1,s.t-.25)));let E=0,N=0,h='';LW.forEach((w,n)=>{const east=w[4]=='E',j=east?E++:N++,o=LO[n],a=[14+(o%5)*64,38+Math.floor(o/5)*62],b=east?[10+(j%3)*62,34+Math.floor(j/3)*56]:[216+(j%2)*60,34+Math.floor(j/2)*56],x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e,P=GP(14,x,y+28);h+=streets(P,3,2,'#c5cfdc',1)+route(P,[...w].slice(0,4),'k',2)+ln(P(w.slice(0,4).split('E').length-1,w.slice(0,4).split('N').length-1),P(3,2),east?'b':'o',3.6)});h+=tx([165,12],'走到 P（向東 3、向北 2）的全部 10 條',9.5,'m');if(e>=1)h+=ln([198,30],[198,160],'l',1.4,DS)+tx([95,176],'最後往東：6 條',12,'b')+tx([265,176],'最後往北：4 條',12,'o');return h},i:s=>'看每條路最後那一小段：藍色往東、橘色往北。每條路一定是其中一種，所以 $10=6+4$。'});
/* 括號各拿一個字母 */
const PW=Array.from({length:16},(_,m)=>[0,1,2,3].map(i=>m>>i&1));
D.pick=dm('每個括號拿一個字母',{v:'0 0 330 220',s:{t:0},loop:['t',0,19,2.2],d:s=>{const n=Math.min(15,Math.floor(s.t)),w=PW[n];let h='';w.forEach((x,i)=>{const X=60+i*70;h+=tx([X,16],'( x + y )',13,'k')+cr([X+(x?-13:14),16],10,'n',x?'b':'o',2)+arw([X,28],[X,44],'m',1.2)+tx([X,55],x?'x':'y',16,x?'b':'o')});const c=Array(5).fill(0);for(let m=0;m<=n;m++){const k=sumA(PW[m]),X=45+k*60,Y=188-c[k]*16;h+=rc(X-20,Y-13,40,13,m==n?'#ffe08a':'#dfe8fb',m==n?'o':'b',1);c[k]++}['y⁴','xy³','x²y²','x³y','x⁴'].forEach((l,k)=>h+=tx([45+k*60,201],l,12,'k')+tx([45+k*60,214],c[k]+' 個',10,'b'));return h+ln([20,190],[310,190],'m',1.2)},i:s=>'看同樣的乘積掉進同一格。全部 $16$ 種拿完，各格是 $1,4,6,4,1$，就是展開式的係數。'});
F.pick=dfig(D.pick,{t:16});
/* (2x+1)^5 的 x^3 */
const CW=combos(5,3);
D.coef=dm('(2x+1)⁵ 的 x³ 從哪來？',{v:'0 0 330 200',s:{t:0},loop:['t',0,12.5,1.5],d:s=>{const n=Math.min(9,Math.floor(s.t)),w=CW[n];let h=tx([165,14],'5 個括號，挑 3 個拿 2x，其他拿 1',10,'m');[...w].forEach((c,i)=>{const x=45+i*60,two=c=='E';h+=tx([x,36],'(2x+1)',11,'k')+rc(x-17,48,34,28,two?'#dfe8fb':'#fbe3c6',two?'b':'o',1.4)+tx([x,62],two?'2x':'1',14,two?'b':'o')});h+=tx([165,94],'這一種相乘：2x × 2x × 2x = 8x³',12,'k');for(let m=0;m<10;m++){const x=30+(m%5)*56,y=108+Math.floor(m/5)*28;h+=rc(x,y,48,22,m<=n?'#dfe8fb':'#ffffff',m==n?'o':'l',m==n?2:1)+(m<=n?tx([x+24,y+11],'8x³',11,'b'):'')}return h+tx([165,184],(n+1)+' 個 8x³ 合起來是 '+8*(n+1)+'x³',13,'r')},i:s=>'看兩件事：有幾種挑法（$10$ 種），每一種值多少（$2^3=8$）。兩者相乘是 $80$。'});
F.coef=dfig(D.coef,{t:10});
/* 正負抵消 */
D.cancel=dm('代 x＝−1：一正一負配成對',{v:'0 0 330 200',s:{t:0},play:['t',0,8,1.4],d:s=>{let h=tx([165,14],'上下兩個只差第 1 個字母',10,'m');for(let m=0;m<8;m++){const x=14+(m%4)*80,y=30+Math.floor(m/4)*84,on=s.t>=m+1;[0,1].forEach(q=>{const w=[q,m&1,m>>1&1,m>>2&1],sg=sumA(w)%2?'−1':'+1';[...w].forEach((v,i)=>h+=tx([x+8+i*11,y+10+q*24],v?'x':'y',12,v?'b':'o'));h+=tx([x+59,y+10+q*24],sg,12,sumA(w)%2?'r':'g')});if(on)h+=rc(x-2,y-2,72,49,'n','m',1.2,'rx="6"')+tx([x+34,y+58],'和是 0',11,'m')}return h},i:s=>'看每一對：只換一個字母，$x$ 的個數差 $1$，正負號相反。全部配完，總和是 $0$。'});
F.cancel=dfig(D.cancel,{t:8});

/* 依序選：同一條路被數兩次 */
const PR=combos(5,2).map(w=>[...w].map((c,i)=>c=='E'?i+1:0).filter(x=>x));
D.pair=dm('為什麼要除以 2!',{v:'0 0 330 190',s:{t:0},loop:['t',0,2,.3],d:s=>{const e=ez(Math.max(0,Math.min(1,s.t-.3)));let h=tx([165,12],'5 步中依序挑 2 步往東：5 × 4 = 20 種挑法',10,'m');PR.forEach(([a,b],n)=>{const x=14+(n%5)*64,y=26+Math.floor(n/5)*34,chip=(yy,l,c,f)=>rc(x,yy,50,24,f,c,1.4,'rx="5"')+tx([x+25,yy+12],l,11,c);h+=chip(y,'先'+a+'後'+b,'b','#dfe8fb')+chip(y+80*(1-e),'先'+b+'後'+a,'o','#fbe3c6');if(e>=1)h+=rc(x,y,50,24,'#ffffff','k',1.4,'rx="5"')+tx([x+25,y+12],'{'+a+','+b+'}',11,'k')});return h+tx([165,180],e>=1?'兩兩疊成一條路：20 ÷ 2 = 10':'藍色和橘色挑到的是同一條路',12,'r')},i:s=>'看藍色和橘色的牌子：步數一樣、只有順序不同，畫出來是同一條路。$k$ 步有 $k!$ 種順序，所以除以 $k!$。'});
F.pair=dfig(D.pair,{t:1.5});

/* 7 恆等式圖 */
F.pid=()=>{const hl=(i,k)=>i==5&&k==2?{f:'#ffe08a',c:'r',w:2}:i==4&&k==1?{f:'#dfe8fb',c:'b',w:2}:i==4&&k==2?{f:'#fbe3c6',c:'o',w:2}:{};return svg('0 0 330 168',tri(5,{dx:40,dy:29,y:14,r:13.5,s:11,st:hl})+tx([46,130],'4 + 6 = 10',12,'r'),'上面兩數相加得到下面的數')};
F.last=()=>{const P=GP(44,99,150);return svg('0 0 330 176',streets(P,3,2.5)+dots(P,3,2)+arw(P(2,2),P(2.82,2),'b',4.5)+arw(P(3,1),P(3,1.82),'o',4.5)+node(P(3,2),'P',{f:'#ffe08a'})+node(P(2,2),'L',{f:'#dfe8fb'})+node(P(3,1),'D',{f:'#fbe3c6'})+tx([P(2.5,2)[0],P(2.5,2)[1]-16],'最後往東',10,'b')+tx([P(3,1.5)[0]+36,P(3,1.5)[1]],'最後往北',10,'o')+tx([P(0,0)[0]-14,P(0,0)[1]+8],'A',13,'r'),'最後一步只有兩種可能')};

/* 8 曲棍球桿 */
D.hockey=dm('曲棍球桿：每加一個，紅格往下走',{v:'0 0 330 188',s:{r:2,t:0},play:['t',0,6,.9],sl:[['r','沿第幾條斜線',0,3,1,v=>'第 '+(v+1)+' 條']],
d:s=>{const r=s.r,k=Math.floor(s.t),Q=(i,j)=>[165+(j-i/2)*29,11+i*18.5];let h=tri(9,{dx:29,dy:18.5,y:11,st:(i,j)=>j==r&&i>=r&&i<r+k?{f:'#ffe08a',c:'o'}:k&&i==r+k&&j==r+1?{f:'#f8d7d2',c:'r',w:2}:{}});if(k){const to=Q(r+k,r+1),a=(p,c)=>{const d=[to[0]-p[0],to[1]-p[1]];h+=arw([p[0]+d[0]*.3,p[1]+d[1]*.3],[p[0]+d[0]*.68,p[1]+d[1]*.68],c,2)};a(Q(r+k-1,r),'o');if(k>1)a(Q(r+k-1,r+1),'r')}return h},
i:s=>{const r=s.r,k=Math.floor(s.t),T=Array.from({length:k},(_,i)=>Cb(r+i,r));return k?`黃色：$${T.join('+')}=${sumA(T)}$。紅格也是 $${Cb(r+k,r+1)}$。\n看兩支箭頭：新的紅格＝上一個紅格＋剛加的黃格。`:'按「播放」，一次加一個數。'}});
F.hockey=dfig(D.hockey,{t:4});

/* 9 奇偶著色 */
const MD=[2,3,5];
const par=(n,m)=>{let r=[1],h='',z=0,all=0;const dx=Math.min(30,312/n),dy=Math.min(24,200/n);for(let i=0;i<n;i++){for(let k=0;k<=i;k++){const p=[165+(k-i/2)*dx,14+i*dy],v=r[k]%m;all++;if(v)z++;h+=cr(p,Math.min(dx,dy)*.47,v?(n<=10?['#b9ccf7','#fde3d0','#dcefe3','#e8d8f0']:['#2352c8','#b86a00','#19794a','#7a1fa2'])[v-1]:'#ffffff',v?'n':'#9aa8b8',.8);if(n<=10)h+=tx(p,String(Cb(i,k)),9,'k');else if(m>2&&n<=16&&v)h+=tx(p,String(v),7,'#ffffff')}r=[1,...r.slice(1).map((x,k)=>(x+r[k])%m),1]}return[h,z,all]};
D.parity=dm('除以一個數，有餘數就塗色',{v:'0 0 330 222',s:{n:16,m:0},play:['n',4,32,4],ch:[['m',['除以 2','除以 3','除以 5']]],sl:[['n','列數',4,32,1,v=>Math.round(v)+' 列']],
d:s=>par(Math.round(s.n),MD[s.m])[0],i:s=>{const[,z,a]=par(Math.round(s.n),MD[s.m]);return[['有塗色',z+' 個'],['白色',(a-z)+' 個'],['全部',a+' 個']]},note:'第 0 列到第 (列數 − 1) 列。電腦只記餘數，和記原數的結果一樣。'});
F.par=dfig(D.parity,{});F.par8=dfig(D.parity,{n:8});

/* 10 路徑切割 */
const G4=GP(58,49,196);
D.cut=dm('在中途畫一刀',{v:'0 0 330 215',s:{m:3},play:['m',1,6,1],drag:(s,p)=>q=>{s.m=Math.max(1,Math.min(6,Math.round((q[0]-49)/58+(196-q[1])/58)))},sl:[['m','切在走完第幾步',1,6,1,v=>'第 '+Math.round(v)+' 步']],
d:s=>{const P=G4,m=Math.round(s.m);let h=streets(P,4,3);const i0=Math.max(0,m-3),i1=Math.min(4,m);const u=P(i0-.35,m-i0+.35),v=P(i1+.35,m-i1-.35);h+=dots(P,4,3)+ln(u,v,'r',1.8,DS);for(let i=i0;i<=i1;i++)h+=node(P(i,m-i),Cb(m,i)+'×'+Cb(7-m,4-i),{r:16,s:10,f:'#ffe08a',c:'o'});return h+ends(P,4,3,m==0?15:18)},
i:s=>{const m=Math.round(s.m),T=[];for(let i=Math.max(0,m-3);i<=Math.min(4,m);i++)T.push(Cb(m,i)*Cb(7-m,4-i));return`每個黃色路口：走到它的走法 × 從它走到 B 的走法。\n$${T.join('+')}=${sumA(T)}$`},note:'每條捷徑走完 m 步時，一定剛好停在虛線上的一個路口。虛線可以直接拖曳。'});
F.cut=dfig(D.cut,{});

/* 11 卡塔蘭 */
const bad=n=>{const R=combos(2*n,n).filter(w=>{let d=0;for(const c of w){d+=c=='E'?1:-1;if(d<0)return true}return false});return R.sort((a,b)=>Math.abs(flip(a)[0]-3)-Math.abs(flip(b)[0]-3))};
const flip=w=>{let d=0,i=0;for(;i<w.length;i++){d+=w[i]=='E'?1:-1;if(d<0)break}return[i+1,w.slice(0,i+1)+[...w.slice(i+1)].map(c=>c=='E'?'N':'E').join('')]};
const cat=n=>{const f=[];for(let i=0;i<=n;i++){f[i]=[];for(let j=0;j<=i;j++)f[i][j]=(!i&&!j)?1:(i>j?f[i-1][j]:0)+(j?f[i][j-1]:0)}return f};
D.cat=dm('不能越過對角線',{v:'0 0 330 240',s:{n:4,m:0,j:0,t:0},play:['t',0,1,.35],ch:[['m',['數走法','看翻折']]],sl:[['n','正方形邊長',2,6,1,v=>v+' 格']],ed:(s,k)=>{if(k=='n')s.j=0;s.t=0},
b:[['換一條越線的路',s=>{const R=bad(s.n);s.j=(s.j+1)%R.length;s.t=0},'pri',s=>!s.m]],
d:s=>{const n=s.n,H=s.m?n+1:n,c=Math.min(52,195/H),P=GP(c,165-n*c/2,120+H*c/2);let h=streets(P,n,n);if(!s.m){const f=cat(n);h+=ln(P(0,0),P(n,n),'r',1.6,DS);for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)h+=j<=i?node(P(i,j),f[i][j],{r:Math.min(12,c*.34),s:Math.min(11,c*.32)}):cr(P(i,j),2.5,'l');return h+ends(P,n,n,19)}
const w=bad(n)[s.j%bad(n).length],[t,v]=flip(w);h+=ln(P(0,n),P(n,n),'#b9c4d2',2.2);for(let i=0;i<n;i++)h+=ln(P(i,n),P(i,n+1),'l',1,DS);h+=ln(P(0,n+1),P(n-1,n+1),'l',1,DS)+ln(P(0,1),P(n,n+1),'r',1.6,DS)+route(P,[...w],'b',4.5)+(()=>{const pts=m=>{let i=0,j=0;const L=[P(0,0)];for(const d of m){d=='E'?i++:j++;L.push(P(i,j))}return L},a=pts(w),b=pts(v),e=ez(Math.min(1,s.t));return pt(a.map((p,q)=>[p[0]+(b[q][0]-p[0])*e,p[1]+(b[q][1]-p[1])*e]).slice(t),'o',2.6,'stroke-dasharray="6 4"')})();let x=0,y=0;for(const d of w.slice(0,t))d=='E'?x++:y++;h+=cr(P(x,y),6,'r');return h+ends(P,n,n,17)+node(P(n-1,n+1),'C',{r:10,f:'#fbe3c6',c:'o'})},
i:s=>{const n=s.n,a=Cb(2*n,n),b=Cb(2*n,n+1);return s.m?[['藍色：越線的路','走到 B'],['橘色：翻折後',s.t>=1?'走到 C':'按「播放」'],['越線的條數',`$C^{${2*n}}_{${n+1}}=${b}$`]]:[['全部捷徑',`$C^{${2*n}}_{${n}}=${a}$`],['不越線',(a-b)+' 條'],['越線',b+' 條']]},note:'看翻折時，紅色虛線在對角線上方一格，碰到它就是越線。紅點是第一次碰到的地方。看紅點之後那一段翻過去：東變北、北變東，終點就從 B 搬到 C。'});
F.cat=dfig(D.cat,{});F.cat2=dfig(D.cat,{n:3,m:1,j:0,t:1});

/* 講義用空白圖 */
H.blank=()=>{const P=GP(46,24,150);return svg('0 0 232 170',streets(P,4,3)+dots(P,4,3,3.6)+ends(P,4,3),'向東4格向北3格的街道')};H.p55=F.p55;H.turn=F.turn;
H.six=()=>{let h='';for(let n=0;n<12;n++){const x=12+(n%6)*56,y=48+Math.floor(n/6)*60,P=GP(13,x,y);h+=streets(P,3,2,'#999999',1.2)+dots(P,3,2,1.8)+tx([x-5,y+5],'A',7.5)+tx([x+44,y-30],'B',7.5)}return svg('0 0 340 118',h,'十二個空白街道圖')};
H.add=()=>{const P=GP(56,50,196);return svg('0 0 330 215',streets(P,4,3)+nums(P,counts(4,3).map(c=>c.map(()=>'')),{r:14})+ends(P,4,3,21),'空白路口圖')};
H.pas=()=>svg('0 0 330 196',tri(7,{dx:40,dy:24,y:13,r:11.5,s:11,v:(i,k)=>i<3?Cb(i,k):'',st:()=>({f:'#ffffff',c:'m',w:1})}),'空白巴斯卡三角形');
H.blk=()=>svg('0 0 330 248',blk(['2,2'],{blank:1}),'封住一個路口的街道圖');
H.cat=()=>{const P=GP(50,65,218);let h=streets(P,4,4)+ln(P(0,0),P(4,4),'m',1.4,DS);for(let i=0;i<=4;i++)for(let j=0;j<=4;j++)h+=j<=i?node(P(i,j),'',{r:13}):cr(P(i,j),2.5,'m');return svg('0 0 330 236',h+ends(P,4,4,21),'不可越過對角線的空白圖')};
H.cut=()=>{const P=G4;return svg('0 0 330 215',streets(P,4,3)+dots(P,4,3,3.5)+ln(P(-.3,3.3),P(3.35,-.35),'r',1.8,DS)+ends(P,4,3,18),'切在第三步的街道圖')};

/* 開場與轉角的猜一猜 */
const PA=combos(7,4);
D.askPath=ask('從 A 到 B，有幾條不繞路的走法？',{q:'只能往東、往北走。先猜一個。',o:['大約 12 條','大約 24 條','35 條','大約 50 條'],a:2,ms:7000,v:'0 0 330 200',d:t=>{const P=GP(46,73,162),n=Math.min(35,Math.ceil(t*36));let h=streets(P,4,3)+dots(P,4,3,3.6);if(n)h+=route(P,[...PA[n-1]],'r',5)+tx([165,12],'第 '+n+' 條',14,'r');return h+ends(P,4,3)+compass(16,172)},r:'一共 $35$ 條。一條一條數很慢，也容易漏，下面學更快的數法。'});
D.askRow=ask('第 5 列的中間兩個數是多少？',{q:'照累加的規則想，第 5 列中間兩個數是？',o:['8 和 8','10 和 10','12 和 12','16 和 16'],a:1,ms:2800,v:'0 0 330 176',d:t=>{const dx=44,dy=28,Q=(i,k)=>[165+(k-i/2)*dx,16+i*dy],done=t>=1;let h=tri(5,{dx,dy,y:16,r:13,s:12,v:(i,k)=>i<5?Cb(i,k):done?Cb(i,k):'?',st:i=>i==5?{f:done?'#ffe08a':'#ffffff',c:'o'}:{}});if(t>0&&!done){const e=ez(Math.min(1,t/.9));for(let k=0;k<=4;k++)[0,1].forEach(q=>{const a=Q(4,k),b=Q(5,k+q);h+=node([a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e],Cb(4,k),{r:8,s:9,f:'#dfe8fb',c:'b'})})}return h},r:'每個數把自己分給左下和右下，兩份會合相加，所以是 $1,5,10,10,5,1$。'});

/* 照片疊圖：橘子堆 */
const OR=[[[383,75]],[[328,182],[470,158]],[[235,265],[403,258],[545,245]],[[155,360],[323,355],[482,357],[632,342]],[[93,465],[240,460],[400,462],[562,458],[718,455]]];
D.phPas=pho('ph-5-1-oranges','橘子上寫巴斯卡三角形',{o:(t,s)=>{let h='';const last=t>=1;if(t>.7)h+=hl([OR[3][1],OR[4][2]],'r',8)+hl([OR[3][2],OR[4][2]],'r',8);OR.forEach((R,i)=>R.forEach((p,k)=>{if(t<=0||t*1.3<i*.2+.05)return;const q=i==4&&k==2;h+=cr(p,34,q?'#ffe08a':'#ffffff',q?'r':'n',5)+ht([p[0],p[1]+15],i==4&&q&&!last?'?':String(Cb(i,k)),44,q?'r':'k')}));return h},
 note:'看紅線：最下面中間那顆，接著上面兩顆 3 和 3，所以是 6。每顆橘子的數，都是左上加右上。'});
D.phSum=pho('ph-5-1-oranges','橘子一列一列加起來',{o:(t,s)=>{let h='';const n=Math.min(5,Math.ceil(t*5-1e-9));for(let i=0;i<n;i++){const R=OR[i];R.forEach(p=>h+=cr(p,24,i==n-1?'#ffe08a':'#ffffff','r',4));h+=ht([812,R[R.length-1][1]+14],'共 '+(i+1)*(i+2)/2,40,i==n-1?'r':'k')}return h},
 note:'看右邊的總數：每多一列，就把那一列加上去，依序是 1、3、6、10、15，正是巴斯卡三角形的一條斜線。'});

});
