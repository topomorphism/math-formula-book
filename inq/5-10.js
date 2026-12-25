U('5-10',(D,F,H)=>{
const NM=['晴','雨','雲','風','雪','虹'],CC=['#b86a00','#2456c8','#5a6a79','#19794a','#0f6f7c','#7a1fa2'],HN=n=>Array.from({length:n},(_,i)=>1/(i+1)).reduce((a,b)=>a+b,0);
const cmb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r},Fk=k=>[0,1,2,3,4,5,6].reduce((a,j)=>a+(-1)**j*cmb(6,j)*(1-j/6)**k,0),pm=k=>Fk(k)-Fk(k-1);
/* 六款自創天氣卡 */
const icon=(i,x,y,c)=>{if(i==0){let h=cr([x,y],6,c);for(let a=0;a<360;a+=45)h+=ln([x+9*Math.cos(a*RD),y+9*Math.sin(a*RD)],[x+13*Math.cos(a*RD),y+13*Math.sin(a*RD)],c,1.8);return h}
 if(i==1)return[[-8,-3],[1,3],[9,-5]].map(([a,b])=>pg([[x+a,y+b-8],[x+a-4,y+b+1],[x+a,y+b+4],[x+a+4,y+b+1]],c,'n')).join('');
 if(i==2)return cr([x-7,y+2],6,c)+cr([x+1,y-3],8,c)+cr([x+8,y+2],6,c)+rc(x-8,y+1,17,7,c,'n');
 if(i==3)return[-7,0,7].map((d,j)=>pt([[x-12,y+d],[x+6+j%2*4,y+d],[x+9+j%2*4,y+d-3],[x+6+j%2*4,y+d-5]],c,1.8)).join('');
 if(i==4){let h='';for(let a=0;a<180;a+=60)h+=ln([x-11*Math.cos(a*RD),y-11*Math.sin(a*RD)],[x+11*Math.cos(a*RD),y+11*Math.sin(a*RD)],c,2);return h+cr([x,y],3,c)}
 return[13,9,5].map((r,j)=>arc([x,y+6],r,0,180,c,2.4)).join('')};
const card=(x,y,w,i,on=1,lab=NM[i])=>rc(x,y,w,w*1.35,on?'#ffffff':'#f1f3f6',on?CC[i]:'#b4bfca',on?1.8:1.2,`rx="5" ${on?'':DS}`)+icon(i,x+w/2,y+w*.55,on?CC[i]:'#b4bfca')+tx([x+w/2,y+w*1.14],lab,11,on?'k':'m','middle','z');
const row6=(y,on=()=>1,lab)=>NM.map((_,i)=>card(10+i*53,y,45,i,on(i),lab&&lab(i))).join('');
F.cards=()=>svg('0 0 330 90',row6(12),'晴、雨、雲、風、雪、虹六款卡片');
const strip=(seq,y0)=>{const seen=new Set(),first=seq.map(v=>{const f=!seen.has(v);seen.add(v);return f}),st=Math.max(0,seq.length-30);return seq.slice(st).map((v,j)=>{const x=12+(j%10)*31,y=y0+Math.floor(j/10)*24,f=first[st+j];return rc(x,y,27,20,f?'#dfe8fb':'#ffffff',f?'b':'#b4bfca',f?1.8:1,'rx="3"')+tx([x+13.5,y+10],NM[v],11,f?'b':'m','middle','z')}).join('')};
/* 一包一包開 */
const add1=s=>s.q.push(rnd(6)),full=q=>new Set(q).size==6;
D.draw=dm('一包一包開，直到集滿',{v:'0 0 330 190',s:{q:[]},b:[['開一包',s=>{if(!full(s.q))add1(s)},'pri',s=>full(s.q)],['開到集滿',s=>{while(!full(s.q))add1(s)},'',s=>full(s.q)],['重來',s=>{s.q=[]}]],
 d:s=>{const c=NM.map((_,i)=>s.q.filter(v=>v==i).length);return row6(8,i=>c[i]>0)+c.map((n,i)=>tx([32+i*53,80],'× '+n,10,n?'k':'m')).join('')+(s.q.length?strip(s.q,100):tx([165,130],'按「開一包」開始',11,'m'))+tx([165,180],full(s.q)?`集滿了，一共 ${s.q.length} 包`:`已開 ${s.q.length} 包，有 ${new Set(s.q).size} 款`,11,full(s.q)?'r':'k')},note:'藍框是第一次拿到的款式。超過 30 包時只顯示最後 30 包。'});
F.draw=()=>svg('0 0 330 148',strip([2,0,2,4,1,0,4,2,3,1,0,3,5],10)+tx([165,72],'藍框：新款　灰框：重複',10,'m')+tx([165,96],'示例數據：第 13 包集滿',11)+tx([165,120],'晴 3、雨 2、雲 3、風 2、雪 2、虹 1',10,'m'),'一次抽卡紀錄的示例');
/* 全班分布 */
const one=p=>{let m=0,n=0;const all=(1<<6)-1;while(m!=all){let u=Math.random(),i=0;if(p){while(i<5&&u>=p[i]){u-=p[i];i++}}else i=Math.floor(u*6);m|=1<<i;n++}return n};
const med=(c,N)=>{let a=0;for(let k=6;k<c.length;k++){a+=c[k]||0;if(a>=N/2)return k}return c.length-1};
const runH=(s,m)=>{for(let i=0;i<m;i++){const n=one();s.c[n]=(s.c[n]||0)+1;s.N++;s.S+=n}};
D.hist=dm('很多人各自集滿一套',{v:'0 0 330 190',s:{c:[],N:0,S:0,th:0},ch:[['th',['只看模擬','加上理論值']]],b:[['1 套',s=>runH(s,1),'pri'],['100 套',s=>runH(s,100),'pri'],['1000 套',s=>runH(s,1000),'pri'],['重來',s=>{s.c=[];s.N=0;s.S=0}]],
 d:s=>{const B=Array.from({length:35},(_,i)=>{const k=i+6;if(k<40)return s.c[k]||0;return s.c.slice(40).reduce((a,b)=>a+(b||0),0)}),f=B.map(v=>s.N?v/s.N:0),top=Math.max(.12,Math.ceil(Math.max(...f)*20)/20),yt=top>.5?[0,.5,1]:top>.2?[0,.2,.4]:[0,.05,.1];
  return plt({x:[5,41],y:[0,top*1.05],w:330,h:190,L:32,xt:[6,10,15,20,25,30,35,40],yt:yt.filter(v=>v<=top),xl:'',yl:'比例',ax:5},(P,fn)=>f.map((v,i)=>{if(!v)return'';const a=P(i+5.6,v),b=P(i+6.4,0);return rc(a[0],a[1],b[0]-a[0],b[1]-a[1],'#8fb0f5','b',.6)}).join('')+(s.th?pt(Array.from({length:34},(_,i)=>P(i+6,pm(i+6))),'r',1.8)+tx([P(29,0)[0],30],'紅線：理論值',10,'r'):'')+(s.N||s.th?'':tx([165,90],'按下面的按鈕開始模擬',11,'m')))+tx([250,14],'橫軸：包數（40 含以上）',9,'m')},
 i:s=>[['套數',s.N],['平均包數',s.N?fx(s.S/s.N,1):'尚無'],['中位數',s.N?med(s.c,s.N):'尚無']]});
F.hist=()=>svg('0 0 330 120',ln([20,90],[310,90],'k',1.4)+Array.from({length:15},(_,i)=>{const x=30+i*19.3;return ln([x,90],[x,94],'k',1)+tx([x,103],String(i+6),9,'m')}).join('')+[[9,1],[11,1],[11,2],[13,1],[14,1],[18,1]].map(([k,h])=>cr([30+(k-6)*19.3,90-h*12],5,'b')).join('')+tx([165,30],'每集滿一套，就在包數上方貼一個點',11)+tx([165,115],'集滿時的包數（圖中的點是示例）',9,'m'),'全班點圖的做法');
H.dot=()=>svg('0 0 340 150',ln([10,126],[332,126],'k',1.4)+Array.from({length:23},(_,i)=>{const x=18+i*14;return ln([x,126],[x,130],'k',1)+tx([x,139],i==22?'28+':String(i+6),8,'k','middle','n')}).join('')+Array.from({length:9},(_,j)=>ln([10,114-j*12],[332,114-j*12],'l',.6)).join(''),'空白點圖');
/* 分關 */
D.stage=dm('手上的款數愈多，愈難拿到新的',{v:'0 0 330 170',s:{h:2},sl:[['h','已經有幾款',0,5,1,v=>v+' 款']],d:s=>{const p=(6-s.h)/6,W=300*p;return row6(8,i=>i<s.h,i=>NM[i]+(i<s.h?'':''))+NM.map((_,i)=>tx([32+i*53,80],i<s.h?'已有':'缺',10,i<s.h?'m':'r')).join('')+rc(15,104,300,30,'#e4e8ee','m',1)+rc(15,104,W,30,'#8fb0f5','b',1.6)+tx([15+W/2,119],`${6-s.h}／6`,11)+(s.h?tx([15+W+(300-W)/2,119],`${s.h}／6`,11,'m'):'')+tx([15,152],'藍：下一包是新款',10,'b','start')+tx([315,152],'灰：下一包是重複',10,'m','end')},i:s=>[['正在闖第幾關',`第 ${s.h+1} 關`],['出現新款的機率',`$\\dfrac{${6-s.h}}{6}$`],['出現重複的機率',`$\\dfrac{${s.h}}{6}$`]],note:'看藍色部分：手上每多一款，藍色就短一格，這一關的新款機率變小。'});
F.stage=dfig(D.stage,{h:5});
F.road=()=>svg('0 0 330 106',[0,1,2,3,4,5].map(i=>{const x=30+i*54;return cr([x,40],17,i==5?'#f7dfc6':'#dfe8fb',i==5?'o':'b',1.6)+tx([x,40],String(i+1),12,'k','middle','n')+(i<5?arw([x+19,40],[x+35,40],'m',1.4):'')+tx([x,72],`${6-i}／6`,11,'b','middle','n')}).join('')+tx([165,10],'第 1 關到第 6 關',10,'m')+tx([165,95],'每一關拿到新款的機率',10,'m'),'六個關卡與成功機率');
/* 幾何分布 */
const PS=[[1/2,'$\\dfrac12$'],[1/3,'$\\dfrac13$'],[1/6,'$\\dfrac16$']];
D.geo=dm('等到第一次成功',{v:'0 0 330 180',s:{j:2,m:0},ch:[['j',['p＝1／2','p＝1／3','p＝1／6']]],sl:[['m','已經失敗幾次',0,8,1,v=>v+' 次']],d:s=>{const p=PS[s.j][0],q=1-p,top=[.55,.37,.19][s.j];return plt({x:[0,12.8],y:[0,top],w:330,h:180,L:34,xt:[],yt:[[0,.25,.5],[0,.1,.2,.3],[0,.05,.1,.15]][s.j],xl:'',yl:'機率'},(P,fn)=>Array.from({length:12},(_,i)=>{const v=q**i*p,a=P(i+.65,v),b=P(i+1.35,0);return rc(a[0],a[1],b[0]-a[0],b[1]-a[1],'#8fb0f5','b',.8)+tx([(a[0]+b[0])/2,b[1]+9],String(s.m+i+1),9,'m')}).join(''))+tx([240,16],s.m?`前 ${s.m} 次都失敗之後`:'從頭開始等',11,'r')+tx([240,32],'橫軸：第幾次才成功',9,'m')},i:s=>{const p=PS[s.j][0];return[['下一次就成功',fx(p,2)],['再試 4 次內成功',fx(1-(1-p)**4,2)]]},note:'改變「已經失敗幾次」，只有橫軸的編號變了，長條的高度完全沒變。'});
F.geo=dfig(D.geo,{});
F.series=()=>{const p=1/6;let S=0;const v=Array.from({length:45},(_,i)=>S+=(i+1)*p*(1-p)**i);return svg('0 0 330 170',plt({x:[0,47],y:[0,7],w:330,h:170,xt:[10,20,30,40],yt:[2,4,6],xl:'項數',yl:'部分和'},(P,fn)=>ln(P(0,6),P(46,6),'r',1.4,DS)+v.map((y,i)=>cr(P(i+1,y),2.2,'b')).join('')+tx([P(12,6)[0],P(12,6)[1]-9],'6',11,'r')),'級數的部分和愈來愈接近 6')};
F.tree=()=>svg('0 0 330 150',cr([42,75],20,'#dfe8fb','b',1.6)+tx([42,75],'開始',11)+arw([62,65],[190,32],'g',1.6)+arw([62,85],[190,116],'o',1.6)+tx([112,35],'成功 p',11,'g')+tx([112,118],'失敗 1－p',11,'o')+rc(192,16,128,32,'#d3ecd9','g',1.4,'rx="6"')+tx([256,32],'共用 1 次',11)+rc(192,100,128,32,'#f7dfc6','o',1.4,'rx="6"')+tx([256,116],'1 次＋重新等 E 次',11)+tx([230,75],'E＝平均要等的次數',10,'m'),'第一次成功或失敗的樹狀圖');
/* 期望值相加 */
D.sum=dm('每一關平均要幾包',{v:'0 0 330 190',s:{n:6},sl:[['n','全套有幾款',2,12,1,v=>v+' 款']],d:s=>{const n=s.n,w=300/n;return Array.from({length:n},(_,i)=>{const v=n/(n-i),h=v/n*125,x=18+i*w;return rc(x+w*.12,152-h,w*.76,h,i==n-1?'#f7dfc6':'#8fb0f5',i==n-1?'o':'b',1)+tx([x+w/2,143-h],String(+v.toFixed(1)),n>8?8:10)+tx([x+w/2,163],String(i+1),10,'m')}).join('')+ln([14,152],[320,152],'k',1.2)+tx([165,178],'第幾關',10,'m')+tx([20,10],'平均包數',10,'m','start')},i:s=>[['最後一關',s.n+' 包'],['全部加起來',fx(s.n*HN(s.n),1)+' 包'],['是款數的幾倍',fx(HN(s.n),2)]],note:'拉動款數：最右邊那根（最後一關）一定是 n 包。全部相加就是 nHn。'});
F.sum=dfig(D.sum,{n:6});
F.prog=()=>svg('0 0 330 180',plt({x:[0,16],y:[0,6.6],w:330,h:180,xt:[2,4,6,8,10,12,14],yt:[1,2,3,4,5,6],xl:'平均包數',yl:'款數'},(P,fn)=>{const c=[0];for(let i=0;i<6;i++)c.push(c[i]+6/(6-i));return pt(c.map((v,i)=>P(v,i)),'b',2)+c.slice(1).map((v,i)=>cr(P(v,i+1),3.2,i==2||i==5?'r':'b')).join('')+tx([P(3.7,3)[0]+8,P(3.7,3)[1]+6],'3.7 包就有一半',10,'r','start')+tx([P(14.7,6)[0]-6,P(14.7,6)[1]-9],'14.7 包才集滿',10,'r','end')}),'款數與平均累積包數');
const pmfG=m=>()=>svg('0 0 330 180',plt({x:[5,41],y:[0,.095],w:330,h:180,L:34,ax:5,xt:[6,10,20,30,40],yt:[.03,.06,.09],xl:'包數',yl:'機率'},(P,fn)=>Array.from({length:35},(_,i)=>{const k=i+6,a=P(k-.4,pm(k)),b=P(k+.4,0);return rc(a[0],a[1],b[0]-a[0],b[1]-a[1],'#8fb0f5','b',.5)}).join('')+(m?ln(P(13,0),P(13,.088),'g',1.8):'')+ln(P(14.7,0),P(14.7,.074),'r',1.8,DS)+(m?tx([P(13,0)[0]-4,P(0,.088)[1]],'中位數 13',10,'g','end'):'')+tx([P(14.7,0)[0]+5,P(0,.074)[1]],'平均 14.7',10,'r','start')),'集滿六款所需包數的理論分布，右邊尾巴較長');
F.pmf=pmfG(1);F.pmf0=pmfG(0);
/* 交換 */
const TR=[14.7,12.067,10.892,10.197,9.727];
D.trade=dm('幾個人合作交換重複的卡',{v:'0 0 330 180',s:{m:2},sl:[['m','合作人數',1,5,1,v=>v+' 人']],tap:(s,p)=>{const i=Math.floor((p[0]-14)/60);if(i>=0&&i<5)s.m=i+1},d:s=>TR.map((v,i)=>{const x=24+i*60,h=v*7.6,on=i==s.m-1;return rc(x,150-h,40,h,on?'#f7dfc6':'#dfe8fb',on?'o':'b',on?2:1)+tx([x+20,141-h],v.toFixed(1),11,on?'r':'k')+tx([x+20,162],(i+1)+' 人',10)}).join('')+ln([14,150],[318,150],'k',1.2)+tx([20,10],'每人平均包數',10,'m','start'),i:s=>[['全組一共要',fx(TR[s.m-1]*s.m,1)+' 包'],['每人分攤',fx(TR[s.m-1],1)+' 包'],['每人少買',fx(14.7-TR[s.m-1],1)+' 包']],note:'條件：重複的卡可以互換，目標是每個人都集滿一套。'});
F.trade=dfig(D.trade,{m:2});
/* 稀有款 */
const RR=[1/6,.1,.05,.02,.01],RE=[14.7,16.04,23.48,51.54,100.8],RL=['1／6','10%','5%','2%','1%'];
D.rare=dm('如果「虹」特別少',{v:'0 0 330 180',s:{r:2,sim:null},ch:[['r',['一樣多','10%','5%','2%','1%']]],ed:s=>{s.sim=null},tap:(s,p)=>{const i=Math.floor((p[0]-14)/60);if(i>=0&&i<5){s.r=i;s.sim=null}},b:[['模擬 500 套',s=>{const r=RR[s.r],p=[0,1,2,3,4].map(()=>(1-r)/5);let t=0;for(let i=0;i<500;i++)t+=one([...p,r]);s.sim=t/500},'pri']],d:s=>RE.map((v,i)=>{const x=24+i*60,h=v*1.2,on=i==s.r;return rc(x,148-h,40,h,on?'#e6d9f3':'#eef3fd',on?'p':'b',on?2:1)+tx([x+20,139-h],v.toFixed(1),11,on?'p':'k')+tx([x+20,161],RL[i],10)}).join('')+ln([14,148],[318,148],'k',1.2)+tx([20,10],'集滿平均包數（理論）',10,'m','start')+tx([165,174],'虹出現的機率',10,'m'),i:s=>[['虹出現的機率',RL[s.r]],['理論平均',fx(RE[s.r],1)+' 包'],['模擬平均',s.sim?fx(s.sim,1)+' 包':'尚未模擬']],note:'其他五款平分剩下的機率。'});
F.rare=dfig(D.rare,{r:2});
/* k 包集滿 */
D.kpack=dm('買 k 包，集滿的機率',{v:'0 0 330 180',s:{k:15},sl:[['k','包數 k',6,50,1,v=>v+' 包']],drag:(s,p)=>{const f=q=>{s.k=Math.max(6,Math.min(50,Math.round((q[0]-30)/((330-42)/52))))};f(p);return f},note:'看曲線：前面幾乎貼著 0，中段快速上升，後面愈來愈難再增加。',d:s=>plt({x:[0,52],y:[0,1.12],w:330,h:180,xt:[10,20,30,40,50],yt:[.25,.5,.75,1],xl:'k',yl:'機率'},(P,fn)=>pt(Array.from({length:45},(_,i)=>P(i+6,Fk(i+6))),'b',2)+ln(P(s.k,0),P(s.k,Fk(s.k)),'r',1.2,DS)+cr(P(s.k,Fk(s.k)),4.5,'r')),i:s=>[['集滿的機率',fx(Fk(s.k)*100,1)+'%'],['還缺至少一款',fx((1-Fk(s.k))*100,1)+'%']]});
F.kpack=dfig(D.kpack,{k:27});
/* 空白版：揭曉前與講義用，不標答案 */
F.stageq=()=>svg('0 0 330 90',row6(8,i=>i<5)+NM.map((_,i)=>tx([32+i*53,80],i<5?'已有':'缺',10,i<5?'m':'r')).join(''),'手上有五款，只缺虹');
H.road=()=>svg('0 0 330 72',[0,1,2,3,4,5].map(i=>{const x=30+i*54;return cr([x,32],17,'#ffffff','k',1.4)+tx([x,32],String(i+1),12,'k','middle','n')+(i<5?arw([x+19,32],[x+35,32],'m',1.4):'')}).join('')+tx([165,64],'第 1 關到第 6 關',10,'m'),'六個關卡');
H.tree=()=>F.tree().replace('1 次＋重新等 E 次','失敗之後呢？').replace('共用 1 次','成功之後呢？');
H.pmf=()=>pmfG(0)().replace(/<text[^>]*>平均 14\.7<\/text>/,'').replace(/<line[^>]*stroke-dasharray[^>]*>/g,'');

F.treeq=()=>H.tree();

/* 互動：步驟、練習、猜測 */
const gcd=(a,b)=>b?gcd(b,a%b):a,fr=(a,b)=>{const g=gcd(a,b);return b/g==1?String(a/g):`\\dfrac{${a/g}}{${b/g}}`};
/* ===== 會動的圖 ===== */
const rng=a=>()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296};
/* 100 人各開 6 包 */
const SIX=(()=>{for(let sd=1;;sd++){const r=rng(sd),P=Array.from({length:100},()=>Array.from({length:6},()=>Math.floor(r()*6)));if(P.filter(full).length==2)return P}})();
D.askSix=ask('只開 6 包，就全部到齊',{q:'$100$ 人各開 $6$ 包，大約幾人剛好六款全到？',o:['大約 50 人','大約 15 人','不到 3 人'],a:2,ms:3200,v:'0 0 330 196',
 d:t=>{const n=Math.floor(Math.min(1,t/.8)*6+1e-9);return SIX.map((p,i)=>{const x=6+(i%10)*32,y=6+Math.floor(i/10)*17,w=t>=.85&&full(p);return(w?rc(x-2,y-3,32,13,'#fde3e3','r',1.8,'rx="3"'):'')+p.map((v,j)=>rc(x+j*4.8,y,4.2,7,j<n?CC[v]:'#d5dde5','n')).join('')}).join('')+tx([165,186],t<.02?'每一排小方格是一個人的 6 包':t<.85?`開到第 ${n} 包`:'紅框的 2 人六款全到',11,t>=.85?'r':'k')},
 r:'理論上機率約 $1.5\\%$，$100$ 人裡大約一、兩人。'});
