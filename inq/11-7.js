U('11-7',(D,F,H)=>{
const lg=Math.log10,n2=v=>+v.toFixed(2),n3=v=>v>=9.995?v.toFixed(1):v.toFixed(2);
const clip=(w,h,s)=>`<svg x="0" y="0" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:hidden">${s}</svg>`;
/* 對數刻度：x0 起點，y 尺邊，W 一輪長度，dir 1 向下畫、-1 向上畫 */
const ticks=(x0,y,W,dir,o={})=>{let h='';const c=o.c||1,w=W/c,seg=o.fine?[[1,2,.02],[2,5,.05],[5,10,.1]]:[[1,2,.05],[2,5,.1],[5,10,.2]];
 for(let k=0;k<c;k++)for(const[a,b,d]of seg){const n=Math.round((b-a)/d);for(let i=0;i<n;i++){const v=+(a+i*d).toFixed(2),x=x0+(k+lg(v))*w,big=Math.abs(v-Math.round(v))<1e-9;if(o.lim&&(x<o.lim[0]||x>o.lim[1]))continue;const mid=Math.abs(v*(a<2?10:a<5?2:2)-Math.round(v*(a<2?10:2)))<1e-9,len=big?11:mid?8:4.5;
   h+=ln([x,y],[x,y+dir*len],'k',big?1:.6);if(big&&!(c>1&&(Math.round(v)==9||(o.fs<9&&k==1&&Math.round(v)==7))))h+=tx([x,y+dir*(o.fs?o.fs+9:18)],String(v*10**(o.c>1?k:0)),o.fs||10,'k','middle','n');else if(o.sub&&v<2&&mid)h+=tx([x,y+dir*13],String(Math.round(v*10)%10),6,'m','middle','n')}}
 if(!o.lim||(x0+W>=o.lim[0]&&x0+W<=o.lim[1]))h+=ln([x0+W,y],[x0+W,y+dir*11],'k',1)+tx([x0+W,y+dir*(o.fs?o.fs+9:18)],String(10**c),o.fs||10,'k','middle','n');return h};
/* 滑動計算尺：u 是 C 尺起點，w 是游標（都以 log 值表示） */
const X0=22,W=286;
const rule=(u,w,o={})=>{const cx=X0+u*W,x=X0+w*W;let h=rc(X0-20,64,W+32,34,'#f3dfbd','k',1)+ticks(X0,64,W,1,{sub:o.sub,lim:[8,322]})+rc(cx-20,30,W+32,34,'#eef3fd','b',1)+ticks(cx,64,W,-1,{sub:o.sub,lim:[8,322]})+(cx-13>=8&&cx-13<=322?tx([cx-13,40],'C',10,'b'):'')+tx([X0-13,88],'D',10,'k');
 if(!o.noc)h+=ln([x,20],[x,106],'r',1.4)+tx([x,13],'游標',8,'r');return clip(330,112,h)};
const read=(u,w)=>{const c=w-u,ok=c>=-.0005&&c<=1.0005;return{D:n3(10**w),C:ok?n3(10**c):'超出',u:u>=-.0005?['C 的 1 對著 D 的',n3(10**u)]:['C 的 10 對著 D 的',n3(10**(u+1))]}};
const cfg={v:'0 0 330 112',s:{u:301,w:778,h:1},sl:[['u','移動 C 尺',-1000,1000,1,v=>Math.round(v/10)+'%'],['w','移動游標',0,1000,1,v=>Math.round(v/10)+'%']],
 b:[['2 × 3',s=>{s.u=1000*lg(2);s.w=1000*lg(6)}],['4 × 5',s=>{s.u=1000*(lg(4)-1);s.w=1000*lg(2)}],['8 ÷ 2.5',s=>{s.u=1000*(lg(8)-lg(2.5));s.w=s.u}]],
 drag:(s,p)=>{if(p[1]<64){const x=p[0],u=s.u;return q=>{s.u=Math.max(-1000,Math.min(1000,u+(q[0]-x)/W*1000))}}return q=>{s.w=Math.max(0,Math.min(1000,(q[0]-X0)/W*1000))}},
 d:s=>rule(s.u/1000,s.w/1000),
 i:s=>{const r=read(s.u/1000,s.w/1000);return[[r.u[0],s.h?r.u[1]:'自己讀'],['游標下的 D',s.h?r.D:'自己讀'],['游標下的 C',s.h?r.C:'自己讀']]},note:'拖上面的尺移動 C，拖下面的尺移動游標。滑桿的數字是長度占全長的比例。'};
D.rule=dm('拖拖看：滑動計算尺',cfg);
D.rulec=dm('滑動計算尺',{...cfg,s:{u:0,w:0,h:0},ch:[['h',['自己讀','顯示讀值']]],sl:[],note:undefined});
F.rule0=()=>svg('0 0 330 112',rule(0,0,{noc:1,sub:1}),'對齊起點的兩條對數尺');F.mul=dfig(D.rule,{});F.over=dfig(D.rule,{u:1000*(lg(4)-1),w:1000*lg(2)});
/* 普通尺做加法 */
const lin=(a,b,h2)=>{const k=14.5,x0=20;const sc=(x,y,dir,n)=>{let h='';for(let i=0;i<=n*2;i++){const X=x+i*k/2,big=i%2==0;h+=ln([X,y],[X,y+dir*(big?10:5)],'k',big?1:.6);if(big&&(i/2)%1==0)h+=tx([X,y+dir*18],String(i/2),8,'k','middle','n')}return h};
 let h=rc(x0-12,56,304,32,'#f3dfbd','k',1)+sc(x0,56,1,20)+rc(x0+a*k-12,24,10*k+24,32,'#eef3fd','b',1)+sc(x0+a*k,56,-1,10);const X=x0+(a+b)*k;h+=ln([X,16],[X,94],'r',1.4);if(h2)h+=tx([165,108],`${a} ＋ ${b} ＝ ${a+b}`,13,'r','middle','n');return clip(330,120,h)};
D.addr=dm('兩把普通尺做加法',{v:'0 0 330 120',s:{a:3,b:4},sl:[['a','上尺起點對準',0,10,.5],['b','在上尺找',0,10,.5]],
 drag:(s,p)=>{const k=14.5,x=p[0],a=s.a,half=v=>Math.round(v*2)/2,cl=v=>Math.max(0,Math.min(10,half(v)));return p[1]<56?q=>{s.a=cl(a+(q[0]-x)/k)}:q=>{s.b=cl((q[0]-20)/k-s.a)}},
 d:s=>lin(s.a,s.b,1),i:s=>[['下尺讀到',s.a+s.b]],note:'拖上面的尺改起點，拖下面的尺移動紅線。'});
F.add=dfig(D.addr,{});H.add=()=>svg('0 0 330 120',lin(3,4,0),'兩把尺');
/* 空白的 20 公分尺 */
const pos=(v)=>20+lg(v)*290;
const blank=(list,lab)=>{let h=ln([20,60],[310,60],'k',2);[1,10].forEach(v=>h+=ln([pos(v),48],[pos(v),60],'k',1.4)+tx([pos(v),38],String(v),12,'k','middle','n'));list.forEach(v=>h+=ln([pos(v),48],[pos(v),60],'r',1.4)+tx([pos(v),38],String(v),11,'r','middle','n')+(lab?tx([pos(v),74],(20*lg(v)).toFixed(1),10,'r','middle','n'):''));return h+tx([20,90],'0 公分',9)+tx([310,90],'20 公分',9)};
F.blank=()=>svg('0 0 330 100',blank([]),'只標出 1 和 10 的尺');F.pos=()=>svg('0 0 330 100',blank([2,3,5],1),'2、3、5 在 20 公分尺上的位置');
/* ===== 會動的圖 ===== */
const C01=v=>Math.max(0,Math.min(1,v)),EZ=v=>{v=C01(v);return v*v*(3-2*v)},mix=(a,b,k)=>a+(b-a)*k;
const brace=(x1,x2,y,c,lab,dy=13)=>{let h=ln([x1,y],[x2,y],c,4)+ln([x1,y-5],[x1,y+5],c,1.4)+ln([x2,y-5],[x2,y+5],c,1.4);if(lab&&Math.abs(x2-x1)>24)h+=tx([(x1+x2)/2,y+dy],lab,10,c,'middle','z');return h};
/* 引發一：刻度位置搬家，加法尺變乘法尺 */
const morphPair=k=>{const x0=30,w=260,P=v=>v==0?0:mix(v/10,lg(v),k),X=v=>x0+P(v)*w,o=X(2)-x0;let h=rc(x0-12,62,w+24,34,'#f3dfbd','k',1)+rc(x0+o-12,28,w+24,34,'#eef3fd','b',1);
 for(let v=0;v<=10;v++){const op=v==0?1-k:1,big=(v<8||v==10||k<.5);h+=`<g opacity="${X6(op)}">`+ln([X(v),62],[X(v),73],'k',1)+ln([X(v)+o,62],[X(v)+o,51],'b',1)+(big?tx([X(v),84],String(v),10,'k','middle','n'):'')+(big&&x0+o+P(v)*w<=322?tx([X(v)+o,40],String(v),10,'b','middle','n'):'')+`</g>`}
 const r=o+X(3);return clip(330,130,h+ln([r,18],[r,100],'r',1.6)+tx([x0+o-6,20],'起點對下尺的 2',10,'b','end','z')+tx([r+6,20],'上尺的 3',10,'r','start','z'))};
D.askMul=ask('只搬刻度的位置，能讓尺做乘法嗎？',{q:'現在上尺的 $3$ 指到下尺的 $5$。想讓它指到 $2\\times3=6$，可以怎麼做？',o:['尺做長一點','刻度換位置','做不到'],a:1,ms:2600,v:'0 0 330 130',d:t=>morphPair(EZ(t))+tx([165,118],t<1?(t>0?'刻度搬家中':'2 ＋ 3 ＝ 5'):'2 × 3 ＝ 6',14,'r','middle','n'),r:'兩把尺一樣長，做的事仍然是長度相加。把數字 $x$ 搬到和 $\\log x$ 成正比的位置後，紅線就指到 $6$。'});
/* 引發二：2 應該畫在哪 */
const hopRule=(t,show)=>{const X=v=>20+lg(v)*290;let h=ln([20,70],[310,70],'k',2)+ln([20,58],[20,70],'k',1.4)+ln([310,58],[310,70],'k',1.4)+tx([20,48],'1',12,'k','middle','n')+tx([310,48],'10',12,'k','middle','n')+tx([20,92],'0 公分',9)+tx([310,92],'20 公分',9);
 if(show)[[1,2,'r'],[2,4,'o'],[4,8,'p']].forEach(([a,b,c],i)=>{const k=C01(t*3-i);if(k<=0)return;const x1=X(a),x2=mix(X(a),X(b),k);h+=brace(x1,x2,104+0,c,'');h+=tx([(X(a)+X(b))/2,118],'2 倍',10,c,'middle','z');if(k>=1)h+=ln([X(b),56],[X(b),70],c,1.8)+tx([X(b),46],String(b),12,c,'middle','n')+tx([X(b),30],fx(20*lg(b),1),10,c,'middle','n')});
 return clip(330,128,h)};
D.askTwo=ask('2 應該畫在幾公分？',{q:'尺長 $20$ 公分，左端是 $1$，右端是 $10$。規定：同樣的倍數占同樣的長度。$2$ 在哪裡？',o:['約 2 公分','約 4 公分','約 6 公分','約 10 公分'],a:2,ms:3000,v:'0 0 330 128',d:t=>hopRule(t,t>0),r:'$1\\to2\\to4\\to8$ 三段都是 $2$ 倍，長度要一樣。三段排完到 $8$，後面只剩一小截到 $10$，所以一段約 $6$ 公分。'});
/* 等距刻度 → 對數刻度 */
D.morph=dm('刻度搬家：同樣是 2 倍，長度一樣嗎？',{v:'0 0 330 150',s:{t:0},loop:['t',0,1.7,.3],d:s=>{const k=EZ(s.t),P=v=>mix((v-1)/9,lg(v),k),X=v=>20+P(v)*290;let h=ln([20,56],[310,56],'k',2);for(let v=1;v<=10;v++){h+=ln([X(v),45],[X(v),56],'k',1.2);if(v!=7&&v!=9||k<.5)h+=tx([X(v),35],String(v),11,'k','middle','n')}
 [[1,2,'r','1 到 2'],[2,4,'o','2 到 4'],[4,8,'p','4 到 8']].forEach(([a,b,c,l],i)=>{h+=brace(X(a),X(b),72+i*26,c,'');h+=tx([Math.min((X(a)+X(b))/2,270),85+i*26],l+'：'+fx(20*(P(b)-P(a)),1)+' 公分',10,c,'middle','z')});
 return h+tx([165,14],k<.02?'普通直尺：刻度等距':k>.98?'對數尺：同樣倍數，同樣長度':'刻度正在搬家',12,'k','middle','z')},note:'看下面三條彩色線段。刻度等距時一段比一段長；搬到對數位置後，三條一樣長。'});
/* 一段一段排出刻度 */
const BD=[[1,2,'r','從 1 走一段「2 倍」'],[2,4,'r','再走一段「2 倍」'],[4,8,'r','再走一段「2 倍」'],[1,3,'b','從 1 走一段「3 倍」'],[3,6,'r','3 再走「2 倍」到 6'],[10,5,'r','10 倒退一段「2 倍」']];
D.build=dm('只用兩種長度，能排出幾個刻度？',{v:'0 0 330 140',s:{t:0},play:['t',0,6,.55],d:s=>{const X=v=>20+lg(v)*290;let h=ln([20,56],[310,56],'k',2),got=[1,10];const n=Math.min(6,Math.floor(s.t+1e-9));for(let i=0;i<n;i++)got.push(BD[i][1]);
 got.forEach(v=>{h+=ln([X(v),44],[X(v),56],'k',1.4)+tx([X(v),34],String(v),12,'k','middle','n')+tx([X(v),18],fx(20*lg(v),1),9,'m','middle','n')});
 const i=Math.min(5,Math.floor(s.t)),f=C01(s.t>=6?1:s.t-i),[a,b,c,l]=BD[i];if(s.t>0){const x2=mix(X(a),X(b),C01(f*1.3));h+=brace(X(a),x2,74,c,'')+arw([x2,74],[x2,60],c,1.6)+tx([165,98],l,12,c,'middle','z')}
 h+=brace(20,X(2),113,'r','',0)+tx([X(3)+8,113],'「2 倍」的長度',10,'r','start','z')+brace(20,X(3),130,'b','',0)+tx([X(3)+8,130],'「3 倍」的長度',10,'b','start','z');return h},i:s=>{const n=Math.min(6,Math.floor(s.t+1e-9));return[['排好的刻度',[1,10,...BD.slice(0,n).map(x=>x[1])].sort((a,b)=>a-b).join('、')]]},note:'上面小字是離起點幾公分。倍數相乘，長度就相接；相除，長度就倒退。'});
F.build=dfig(D.build,{t:6});
/* 滑動就是乘法 */
D.slide=dm('兩段長度接起來',{v:'0 0 330 162',s:{t:0,a:2,b:3},loop:['t',0,3,.45],sl:[['a','第一個數 a',1.5,3,.5],['b','第二個數 b',1.5,3,.5]],d:s=>{const k1=EZ(s.t),k2=EZ(s.t-1.1),u=lg(s.a)*k1,w=u+lg(s.b)*k2,x1=X0+u*W,x2=X0+w*W;let h=rule(u,w);
 h+=brace(X0,x1,122,'r',k1>.9?`log ${s.a} 這一段`:'')+(k2>0?brace(x1,x2,122,'b',k2>.9?`log ${s.b} 這一段`:''):'');if(s.t>=2.2)h+=brace(X0,x2,148,'k','')+tx([x2+8,148],`＝ log ${+(s.a*s.b).toFixed(2)}`,11,'k','start','n');return h},i:s=>[['算式',`$${s.a}\\times${s.b}$`],['游標下的 D',s.t>=2.2?String(+(s.a*s.b).toFixed(2)):'等游標停下']],note:'先看紅色：C 尺整條右移 log a。再看藍色：在 C 上走 log b。兩段接起來就是 log ab，所以 D 上讀到 ab。'});
/* 超出右端：整條左移一個尺長 */
const wrapD=(k,done)=>{const x0=95,w=175,u=lg(4)-k,cx=x0+u*w,m=cx+lg(5)*w;let h=rc(x0+w+6,66,49,30,'#fde3e0','n',0)+tx([x0+w+31,108],'尺外',11,'r','middle','z')+rc(x0-6,66,w+12,30,'#f3dfbd','k',1)+ticks(x0,66,w,1,{fs:9,lim:[8,322]})+rc(cx-6,34,w+12,30,'#eef3fd','b',1)+ticks(cx,64,w,-1,{fs:9,lim:[8,322]})+tx([x0-12,82],'D',11)+tx([cx-12,49],'C',11,'b');
 h+=ln([m,24],[m,100],'r',1.8)+cr([m,24],4,'r')+tx([Math.min(m,292),12],'C 的 5',11,'r','middle','z');return h+(done?tx([x0+w/2,132],'讀到 2，代表 4 × 5 ＝ 20',13,'r','middle','z'):tx([x0+w/2,132],k<.02?'C 的 1 對著 D 的 4':'整條 C 尺向左移',12,'k','middle','z'))};
D.askOver=ask('4×5 跑到尺外面了，怎麼辦？',{q:'C 的 $1$ 對 D 的 $4$，C 的 $5$ 掉在 D 尺外面。可以怎麼辦？',o:['換一把更長的尺','改用 C 的 10 對 4','這把尺算不出來'],a:1,ms:2400,v:'0 0 330 146',d:t=>wrapD(EZ(t),t>=1),r:'讓 C 的 $10$ 站到原來 $1$ 的位置，整條 C 尺左移一個尺長。一個尺長代表 $10$ 倍，所以讀數 $2$ 要乘回 $10$。'});
D.wrap=dm('整條向左移一個尺長',{v:'0 0 330 146',s:{t:0},loop:['t',0,2.2,.4],d:s=>{const k=EZ(s.t-.4);return wrapD(k,k>=1)},note:'看紅點：它跟著 C 尺向左走了一整條尺的長度。長度少了 log 10，數字就除以 10。'});
/* 除法：長度扣掉 */
D.div=dm('除法：把長度扣回來',{v:'0 0 330 162',s:{t:0,a:8,b:2.5},play:['t',0,3,.5],sl:[['a','被除數 a',6,9,1],['b','除數 b',2,4,.5]],d:s=>{const A=lg(s.a),B=lg(s.b),k=EZ(s.t-.8),u=mix(0,A-B,k),w=A*EZ(s.t*1.4),xa=X0+w*W;let h=rule(u,w);
 h+=brace(X0,xa,122,'r',s.t>=.7?`log ${s.a}`:'');if(s.t>=1.8){const xq=X0+(A-B)*W,f=EZ((s.t-1.8)/.8);h+=brace(xa,mix(xa,xq,f),142,'b',f>.9?`扣掉 log ${s.b}`:'')+(f>=1?brace(X0,xq,142,'k','剩下的就是商'):'')}return h},i:s=>[['算式',`$${s.a}\\div${s.b}$`],['C 的 1 下面',s.t>=2.6?String(+(s.a/s.b).toFixed(2)):'按播放']],note:'紅色是 D 上的 log a。藍色往回扣 log b。C 的 1 停在剩下那段的終點，所以讀到 a÷b。'});
F.div=dfig(D.div,{t:3,a:8,b:2.5});
/* 每十倍，刻度長得一模一樣 */
D.decade=dm('往右看 10 倍、100 倍，刻度變了嗎？',{v:'0 0 330 120',s:{t:0},loop:['t',0,3,.45],d:s=>{const o=EZ(s.t-.4)+EZ(s.t-1.8),X=v=>22+(lg(v)-o)*286;let h=ln([0,62],[330,62],'k',2);for(let k=0;k<3;k++)for(let j=10;j<100;j++){const v=j/10*10**k,x=X(v);if(x<-20||x>350)continue;const big=j%10==0;if(big||j<30||j%5==0)h+=ln([x,62],[x,62-(big?14:j%5==0?9:5)],'k',big?1.4:.7);if(big&&j/10!=7&&j/10!=9)h+=tx([x,38],String(j/10*10**k),j==10?13:11,'k','middle','n')}
 for(let k=0;k<3;k++){const x=X(3.2*10**k);if(x>0&&x<330)h+=pg([[x,66],[x-6,78],[x+6,78]],'r','n')+tx([x,90],String(+(3.2*10**k).toFixed(1)),12,'r','middle','n')}
 return clip(330,120,h+tx([165,14],['看到 1 到 10','看到 10 到 100','看到 100 到 1000'][Math.round(o)],12,'k','middle','z')+tx([165,110],'紅三角永遠在同一個位置',11,'r','middle','z'))},note:'看刻度的疏密：每往右一個尺長，數字變 10 倍，花紋完全重複。所以一把尺就夠了，小數點自己補。'});
/* 連乘 */
D.chain=dm('游標幫你記住中間答案',{v:'0 0 330 162',s:{t:0},play:['t',0,4,.55],d:s=>{const a=lg(2),b=lg(3),c=lg(1.5),k1=EZ(s.t),k2=EZ(s.t-1),k3=EZ(s.t-2),k4=EZ(s.t-3);const u=mix(a*k1,a+b,k3),w=a*k1+b*k2+c*k4;let h=rule(u,w);const x=v=>X0+v*W;
 if(k1>0)h+=brace(X0,x(a*k1),124,'r',k1>.9?'log 2':'');if(k2>0)h+=brace(x(a),x(a+b*k2),124,'b',k2>.9?'log 3':'');if(k4>0)h+=brace(x(a+b),x(a+b+c*k4),124,'g',k4>.9?'log 1.5':'',24);return h+tx([165,155],s.t<2?'先算 2 × 3':s.t<3?'游標不動，C 尺的 1 移過來':s.t<4?'從 6 繼續接下一段':'2 × 3 × 1.5 ＝ 9',12,'k','middle','z')},i:s=>[['游標下的 D',n3(10**(lg(2)*EZ(s.t)+lg(3)*EZ(s.t-1)+lg(1.5)*EZ(s.t-3)))]],note:'紅、藍、綠三段頭尾相接。第三步游標停著，尺在移，中間答案就不會弄丟。'});
/* 放大鏡掃過整把尺 */
const stepAt=v=>v<2-1e-9?.02:v<5-1e-9?.05:.1;
D.zoom=dm('同樣看 1 公分，左端和右端差在哪？',{v:'0 0 330 160',s:{t:0},loop:['t',0,1,.11],sl:[['t','放大鏡位置',0,1,.01,v=>Math.round(v*19)+' 公分起']],d:s=>{const c=s.t*.95,x0=10**c,x1=10**(c+.05),X=v=>20+lg(v)*290,Z=v=>20+(lg(v)-c)/.05*290;let h=ln([20,30],[310,30],'k',1.4);for(let v=1;v<=10;v++)h+=ln([X(v),22],[X(v),30],'k',1)+tx([X(v),13],String(v),9,'k','middle','n');
 h+=rc(X(x0),20,14.5,20,'n','r',1.8)+ln([X(x0),40],[20,62],'r',.8,DS)+ln([X(x0)+14.5,40],[310,62],'r',.8,DS)+rc(20,62,290,66,'#fffdf5','r',1.4);
 let v=1,lastL=-99;while(v<=11.2){const st=stepAt(v);if(v>=x0-1e-9&&v<=x1+1e-9){const t=Math.round(v*100),big=t%10==0,x=Z(v);h+=ln([x,128],[x,big?98:112],'k',big?1.5:.8);if(big&&x-lastL>34){h+=tx([x,86],fx(v,1),12,'k','middle','n');lastL=x}}v=Math.round((v+st)*100)/100}
 return h+tx([165,146],'框內是尺上的 1 公分',11,'r','middle','z')},i:s=>{const x0=10**(s.t*.95);return[['這 1 公分代表',`${fx(x0,2)} 到 ${fx(x0*10**.05,2)}`],['1 公釐相當於',fx(x0*.0115,2)]]},note:'看框內的數字範圍。左端 1 公分只跨約 0.1，右端跨約 1，所以左端讀得比較細。'});
/* 同樣的讀偏，掃過整把尺 */
D.band=dm('游標歪 0.5 公釐，哪裡錯得多？',{v:'0 0 330 160',s:{t:0,d:5,L:20},loop:['t',0,1,.13],sl:[['d','讀偏的長度',1,20,1,v=>(v/10).toFixed(1)+' 公釐'],['L','尺的全長',10,100,5,v=>v+' 公分']],d:s=>{const e=10**(s.d/100/s.L)-1,v=10**(s.t*.95+.0),X=v=>20+lg(v)*290,x=X(v),ew=Math.max(3,s.d/100/s.L*290*2);let h=ln([20,40],[310,40],'k',1.6);for(let i=1;i<=10;i++)h+=ln([X(i),31],[X(i),40],'k',1)+tx([X(i),21],String(i),10,'k','middle','n');
 h+=rc(x-ew/2,26,ew,24,'#f2a59c','r',1)+ln([x,8],[x,52],'r',1.2);const a=v*e,k=Math.min(2600,200/(10*e));
 h+=tx([14,76],'差多少（數值）',11,'k','start','z')+rc(14,86,Math.max(1,a*k),16,'#f8d7d2','r',1)+tx([22+a*k,94],'±'+fx(a,2),11,'r','start','n');
 h+=tx([14,122],'差幾成（比例）',11,'k','start','z')+rc(14,132,Math.max(1,e*10*k/2.0),16,'#cfe6d8','g',1)+tx([22+e*5*k,140],'約 '+fx(e*100,1)+'%',11,'g','start','n');return h},i:s=>[['游標大約在',fx(10**(s.t*.95),1)],['比例誤差','約 '+fx((10**(s.d/100/s.L)-1)*100,1)+'%']],note:'紅帶寬度固定（圖上放大畫）。往右走，紅色長條愈來愈長，綠色長條完全不變。'});
F.err=()=>{let h=tx([165,12],'同樣讀偏：比例一樣，差的數值不同',11,'k','middle','z');[2,5,8].forEach((v,i)=>{const e=10**(.5/200)-1,y=28+i*30;h+=tx([44,y+8],'讀 '+v,11,'k','end','z')+rc(52,y,v*e*4200,16,'#f8d7d2','r',1)+tx([58+v*e*4200,y+8],'±'+fx(v*e,2),11,'k','start','n')});return svg('0 0 330 118',h,'讀 2、5、8 時的誤差長條')};
/* 納皮爾的想法：上面乘 2，下面加 1 */
D.napier=dm('上面做乘法，下面做加法',{v:'0 0 330 150',s:{t:0},play:['t',0,3,.5],d:s=>{const X=i=>30+i*54;let h=ln([X(0),46],[X(5),46],'b',2)+ln([X(0),106],[X(5),106],'r',2)+tx([X(0),12],'每格乘 2',11,'b','start','z')+tx([X(0),140],'每格加 1',11,'r','start','z');
 for(let i=0;i<=5;i++)h+=ln([X(i),40],[X(i),52],'b',1.4)+ln([X(i),100],[X(i),112],'r',1.4)+tx([X(i),30],String(2**i),13,'b','middle','n')+tx([X(i),124],String(i),13,'r','middle','n')+ln([X(i),52],[X(i),100],'l',.8,DS);
 const k1=EZ(s.t),k2=EZ(s.t-1.2),p=2*k1+3*k2;if(s.t>0){h+=brace(X(0),X(2*k1),64,'o','')+(k2>0?brace(X(2),X(2+3*k2),64,'p',''):'');if(k1>.9)h+=tx([X(1),78],'2 格',11,'o','middle','z');if(k2>.9)h+=tx([X(3.5),78],'3 格',11,'p','middle','z');h+=cr([X(p),46],6,'b')+cr([X(p),106],6,'r')}
 if(s.t>=2.4)h+=tx([165,91],'4 × 8 ＝ 32 就是 2 ＋ 3 ＝ 5',12,'k','middle','z');return h},note:'按播放。想算 4×8，下面只要算 2＋3，再回到上面看第 5 格是 32。'});
/* 查表三步 */
const LP=[[2,3],[2,4],[2,5],[3,3]];
D.look=dm('查表做乘法的三步',{v:'0 0 330 160',s:{t:0,m:0},loop:['t',0,4,.55],ch:[['m',['2 × 3','2 × 4','2 × 5','3 × 3']]],d:s=>{const[a,b]=LP[s.m],X=v=>20+lg(v)*290;let h=ln([20,42],[310,42],'k',1.8)+ln([20,112],[310,112],'m',1.8)+tx([20,12],'數',11,'k','start','z')+tx([20,150],'對數（離起點多遠，整把是 1）',11,'m','start','z');
 for(let v=1;v<=10;v++)h+=ln([X(v),35],[X(v),42],'k',1)+tx([X(v),26],String(v),10,'k','middle','n');h+=tx([20,126],'0',10,'m','middle','n')+tx([310,126],'1',10,'m','middle','n');
 const k1=EZ(s.t),k2=EZ(s.t-1),k3=EZ(s.t-2);if(k1>0)h+=arw([X(a),44],[X(a),mix(44,108,k1)],'r',1.6)+arw([X(b),44],[X(b),mix(44,108,k1)],'b',1.6);
 if(k1>.9)h+=brace(20,X(a),100,'r','')+tx([(20+X(a))/2,88],fx(lg(a),3),11,'r','middle','n');
 if(k2>0){const x1=X(a),x2=x1+(X(b)-20)*k2;h+=brace(x1,x2,100,'b','')+(k2>.9?tx([(x1+x2)/2,88],fx(lg(b),3),11,'b','middle','n'):'')}
 if(k3>0){const x=X(a*b);h+=arw([x,108],[x,mix(108,46,k3)],'g',2)+cr([x,112],4,'g')+tx([Math.min(x,285),126],fx(lg(a)+lg(b),3),12,'g','middle','n');if(k3>.9)h+=tx([Math.min(x-8,290),62],`答案 ${a*b}`,13,'g','end','z')}return h},note:'紅、藍箭頭往下是「查對數」，兩段接起來是「相加」，綠箭頭往上是「反查」。'});
/* 估讀練習 */
const seg=(k,v)=>{const a=lg(k),b=lg(k+1),X=x=>20+(lg(x)-a)/(b-a)*290;let h=ln([20,60],[310,60],'k',1.6);for(let i=0;i<=10;i++){const x=X(k+i/10),big=i==0||i==10,m=i==5;h+=ln([x,60],[x,big?42:m?48:53],'k',big?1.4:.8);if(big||m)h+=tx([x,73],String(k+i/10),10,'k','middle','n')}return h+arw([X(v),20],[X(v),56],'r',1.8)};
D.prRead=pr('練習：估讀',()=>{const k=rint(1,9),d=rint(0,9),v=+(k+d/10+.05).toFixed(2);return{q:`放大的對數尺從 $${k}$ 到 $${k+1}$。紅箭頭指的是多少？它在兩條小刻度正中間，請估到小數第二位。`,a:v,tol:.011,f:svg('0 0 330 84',seg(k,v),'放大的對數刻度'),s:`在 $${+(v-.05).toFixed(1)}$ 和 $${+(v+.05).toFixed(1)}$ 中間，估讀 $${v}$。`}});
/* A 尺與 D 尺：A 上走兩次 x 的長度，剛好是 D 上走一次 */
const sqr=(w,bar)=>{const x=X0+w*W;let h=rc(X0-12,30,W+24,34,'#f4e8fb','p',1)+ticks(X0,64,W,-1,{c:2,fs:8})+rc(X0-12,64,W+24,34,'#f3dfbd','k',1)+ticks(X0,64,W,1)+tx([X0-6,38],'A',10,'p')+tx([X0-6,90],'D',10)+ln([x,18],[x,106],'r',1.4);
 if(bar){const m=X0+w*W/2,t=n3(10**w);h+=rc(X0,110,m-X0,9,'#b98bd8','p',1)+rc(m,110,x-m,9,'#e2ccf1','p',1);if(x-X0>90)h+=tx([(X0+m)/2,129],'A 上的 x',10,'p')+tx([(m+x)/2,129],'再一段 x',10,'p');h+=tx([165,146],`兩段合起來：x × x ＝ ${t} × ${t} ＝ ${n2(10**(2*w))}`,11,'k','middle','z')}
 return h};
D.sq=dm('A 尺：同一條線，上面讀到平方',{v:'0 0 330 156',s:{w:477},loop:['w',0,1000,110],sl:[['w','移動游標',0,1000,1,v=>Math.round(v/10)+'%']],drag:(s,p)=>q=>{s.w=Math.max(0,Math.min(1000,(q[0]-X0)/W*1000))},d:s=>sqr(s.w/1000,1),
 i:s=>[['D 讀數 x',n3(10**(s.w/1000))],['A 讀數 x²',(10**(s.w/500)).toFixed(1)]],note:'看紫色兩段：每段是 A 尺上「到 x」的長度，接起來剛好到游標，所以 A 讀到 x 乘 x。'});
F.sq=()=>svg('0 0 330 112',clip(330,112,sqr(Math.log10(3))),'游標在 D 的 3，A 讀到 9');
/* 講義附件：16 公分的尺，原尺寸列印 */
const PL=16/2.54*96,strip=()=>{const x0=26,w=660,one=(y,lab,f)=>rc(x0-20,y,PL+40,58,'#ffffff','k',1,DS)+tx([x0-12,y+29],lab,12)+f(y);
 let h='';[0,142].forEach(o=>{h+=one(o+2,'C',y=>ticks(x0,y+58,PL,-1,{fine:1,sub:1,fs:11}))+one(o+68,'D',y=>ticks(x0,y,PL,1,{fine:1,sub:1,fs:11}))});
 h+=tx([x0,292],'C、D 兩條沿虛線剪下，刻度邊對刻度邊。',11,'k','start')+ln([x0,310],[x0+PL,310],'k',1.4)+ln([x0,305],[x0,315],'k')+ln([x0+PL,305],[x0+PL,315],'k')+tx([x0+PL/2,324],'檢查線：列印比例 100% 時長 16 公分',11);return svg('0 0 660 334',h,'可剪下的兩組對數尺')};
H.strips=strip;
H.astrip=()=>{const x0=26;return svg('0 0 660 76',rc(6,2,PL+40,70,'#ffffff','k',1,DS)+tx([14,37],'A',12)+ticks(x0,72,PL,-1,{c:2,sub:0,fs:11})+tx([x0+PL/2,18],'A 尺：刻度邊和 D 尺刻度邊靠齊，起點對齊',11),'平方尺')};
H.blank=()=>svg('0 0 330 100',blank([]),'只標 1 和 10');H.rule=F.rule0;

/* 照片疊圖：D 尺起點 x=320，一整輪長 2322（照片像素） */
D.phRule=pho('ph-11-7-rule','算出來的位置，對得上真的刻度嗎？',{o:(t,s)=>{if(t<=0)return'';const X=v=>320+2322*Math.log10(v),V=[1,1.1,1.2,1.3,1.4,1.5,1.6,1.7];let h='';
 V.forEach((v,i)=>{const k=Math.min(1,Math.max(0,t*10-i));if(k>0)h+=hl([[X(v),286],[X(v),286+62*k]],'r',4)});
 if(t>.8){h+=hl([[X(1),372],[X(1.1),372]],'b',8)+ht([(X(1)+X(1.1))/2,408],'寬',34,'b')+hl([[X(1.6),372],[X(1.7),372]],'o',8)+ht([(X(1.6)+X(1.7))/2,408],'窄',34,'o')}
 if(t>=1)h+=ht([450,462],'紅線＝用 log 算的位置',34,'r');return h},
 note:'看紅線有沒有壓在刻度上。同樣多 0.1，左邊那段比右邊寬，因為位置和 log x 成正比。'});

});
