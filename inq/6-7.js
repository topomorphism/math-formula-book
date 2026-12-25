U('6-7',(D,F,H)=>{
/* 像素圖（全部自創） */
const rows=s=>s.trim().split('/').map(r=>r.trim().split(/\s+/).map(Number));
const HS=rows('220 220 220 70 70 220 220 220/220 220 70 70 70 70 220 220/220 70 70 70 70 70 70 220/70 70 70 70 70 70 70 70/220 170 170 170 170 170 170 220/220 170 250 170 170 60 170 220/220 170 170 170 170 60 170 220/120 120 120 120 120 120 120 120');
const CUP=rows('230 230 170 230 170 230 230 230/230 170 230 170 230 230 230 230/90 90 90 90 90 90 230 230/90 200 90 90 90 90 90 90/90 200 90 90 90 90 230 90/90 200 90 90 90 90 90 90/230 90 90 90 90 230 230 230/130 130 130 130 130 130 130 130');
const FLAG=rows('40 40 40 40 40 230/40 90 90 90 230 230/40 90 90 230 230 230/40 230 230 230 230 230/40 230 230 230 230 230/150 150 150 230 230 230');
const SC=(()=>{const M=Array.from({length:12},()=>Array(12).fill(200));for(let i=3;i<9;i++)for(let j=2;j<8;j++)M[i][j]=70;for(let i=10;i<12;i++)for(let j=0;j<12;j++)M[i][j]=120;M[5][4]=230;M[1][9]=40;M[2][5]=50;M[7][10]=60;return M})();
const clip=v=>Math.max(0,Math.min(255,Math.round(v)));
const mp=(M,f)=>M.map((r,i)=>r.map((v,j)=>f(v,i,j)));
const gc=v=>`rgb(${v},${v},${v})`;
/* 畫一張灰階圖：左上角 (x,y)，每格 c */
const gd=(M,x,y,c,o={})=>{let h='';M.forEach((r,i)=>r.forEach((v,j)=>{h+=rc(x+j*c,y+i*c,c,c,o.blank?'#ffffff':gc(v),o.line===0?'n':'#8b97a3',.5);if(o.num)h+=tx([x+j*c+c/2,y+i*c+c/2],String(v),o.fs||c*.4,o.blank||v>=130?'k':'#ffffff').replace('<text ','<text style="stroke:none" ')}));h+=rc(x,y,M[0].length*c,M.length*c,'n','k',1);if(o.sel){const[i,j]=o.sel;h+=rc(x+j*c,y+i*c,c,c,'n','r',2.4)}return h};
/* 直方圖：分成 8 組 */
const hist=(M,x,y,w,h,lab=1)=>{const n=Array(8).fill(0);M.flat().forEach(v=>n[Math.min(7,v>>5)]++);const top=Math.max(...n),bw=w/8;let s=ln([x,y+h],[x+w,y+h],'k',1);n.forEach((k,i)=>{const bh=k/top*(h-12);s+=rc(x+i*bw+1,y+h-bh,bw-2,bh,'#8fb0f5','b',.8);if(k)s+=tx([x+i*bw+bw/2,y+h-bh-6],String(k),7.5,'k')});if(lab)s+=tx([x,y+h+8],'0',8,'m','start')+tx([x+w,y+h+8],'255',8,'m','end')+tx([x+w/2,y+h+8],'暗 → 亮',8,'m');return s};
const at=(p,x,y,c,n)=>{const j=Math.floor((p[0]-x)/c),i=Math.floor((p[1]-y)/c);return i>=0&&i<n&&j>=0&&j<n?[i,j]:null};
const VAL=[0,85,170,255];
/* 1 塗格子 */
D.paint=dm('點格子，改像素',{v:'0 0 330 196',s:{k:0,M:null,sel:[5,5]},init:s=>{s.M??=HS.map(r=>[...r])},ch:[['k',['筆刷 0','85','170','255']]],tap:(s,p)=>{const q=at(p,8,8,22.5,8);if(q){s.M[q[0]][q[1]]=VAL[s.k];s.sel=q}},b:[['全部塗白',s=>{s.M=HS.map(r=>r.map(()=>255))}],['回到小房子',s=>{s.M=HS.map(r=>[...r])}]],d:s=>gd(s.M,8,8,22.5,{num:1,fs:8.5,sel:s.sel})+tx([260,20],'電腦看到的圖',10)+gd(s.M,220,34,10,{line:0}),i:s=>{const[i,j]=s.sel;return[['紅框的位置',`第 ${i+1} 列第 ${j+1} 行`],['紅框的數值',s.M[i][j]]]},note:'點左邊任一格，就塗上目前筆刷的數值；按住拖曳可以連續塗。'});
F.paint=dfig(D.paint,{});
F.house=()=>svg('0 0 330 170',gd(HS,8,10,19,{})+tx([170,86],'→',18)+gd(HS,188,10,17,{num:1,fs:7}),'小房子像素圖和它的數值');
F.houseP=()=>svg('0 0 180 180',gd(HS,10,10,20,{}),'小房子像素圖');
F.levels=()=>{let h='';[0,32,64,96,128,160,192,224,255].forEach((v,i)=>{h+=rc(9+i*35,8,34,30,gc(v),'#8b97a3',.6)+tx([26+i*35,49],String(v),9)});return svg('0 0 330 58',h+'','灰階由 0 到 255')};
const matf=(ans,nm='紅框')=>()=>{let h=gd(CUP,42,30,17,{num:1,fs:7,sel:[2,5]});for(let k=0;k<8;k++)h+=tx([50.5+17*k,22],String(k+1),9,'b')+tx([33,38.5+17*k],String(k+1),9,'b');h+=tx([110,9],'行 j（直的）',9,'b')+tx([16,98],'列 i',9,'b')+(ans?tx([252,70],'紅框在第 3 列第 6 行',9,'r')+tx([252,88],'a₃₆ = 90',12,'r','middle','n'):tx([252,79],nm+'在哪裡？',10,'r'));return svg('0 0 330 172',h,'杯子像素圖的列與行')};
F.mat=matf(1);F.matQ=matf(0);
/* 2 解析度 */
const pic=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let t=0;for(let a=0;a<6;a++)for(let b=0;b<6;b++){const x=(j+(b+.5)/6)/n,y=(i+(a+.5)/6)/n;let v=225;if(Math.hypot(x-.76,y-.22)<.13)v=255;const roof=y>.3&&y<.52&&Math.abs(x-.42)<(y-.3)*1.45;if(roof)v=70;if(y>=.52&&y<.82&&Math.abs(x-.42)<.25)v=165;if(y>=.62&&y<.82&&Math.abs(x-.5)<.07)v=50;if(y>=.82)v=115;t+=v}return Math.round(t/36)}));
const lev=(M,L)=>mp(M,v=>Math.round(Math.round(v/255*(L-1))*255/(L-1)));
const RS=[4,8,16,32],LV=[2,4,16,256];
D.res=dm('格子數與灰階數',{v:'0 0 330 180',s:{r:1,l:3},ch:[['r',['4×4','8×8','16×16','32×32']],['l',['2 階','4 階','16 階','256 階']]],d:s=>{const n=RS[s.r];return gd(lev(pic(n),LV[s.l]),85,10,160/n,{line:n<20?1:0})},i:s=>{const n=RS[s.r],b=Math.log2(LV[s.l]);return[['像素數',`${n}×${n}＝${n*n}`],['每個像素',`${b} 位元`],['不壓縮的大小',`${n*n*b/8} 位元組`]]},note:'8 位元＝1 位元組。'});
F.res=()=>{let h='';[4,8,32].forEach((n,k)=>{h+=gd(pic(n),6+k*110,6,100/n,{line:n<20?1:0})+tx([56+k*110,118],n+'×'+n,10)});return svg('0 0 330 128',h,'同一張圖用三種格子數')};
/* 3 彩色 */
D.rgb=dm('調紅、綠、藍三個數',{v:'0 0 330 160',s:{r:200,g:100,b:50},sl:[['r','紅 R',0,255,1],['g','綠 G',0,255,1],['b','藍 B',0,255,1]],d:s=>{const y=clip(.299*s.r+.587*s.g+.114*s.b);return [['r','紅',`rgb(${s.r},0,0)`],['g','綠',`rgb(0,${s.g},0)`],['b','藍',`rgb(0,0,${s.b})`]].map((q,i)=>rc(10+i*46,30,40,70,q[2],'k',1)+tx([30+i*46,18],q[1],10)+tx([30+i*46,112],String(s[q[0]]),10)).join('')+tx([150,65],'→',15)+rc(166,30,70,70,`rgb(${s.r},${s.g},${s.b})`,'k',1)+tx([201,18],'混合的顏色',10)+rc(248,30,70,70,gc(y),'k',1)+tx([283,18],'換成灰階',10)+tx([283,112],String(y),10)+tx([165,140],'手機畫面是用紅、綠、藍三種光混色',9,'m')},i:s=>`灰階 $=0.299\\times${s.r}+0.587\\times${s.g}+0.114\\times${s.b}\\approx${clip(.299*s.r+.587*s.g+.114*s.b)}$`});
const CR=rows('230 230 40/230 230 40/40 40 40'),CG=rows('40 230 40/230 230 230/40 40 40'),CB=rows('40 40 40/230 40 40/40 40 230');
F.rgb=()=>{let h='';const T=['R 矩陣','G 矩陣','B 矩陣'],C=[CR,CG,CB];C.forEach((M,k)=>{h+=gd(M,4+k*80,18,23,{num:1,fs:8})+tx([38+k*80,9],T[k],9,['r','g','b'][k])});h+=tx([244,52],'→',13);for(let i=0;i<3;i++)for(let j=0;j<3;j++)h+=rc(256+j*23,18+i*23,23,23,`rgb(${CR[i][j]},${CG[i][j]},${CB[i][j]})`,'#8b97a3',.5);return svg('0 0 330 92',h+tx([290,9],'彩色圖',9),'三個矩陣合成彩色圖')};
/* 4 亮度 */
D.bright=dm('每一格都加上 k',{v:'0 0 330 182',s:{k:60,m:0},loop:['k',-150,150,40],sl:[['k','<i>k</i>',-150,150,5,v=>(v>0?'+':'')+Math.round(v)]],ch:[['m',['只加 k','加 k 後再減 k']]],d:s=>{s={...s,k:Math.round(s.k)};let B=mp(HS,v=>clip(v+s.k));if(s.m==1)B=mp(B,v=>clip(v-s.k));return tx([83,9],'原圖 A',10)+tx([247,9],s.m?'加完再減回來':'加上 k 之後',10)+gd(HS,11,20,18,{num:1,fs:7.5})+gd(B,175,20,18,{num:1,fs:7.5})},i:s=>{s={...s,k:Math.round(s.k)};const c=HS.flat().filter(v=>v+s.k>255||v+s.k<0).length;return[['超出 0 到 255 被截掉',c+' 格'],['和原圖不同',(s.m?HS.flat().filter(v=>clip(clip(v+s.k)-s.k)!=v).length+' 格':'按「再減 k」檢查')]]},note:'看每個數字一起加減：格子之間的差沒變，撞到 0 或 255 的才黏在一起。'});
F.bright=()=>svg('0 0 330 126',[-60,0,60].map((k,i)=>gd(mp(HS,v=>clip(v+k)),10+i*108,5,12,{})+tx([58+i*108,112],k?(k>0?'A＋60':'A－60'):'原圖 A',10)).join(''),'亮度減 60、原圖、加 60');
F.clip=()=>{const a=[[60,170,220,250]],b=[[120,230,255,255]],c=[[60,170,195,195]];return svg('0 0 330 124',[[a,'原來'],[b,'加 60 並截掉'],[c,'再減 60']].map((q,i)=>tx([60,22+i*42],q[1],10)+gd(q[0],130,6+i*42,34,{num:1,fs:11})).join(''),'截掉之後減回來，和原來不同')};
/* 5 對比 */
const ct=a=>v=>clip(a*(v-128)+128);
D.contrast=dm('以 128 為中心拉開或收攏',{v:'0 0 330 190',s:{a:15},sl:[['a','倍數 <i>a</i>',0,30,1,v=>(v/10).toFixed(1)]],loop:['a',0,30,6],d:s=>{const a=Math.round(s.a)/10,P=(x,y)=>[206+x*.44,150-y*.44];return tx([48,12],'原圖',9)+tx([144,12],'調整後',9)+gd(HS,8,24,10,{})+gd(mp(HS,ct(a)),104,24,10,{})+hist(HS,8,118,80,52,0)+hist(mp(HS,ct(a)),104,118,80,52,0)+ln(P(0,0),P(255,0),'m',1)+ln(P(0,0),P(0,255),'m',1)+ln(P(0,0),P(255,255),'m',.8,DS)+pt(Array.from({length:52},(_,i)=>P(i*5,ct(a)(i*5))),'r',2)+cr(P(128,128),3,'k')+tx(P(255,-22),'原來的 x',8,'m','end')+tx([206,24],'新的值',8,'m','start')},i:s=>{const a=Math.round(s.a)/10;return[['100 變成',ct(a)(100)],['200 變成',ct(a)(200)],['被截掉的格數',HS.flat().filter(v=>{const y=a*(v-128)+128;return y<0||y>255}).length]]},note:'看折線和直方圖：a 變大，折線以 128 為軸變陡，長條往兩端散開，明暗更分明。'});
F.contrast=dfig(D.contrast,{a:15});
/* 6 負片與二值化 */
D.neg=dm('負片與二值化',{v:'0 0 330 170',s:{m:0,t:128,u:0},loop:['u',0,1.8,.4],ch:[['m',['負片','二值化']]],sl:[['t','門檻 <i>t</i>（二值化用）',0,250,5]],d:s=>{const u=c1(s.u),B=mp(CUP,v=>Math.round(lp(v,s.m?(v>=s.t?255:0):255-v,u)));return tx([58,10],'原圖',10)+tx([170,10],u<1?'變換中':s.m?'二值化':'負片',10)+gd(CUP,10,20,12,{})+gd(B,122,20,12,{})+hist(B,230,30,92,80)+tx([165,150],s.m?'過門檻的走向 255，其他走向 0':'亮的變暗、暗的變亮，對中間值對調',10,'m')},i:s=>s.m?`大於或等於 $${s.t}$ 的格子變 $255$，其他變 $0$。白色有 ${CUP.flat().filter(v=>v>=s.t).length} 格。`:'每一格的 $x$ 變成 $255-x$。',note:'看直方圖：負片讓長條左右對調；二值化讓長條全部擠到兩端。'});
F.neg=()=>svg('0 0 330 124',[[CUP,'原圖'],[mp(CUP,v=>255-v),'負片 255－x'],[mp(CUP,v=>v>=150?255:0),'二值化 t＝150']].map((q,i)=>gd(q[0],10+i*108,5,12,{})+tx([58+i*108,112],q[1],10)).join(''),'原圖、負片、二值化');
/* 7 直方圖 */
const IM=[HS,CUP,mp(HS,v=>clip(v*.4)),mp(HS,v=>clip(.3*(v-128)+128))];
D.hist=dm('看直方圖認照片',{v:'0 0 330 160',s:{m:0,k:0},ch:[['m',['小房子','杯子','偏暗','對比低']]],sl:[['k','亮度加 <i>k</i>',-100,100,10,v=>Math.round(v)]],play:['k',-100,100,50],d:s=>{const B=mp(IM[s.m],v=>clip(v+s.k));return gd(B,10,15,16,{})+hist(B,158,12,160,128)},i:s=>{const B=mp(IM[s.m],v=>clip(v+s.k)).flat();return[['平均亮度',fx(sumA(B)/64,1)],['最暗',Math.min(...B)],['最亮',Math.max(...B)]]},note:'看長條：加 k 時整排往右移，形狀大致不變，撞到兩端就堆在一起。橫軸分成 8 組，每組寬 32；長條上的數字是格數。'});
const histf=L=>()=>svg('0 0 330 186',[IM[2],IM[3],IM[0]].map((M,i)=>gd(M,19+i*108,16,9,{})+hist(M,8+i*108,92,96,78,0)+tx([55+i*108,8],L[i],10)+tx([55+i*108,179],'暗 → 亮',8,'m')).join(''),'三張圖和它們的直方圖');
F.hist=histf(['偏暗','對比低','一般']);H.hist=histf(['甲','乙','丙']);
/* 8 混合 */
const mixf=t=>mp(HS,(v,i,j)=>clip((1-t)*v+t*CUP[i][j]));
D.mix=dm('兩張圖淡入淡出',{v:'0 0 330 150',s:{t:25},sl:[['t','<i>t</i>',0,100,5,v=>(v/100).toFixed(2)]],d:s=>tx([48,10],'A',11)+tx([165,10],'(1－t)A＋tB',11,'k','middle','n')+tx([282,10],'B',11)+gd(HS,12,30,9,{})+gd(mixf(s.t/100),113,22,13,{})+gd(CUP,246,30,9,{}),i:s=>{const t=Math.round(s.t)/100;return`左上角那一格：$(1-${fx(t,2)})\\times220+${fx(t,2)}\\times230=${fx((1-t)*220+t*230,1)}$`},play:['t',0,100,20],note:'看中間那張圖：t 是往 B 走了幾成，每一格各自從 A 的數走向 B 的數。'});
F.mix=()=>svg('0 0 330 104',[0,.25,.5,1].map((t,i)=>gd(mixf(t),7+i*81,4,9,{})+tx([43+i*81,90],'t＝'+t,10)).join(''),'四個不同的 t');
/* 9 翻轉 */
const TF=[M=>M,M=>M.map(r=>[...r].reverse()),M=>[...M].reverse().map(r=>[...r]),M=>M[0].map((_,j)=>M.map(r=>r[j])),M=>M[0].map((_,j)=>M.map(r=>r[j]).reverse())];
const SR=[(i,j)=>[i,j],(i,j)=>[i,5-j],(i,j)=>[5-i,j],(i,j)=>[j,i],(i,j)=>[5-j,i]];
F.flip=()=>svg('0 0 330 190',[0,1,2,3,4].map((k,n)=>{const x=20+(n%3)*108,y=4+(n>2?96:0);return gd(TF[k](FLAG),x,y,12,{})+tx([x+36,y+83],['原圖','左右翻轉','上下翻轉','轉置','順時針 90°'][k],10)}).join(''),'旗子圖的四種搬動');
F.flipP=()=>svg('0 0 160 160',gd(FLAG,8,8,24,{}),'旗子像素圖');
F.anti=()=>{const A=[['1','2','3'],['4','5','6'],['7','8','9']],J=[[0,0,1],[0,1,0],[1,0,0]],AJ=[[3,2,1],[6,5,4],[9,8,7]];const box=(M,x)=>M.map((r,i)=>r.map((v,j)=>rc(x+j*26,20+i*26,26,26,'#ffffff','l',1)+tx([x+13+j*26,33+i*26],String(v),12)).join('')).join('')+rc(x,20,78,78,'n','k',1.2);return svg('0 0 330 108',box(A,8)+box(J,126)+box(AJ,244)+tx([47,9],'A',12)+tx([165,9],'J′',12,'k','middle','n')+tx([283,9],'AJ′',12,'k','middle','n')+tx([106,59],'×',15)+tx([224,59],'=',15),'A 乘上反對角矩陣')};
/* 10 濾鏡 */
const KS={平均:[1,1,1,1,1,1,1,1,1],加權:[1,2,1,2,4,2,1,2,1],邊緣:[0,-1,0,-1,4,-1,0,-1,0],銳化:[0,-1,0,-1,5,-1,0,-1,0],左右差:[-1,0,1,-1,0,1,-1,0,1],上下差:[-1,-1,-1,0,0,0,1,1,1],原圖:[0,0,0,0,1,0,0,0,0]};
const nb=(M,i,j)=>{const n=M.length,c=x=>Math.max(0,Math.min(n-1,x)),r=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)r.push(M[c(i+a)][c(j+b)]);return r};
const ap=(M,K,i,j)=>{const P=nb(M,i,j),t=P.reduce((q,v,k)=>q+v*K[k],0),S=sumA(K);return{P,t,S,v:S?clip(t/Math.abs(S)):clip(Math.abs(t))}};
const fil=(M,K)=>mp(M,(v,i,j)=>ap(M,K,i,j).v);
const sq=(P,x,y,c,col)=>gd([P.slice(0,3),P.slice(3,6),P.slice(6)],x,y,c,{num:1,fs:c*.36});
const kbox=(K,x,y,c)=>K.map((v,k)=>rc(x+k%3*c,y+(k/3|0)*c,c,c,'#eef3fd','b',1)+tx([x+k%3*c+c/2,y+(k/3|0)*c+c/2],String(v).replace('-','−'),c*.45)).join('');
const calc=(q,K)=>{const s=q.P.map((v,k)=>K[k]?`${K[k]<0?'-':'+'}${Math.abs(K[k])==1?'':Math.abs(K[k])+'\\times'}${v}`:'').join('').replace(/^\+/,'');return s};
const fview=(s,K)=>{const[i,j]=s.sel;return tx([65,9],'原圖',10)+tx([195,9],'套用後',10)+gd(SC,5,18,10,{sel:s.sel,line:0})+gd(fil(SC,K),135,18,10,{sel:s.sel,line:0})+rc(5+(j-1)*10,18+(i-1)*10,30,30,'n','o',1.5)+tx([297,9],'紅框的 3×3',9)+sq(nb(SC,i,j),270,18,18)+tx([297,84],'濾鏡核',9)+kbox(K,270,94,18)};
const ftap=(s,p)=>{const q=at(p,5,18,10,12)||at(p,135,18,10,12);if(q)s.sel=q};
const FN=['平均','加權','邊緣','銳化'],DIV=['除以 9','除以 16','取絕對值','超出範圍就截掉'];
D.kern=dm('自己設計濾鏡核',{v:'0 0 330 152',s:{K:null,sel:[4,7]},init:s=>{s.K??=[...KS.左右差]},tap:(s,p)=>{const k=at(p,270,94,18,3);if(k){const n=k[0]*3+k[1],L=[-2,-1,0,1,2,4,5];s.K[n]=L[(L.indexOf(s.K[n])+1)%L.length]}else ftap(s,p)},b:[['左右差',s=>{s.K=[...KS.左右差]}],['上下差',s=>{s.K=[...KS.上下差]}],['四鄰差',s=>{s.K=[...KS.邊緣]}],['原圖',s=>{s.K=[...KS.原圖]}]],d:s=>fview(s,s.K),i:s=>{const q=ap(SC,s.K,...s.sel);return[['乘完相加',q.t],['核的總和',q.S],['新的值',q.v]]},note:'點濾鏡核的格子可以換數字。總和是 0 就取絕對值；不是 0 就除以總和的絕對值。結果都限制在 0 到 255。'});
F.kern=dfig(D.kern,{});
const N3=[90,90,90,90,180,90,90,90,90],E3=[60,60,120,60,60,120,60,60,120];
F.noise3=()=>svg('0 0 180 180',sq(N3,15,15,50),'中間特別亮的 3 乘 3 方塊');
F.avg=()=>svg('0 0 330 100',sq(N3,10,8,28)+tx([106,50],'×',13)+kbox(KS.平均,120,8,28)+tx([224,50],'÷9 →',12)+gd([[100]],264,36,28,{num:1,fs:10})+rc(264,36,28,28,'n','r',2),'平均濾鏡算出中間那一格');
F.gauss=()=>svg('0 0 330 112',kbox(KS.平均,40,8,26)+tx([79,100],'平均：除以 9',10)+kbox(KS.加權,212,8,26)+tx([251,100],'加權：除以 16',10),'兩種模糊濾鏡核');
F.edge=()=>svg('0 0 330 100',sq(E3,10,8,28)+tx([106,50],'×',13)+kbox(KS.左右差,120,8,28)+tx([234,50],'相加 →',11)+gd([[180]],270,36,28,{num:1,fs:10})+rc(270,36,28,28,'n','r',2),'左右差濾鏡找出直的邊');
F.edges=()=>svg('0 0 330 122',[[SC,'原圖'],[fil(SC,KS.左右差),'左右差'],[fil(SC,KS.上下差),'上下差']].map((q,i)=>gd(q[0],11+i*108,4,8.5,{line:0})+tx([62+i*108,114],q[1],10)).join(''),'原圖與兩種邊緣濾鏡的結果');
F.sharp=()=>{const B=fil(SC,KS.平均);return svg('0 0 330 122',[[SC,'原圖'],[B,'模糊'],[fil(SC,KS.銳化),'原圖銳化']].map((q,i)=>gd(q[0],11+i*108,4,8.5,{line:0})+tx([62+i*108,114],q[1],10)).join(''),'原圖、模糊、銳化')};
F.border=()=>{const M=[[5,5,6,7],[5,5,6,7],[8,8,9,1],[2,2,3,4]];let h='';for(let i=0;i<4;i++)for(let j=0;j<4;j++){const out=!i||!j,v=[[5,6,7],[8,9,1],[2,3,4]][Math.max(0,i-1)][Math.max(0,j-1)];h+=rc(105+j*30,6+i*30,30,30,out?'#fdf3e3':'#ffffff',out?'o':'k',1,out?DS:'')+tx([120+j*30,21+i*30],String(v),12,out?'o':'k')}return svg('0 0 330 132',h+rc(135,36,90,90,'n','k',2)+tx([52,21],'複製的值',10,'o')+tx([278,81],'原本的圖',10),'邊界外複製最近的值')};
/* 講義 */
const FISH=['33333333','33322333','31111332','10111121','11111221','31111232','33311333','33333333'].map(r=>[...r].map(c=>[0,85,170,255][c]));
const ARW=rows('255 255 0 255 255/255 0 0 0 255/0 255 0 255 0/255 255 0 255 255/255 85 85 85 255');
const G3=['255','170','85','0'];
H.code=()=>svg('0 0 250 250',gd(FISH,5,5,30,{num:1,fs:10,blank:1}),'寫著數字、還沒塗色的方格');
H.read=()=>svg('0 0 170 170',gd(ARW,10,10,30,{}),'五乘五的灰階圖');
H.scale=()=>svg('0 0 300 50',[0,85,170,255].map((v,i)=>rc(10+i*75,5,55,24,gc(v),'k',1)+tx([37+i*75,40],String(v),11)).join(''),'四種灰階的塗法');
H.blank=()=>svg('0 0 170 170',gd(ARW,10,10,30,{blank:1}),'空白五乘五方格');
H.noise=()=>svg('0 0 170 170',gd(Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>i==2&&j==2?180:90)),10,10,30,{num:1,fs:10,blank:1}),'中間是 180 的方格');
H.step=()=>svg('0 0 170 170',gd(Array.from({length:5},()=>[60,60,60,120,120]),10,10,30,{num:1,fs:10,blank:1}),'左暗右亮的方格');
H.flip=()=>svg('0 0 150 150',gd(FLAG,3,3,24,{}),'旗子圖');
H.mat=matf(0,'粗框');H.res=F.res;H.border=F.border;H.filterk=F.gauss;
F.dark=()=>svg('0 0 180 180',gd(mp(HS,v=>clip(v*.3)),10,10,20,{}),'很暗的小房子像素圖');