/* 一套怎麼集滿 */
const WQ=[2,0,2,4,4,0,1,2,4,1,3,0,2,4,1,0,3,5];
D.walk=dm('一套是怎麼集滿的？',{v:'0 0 330 214',s:{t:0},loop:['t',0,22,2.2],d:s=>{const m=Math.min(18,Math.floor(s.t)),have=new Set(),st=[0,0,0,0,0,0];let strip='';for(let i=0;i<m;i++){const v=WQ[i],nw=!have.has(v),k=have.size;st[k]++;have.add(v);const x=17+(i%9)*33,y=72+Math.floor(i/9)*23;strip+=rc(x,y,29,19,nw?'#dfe8fb':'#ffffff',nw?'b':'#b4bfca',nw?1.8:1,'rx="3"')+tx([x+14.5,y+9.5],NM[v],11,nw?'b':'m','middle','z')}
  const cur=m>=18?5:have.size;return row6(3,i=>have.has(i))+strip+st.map((c,i)=>{const x=22+i*50,on=i==cur&&m<18;return(c?rc(x,192-c*8.4,36,c*8.4,on?'#f7dfc6':'#8fb0f5',on?'o':'b',1.4)+tx([x+18,185-c*8.4],c+' 包',10):'')+tx([x+18,204],`第 ${i+1} 關`,10,on?'o':'m')}).join('')+ln([14,192],[318,192],'k',1.2)},
 i:s=>{const m=Math.min(18,Math.floor(s.t)),k=new Set(WQ.slice(0,m)).size;return[['已開包數',m+' 包'],['手上款數',k+' 款'],['下一包是新款',k<6?`${6-k}／6`:'集滿了']]},note:'看下面的長條：後面的關明顯比較高。因為缺的款式變少，抽中新款的機會變小。'});
