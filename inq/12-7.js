U('12-7',(D,F,H)=>{
/* 12-7 圖表怎麼騙人 */
const WARN=(x,y,a='end')=>tx([x,y],'刻意誤導的示範',9,'r',a);
const OK=(x,y,a='end')=>tx([x,y],'誠實版',9,'g',a);
const num=v=>String(+(+v).toFixed(2));
const ez=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
/* 長條圖：box=[x,y,w,h] 是繪圖區 */
const bars=(box,vals,labs,lo,hi,o={})=>{const[x,y,w,h]=box,n=vals.length,sw=w/n,bw=sw*(o.bw||.55),Y=v=>y+h-(v-lo)/(hi-lo)*h;let s='';
 (o.ticks||[lo,(lo+hi)/2,hi]).forEach(t=>{s+=ln([x,Y(t)],[x+w,Y(t)],'l',.7)+tx([x-4,Y(t)],num(t),8,'m','end')});
 vals.forEach((v,i)=>{const hh=Math.max(0,(v-lo)/(hi-lo)*h),bx=x+sw*i+(sw-bw)/2;s+=rc(bx,y+h-hh,bw,hh,(o.col&&o.col[i])||'b','n')+tx([bx+bw/2,y+h+10],labs[i],9);if(o.val!==0)s+=tx([bx+bw/2,y+h-hh-7],num(v),9)});
 return s+ln([x,y],[x,y+h],'k',1.1)+ln([x,y+h],[x+w,y+h],'k',1.1)};
/* 折線 */
const lineG=(box,vals,labs,lo,hi,o={})=>{const[x,y,w,h]=box,n=vals.length,X=i=>o.X?o.X(i):x+w*(i+.5)/n,Y=v=>y+h-(v-lo)/(hi-lo)*h;let s='';
 (o.ticks||[lo,(lo+hi)/2,hi]).forEach(t=>{s+=ln([x,Y(t)],[x+w,Y(t)],'l',.7)+tx([x-4,Y(t)],num(t),8,'m','end')});
 const P=vals.map((v,i)=>[X(i),Y(v)]);s+=pt(P,o.c||'b',2);P.forEach((p,i)=>{s+=cr(p,2.6,o.c||'b');if(o.val)s+=tx([p[0],p[1]-9],num(vals[i]),8);if(labs)s+=tx([X(i),y+h+10],labs[i],8,'m')});
 return s+ln([x,y],[x,y+h],'k',1.1)+ln([x,y+h],[x+w,y+h],'k',1.1)};

/* 開場與縱軸起點 */
const twin=(c,w=330)=>bars([40,30,250,120],[95,100],['甲機','乙機'],c,101,{ticks:[c,Math.round((c+100)/2),100],col:['b','o']});
F.open=()=>svg('0 0 330 176',twin(90)+WARN(322,12)+tx([40,12],'每小時做的零件數（件）',9,'k','start'),'縱軸從 90 開始的長條圖，乙看起來是甲的兩倍高');
H.open=F.open;
const openD=t=>{const q=ez(t),lo=lerp(90,0,q);return bars([40,30,250,120],[95,100],['甲機','乙機'],lo,101,{ticks:t>=1?[0,50,100]:[Math.round(lo),Math.round((lo+100)/2),100],col:['b','o'],val:t>=1?1:0})+tx([40,12],'每小時做的零件數（件）',9,'k','start')+(t>=1?OK(322,12):WARN(322,12))};
D.askOpen=ask('乙比甲多多少',{q:'乙的長條是甲的兩倍高。實際上乙比甲多百分之幾？',o:['約 $5\\%$','約 $50\\%$','約 $100\\%$'],a:0,ms:3200,v:'0 0 330 176',d:t=>openD(t),r:'看縱軸往下延伸到 $0$：兩根下面藏著一樣長的一大段。甲 $95$、乙 $100$，只多約 $5\\%$。'});
const cutD=s=>{const c=Math.round(Math.min(94,s.c)),Y=v=>160-v*1.2;let h=tx([80,10],'從 0 畫到滿',10)+tx([250,10],'切掉下面以後',10);[[95,'b','甲'],[100,'o','乙']].forEach(([v,col,n],i)=>{const x=36+i*56;h+=rc(x,Y(v),34,v*1.2,col,'n')+rc(x,Y(c),34,c*1.2,'#c9d1da','n')+tx([x+17,Y(v)-8],v,9)+tx([x+17,171],n,10);const H=(v-c)/(101-c)*130,x2=206+i*56;h+=rc(x2,160-H,34,H,col,'n')+tx([x2+17,160-H-8],num(Math.round((v-c)*10)/10),10,col)+tx([x2+17,171],n,10)});h+=ln([22,Y(c)],[140,Y(c)],'r',1.6,DS)+tx([14,Y(c)],num(Math.round(c)),9,'r')+ln([28,160],[134,160],'k',1.2)+ln([198,160],[304,160],'k',1.2)+arw([150,95],[190,95],'m',1.6)+tx([170,183],'畫出來的高度比 '+fx((100-c)/(95-c),2)+' 倍',11,'r');return h};
D.cut=dm('把下面那段切掉',{v:'0 0 330 192',s:{c:0},loop:['c',0,125,18],sl:[['c','縱軸起點',0,94,1,v=>Math.round(Math.min(94,v))]],
 d:s=>cutD(s),i:s=>{const c=Math.min(94,s.c);return[['兩根各剩',`$${Math.round(95-c)}$ 與 $${Math.round(100-c)}$`],['兩根一直差',"$5$"]]},note:'灰色是被切掉的部分。兩根切掉一樣多，剩下的愈短，相差的 5 就顯得愈大。'});
F.cut0=['(1) 起點 0（誠實版）',()=>svg('0 0 200 170',bars([30,26,160,112],[95,100],['甲機','乙機'],0,110,{ticks:[0,50,100],col:['b','o']})+OK(196,10),'縱軸從 0 開始')];
F.cut90=['(2) 起點 90（誤導示範）',()=>svg('0 0 200 170',bars([30,26,160,112],[95,100],['甲機','乙機'],90,101,{ticks:[90,95,100],col:['b','o']})+WARN(196,10),'縱軸從 90 開始')];

/* 折線圖的範圍 */
const TM=[22,23,22,24,25,24,23],DAY=['一','二','三','四','五','六','日'];
const tempD=(lo,hi,box=[36,22,280,120])=>lineG(box,TM,DAY,lo,hi,{val:1,ticks:[lo,(lo+hi)/2,hi]});
D.range=dm('縱軸範圍慢慢縮窄',{v:'0 0 330 166',s:{t:0},loop:['t',0,1.6,.22],sl:[['t','範圍縮窄的程度',0,1,.05,v=>Math.round(Math.min(1,v)*100)+'%']],
 d:s=>{const u=ez(s.t),lo=Math.round(21.9*u*10)/10,hi=Math.round((30-4.9*u)*10)/10;return tx([36,9],'教室早上室溫（°C），示例數據',9,'k','start')+tempD(lo,hi)},
 i:s=>{const u=ez(s.t),g=30-26.8*u;return[['縱軸',`${fx(21.9*u,1)} 到 ${fx(30-4.9*u,1)} 度`],['3 度占圖高',Math.round(3/g*100)+'%']]},note:'資料一個都沒改。看最高點和最低點的距離怎麼被拉開。'});
F.temp0=['(1) 從 0 開始',()=>svg('0 0 200 160',lineG([28,14,166,118],TM,DAY,0,30,{ticks:[0,15,30]}),'室溫折線圖，縱軸 0 到 30')];
F.temp20=['(2) 從 20 開始',()=>svg('0 0 200 160',lineG([28,14,166,118],TM,DAY,20,26,{ticks:[20,23,26]}),'室溫折線圖，縱軸 20 到 26')];

/* 圓的放大 */
const circ=(k,lab=true)=>{const r=30,o=[60,100],p=[215,100];return cr(o,r,'f','b',1.5)+cr(p,r*k,'#f4c9a0','o',1.5)+ln(o,[o[0]+r,o[1]],'k',1)+ln(p,[p[0]+r*k,p[1]],'k',1)+tx([o[0],182],'半徑 1',10)+tx([p[0],182],'半徑 '+num(k),10)+(lab?tx([o[0],196],'面積 1 份',10,'b')+tx([p[0],196],'面積 '+num(k*k)+' 份',10,'o'):'')};
H.circ=()=>svg('0 0 330 206',circ(2,false),'半徑 1 和半徑 2 的兩個圓');
const stretch=(k,t)=>{const r=30,x=50,y=180,sx=lerp(1,k,ez(t/.4)),sy=lerp(1,k,ez((t-.5)/.4));let h='';for(let i=0;i<Math.floor(sx+1e-6);i++)for(let j=0;j<Math.floor(sy+1e-6);j++)h+=rc(x+i*r*2,y-(j+1)*r*2,r*2,r*2,'n','m',.8,DS);h+=`<ellipse cx="${X6(x+r*sx)}" cy="${X6(y-r*sy)}" rx="${X6(r*sx)}" ry="${X6(r*sy)}" fill="#f4c9a0" fill-opacity=".85" stroke="#b86a00" stroke-width="1.5"/>`+rc(x,y-r*2,r*2,r*2,'n','b',1.2)+cr([x+r,y-r],r,'n','b',1.2,DS);return h+tx([264,60],'寬 ×'+fx(sx,1),12,'b')+tx([264,84],'高 ×'+fx(sy,1),12,'b')+tx([264,116],'面積 ×'+fx(sx*sy,1),14,'o')+tx([165,10],t<.5?'第一步：只拉寬':'第二步：再拉高',10,'m')};
D.stretch=dm('先拉寬，再拉高',{v:'0 0 330 190',s:{k:2,t:0},loop:['t',0,1.3,.22],sl:[['k','放大倍數',1.5,3,.5,v=>fx(v,1)]],d:s=>stretch(s.k,s.t),note:'藍色虛線圓是原來的大小。拉寬一次乘 k，拉高一次再乘 k。'});
D.askArea=ask('半徑兩倍，面積幾倍',{q:'圓的半徑放大成 $2$ 倍，面積是幾倍？',o:['$2$ 倍','$4$ 倍','$8$ 倍'],a:1,ms:3600,v:'0 0 330 204',d:t=>t>0?stretch(2,t):cr([80,150],30,'#f4c9a0','o',1.5)+cr([220,120],60,'#f4c9a0','o',1.5)+tx([80,194],'半徑 1',10)+tx([220,194],'半徑 2',10),r:'拉寬讓面積變 $2$ 倍，拉高再變 $2$ 倍，合起來 $2\\times2=4$ 倍。'});
const unit=(x,y,n,s=14)=>{let h='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)h+=rc(x+i*s,y+j*s,s,s,'f','b',1);return h};
F.sq=()=>svg('0 0 330 110',unit(50,56,1,28)+unit(190,28,2,28)+tx([64,98],'邊長 1，1 格',10)+tx([218,98],'邊長 2，4 格',10),'邊長加倍的正方形面積變四倍');

/* 立方體 */
const box3=(x,y,a,col='b',f=['f','#eef3fd','#c5d3f5'])=>{const d=a*.4;return pg([[x,y],[x+a,y],[x+a,y-a],[x,y-a]],f[0],col,1.4)+pg([[x,y-a],[x+d,y-a-d],[x+a+d,y-a-d],[x+a,y-a]],f[1],col,1.4)+pg([[x+a,y],[x+a+d,y-d],[x+a+d,y-a-d],[x+a,y-a]],f[2],col,1.4)};
const cubes=k=>box3(40,150,40)+box3(170,150,40*k,'o')+tx([60,168],'邊長 1',10)+tx([170+20*k,168],'邊長 '+num(k),10);
F.cube=()=>svg('0 0 330 180',cubes(2),'邊長 1 和邊長 2 的立方體');H.cube=F.cube;
D.grow3=dm('一塊一塊堆出大箱子',{v:'0 0 330 180',s:{m:0,t:0},loop:['t',0,1.35,.2],ch:[['m',['邊長 2 倍','邊長 3 倍']]],d:s=>{const k=s.m+2,a=k==2?44:32,d=a*.4,n=Math.max(1,Math.min(k**3,Math.floor(1+s.t*(k**3-1))));let h=box3(30,160,a)+tx([30+a/2,172],'原來 1 塊',9,'b');const L=[];for(let i=0;i<n;i++){const x=i%k,z=Math.floor(i/k)%k,y=Math.floor(i/(k*k));L.push([x,y,z])}L.sort((p,q)=>p[1]-q[1]||q[2]-p[2]||p[0]-q[0]);L.forEach(([x,y,z])=>{h+=box3(150+x*a+z*d,160-y*a-z*d,a,'o',['#fbe3c2','#fdf0dc','#f4c9a0'])});const stage=n<=k?'先排一列':n<=k*k?'排滿一層':'往上疊';return h+tx([250,12],stage+'：'+n+' 塊',12,'o')},i:s=>{const k=s.m+2;return[['一列',k+' 塊'],['一層',k*k+' 塊'],['整個箱子',k**3+' 塊']]},note:'長、寬、高各多乘一次 k，所以總數是 k×k×k。'});
/* 反推半徑 */
D.askFair=ask('要表示 2 倍，半徑乘多少',{q:'想讓圓的面積變成 $2$ 倍，半徑要乘多少？',o:['$2$','約 $1.41$','約 $1.26$'],a:1,ms:3400,v:'0 0 330 180',d:t=>{const k=1+ez(t),c=[110,85],r=36;let h=cr(c,r*k,'#f4c9a0','o',1.5)+cr(c,r,'f','b',1.5)+tx(c,'原來',10,'b');if(k>=1.414)h+=cr(c,r*Math.SQRT2,'n','g',2.4);const A=k*k;h+=tx([265,14],'面積',10)+rc(248,160-A*32,34,A*32,A<2.02?'g':'o','n')+ln([238,96],[292,96],'g',1.4,DS)+tx([296,96],'2 倍',9,'g','start')+tx([265,170],fx(A,1)+' 倍',11);if(t>0)h+=tx([c[0],170],'半徑 ×'+fx(k,2),11,'o');return h},r:'綠色圓的面積剛好 $2$ 倍，半徑只乘 $\\sqrt2\\approx1.41$。半徑乘到 $2$，面積已經是 $4$ 倍。'});
F.fair=()=>svg('0 0 330 130',cr([60,66],30,'f','b',1.5)+cr([160,66],30*Math.SQRT2,'f','g',1.5)+cr([268,66],60,'#f4c9a0','o',1.5)+tx([60,66],'原來',10)+tx([160,66],'半徑 ×1.41',10)+tx([268,66],'半徑 ×2',10)+tx([160,122],'面積 2 倍',9,'g')+tx([60,108],'面積 1 倍',9,'b')+WARN(268,120,'middle'),'半徑乘根號二才是兩倍面積');

/* 立體圓餅 */
const PIE=['b','o','g','p'],arcPts=(cx,cy,R,k,a,b)=>Array.from({length:31},(_,i)=>{const t=(a+(b-a)*i/30)*RD;return[cx+R*Math.cos(t),cy+R*k*Math.sin(t)]});
const share=(rot,k,h)=>{const R=100;return[0,1,2,3].map(i=>{const a=rot-45+90*i;let side=0;for(let j=0;j<900;j++){const t=(a+(j+.5)*.1)*RD;if(Math.sin(t)>0)side+=h*R*Math.sin(t)*.1*RD}return R*R*k*Math.PI/4+side})};
const pct=(rot,k,h)=>{const v=share(rot,k,h),T=sumA(v);return v.map(x=>x/T*100)};
const pie=(rot,k,h,cx=165,cy=80,R=100,lab=true)=>{let top='',side='',tl='';for(let i=0;i<4;i++){const a=rot-45+90*i,A=arcPts(cx,cy,R,k,a,a+90);
  /* 只畫前半圈的側面 */
  for(let j=0;j<90;j+=2){const t1=a+j,t2=a+j+2,m=(t1+t2)/2*RD;if(Math.sin(m)>0){const p=[cx+R*Math.cos(t1*RD),cy+R*k*Math.sin(t1*RD)],q=[cx+R*Math.cos(t2*RD),cy+R*k*Math.sin(t2*RD)];side+=pg([p,q,[q[0],q[1]+h],[p[0],p[1]+h]],PIE[i],PIE[i],.5,'fill-opacity=".85"')}}
  top+=pg([[cx,cy],...A],PIE[i],'k',1,'fill-opacity=".55"');const m=(a+45)*RD;if(lab)tl+=tx([cx+R*.6*Math.cos(m),cy+R*k*.6*Math.sin(m)],'甲乙丙丁'[i],11)}
 return side+top+tl};
D.pie=dm('讓圓餅轉起來',{v:'0 0 330 190',s:{rot:90,tilt:50,h:30},loop:['rot',0,360,40],sl:[['rot','甲轉到哪裡',0,360,5,v=>Math.round(v)+'°'],['tilt','壓扁後的寬高比',30,100,5,v=>v+'%'],['h','厚度',0,40,5]],
 d:s=>pie(s.rot,s.tilt/100,s.h,165,s.tilt>70?108:80,s.tilt>70?70:100),
 i:s=>{const p=pct(s.rot,s.tilt/100,s.h);return[['實際每一塊','都是 25%'],['甲看得到的面積','約 '+p[0].toFixed(0)+'%']]},note:'盯著甲：轉到前面變大，轉到後面變小。厚度拉到 0 再看一次。'});
D.askPie=ask('甲占多少',{q:'猜猜看，「甲」這一塊實際占多少？',o:['四成','三成','兩成五'],a:2,ms:3200,v:'0 0 330 190',d:t=>{const q=ez(t),k=lerp(.5,1,q),R=lerp(100,80,q);let h=pie(90,k,30*(1-q),165,lerp(80,95,q),R);if(t>=1)h+=tx([165,184],'四塊都是 25%',12,'r');return h},r:'厚度收掉、轉正之後，四塊一樣大。甲原本多了一片看得到的側面。'});
F.pie=()=>svg('0 0 330 180',pie(90,.5,30)+WARN(322,12),'四塊都是百分之二十五的立體圓餅圖，前面那塊看起來最大');
F.flat=()=>svg('0 0 330 180',pie(90,1,0,165,90,78)+OK(322,12),'平面圓餅圖，四塊一樣大');
H.pie=F.pie;

/* 時間軸 */
const YR=[2000,2001,2002,2012,2022],YV=[10,12,14,34,54];
const timeD=(m,box=[34,26,282,118])=>{const[x,,w]=box,u=ez(m);const X=i=>lerp(x+w*(i+.5)/5,x+14+(w-28)*(YR[i]-2000)/22,u);
 let s=lineG(box,YV,null,0,60,{val:1,X,ticks:[0,20,40,60]});YR.forEach((y,i)=>{const dy=u>.5&&i<3?11+i*10:11;s+=ln([X(i),box[1]+box[3]],[X(i),box[1]+box[3]+3],'k',1)+tx([X(i),box[1]+box[3]+dy],String(y),8,'m')});return s};
D.time=dm('讓點滑到正確的年份',{v:'0 0 330 186',s:{t:0},play:['t',0,1,.4],
 d:s=>timeD(s.t)+tx([34,10],'社團累積作品數（件），示例數據',9,'k','start')+(s.t>=1?OK(322,10):s.t<=0?WARN(322,10):''),
 i:s=>s.t>=1?'每年都增加 $2$ 件，五個點在同一條直線上。':'後面兩段看起來突然變陡。按「播放」把橫軸換成照年份排。'});
F.time0=['(1) 等距排（誤導示範）',()=>svg('0 0 200 180',timeD(0,[24,14,172,118]),'時間間隔不等卻等距排列')];
F.time1=['(2) 照年份排（誠實版）',()=>svg('0 0 200 180',timeD(1,[24,14,172,118]),'橫軸照年份比例排列')];

/* 挑起點 */
const VW=[60,70,80,90,75,60,50,40,45,55,65,58];
const viewD=(a,b,box=[34,26,282,120],mask=true)=>{const[x,y,w,h]=box,sw=w/12,X=i=>x+sw*(i+.5);let s=mask?rc(x+sw*a,y,sw*(b-a+1),h,'#fdf1c7','n'):'';return s+lineG(box,VW,VW.map((_,i)=>String(i+1)),0,100,{X,ticks:[0,50,100],val:1})};
const chg=(a,b)=>(VW[b]-VW[a])/VW[a]*100;
const winA=s=>Math.min(12-s.n,Math.floor(s.a));
D.win=dm('只開一扇窗看資料',{v:'0 0 330 186',s:{a:0,n:4},loop:['a',0,10,1],sl:[['a','從幾月開始看',0,10,1,v=>Math.floor(v)+1+' 月'],['n','看幾個月',2,6,1]],
 d:s=>{const a=winA(s),b=a+s.n-1,c=chg(a,b);return tx([34,9],'網頁每月瀏覽次數（百次），示例數據',9,'k','start')+viewD(a,b)+tx([175,176],`標題：「${c>5?'暴增 '+Math.round(c)+'%':c<-5?'重挫 '+Math.round(-c)+'%':'大致持平'}」`,13,c>5?'r':c<-5?'g':'k')},
 i:s=>[['看到的月份',`${winA(s)+1} 月到 ${winA(s)+s.n} 月`],['整年頭尾','60 到 58']],note:'黃色的窗往右移，資料沒變，標題一直改口。'});
const trend=t=>{const q=ez(t),x=30,w=288,y=18,hh=130,lo=lerp(30,0,q),hi=lerp(70,100,q),X=i=>lerp(x+w*(i-7+.5)/4,x+w*(i+.5)/12,q),Y=v=>y+hh-(v-lo)/(hi-lo)*hh;let h='';for(const v of t>=1?[0,50,100]:t<=0?[30,50,70]:[])h+=ln([x,Y(v)],[x+w,Y(v)],'l',.7)+tx([x-4,Y(v)],v,8,'m','end');const ids=VW.map((_,i)=>i).filter(i=>i>=7&&i<=10||t>.75);h+=pt(ids.map(i=>[X(i),Y(VW[i])]),'r',2.2);ids.forEach(i=>{h+=cr([X(i),Y(VW[i])],2.8,'r')+tx([X(i),Y(VW[i])-9],VW[i],8)+tx([X(i),y+hh+10],(i+1)+'月',8,'m')});return h+ln([x,y],[x,y+hh],'k',1.1)+ln([x,y+hh],[x+w,y+hh],'k',1.1)+(t>=1?OK(322,10):WARN(322,10))};
D.askTrend=ask('整年看起來呢',{q:'這張圖一路上升。把整年的資料放出來，頭尾相比會是什麼樣子？',o:['一路大漲','頭尾差不多','一路下跌'],a:1,ms:3000,v:'0 0 330 166',d:t=>trend(t),r:'$1$ 月 $60$，$12$ 月 $58$，頭尾幾乎持平。只放 $8$ 到 $11$ 月，剛好是最會漲的一段。'});
F.cherry=['(1) 只放 8 到 11 月',()=>svg('0 0 200 160',lineG([26,22,170,112],VW.slice(7,11),['8','9','10','11'],30,70,{ticks:[30,50,70],c:'r'})+WARN(196,10),'只挑八到十一月，看起來一路上升')];
F.whole=['(2) 整年',()=>svg('0 0 200 160',lineG([26,22,170,112],VW,VW.map((_,i)=>String(i+1)),0,100,{ticks:[0,50,100]})+OK(196,10),'整年資料有升有降')];
H.year=()=>svg('0 0 330 172',viewD(0,0,[34,16,282,130],false),'網頁十二個月的瀏覽次數折線圖');

/* 累積圖 */
const SA=[100,90,75,60,50,40],CU=SA.map((_,i)=>sumA(SA.slice(0,i+1))),MO=['1','2','3','4','5','6'];
const cumD=m=>m?bars([40,30,270,112],CU,MO,0,450,{ticks:[0,150,300,450],col:['g','g','g','g','g','g']}):bars([40,30,270,112],SA,MO,0,120,{ticks:[0,60,120]});
D.cum=dm('每月的量一塊一塊疊上去',{v:'0 0 330 176',s:{t:0},loop:['t',0,8,.9],d:s=>{const Y=v=>155-v*.28,c=['b','o','g','p','r','t'];let h=tx([80,10],'每月賣出',10)+tx([246,10],'累積賣出',10);SA.forEach((v,i)=>{const x=14+i*23,x2=174+i*25,q=ez(s.t-i),before=i?CU[i-1]:0;h+=rc(x,Y(v),18,v*.28,c[i],'n')+tx([x+9,Y(v)-7],v,8)+tx([x+9,165],i+1,8,'m')+tx([x2+10,165],i+1,8,'m');if(q>0){const bx=lerp(x,x2,q),by=lerp(Y(v),Y(CU[i]),q);h+=(i?rc(x2,Y(before*q),20,before*q*.28,'#c9d1da','n'):'')+rc(bx,by,lerp(18,20,q),v*.28,c[i],'n');if(q>=1)h+=tx([x2+10,Y(CU[i])-7],CU[i],8)}});return h+ln([10,155],[154,155],'k',1.1)+ln([170,155],[326,155],'k',1.1)},i:s=>{const i=Math.max(0,Math.min(5,Math.ceil(s.t)-1));return[['第幾個月',(i+1)+' 月'],['新疊上去',SA[i]],['目前總數',CU[i]]]},note:'灰色是前面已經賣掉的，彩色是這個月新加的。新加的再少也是往上疊。示例數據。'});
F.cum0=['(1) 每月賣出',()=>svg('0 0 200 160',bars([30,22,166,112],SA,MO,0,120,{ticks:[0,60,120]}),'每月銷量逐月下降')];
F.cum1=['(2) 累積賣出',()=>svg('0 0 200 160',bars([30,22,166,112],CU,MO,0,450,{ticks:[0,150,300,450],col:['g','g','g','g','g','g']}),'累積銷量逐月上升')];
H.month=()=>svg('0 0 330 160',cumD(0),'每月銷量長條圖');
/* 雙縱軸 */
const ICE=[20,25,32,40,46,52],LIB=[410,418,425,431,440,447];
const dual=(lo,hi,box=[34,28,260,116])=>{const[x,y,w,h]=box,X=i=>x+w*(i+.5)/6;let s=lineG(box,ICE,MO,0,60,{X,ticks:[0,20,40,60]});const P=LIB.map((v,i)=>[X(i),y+h-(v-lo)/(hi-lo)*h]);s+=pt(P,'o',2,'stroke-dasharray="5 3"');P.forEach(p=>s+=rc(p[0]-2.6,p[1]-2.6,5.2,5.2,'o','n'));
 [lo,(lo+hi)/2,hi].forEach(t=>s+=tx([x+w+4,y+h-(t-lo)/(hi-lo)*h],num(t),8,'o','start'));return s+ln([x+w,y],[x+w,y+h],'o',1.1)+tx([x,12],'● 冰飲（杯，左軸）',9,'b','start')+tx([x+w+10,12],'■ 借書（冊，右軸）',9,'o','end')};
D.dual=dm('右軸一動，兩條線跟著走',{v:'0 0 330 166',s:{lo:0,hi:450},loop:['lo',0,560,70],sl:[['lo','右軸最小值',0,400,10,v=>Math.round(Math.min(400,v))],['hi','右軸最大值',450,900,50]],
 d:s=>dual(Math.min(400,s.lo),s.hi),i:s=>[['冰飲 6 個月','增加 160%'],['借書 6 個月','增加約 9%']],note:'借書的數字沒變，只有右軸在改。看橘線怎麼從平平的變成緊貼藍線。示例數據。'});
F.dual=dfig(D.dual,{lo:400});
F.dualFair=()=>svg('0 0 330 166',bars([40,26,270,112],[100,125,160,200,230,260],MO,0,300,{ticks:[0,100,200,300],val:0,bw:.3}).replace(/<rect/g,'<rect transform="translate(-7,0)"')+bars([40,26,270,112],LIB.map(v=>v/410*100),MO,0,300,{ticks:[],val:0,bw:.3,col:['o','o','o','o','o','o']}).replace(/<rect/g,'<rect transform="translate(7,0)"').replace(/<text[^>]*>[1-6]<\/text>/g,'')+tx([40,10],'以 1 月為 100：藍是冰飲，橘是借書',9,'k','start')+OK(322,10),'兩組資料都以一月為一百，冰飲增加很多，借書幾乎持平');
H.dual=F.dual;

/* 百分率與百分點 */
F.pp=()=>svg('0 0 330 150',bars([44,24,260,100],[5,10],['原來','現在'],0,12,{ticks:[0,5,10],col:['b','o']})+tx([44,10],'社團參加率（%），示例數據',9,'k','start'),'參加率從百分之五升到百分之十');
const ppD=(a,b,t,lab=t>=1)=>{const n=Math.round(a+(b-a)*ez(t)),r=(b-a)/a*100;let h=tx([80,10],'100 位學生',10);for(let i=0;i<100;i++){const x=17+(i%10)*14,y=28+Math.floor(i/10)*14;h+=cr([x,y],5,i<Math.min(a,n)?'b':i<n?'o':i<a?'n':'#dde3ea',i>=n&&i<a?'r':'n',1.4)}h+=tx([240,34],`原來 ${a} 人`,11,'b')+tx([240,54],`現在 ${n} 人`,11,'o');if(lab)h+=tx([240,88],`百分點：${b>=a?'多':'少'} ${Math.abs(b-a)}`,12)+tx([240,106],'（和 100 人比）',9,'m')+tx([240,134],`相對：${b>=a?'多':'少'} ${Math.round(Math.abs(r))}%`,12,'r')+tx([240,152],`（和原來 ${a} 人比）`,9,'m');return h};
D.dots100=dm('一百個人裡換顏色',{v:'0 0 330 172',s:{a:5,b:10,t:0},loop:['t',0,2.2,.4],sl:[['a','原來',1,60,1,v=>v+'%'],['b','現在',1,90,1,v=>v+'%']],d:s=>ppD(s.a,s.b,s.t),note:'同樣多出幾個點，和 100 人比是百分點，和原來的人數比是相對變化。'});
D.askPP=ask('哪個說法對',{q:'參加率由 $5\\%$ 到 $10\\%$。「增加 $5$ 個百分點」和「增加一倍」，哪個對？',o:['只有前者','只有後者','兩個都對'],a:2,ms:2600,v:'0 0 330 172',d:t=>ppD(5,10,t>0?t:1,t>=1),r:'多了 $5$ 個人。和全體 $100$ 人比是 $5$ 個百分點，和原來 $5$ 人比是增加 $100\\%$。'});

/* 基期 */
const baseD=(r,t)=>{const u=ez(t),d=ez(t-1.2),Y=v=>160-v*.68,top=100+r*u;const cut=(100+r)*r/100;let h=rc(30,Y(100),50,68,'b','n')+tx([55,Y(100)-8],100,10)+tx([55,172],'原來',10);h+=rc(140,Y(100),50,68,'b','n')+rc(140,Y(top),50,(top-100)*.68,'o','n')+tx([165,172],'先加 '+r+'%',10)+tx([165,Y(top)-8],num(Math.round(top)),10);if(u>=1&&r)h+=tx([134,Y(100+r/2)],'+'+r,10,'o','end');if(t>1.2){const left=100+r-cut*d;h+=rc(250,Y(left),50,left*.68,'g','n')+rc(250+d*8,Y(100+r)+d*6,50,cut*.68,'n','r',1.6,DS)+tx([275,Y(100+r)-8+d*6],'−'+num(Math.round(cut)),10,'r')+tx([275,Y(left)+12],num(Math.round(left)),11,'#ffffff')+tx([275,172],'再減 '+r+'%',10)}return h+ln([20,Y(100)],[316,Y(100)],'m',1,DS)+ln([20,160],[316,160],'k',1.1)};
D.base=dm('加的和減的一樣多嗎',{v:'0 0 330 182',s:{r:50,t:0},loop:['t',0,3,.6],sl:[['r','百分比',0,90,5,v=>v+'%']],d:s=>baseD(s.r,s.t),i:s=>[['加上的量',s.r],['減掉的量',num(Math.round((100+s.r)*s.r/100))]],note:'減的時候是拿變大後的長條來切，所以切掉的比加上的多。'});

/* 平均數與中位數 */
const DOT=[2,3,3,4,4,5,5,6];
const dots=b=>{const X=v=>20+v*6.6,all=[...DOT,b],mean=sumA(all)/9,med=[...all].sort((p,q)=>p-q)[4],cnt={};let s=ln([14,92],[316,92],'k',3);for(const t of[0,10,20,30,40])s+=ln([X(t),93],[X(t),98],'k',1)+tx([X(t),106],t,8,'m');all.forEach((v,i)=>{const w=Math.round(v);cnt[w]=(cnt[w]||0)+1;s+=cr([X(v),95-10*cnt[w]+2],4.4,i==8?'o':'b')});return s+pg([[X(mean),93],[X(mean)-9,116],[X(mean)+9,116]],'r','n')+tx([X(mean),127],'支點＝平均 '+fx(mean,1),10,'r')+ln([X(med),40],[X(med),92],'g',1.6,DS)+tx([X(med),32],'中位數 '+med,10,'g')};
D.mean=dm('翹翹板：支點要放在哪裡',{v:'0 0 330 136',s:{b:6},loop:['b',6,52,9],sl:[['b','第 9 人的張數',6,45,1,v=>Math.round(Math.min(45,v))+' 張']],d:s=>dots(Math.round(Math.min(45,s.b))),i:s=>{const b=Math.round(Math.min(45,s.b));return[['平均數',fx((32+b)/9,1)+' 張'],['中位數','4 張']]},note:'每個點一樣重。橘點愈往右走，支點要跟著往右挪才不會翻；中間那個人沒有換。示例數據。'});
H.dots=()=>svg('0 0 330 120',(()=>{const X=v=>20+v*6.6,c={};let s=ln([14,100],[316,100],'k',1.2);for(const t of[0,10,20,30,40])s+=ln([X(t),100],[X(t),104],'k',1)+tx([X(t),113],String(t),8,'m');[...DOT,40].forEach(v=>{c[v]=(c[v]||0)+1;s+=cr([X(v),102-9*c[v]],3.6,'k')});return s})(),'九個人的貼紙張數點圖');

F.pairData=()=>svg('0 0 330 160',bars([40,28,270,104],[52,54,55,58],['一月','二月','三月','四月'],0,70,{ticks:[0,35,70]})+tx([40,10],'圖書角借閱本數，示例數據',9,'k','start'),'一到四月借閱本數 52、54、55、58');
H.pair=F.pairData;
H.blankAxis=()=>{let h='';for(const x of[20,180]){h+=ln([x,10],[x,150],'k',1.2)+ln([x,150],[x+140,150],'k',1.2);for(let i=1;i<14;i++)h+=ln([x,150-i*10],[x+140,150-i*10],'l',.6)}return svg('0 0 330 180',h+tx([90,168],'最誇張的圖',11)+tx([250,168],'最誠實的圖',11),'兩組空白坐標')};

/* 照片疊圖：大小兩個量杯的高、口徑 */
D.phCups=pho('ph-12-7-cups','高約幾倍，容量約幾倍？',{o:t=>{if(t<=0)return'';const L=(a,b,k,c)=>hl([a,[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]],c,6),u=Math.min(1,t/.3),v=Math.max(0,Math.min(1,(t-.3)/.3));let h=L([695,404],[784,404],u,'b')+L([740,404],[740,524],u,'b');if(v>0)h+=L([332,82],[565,82],v,'r')+L([448,82],[448,420],v,'r');if(t>.6)h+=ht([448,62],'口寬約 2.6 倍',34,'r')+ht([448,260],'高約 2.8 倍',34,'r')+ht([800,370],'當作 1',32,'b');if(t>=.9)h+=ht([450,558],'長度約 2.7 倍，容量約 2.7³ ≈ 20 倍',36,'o');return h},note:'看紅線和藍線：大杯的寬和高都約是小杯的 2.7 倍，深度也一樣，所以容量約是三次方。假設兩杯形狀相似；照片斜著拍，只是估計。'});

});