/* ===== 練習與互動 ===== */
const opt4=(a,w)=>{const o=[a];for(const x of w)if(o.length<4&&!o.includes(x))o.push(x);return o};
/* ===== 會動的圖 ===== */
const c1=t=>Math.max(0,Math.min(1,t)),lp=(a,b,u)=>a+(b-a)*u;
const num=(x,y,v,c,fs)=>tx([x,y],String(v),fs,v>=130?'k':'#ffffff').replace('<text ','<text style="stroke:none" ');
const cell=(x,y,c,v,fs)=>rc(x,y,c,c,gc(v),'#8b97a3',.6)+(fs?num(x+c/2,y+c/2,v,0,fs):'');
/* 猜：電腦存的是什麼 */
D.askPix=ask('放大照片，電腦記下的是什麼？',{q:'電腦存這張小房子，存的是什麼？',o:['顏色的名稱','線條和形狀','一格一個數字'],a:2,ms:3600,v:'0 0 330 176',d:t=>{if(!t)return gd(HS,85,8,20,{line:0});const k=c1(t/.35),c=20,n=Math.floor(c1((t-.35)/.65)*64);let h='';HS.forEach((r,i)=>r.forEach((v,j)=>{h+=cell(85+j*c,8+i*c,c,v,i*8+j<n?8:0)}));return h+(k<1?gd(HS,85,8,20,{line:0}).replace(/<rect /g,`<rect opacity="${fx(1-k,2)}" `):'')},r:'電腦把照片切成格子，每一格記一個數字。$0$ 是黑，$255$ 是白。'});
/* 念數字，另一邊畫出圖 */
/* 猜：寬高加倍 */
D.askRes=ask('寬和高都變 2 倍，資料量變幾倍？',{q:'$4\\times4$ 變成 $8\\times8$，要記的數變成幾倍？',o:['2 倍','4 倍','8 倍'],a:1,ms:3200,v:'0 0 330 176',d:t=>{const A=pic(4),B=pic(8),c=33;let h=tx([80,12],'4×4',11)+gd(A,14,24,c,{num:1,fs:9})+tx([250,12],'8×8',11);if(!t)return h+rc(184,24,132,132,'n','m',1.2,DS)+tx([250,90],'？',26,'m');const n=Math.floor(c1((t-.3)/.7)*16);A.forEach((r,i)=>r.forEach((v,j)=>{const done=i*4+j<n;for(let a=0;a<2;a++)for(let b=0;b<2;b++){const u=done?B[i*2+a][j*2+b]:v,g=done?1.5:0;h+=rc(184+(j*2+b)*c/2,24+(i*2+a)*c/2,c/2-g*.4,c/2-g*.4,gc(u),'#8b97a3',.5)}if(done)h+=rc(184+j*c,24+i*c,c,c,'n','r',1)}));return h+tx([165,168],`一格拆成 4 格：16×4＝64`,10.5,'r')},r:'寬乘 $2$、高也乘 $2$，格數是 $2\\times2=4$ 倍。'});
/* 猜：紅光加綠光 */
/* 三張表疊成彩色圖 */
D.layers=dm('三張數字表疊成一張彩色圖',{v:'0 0 330 150',s:{t:0},loop:['t',0,1.7,.35],d:s=>{const u=c1(s.t),c=30,C=[CR,CG,CB];let h='';C.forEach((M,k)=>{const x=lp(10+k*110,120,u);M.forEach((r,i)=>r.forEach((v,j)=>{h+=rc(x+j*c,30+i*c,c,c,k==0?`rgb(${v},0,0)`:k==1?`rgb(0,${v},0)`:`rgb(0,0,${v})`,'#ffffff',.6,`fill-opacity="${fx(1-u*.5,2)}"`)+(u<.3?tx([x+j*c+c/2,30+i*c+c/2],String(v),9,'#ffffff').replace('<text ','<text style="stroke:none" '):'')}));if(u<.3)h+=tx([x+45,15],['紅','綠','藍'][k]+'的表',10,['r','g','b'][k])});if(u>.6){const o=c1((u-.6)/.4);for(let i=0;i<3;i++)for(let j=0;j<3;j++)h+=rc(120+j*c,30+i*c,c,c,`rgb(${CR[i][j]},${CG[i][j]},${CB[i][j]})`,'#ffffff',.6,`fill-opacity="${fx(o,2)}"`);h+=tx([165,15],'彩色圖',10)}return h+tx([165,138],u<1?'三張表大小相同，格子一一對齊':'每個像素＝（紅, 綠, 藍）',10,'m')},note:'看三張表滑到一起：同一個位置的三個數合成一個顏色，所以彩色圖要三個矩陣。'});
F.layers=dfig(D.layers,{t:0});
/* 加到 255 就撞牆 */
const WV=[60,170,220,250],wall=(t,k)=>{const X=v=>40+v,u=c1(t),w=c1(t-1.2);let h=ln([X(255),14],[X(255),140],'r',3)+tx([X(255),152],'255',10,'r')+tx([X(0),152],'0',10,'m');WV.forEach((v,i)=>{const y=30+i*32,up=Math.min(255,v+k*u),now=t<=1.2?up:Math.min(255,v+k)-k*w;h+=ln([X(0),y],[X(255),y],'l',2)+cr([X(v),y],8,'n','m',1.4,DS)+cr([X(Math.max(0,now)),y],8,v+k>255?'o':'b')+tx([17,y],String(v),10,'m')+(t>=2.2?tx([314,y],String(Math.max(0,Math.min(255,v+k)-k)),11,v+k>255?'r':'k'):'')});return h+tx([165,8],t<=0?'四格原本的亮度':t<1.2?`每格加 ${k}`:`每格再減 ${k}`,11)+(t>=2.2?tx([314,8],'結果',10):'')};
D.wall=dm('加亮再減回來，數值怎麼走？',{v:'0 0 330 160',s:{t:0,k:60},loop:['t',0,3.2,.6],sl:[['k','<i>k</i>',0,120,5]],d:s=>wall(s.t,s.k),i:s=>[['撞到 255 的格數',WV.filter(v=>v+s.k>255).length+' 格'],['撞牆的格子','停在 255，超出的部分丟掉了']],note:'看橘色點：撞到 255 的牆就停住，減回來時從牆出發，所以回不到原位。虛線圈是出發點。'});
F.wall=dfig(D.wall,{t:2.5});
D.askClip=ask('每格加 60 再減 60，回得去嗎？',{q:'亮度先加 $60$（超過 $255$ 截掉），再減 $60$。每張圖都能回到原樣嗎？',o:['一定可以','一定不行','不一定'],a:2,ms:4500,v:'0 0 330 160',d:t=>wall(t*2.4,60),r:'沒撞到 $255$ 的格子回得去。撞到的兩格原本是 $220$ 和 $250$，回來都變成 $195$。'});
/* 猜：加和乘 */
D.askBright=ask('哪一種做法讓黑色保持全黑？',{q:'要讓照片變亮，又讓 $0$ 的黑色保持全黑，用哪一種？',o:['每格加 60','每格乘 2','兩種都可以'],a:1,ms:2600,v:'0 0 330 170',d:t=>{const V=[0,30,60,90,120];let h='';[['原來',v=>v],['加 60',v=>Math.round(v+60*t)],['乘 2',v=>Math.round(v*(1+t))]].forEach(([n,f],r)=>{h+=tx([34,30+r*55],n,11);V.forEach((v,i)=>{h+=r&&!t?rc(72+i*50,8+r*55,44,44,'n','m',1,DS)+tx([94+i*50,30+r*55],'？',14,'m'):cell(72+i*50,8+r*55,44,f(v),12)})});return h},r:'乘法：$0\\times2=0$，黑色不動，亮暗差距變大。加法：每格都往上移，$0$ 變成 $60$ 的深灰。'});
/* 像素搬家 */
D.move=dm('每一格走到新位置',{v:'0 0 330 190',s:{t:0,k:2},loop:['t',0,1.8,.4],ch:[['k',['左右翻','上下翻','轉置','順時針 90°']]],ed:s=>{s.t=0},d:s=>{const u=c1(s.t),c=26,k=s.k+1,cells=[];for(let i=0;i<6;i++)for(let j=0;j<6;j++){const[a,b]=SR[k](i,j);let x,y;if(k==4){const th=u*Math.PI/2,dx=b-2.5,dy=a-2.5;x=2.5+dx*Math.cos(th)-dy*Math.sin(th);y=2.5+dx*Math.sin(th)+dy*Math.cos(th)}else{x=lp(b,j,u);y=lp(a,i,u)}cells.push([x,y,FLAG[a][b],a==0&&b==0])}let h=rc(87,17,156,156,'n','l',1);if(k==4){const deg=u*90,th=u*Math.PI/2,q=1-.18*Math.sin(2*th);let g='',w='';for(let a=0;a<6;a++)for(let b=0;b<6;b++){const x=87+b*c,y=17+a*c,v=FLAG[a][b],dx=(b-2.5)*c,dy=(a-2.5)*c;g+=cell(x,y,c,v,0)+(a==0&&b==0?rc(x,y,c,c,'n','r',2.4):'');w+=num(165+q*(dx*Math.cos(th)-dy*Math.sin(th)),95+q*(dx*Math.sin(th)+dy*Math.cos(th)),v,0,8)}h+=`<g transform="translate(165 95) rotate(${fx(deg,1)}) scale(${fx(q,2)}) translate(-165 -95)">${g}</g>`+w}else cells.forEach(([x,y,v,m])=>{h+=cell(87+x*c,17+y*c,c,v,8)+(m?rc(87+x*c,17+y*c,c,c,'n','r',2.4):'')});const g=[[[165,8],[165,182]],[[78,95],[252,95]],[[80,10],[250,180]]][s.k];return h+(g?ln(g[0],g[1],'r',1.4,DS):cr([165,95],3.5,'r'))},i:s=>['每一列自己左右對調。','每一行自己上下對調。','沿紅色對角線翻面，列變成行。','整張繞中心轉。'][s.k],note:'看紅框那一格走到哪裡：數字沒有變，只有位置換了。'});
F.move=dfig(D.move,{t:0});
/* 乘上反對角矩陣，一格一格算 */
D.mul=dm('AJ′ 的每一格怎麼來？',{v:'0 0 330 112',s:{t:0},loop:['t',0,11,1.1],d:s=>{const n=Math.floor(s.t),i=Math.min(8,n)/3|0,j=Math.min(8,n)%3,A=[[1,2,3],[4,5,6],[7,8,9]],bx=(M,x,f)=>M.map((r,a)=>r.map((v,b)=>rc(x+b*26,20+a*26,26,26,f(a,b),'l',1)+tx([x+13+b*26,33+a*26],v===''?'':String(v),12)).join('')).join('')+rc(x,20,78,78,'n','k',1.2);const R=A.map((r,a)=>r.map((v,b)=>a*3+b<=n?r[2-b]:''));return bx(A,8,(a,b)=>a==i&&n<9?(b==2-j?'#f7b267':'#dfe8fb'):'#ffffff')+bx([[0,0,1],[0,1,0],[1,0,0]],126,(a,b)=>b==j&&n<9?(a==2-j?'#f7b267':'#dfe8fb'):'#ffffff')+bx(R,244,(a,b)=>a==i&&b==j&&n<9?'#f7b267':'#ffffff')+tx([47,9],'A',12)+tx([165,9],'J′',12,'k','middle','n')+tx([283,9],'AJ′',12,'k','middle','n')+tx([106,59],'×',15)+tx([224,59],'=',15)},i:s=>{const n=Math.floor(s.t);if(n>8)return'每一列都左右顛倒了。';const i=n/3|0,j=n%3,r=[1,2,3].map(v=>v+i*3);return`第 ${i+1} 列乘第 ${j+1} 行：$${r.map((v,k)=>`${v}\\times${k==2-j?1:0}`).join('+')}=${r[2-j]}$\n$J'$ 那一行只有一個 $1$，只挑中一個數。`},note:'看橘色格子：J′ 那一行只有一個 1，所以每次只挑中 A 那一列的一個數，順序就顛倒了。'});
F.mul=dfig(D.mul,{t:4});
/* 濾鏡滑過整張圖 */
const SN=['平均','加權','左右差','銳化'],SF=SN.map(n=>fil(SC,KS[n]));
D.slide=dm('濾鏡一格一格滑過整張圖',{v:'0 0 330 156',s:{t:0,k:0},loop:['t',0,170,18],ch:[['k',SN]],ed:s=>{s.t=0},d:s=>{const n=Math.min(143,Math.floor(s.t)),i=n/12|0,j=n%12,K=KS[SN[s.k]],c=10;let h=tx([72,7],'原圖',10)+tx([202,7],'新圖',10)+gd(SC,12,23,c,{line:0})+rc(12+(j-1)*c,23+(i-1)*c,30,30,'n','o',2);SF[s.k].forEach((r,a)=>r.forEach((v,b)=>{if(a*12+b<=n&&s.t>0||s.t>=144)h+=rc(142+b*c,23+a*c,c,c,gc(v),'n',0)}));return h+rc(142,23,120,120,'n','k',1)+rc(142+j*c,23+i*c,c,c,'n','r',2)+tx([297,9],'框內 9 格',9)+sq(nb(SC,i,j),270,18,18)+tx([297,84],'濾鏡核',9)+kbox(K,270,94,18)},i:s=>{const n=Math.min(143,Math.floor(s.t)),q=ap(SC,KS[SN[s.k]],n/12|0,n%12);return[['已算',(s.t<=0?0:n+1)+' 格'],['乘完相加',q.t],['寫進新圖',q.v]]},note:'看橘框和紅框：框永遠讀原圖，算出一個數寫到新圖，再往右移一格。整張圖就是同一個算式重複做。'});
F.slide=dfig(D.slide,{t:80});
/* 猜：平均是削高填低 */
D.askNoise=ask('九格取平均，中間變成多少？',{q:'周圍八格是 $90$，中間是 $180$。九格取平均，中間變成多少？',o:['90','100','135'],a:1,ms:2800,v:'0 0 330 170',d:t=>{let h=ln([10,150],[320,150],'k',1);for(let i=0;i<9;i++){const mid=i==4,v=mid?180-80*t:90+10*t,H=v*.7;h+=rc(17+i*34,150-H,28,H,mid?'o':'#8fb0f5',mid?'o':'b',1)+tx([31+i*34,142-H],String(Math.round(v)),10,mid?'r':'k')}return h+tx([167,162],'中間那根是正中央的格子',9,'m')+(t>0?ln([10,80],[320,80],'r',1.2,DS):'')},r:'中間多出來的 $90$ 平分給九格，每格 $10$，所以是 $90+10=100$。亮點被攤平了。'});
/* 邊緣：沿著一列走，量左右落差 */
const E1=[60,60,60,60,170,170,170,170,100,100,100,100],ED=E1.map((v,i)=>i&&i<11?E1[i+1]-E1[i-1]:0);
D.edge1d=dm('沿著一列走，量左右的落差',{v:'0 0 330 196',s:{t:0},loop:['t',0,13,2.2],d:s=>{const i=Math.max(1,Math.min(10,Math.floor(s.t)+1)),X=k=>30+k*24,Y=v=>100-v*.3;let h=tx([14,17],'圖',9,'m');E1.forEach((v,k)=>{h+=rc(X(k),8,24,18,gc(v),'#8b97a3',.5)});h+=rc(X(i-1),6,72,22,'n','o',2)+tx([14,60],'亮度',9,'m')+pt(E1.map((v,k)=>[X(k)+12,Y(v)]),'b',2)+cr([X(i-1)+12,Y(E1[i-1])],4,'o')+cr([X(i+1)+12,Y(E1[i+1])],4,'o')+ln([30,150],[318,150],'m',1)+tx([14,150],'右－左',9,'m');for(let k=1;k<=i;k++){const d=ED[k];if(d)h+=rc(X(k)+4,d>0?150-d*.3:150,16,Math.abs(d)*.3,d>0?'r':'t','n',0)+tx([X(k)+12,d>0?142-d*.3:158-d*.3],String(d).replace('-','−'),8.5)}return h+cr([X(i)+12,150],2.5,'k')},i:s=>{const i=Math.max(1,Math.min(10,Math.floor(s.t)+1));return[['右邊減左邊',`${E1[i+1]}－${E1[i-1]}＝${String(ED[i]).replace('-','−')}`],['取絕對值',Math.abs(ED[i])]]},note:'看下面的長條：走在平地上是 0，踩到交界才跳出數字，所以相減能找出邊緣。'});
F.edge1d=dfig(D.edge1d,{t:12});
/* 銳化：把和鄰居的差加回去 */
const S1=[80,80,80,120,160,160,160],SD=S1.map((v,i)=>2*v-S1[Math.max(0,i-1)]-S1[Math.min(6,i+1)]);
D.sharp1d=dm('把和鄰居的差加回去',{v:'0 0 330 180',s:{k:0},loop:['k',0,1.7,.4],d:s=>{const k=c1(s.k),O=S1.map((v,i)=>v+k*SD[i]),X=i=>60+i*38,Y=v=>128-v*.5;let h=tx([28,14],'原來',10,'m')+tx([28,162],'銳化',10,'r');S1.forEach((v,i)=>{h+=rc(X(i),6,38,18,gc(v),'#8b97a3',.5)+rc(X(i),153,38,18,gc(Math.round(O[i])),'#8b97a3',.5);if(SD[i]&&k>0)h+=arw([X(i)+19,Y(v)],[X(i)+19,Y(O[i])],'o',1.8)});return h+pt(S1.map((v,i)=>[X(i)+19,Y(v)]),'m',1.6,DS)+pt(O.map((v,i)=>[X(i)+19,Y(v)]),'r',2.2)+O.map((v,i)=>tx([X(i)+19,142],String(Math.round(v)),9.5,SD[i]&&k>0?'r':'k')).join('')},i:s=>[['交界暗的一側',Math.round(80-40*c1(s.k))],['交界亮的一側',Math.round(160+c1(s.k)*40)]],note:'看橘色箭頭：比鄰居暗的更暗、比鄰居亮的更亮，交界落差由 80 拉到 160。這是只看左右的簡化版。'});
F.sharp1d=dfig(D.sharp1d,{k:1});
/* 核的總和 */
const KN=[['平均',9],['加權',16],['左右差',1]];
D.ksum=dm('整片都是 100，套用後是多少？',{v:'0 0 330 176',s:{t:0,m:0},loop:['t',0,12,2.2],ch:[['m',['平均（除以 9）','加權（除以 16）','左右差']]],ed:s=>{s.t=0},d:s=>{const[n,div]=KN[s.m],W=KS[n],c=28,u=div>1?.7:.3,m=Math.min(9,Math.floor(s.t));let h=tx([52,12],'整片 100',10)+tx([152,12],'濾鏡核',10)+gd(Array.from({length:3},()=>[100,100,100]),10,24,c,{num:1,fs:9})+kbox(W,110,24,c)+tx([102,66],'×',13);if(m)h+=rc(10+(m-1)%3*c,24+((m-1)/3|0)*c,c,c,'n','o',2.4)+rc(110+(m-1)%3*c,24+((m-1)/3|0)*c,c,c,'n','o',2.4);let acc=0;for(let k=0;k<m;k++){const v=W[k]*100/div,y0=110-acc*u,y1=110-(acc+v)*u;if(v&&div>1)h+=rc(240,Math.min(y0,y1),34,Math.abs(y1-y0),v>0?'#8fb0f5':'#f7b267','b',1);acc+=v}if(div==1&&Math.round(acc))h+=rc(240,110,34,-acc*u,'#f7b267','o',1);return h+ln([220,110],[310,110],'k',1)+ln([220,110-100*u],[310,110-100*u],'r',1,DS)+tx([312,110-100*u],'100',9,'r')+tx([257,12],'加起來',10)+tx([257,152],String(Math.round(acc)).replace('-','−'),16,'r')+tx([95,152],div>1?`每一項都先除以 ${div}`:'左邊 −1、右邊 +1',10,'m')},note:'看右邊的長條一塊一塊疊：權重總和是 1，就剛好疊回 100；總和是 0，加上去的又被扣掉，平坦的地方變全黑。'});
F.ksum=dfig(D.ksum,{t:10});
/* 按住拖曳可連續塗色 */
D.paint.cfg.drag=(s,p)=>{const put=q=>{const c=at(q,8,8,22.5,8);if(c){s.M[c[0]][c[1]]=VAL[s.k];s.sel=c}};if(!at(p,8,8,22.5,8))return null;put(p);return put};