/* 一千套慢慢堆起來 */
const KS=(()=>{const r=rng(12);return Array.from({length:1000},()=>{let m=0,n=0;while(m!=63){m|=1<<Math.floor(r()*6);n++}return n})})();
/* 只缺虹 */
const GQ=Array.from({length:60},(_,i)=>Math.ceil(Math.log(1-(i+.5)/60)/Math.log(5/6)));
D.askLast=ask('只缺虹，平均還要幾包？',{q:'手上有五款，只缺虹。平均還要開幾包？',o:['大約 3 包','大約 6 包','大約 12 包'],a:1,ms:3600,v:'0 0 330 196',
 d:t=>{const m=Math.min(28,t/.85*28),seen={};let h=NM.map((_,i)=>card(48+i*40,3,32,i,i<5)).join('');const X=k=>14+k*10.8;GQ.forEach(g=>{seen[g]=(seen[g]||0)+1;if(g<=m)h+=cr([X(g),172-(seen[g]-1)*8.4-6],3.8,'p')});h+=ln([14,172],[322,172],'k',1.2)+[1,5,10,15,20,25].map(k=>tx([X(k),181],String(k),9,'m')).join('')+tx([165,192],'拿到虹時開了幾包',10,'m');if(t<.02)h+=tx([165,115],'60 人各自開到拿到虹為止',11,'m');if(t>=.9)h+=ln([X(6),64],[X(6),172],'r',2,DS)+tx([X(6)+7,70],'這 60 人平均 6.0 包',11,'r','start');return h},
 r:'每一包拿到虹的機率都是 $\\dfrac16$，平均要 $6$ 包。多數人不到 $6$ 包就拿到，少數人要等很久。'});
/* 一輪一輪擲 */
const GP=[1/6,1/3,1/2],GR=GP.map((p,j)=>{const r=rng(31+j);return Array.from({length:120},()=>{let n=1;while(r()>=p)n++;return n})});
D.geoRun=dm('120 人一起擲，一輪一輪離場',{v:'0 0 330 190',s:{t:0,j:0},ch:[['j',['p＝1／6','p＝1／3','p＝1／2']]],ed:s=>{s.t=0},loop:['t',0,18,1.5],d:s=>{const p=GP[s.j],R=GR[s.j],k=Math.min(14,Math.floor(s.t)),ymax=120*p*1.25,Y=v=>166-v/ymax*140;let h=R.map((g,i)=>{const x=10+(i%10)*11,y=28+Math.floor(i/10)*11.6;return g<k?cr([x,y],4,'n','l',1):g==k?cr([x,y],4.8,'o'):cr([x,y],4,'b')}).join('')+tx([60,12],'藍：還在擲',10,'b')+tx([60,178],'橘：這一輪成功',10,'o');
  for(let i=1;i<=14;i++){const x=128+(i-1)*14.2,c=R.filter(g=>g==i).length;if(i<=k&&c)h+=rc(x,Y(c),11,166-Y(c),i==k?'#f7dfc6':'#8fb0f5',i==k?'o':'b',1)+tx([x+5.5,Y(c)-7],String(c),9);h+=ln([x-1,Y(120*p*(1-p)**(i-1))],[x+12,Y(120*p*(1-p)**(i-1))],'r',1.6)+tx([x+5.5,175],String(i),9,'m')}
  return h+ln([124,166],[328,166],'k',1.2)+tx([250,12],'紅線：理論人數',10,'r')+tx([228,186],'第幾輪才成功',9,'m')},
 i:s=>{const k=Math.floor(s.t),R=GR[s.j];return[['第幾輪',Math.min(14,k)],['還在擲的人',R.filter(g=>g>Math.min(14,k)).length],['每一輪離場約占剩下的',s.j==0?'$\\dfrac16$':s.j==1?'$\\dfrac13$':'$\\dfrac12$']]},note:'看每一輪橘色離場的人：都只占剩下的一小部分。剩下的人變少，所以長條一根比一根矮。'});