/* 照片疊圖：雜點照片裡真的九個像素值（由 ph-6-7-noise 的 (820,60) 起取樣，換成灰階） */
const NZ=[109,103,100,107,114,116,109,122,119];
D.phNoise=pho('ph-6-7-noise','棕色背景的九個像素，數字一樣嗎？',{o:(t,s)=>{if(t<=0)return'';const x=80,y=290,c=125,n=Math.floor(c1((t-.2)/.4)*9);
  let h=rc(806,46,32,32,'n','r',7);
  if(t>.1)h+=ln([806,78],[x,y],'r',5)+ln([838,78],[x+3*c,y],'r',5);
  if(t>.2){NZ.forEach((v,k)=>{if(k<n)h+=rc(x+k%3*c,y+(k/3|0)*c,c,c,gc(v),'#ffffff',3)+ht([x+k%3*c+c/2,y+(k/3|0)*c+c/2+15],String(v),46)})}
  if(t>.7)h+=arw([475,y+1.5*c],[590,y+1.5*c],'r',9)+rc(610,y+c-15,155,155,gc(111),'r',7)+ht([687,y+c+80],'111',56,'r')+ht([687,y+2*c+75],'平均',42,'r');
  if(t>.85)h+=ht([450,745],'999 ÷ 9 ＝ 111',52,'r');
  return h},note:'紅框放大成九格，數字是照片裡這九個像素的灰階值。同一片背景卻忽高忽低，這就是雜點；取平均把高低互相抵掉。'});

});