/* 無記憶性 */
D.memo=dm('失敗的人，處境有變嗎？',{v:'0 0 330 176',s:{t:0},loop:['t',0,4.999,.42],d:s=>{const r=Math.min(4,Math.floor(s.t)),f=Math.min(1,s.t-r),g=Math.max(0,Math.min(1,(f-.55)/.3)),all=1296*(5/6)**r,W=300*all/1296,W1=W*(1-g/6),B=250+50*g;
  let h=tx([15,14],`全部的人：已經失敗 ${r+(g>=1?1:0)} 次的還有多少`,11,'k','start')+rc(15,26,300,28,'n','l',1)+rc(15,26,W*5/6,28,'#8fb0f5','b',1.2)+(g<1?rc(15+W*5/6,26+g*16,W/6,28,'#cfe8d8','g',1.2,`fill-opacity="${1-g}"`):'')+tx([15+Math.min(W1,W*5/6)/2,40],Math.round(g>=1?all*5/6:all)+' 人',11);
  h+=arw([165,62],[165,82],'m',1.6)+tx([15,96],'只看還在等的人，放大成同樣寬',11,'k','start')+rc(15,108,B,30,'#8fb0f5','b',1.2)+(g<1?rc(265,108+g*22,50,30,'#cfe8d8','g',1.6,`fill-opacity="${1-g}"`)+tx([290,123+g*22],'1／6',11,'g'):'')+tx([15+B/2,123],g>=1?'重新排好，和開始時一樣':'這次沒中的 5／6',11);
  return h+tx([165,164],'每一次都是剩下的人裡有 1／6 成功',11,'r')},
 i:s=>{const u=Math.min(4,Math.floor(s.t)),r=u+(s.t-u>=.85?1:0);return[['已經失敗',r+' 次'],['還在等的人',Math.round(1296*(5/6)**r)+' 人'],['下一次成功的比例','$\\dfrac16$']]},note:'看下面放大後的長條：綠色永遠占 1／6。失敗過幾次，都和剛開始一樣。'});
/* 切成一段一段 */
const GU=(()=>{const r=rng(5);return Array.from({length:1200},()=>r())})();
const gapN=s=>s.t>0?Math.max(1,Math.round(1200**Math.min(1,s.t))):0;
D.gap=dm('每成功一次就切一刀',{v:'0 0 330 202',s:{t:0,j:0},ch:[['j',['p＝1／6','p＝1／3','p＝1／2']]],ed:s=>{s.t=0},play:['t',0,1,.11],d:s=>{const p=[1/6,1/3,1/2][s.j],N=gapN(s),ymax=2/p,Y=v=>178-Math.min(v,ymax)/ymax*78,X=n=>30+Math.log(n)/Math.log(1200)*290;let h='',seg=0;
  for(let i=0;i<96;i++){const x=11+(i%24)*12.8,y=8+Math.floor(i/24)*17,hit=GU[i]<p;if(i<N)h+=rc(x,y,12,13,hit?'o':seg%2?'#bccdf5':'#e6edfc','n')+(hit?ln([x+12.5,y-2],[x+12.5,y+15],'k',1.6):'');else h+=rc(x,y,12,13,'n','l',.8);if(hit)seg++}
  let c=0,last=0;const L=[];for(let i=0;i<N;i++){if(GU[i]<p){c++;last=i+1}if(c)L.push([X(i+1),Y(last/c)])}
  h+=ln([30,178],[322,178],'k',1.2)+ln([30,178],[30,96],'k',1.2)+[1,10,100,1000].map(n=>tx([X(n),187],String(n),9,'m')).join('')+tx([36,90],'平均每段幾次',10,'m','start')+tx([322,194],'總次數',9,'m','end');
  if(N)h+=ln([30,Y(1/p)],[322,Y(1/p)],'r',1.4,DS)+tx([24,Y(1/p)],String(Math.round(1/p)),11,'r')+pt(L,'b',2);else h+=tx([176,135],'按「播放」開始擲',11,'m');return h},
 i:s=>{const p=[1/6,1/3,1/2][s.j],N=gapN(s);let c=0,last=0;for(let i=0;i<N;i++)if(GU[i]<p){c++;last=i+1}return[['擲了',N+' 次'],['成功',c+' 次'],['平均每段',c?fx(last/c,1)+' 次':'尚無']]},note:'看藍線：次數愈多愈靠近紅線 1／p。N 次約成功 Np 次，切出的每段平均就是 1／p。'});
/* 六關接起來 */
D.add=dm('把六關的平均接起來',{v:'0 0 330 170',s:{t:0},play:['t',0,6,.8],d:s=>{const t=Math.min(6,s.t);let h='',x=18,sum=0;for(let i=0;i<6;i++){const cx=30+i*54,f=Math.max(0,Math.min(1,t-i)),e=6/(6-i),w=e*20*f;h+=cr([cx,30],15,f?'#dfe8fb':'#ffffff',f?'b':'l',1.6)+tx([cx,30],String(i+1),12,'k','middle','n')+tx([cx,56],`${6-i}／6`,11,f?'b':'m','middle','n');if(f){h+=rc(x,88,w,30,i%2?'#bccdf5':'#8fb0f5','b',1.2);if(f>=1)h+=tx([x+w/2,103],String(+e.toFixed(1)),11);x+=w;sum+=e*f}}
  return h+tx([165,8],'每一關拿到新款的機率',10,'m')+ln([18,126],[318,126],'k',1)+[0,5,10,15].map(v=>ln([18+v*20,126],[18+v*20,131],'k',1)+tx([18+v*20,141],String(v),9,'m')).join('')+tx([165,160],t>0?`接到這裡共 ${fx(sum,1)} 包`:'按「播放」一關一關接上去',12,t>=6?'r':'k')},
 i:s=>{const k=Math.min(6,Math.ceil(s.t-1e-9));return[['接到第幾關',k?k:'尚未開始'],['這一關平均',k?String(+(6/(7-k)).toFixed(1))+' 包':'尚無']]},note:'看長條接起來的總長。每一關的平均各占一段，全部接完就是整套的平均 14.7 包。'});
/* 帶 15 包 */
const Q15=Array.from({length:100},(_,i)=>{let k=6;while(Fk(k)<(i+.5)/100)k++;return k});
D.ask15=ask('帶 15 包，夠不夠？',{q:'$100$ 人各帶 $15$ 包，大約幾人集得滿？',o:['大約 64 人','大約 95 人','大約 50 人'],a:0,ms:4000,v:'0 0 330 190',
 d:t=>{const m=Math.round(Math.min(1,t)*15),n=Q15.filter(q=>q<=m).length;return Q15.map((_,i)=>{const q=Q15[i*37%100],x=56+(i%10)*24,y=12+Math.floor(i/10)*15.5,d=q<=m;return d?cr([x,y],6,'g'):cr([x,y],6,t>=1?'#f7dfc6':'#ffffff',t>=1?'o':'m',1.2)}).join('')+tx([165,177],m?`開到第 ${m} 包：${n} 人集滿`:'每個圓是一個人',12,t>=1?'r':'k')},
 r:'$15$ 包比平均 $14.7$ 包多，仍然只有約 $64\\%$ 的人集滿。要約九成的把握，大約要 $23$ 包。'});
/* 兩人交換 */
const SW=(()=>{for(let sd=1;;sd++){const r=rng(sd),c=[0,0,0,0,0,0],q=[];while(c.some(v=>v<2)){const i=Math.floor(r()*6);q.push(i);c[i]++}if(q.length==24&&Math.max(...c)<=7)return q}})();
D.swap=dm('兩個人一起集，重複的給對方',{v:'0 0 330 186',s:{t:0},play:['t',0,24,2.2],d:s=>{const t=Math.min(24,s.t),m=Math.floor(t),f=t-m,c=[0,0,0,0,0,0];for(let i=0;i<m;i++)c[SW[i]]++;const ex=c.reduce((a,v)=>a+Math.max(0,v-2),0),X=i=>44+i*46;
  let h=tx([20,34],'甲',13)+tx([20,100],'乙',13)+NM.map((_,i)=>card(X(i),8,36,i,c[i]>0)+card(X(i),74,36,i,c[i]>1)).join('')+rc(248,140,70,38,'#f1f3f6','m',1,'rx="5"')+tx([283,151],'多的卡',10,'m')+tx([283,168],ex+' 張',12);
  h+=tx([120,159],m>=24?'兩人都集滿了':m||f?`第 ${Math.min(24,m+1)} 包`:'按「播放」開始開包',12,m>=24?'r':'k');
  if(f>0&&m<24){const i=SW[m],k=c[i],a=[180,138],b=k==0?[X(i),8]:k==1?[X(i),74]:[268,140],u=Math.min(1,f*1.4),e=u*u*(3-2*u);h+=card(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,30,i)}return h},
 i:s=>{const m=Math.floor(Math.min(24,s.t)),c=[0,0,0,0,0,0];for(let i=0;i<m;i++)c[SW[i]]++;return[['全組開了',m+' 包'],['甲、乙的款數',`${c.filter(v=>v>0).length}、${c.filter(v=>v>1).length}`],['每人分攤',fx(m/2,1)+' 包']]},note:'看右下角「多的卡」：一個人時重複就浪費，兩人時第二張給乙，所以每人少開幾包。'});

/* 積木排上尺：平均與中位數怎麼移動 */
const SQ=[...Q15].sort((a,b)=>a-b);
D.see=dm('一塊一塊放上尺，支點怎麼移？',{v:'0 0 330 180',s:{t:0},play:['t',0,1,.11],d:s=>{const n=Math.round(Math.min(1,s.t)*100),X=k=>18+(k-6)*9,c={};let h='',S=0;for(let i=0;i<n;i++){const k=SQ[i];c[k]=(c[k]||0)+1;S+=k;h+=rc(X(k)-3.8,126-c[k]*7.6,7.6,6.8,k<=13?'#8fb0f5':'#7cc6cc','b',.5)}h+=rc(12,127,310,5,'#c9955c','n')+[6,10,15,20,25,30,35,39].map(k=>tx([X(k),161],String(k),9,'m')).join('');if(n){const m=S/n,md=(SQ[(n-1)>>1]+SQ[n>>1])/2;h+=pg([[X(m),133],[X(m)-9,150],[X(m)+9,150]],'r','n')+tx([X(m)+13,144],'平均 '+fx(m,1),10,'r','start')+ln([X(md),24],[X(md),126],'g',1.6)+tx([X(md)+4,22],'中位數 '+md,10,'g','start')}else h+=tx([165,70],'按「播放」，由少到多放上 100 套',11,'m');return h+tx([165,174],'集滿時的包數',9,'m')},
 i:s=>{const n=Math.round(Math.min(1,s.t)*100);return[['放了幾套',n],['平均',n?fx(sumA(SQ.slice(0,n))/n,1):'尚無'],['中位數',n?(SQ[(n-1)>>1]+SQ[n>>1])/2:'尚無']]},note:'看最後幾塊放到很遠的位置時：紅色支點繼續往右移，綠線幾乎不動。遠的值拉高平均數。'});
/* 稀有款：大部分時間在等虹 */
const RV=[.1,.05,.02,.01],RN=[16,23.5,51.5,101],RR2=RV.map((r,j)=>{for(let sd=1;;sd++){const g=rng(sd*7+j),q=[],have=new Set();let five=0;while(have.size<6&&q.length<300){const u=g(),v=u<r?5:Math.floor((u-r)/(1-r)*5);q.push(v);have.add(v);if(!five&&[0,1,2,3,4].every(i=>have.has(i)))five=q.length}if(q[q.length-1]==5&&have.size==6&&Math.abs(q.length-RN[j])<=RN[j]*.08&&five>=9&&five<=14&&five<q.length-2)return{q,five}}});
D.rareRun=dm('其他五款早就到了，在等誰？',{v:'0 0 330 150',s:{t:0,r:1},ch:[['r',['10%','5%','2%','1%']]],ed:s=>{s.t=0},play:['t',0,1,.14],d:s=>{const{q,five}=RR2[s.r],N=q.length,n=Math.round(Math.min(1,s.t)*N),have=new Set(q.slice(0,n)),w=300/N,a=Math.min(n,five);let h=row6(6,i=>have.has(i))+rc(15,90,300,26,'#eef1f5','m',.8);if(a)h+=rc(15,90,a*w,26,'#8fb0f5','b',1);if(n>five)h+=rc(15+five*w,90,(n-five)*w,26,'#f3b0a8','r',1);return h+tx([15,130],'藍：還在收其他五款',10,'b','start')+tx([315,130],'紅：只缺虹',10,'r','end')+tx([165,145],`已開 ${n} 包`,11)},
 i:s=>{const{q,five}=RR2[s.r],n=Math.round(Math.min(1,s.t)*q.length);return[['虹的機率',['10%','5%','2%','1%'][s.r]],['收齊其他五款',n>=five?five+' 包':'尚未'],['只等虹花了',n>five?(n-five)+' 包':'0 包']]},note:'一次示例。看紅色那一段：虹的機率愈小，紅色愈長，整套幾乎只在等它。'});
/* 排容：重複數到的要扣回來 */
const TK=Array.from({length:81},(_,m)=>[0,1,2,3].map(i=>Math.floor(m/3**i)%3));
D.incl=dm('三款開 4 包：扣缺款，為什麼要加回？',{v:'0 0 330 196',s:{t:0},play:['t',0,4.5,.7],d:s=>{const k=Math.min(4,Math.floor(s.t));let h='';TK.forEach((q,i)=>{const miss=[0,1,2].filter(v=>!q.includes(v)),c=k>=4?Math.min(1,miss.length):miss.filter(v=>v<k).length,x=90+(i%9)*19,y=14+Math.floor(i/9)*17;h+=cr([x,y],7,c==0?'#dfe8fb':c==1?'#f7c98a':'#e4877c',c?'n':'b',1)+(c?tx([x,y],String(c),9,'k'):'')});
  return h+tx([165,174],['81 種開法，藍色先當作「集滿」','缺晴的 16 種，各記 1 次','再記缺雨的 16 種','再記缺雲的 16 種：紅色被記了 2 次','紅色扣回 1 次，剛好每種只算一次'][k],11,'k')+tx([165,189],k>=4?'81－(48－3)＝36 種集滿':k>=1?`記號總和 ${16*Math.min(3,k)}`:'',11,'r')},
 note:'看紅色的圓：只有一款的開法同時缺兩款，在兩群裡各數一次，所以要扣回來。'});

/* 照片疊圖：第一次擲出 6 的機率 */
D.phDice=pho('ph-5-10-ludo','第幾次才擲出第一個 6？',{o:(t,s)=>{if(t<=0)return'';let h=ln([24,166],[500,166],'k',5);
  for(let k=1;k<=10;k++){const f=Math.max(0,Math.min(1,t*12-k+1)),p=(5/6)**(k-1)/6,H=p*720*f,x=34+(k-1)*46;
    if(f>0){h+=rc(x,166-H,38,H,k==1?'#f7b267':'#8fb0f5','b',3)+ht([x+19,160],String(k),30)}
    if(f>=1&&(k==1||k==3))h+=ht([x+19,156-H],Math.round(p*100)+'%',32,'r')}
  if(t>.9)h+=ht([330,35],'每一根是前一根的 5／6',34,'b');
  h+=ht([450,540],'每擲一次，出現 6 的機率 1／6',40,'r');return h},note:'橫排數字是第幾次才第一次擲出 6，長條是機率。要輪到第 k 次，前面得先失敗 k－1 次，所以一根比一根矮。'});

});
