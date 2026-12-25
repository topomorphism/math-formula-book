U('7-5',(D,F,H)=>{
const PI=Math.PI,Sr=(r,V=330,k=1)=>2*k*PI*r*r+2*V/r,r0=(V=330,k=1)=>Math.cbrt(V/(2*PI*k)),hv=(r,V=330)=>V/(PI*r*r);
/* 立體罐子：中心 c、比例 k、半徑 r、高 h（公分） */
const can3=(s,c,k,r,h,o={})=>{const Q=prj(s,k,c),N=36,P=(i,z)=>{const a=2*PI*i/N;return Q([r*Math.cos(a),r*Math.sin(a),z])};let g='';const top=s.pit>0?h/2:-h/2;
 for(let i=0;i<N;i++){const a=2*PI*(i+.5)/N,n=Q([Math.cos(a),Math.sin(a),0]),d=(n[2]-Q([0,0,0])[2])/k;if(d>0)continue;const sh=Math.round(232+d*55),col=o.col||(i%12<3?`rgb(${sh-80},${sh-45},${sh})`:`rgb(${sh-20},${sh-8},${Math.min(255,sh+16)})`);g+=pg([P(i,-h/2),P(i+1,-h/2),P(i+1,h/2),P(i,h/2)],col,col,.5)}
 const ring=z=>Array.from({length:N+1},(_,i)=>P(i,z)),vis=z=>{let S=[],out='';for(let i=0;i<=N;i++){const a=2*PI*i/N,d=Q([Math.cos(a),Math.sin(a),0])[2]-Q([0,0,0])[2];if(d<=0.01)S.push([i,P(i,z)])}S.sort((x,y)=>x[1][0]-y[1][0]);return pt(S.map(x=>x[1]),'k',1.3)};
 g+=vis(-top);const xs=ring(top);if(o.open&&top>0){g+=pg(xs,'#8d9bb0','k',1.3)}else g+=pg(xs,o.lid||'#eef2f8','k',1.3);
 const L=ring(0).map(p=>p[0]),a=Math.min(...L),b=Math.max(...L),dy=Q([0,0,h/2])[1]-c[1];g+=ln([a,c[1]+dy],[a,c[1]-dy],'k',1.3)+ln([b,c[1]+dy],[b,c[1]-dy],'k',1.3);return g};
const V3={yaw:-62,pit:18};
/* 尺寸標線 */
const dimV=(x,y1,y2,t,side=1)=>ln([x,y1],[x,y2],'m',.9)+ln([x-3,y1],[x+3,y1],'m',.9)+ln([x-3,y2],[x+3,y2],'m',.9)+tx([x+side*5,(y1+y2)/2],t,9,'k',side>0?'start':'end');
const front=(x,y,r,h,k,o={})=>{const w=r*k,H=h*k,e=w*.22;return rc(x-w,y-H,2*w,H,o.fill||'#dde6f6','n')+`<ellipse cx="${x}" cy="${X6(y)}" rx="${X6(w)}" ry="${X6(e)}" fill="${o.fill||'#dde6f6'}" stroke="${CL.k}" stroke-width="1.2"/>`+rc(x-w+.7,y-H,2*w-1.4,H-e*.2,o.fill||'#dde6f6','n')+ln([x-w,y],[x-w,y-H],'k',1.2)+ln([x+w,y],[x+w,y-H],'k',1.2)+`<ellipse cx="${x}" cy="${X6(y-H)}" rx="${X6(w)}" ry="${X6(e)}" fill="#f4f7fc" stroke="${CL.k}" stroke-width="1.2"/>`};
/* 三個量過的罐子 */
F.real=()=>{let g='';[['甲罐',60,3.31,11.5],['乙罐',160,2.66,13.4],['丙罐',260,4.25,4]].forEach(([n,x,r,h])=>{g+=front(x,160,r,h,10)+tx([x,183],n,11)+tx([x,197],`直徑 ${fx(2*r,1)}，高 ${fx(h,1)}`,9,'m')});return svg('0 0 320 206',g,'三個實際量過的罐子')};
F.same3=()=>{let g='';[['甲',55,2.5],['乙',155,3.7],['丙',260,5]].forEach(([n,x,r])=>g+=front(x,190,r,hv(r),10)+tx([x,213],n,13));return svg('0 0 320 225',g,'三個容積都是 330 毫升、形狀不同的罐子')};
/* 側面剝開 */
const peelO={v:'0 0 330 185',note:'看橘色蓋子掀開後的藍色側面：攤平就是長方形，長是一圈圓周，寬是罐高。所以側面積是 2πr 乘 h。',s:{t:0,r:331},loop:['t',0,140,30],sl:[['t','攤開程度',0,100,1,v=>Math.round(Math.min(100,v))+'%'],['r','半徑',200,400,1,v=>fx(v/100,1)+' 公分']],d:s=>{const t=Math.min(1,s.t/100),r=s.r/100,h=11.5,k=Math.min(9,300/(2*PI*r)),cx=165,cy=92,N=48,H=h*k*.9,W=2*PI*r*k,ty=cy-H/2,by=cy+H/2;const R=t>.999?1e6:r*k/(1-t),sp=2*PI*(1-t);
 const P=[];for(let i=0;i<=N;i++){const u=i/N-.5,a=u*sp,x=t>.999?u*W:R*Math.sin(a),z=t>.999?0:R*(1-Math.cos(a));P.push([cx+x,-z*.28,z])}
 const q=P.map((p,i)=>i).slice(0,-1).sort((i,j)=>(P[j][2]+P[j+1][2])-(P[i][2]+P[i+1][2]));let g='';q.forEach(i=>{const a=P[i],b=P[i+1],back=(a[2]+b[2])/2>r*k;const col=back?'#b9c8e6':'#dbe5f8';g+=pg([[a[0],ty-a[1]],[b[0],ty-b[1]],[b[0],by-b[1]],[a[0],by-a[1]]],col,col,.6)});
 g+=pt(P.map(p=>[p[0],ty-p[1]]),'b',1.6)+pt(P.map(p=>[p[0],by-p[1]]),'b',1.6)+ln([P[0][0],ty-P[0][1]],[P[0][0],by-P[0][1]],'r',2)+ln([P[N][0],ty-P[N][1]],[P[N][0],by-P[N][1]],'r',2);
 const lift=t*(r*k*.45+6),rx=r*k,ry=rx*.28*(1-t)+rx*t*.42;const el=(y)=>`<ellipse cx="${cx}" cy="${X6(y)}" rx="${X6(rx*(1-t*.45))}" ry="${X6(ry*(1-t*.45)+.1)}" fill="#f7ddc0" stroke="${CL.o}" stroke-width="1.4" fill-opacity="${t<.02?.85:.95}"/>`;
 g+=el(ty-lift*.9)+(t>.05?el(by+lift*.9):'');if(t>.98)g+=tx([cx,cy],s.q?'側面：長＝？寬＝？':`側面：長 2πr，寬 h`,11);return g},i:s=>{const r=s.r/100;return[['兩個圓',fx(2*PI*r*r,1)+' cm²'],['側面（高 11.5）','長 '+fx(2*PI*r,1)+' 公分'],['表面積',fx(2*PI*r*r+2*PI*r*11.5,1)+' cm²']]}};
D.peel=dm('把圓柱罐攤開',peelO);
D.peelS=dm('把圓柱罐攤開',{...peelO,loop:null,play:['t',0,100,35],note:'',s:{t:0,r:331,q:1},i:null});
F.net=()=>{let g=rc(30,66,207,80,'f','b',1.5)+cr([133,37],28,'#f7ddc0','o',1.5)+cr([133,175],28,'#f7ddc0','o',1.5)+ln([133,37],[161,37],'k',1)+tx([147,29],'r',11)+tx([133,106],'側面',12)+tx([133,158],'2πr',12,'b')+dimV(249,66,146,'h')+tx([195,37],'上蓋',11,'o')+tx([195,175],'下底',11,'o');return svg('0 0 290 208',g,'圓柱的展開圖')};
H.net=()=>{let g=rc(30,66,207,80,'f','b',1.5)+cr([133,37],28,'#f7ddc0','o',1.5)+cr([133,175],28,'#f7ddc0','o',1.5)+ln([133,37],[161,37],'k',1)+tx([147,29],'r',11)+tx([133,106],'側面',12)+tx([133,133],'長＝？',12,'b')+dimV(249,66,146,'寬＝？')+tx([195,37],'上蓋',11,'o')+tx([195,175],'下底',11,'o');return svg('0 0 290 208',g,'圓柱的展開圖')};
/* 紙條量直徑：繞著的紙條滾開成直線 */
D.girth=dm('紙條繞一圈，有幾個直徑長？',{v:'0 0 330 170',s:{c:208,t:0},loop:['t',0,1.6,.4],sl:[['c','紙條長度',150,280,1,v=>fx(v/10,1)+' 公分']],d:s=>{const C=s.c/10,d=C/PI,k=8.6,R=d/2*k,L=C*k,f=Math.min(1,s.t),x0=R+8>40?R+8:40,X=Math.min(x0,322-L-R),y=112,c=[X+L*f,y-R],a=-PI/2-f*2*PI;
 let h=ln([6,y],[324,y],'m',1.2)+ln([X,y],[X+L*f,y],'o',5)+cr(c,R,'f','b',1.6)+arc(c,R+2.5,-90,-90+360*(1-f),'o',3)+ln(c,[c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)],'r',1.4)+cr([c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)],3.5,'r');
 for(let i=0;i<=3;i++){const x=X+i*d*k;h+=ln([x,y-4],[x,y+7],'k',1.2)+tx([x,y+16],String(i),10,'m')}
 return h+tx([165,140],'刻度：幾個直徑',10,'m')+tx([165,158],f>=1?`直徑 = ${fx(C,1)} ÷ π ≈ ${fx(d,1)} 公分`:'紙條慢慢拉開…',12,'b')},
 i:s=>[['紙條長 C',fx(s.c/10,1)+' 公分'],['直徑 C ÷ π',fx(s.c/10/PI,1)+' 公分']],note:'看橘色紙條：攤直後總是比 3 個直徑多一點。所以紙條長除以 π 就是直徑。'});
F.girth=dfig(D.girth,{});
/* 改半徑和高 */
const canO={v:'0 0 330 200',s:{r:331,h:115,pit:18},rot:1,sl:[['r','半徑',200,500,1,v=>fx(v/100,1)+' 公分'],['h','高',30,140,5,v=>fx(v/10,1)+' 公分']],d:s=>{const r=s.r/100,h=s.h/10;return can3(s,[115,100],11,r,h)+tx([255,62],`側面 ${fx(2*PI*r*h,0)}`,12,'b')+tx([255,84],`上下蓋 ${fx(2*PI*r*r,0)}`,12,'o')+ln([205,98],[305,98],'m',1)+tx([255,114],`合計 ${fx(2*PI*r*r+2*PI*r*h,0)}`,13)+tx([255,140],'單位：平方公分',9,'m')},i:s=>{const r=s.r/100,h=s.h/10;return[['表面積',fx(2*PI*r*r+2*PI*r*h,1)+' cm²'],['體積',fx(PI*r*r*h,1)+' cm³'],['高 ÷ 半徑',fx(h/r,2)]]}};
D.can=dm('改變半徑和高',canO);
F.can=dfig(D.can,{});
/* 主角：罐子與曲線連動 */
const GO={x:[2,6],y:[150,450],w:200,h:185,L:30,xt:[2,3,4,5,6],yt:[200,300,400],xl:'r',yl:'S'};
const curve=(V,r,o={})=>plt(GO,(P,fn)=>{let g=fn(x=>Sr(x,V,o.k||1),'b',2.2,6);const m=r0(V,o.k||1);if(o.min)g+=ln(P(m,150),P(m,Sr(m,V)),'g',1,DS)+cr(P(m,Sr(m,V)),3.2,'g')+tx([P(m,Sr(m,V))[0],P(m,Sr(m,V))[1]+11],'最低',9,'g');if(r)g+=ln(P(r,150),P(r,Math.min(450,Sr(r,V))),'r',1,DS)+cr(P(r,Math.min(450,Sr(r,V))),4,'r');return g});
const VL=[250,330,500];
D.main=dm('半徑一變，罐子和曲線一起變',{v:'0 0 330 190',s:{r:30,v:1,pit:18},rot:1,ch:[['v',['250 毫升','330 毫升','500 毫升']]],sl:[['r','半徑',25,60,1,v=>fx(v/10,1)+' 公分']],d:s=>{const V=VL[s.v],r=s.r/10;return can3(s,[62,92],5.8,r,hv(r,V))+tx([62,183],`高 ${fx(hv(r,V),1)}`,10)+`<g transform="translate(128,3)">${curve(V,r)}</g>`},i:s=>{const V=VL[s.v],r=s.r/10;return[['高 h',fx(hv(r,V),1)+' 公分'],['表面積 S',fx(Sr(r,V),1)+' cm²'],['h ÷ r',fx(hv(r,V)/r,2)]]},note:'三種容積分開試。找出讓紅點最低的半徑，再看那時的 h ÷ r。'});
F.main=dfig(D.main,{r:30,v:1});
F.blankcurve=()=>svg('0 0 210 190',curve(330,0),'S 對 r 的圖形');
F.mincurve=()=>svg('0 0 210 190',curve(330,0,{min:1}),'S 對 r 的圖形與最低點');
H.axes=()=>{const o={x:[2,6],y:[240,340],w:330,h:230,L:34,xt:[2.5,3,3.5,4,4.5,5,5.5],yt:[260,280,300,320,340],xl:'r',yl:'S'};return svg('0 0 330 230',plt(o,()=>''),'空白坐標圖')};
/* 切線斜率 */
const dS=(r,V=330)=>4*PI*r-2*V/(r*r);
D.tan=dm('切線斜率與最低點',{v:'0 0 300 210',s:{r:28},loop:['r',25,55,4],sl:[['r','半徑',25,55,1,v=>fx(v/10,1)+' 公分']],d:s=>{const r=s.r/10,o={x:[2,6],y:[220,340],w:300,h:210,L:34,xt:[2,3,4,5,6],yt:[240,260,280,300,320,340],xl:'r',yl:'S'};return plt(o,(P,fn)=>{const m=dS(r),y=Sr(r),c=Math.abs(m)<6?'g':m<0?'r':'o';return fn(x=>Sr(x),'b',2.3,5.8,2.2)+fn(x=>y+m*(x-r),c,r-.6,r+.6,2)+cr(P(r,y),4,c)+tx(P(4,328),Math.abs(m)<6?'斜率接近 0':m<0?'斜率為負，S 遞減':'斜率為正，S 遞增',11,c)})},i:s=>{const r=s.r/10;return[['S(r)',fx(Sr(r),1)],["S'(r)",fx(dS(r),1)],['走向',Math.abs(dS(r))<6?'幾乎水平':dS(r)<0?'向右下降':'向右上升']]},note:'看切線方向怎麼變：往右下時，加大半徑還在省料；往右上時開始多花。那最省的地方，切線長什麼樣子？'});
F.tan=dfig(D.tan,{r:28});
/* 平坦 */
D.flat=dm('半徑偏一點，多用多少料？',{v:'0 0 320 190',s:{p:10,z:0},loop:['p',-30,40,12],ch:[['z',['從 0 開始畫','放大差距']]],sl:[['p','半徑偏離最佳值',-30,40,1,v=>(v>=.5?'+':'')+Math.round(v)+'%']],d:s=>{const r=r0()*(1+s.p/100),S=Sr(r),m=Sr(r0()),lo=s.z?250:0,hi=s.z?320:340,B=155,Y=v=>B-(v-lo)/(hi-lo)*130;let g=ln([40,B],[300,B],'m',1);[['最省',95,m,'#bfe3cf','g'],['你的罐子',215,S,'#f7d3d3','r']].forEach(([n,x,v,f,c])=>{g+=rc(x-30,Y(v),60,B-Y(v),f,c,1.4)+tx([x,Y(v)-9],fx(v,1),11,c)+tx([x,B+13],n,11)});if(s.z)g+=tx([40,182],'縱軸從 250 開始',9,'m','start');return g},i:s=>{const r=r0()*(1+s.p/100);return[['半徑',fx(r,1)+' 公分'],['表面積',fx(Sr(r),1)+' cm²'],['比最省多',fx((Sr(r)/Sr(r0())-1)*100,1)+'%']]},note:'看兩根長條：半徑在最佳值附近晃動，高度差很小。最低點切線水平，所以偏一點幾乎不多花。'});
F.flat=()=>{const o={x:[.6,1.5],y:[0,20],w:300,h:180,L:34,xt:[.6,.8,1,1.2,1.4],yt:[5,10,15,20],xl:'t',yl:'多用%'};return svg('0 0 300 180',plt(o,(P,fn)=>{let g=fn(t=>((t*t+2/t)/3-1)*100,'b',.6,1.5,2.2);[.8,.9,1,1.1,1.2].forEach(t=>g+=cr(P(t,((t*t+2/t)/3-1)*100),3,'r'));return g+tx(P(1,9.5),'最低點附近很平',11,'r')}),'半徑偏離時多用的材料百分比')};
/* 頂底較厚 */
const thickO={v:'0 0 330 190',s:{k:10,pit:18},rot:1,loop:['k',10,30,3],sl:[['k','蓋厚是側壁的',10,30,1,v=>fx(v/10,1)+' 倍']],d:s=>{const k=s.k/10,r=r0(330,k),h=hv(r);return can3(s,[80,92],9,r,h,{lid:'#f3d5b0'})+tx([80,183],`r ${fx(r,1)}，h ${fx(h,1)}`,10)+tx([238,56],s.q?`蓋厚 ${fx(k,1)} 倍`:`h = 2 × ${fx(k,1)} × r`,13,'b')+tx([238,86],s.q?'h ÷ r ＝？':`h ÷ r = ${fx(2*k,1)}`,13)+tx([238,126],'甲罐實測',10,'m')+tx([238,142],'h ÷ r ≈ 3.5',11,'m')},i:s=>{const k=s.k/10,r=r0(330,k);return[['最省半徑',fx(r,1)+' 公分'],['高',fx(hv(r),1)+' 公分'],['換算用料',fx(Sr(r,330,k),1)]]},note:'看罐子形狀：蓋子愈厚愈貴，最省的做法是把蓋子縮小、身體拉高。換算用料是蓋子面積乘厚度倍數，再加側面。'};
D.thick=dm('上下蓋比較厚的時候',thickO);
D.thickS=dm('上下蓋比較厚的時候',{...thickO,s:{k:10,pit:18,q:1}});
F.thick=()=>{let g='';[[1,60],[1.5,160],[2,262]].forEach(([k,x])=>{const r=r0(330,k);g+=front(x,135,r,hv(r),10)+tx([x,157],`蓋厚 ${k} 倍`,11)+tx([x,173],`h = ${2*k}r`,11,'b')});return svg('0 0 320 182',g,'蓋子愈厚，最省的罐子愈瘦高')};
/* 剪圓片 */
const R3=Math.sqrt(3);
const sheet=(x,y,hex,n=1)=>{let g=rc(x,y,128,112,'#e6e9ee','k',1.2);const a=16;if(!hex){for(let i=0;i<4;i++)for(let j=0;j<3;j++){const p=[x+a+i*2*a,y+a+j*2*a+8];g+=cr(p,a,'f','b',1.2)}g+=rc(x+32,y+40,32,32,'n','r',2)}else{for(let j=0;j<4;j++)for(let i=0;i<4;i++){const cx=x+16+i*32+(j%2?16:0),cy=y+16+j*R3*16;if(cx+16<=x+129&&cy+16<=y+112)g+=cr([cx,cy],a,'f','b',1.2)}g+=pg(ngon(6,32/R3,[x+64,y+16+R3*16],90),'n','r',2)}return g};
F.cut=()=>svg('0 0 300 150',sheet(12,8,0)+sheet(160,8,1)+tx([76,134],'方格排列：用到 78.5%',10)+tx([224,134],'六角排列：用到 90.7%',10),'兩種剪圓片的排法');
D.cut=dm('剪下的邊角料也要錢',{v:'0 0 330 190',s:{m:1,pit:18},rot:1,ch:[['m',['不計邊角料','方格排列','六角排列']]],d:s=>{const c=[2*PI,8,4*R3][s.m],r=Math.cbrt(330/c),h=hv(r);let g=s.m?sheet(8,30,s.m==2):cr([72,86],40,'f','b',1.4)+tx([72,142],'只算圓片本身',11);return g+can3(s,[222,88],9,r,h)+tx([222,180],`r ${fx(r,1)}，h ${fx(h,1)}`,11)+tx([300,30],`h÷r=${fx(h/r,2)}`,10,'b','end')},i:s=>{const c=[2*PI,8,4*R3][s.m],r=Math.cbrt(330/c);return[['每個蓋子要付',['πr²','4r²','2√3 r²'][s.m]],['最省的 h ÷ r',fx(hv(r)/r,2)],['總用料',fx(c*r*r+660/r,1)+' cm²']]},note:'紅框是每個圓片分到的那一塊材料。側面是長方形，可以剛好裁完。'});
/* 不同容器 */
const sh=(m,a)=>m==0?2*PI*a*a+660/a:m==1?PI*a*a+660/a:2*a*a+1320/a,best=[Math.cbrt(165/PI),Math.cbrt(330/PI),Math.cbrt(330)];
const box=(s,c,k,a,h)=>{const q=prj(s,k,c),V=[];for(const z of[-h/2,h/2])V.push([-a/2,-a/2,z],[a/2,-a/2,z],[a/2,a/2,z],[-a/2,a/2,z]);return solid(V,[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]],q,{fill:'f',op:.8,dash:0})};
D.shape=dm('有蓋、無蓋、紙盒',{v:'0 0 330 190',s:{m:0,a:40,pit:22},rot:1,ch:[['m',['有蓋圓柱','無蓋圓柱','方底紙盒']]],sl:[['a','半徑或底邊長',30,90,1,v=>fx(v/10,1)+' 公分']],d:s=>{const a=s.a/10,m=s.m,h=m==2?330/(a*a):hv(a);const o={x:[2,10],y:[150,500],w:200,h:185,L:30,xt:[2,4,6,8,10],yt:[200,300,400,500],xl:m==2?'a':'r',yl:'S'};const big=Math.max(h,2*a),k=Math.min(6,95/big);return (m==2?box(s,[62,88],k,a,h):can3(s,[62,88],k,a,h,{open:m==1}))+tx([62,180],`高 ${fx(h,1)}`,10)+`<g transform="translate(128,3)">${plt(o,(P,fn)=>fn(x=>sh(m,x),'b',2.2,9.8,2.2)+(sh(m,a)<=500?cr(P(a,sh(m,a)),4,'r'):''))}</g>`},ed:(s,k)=>{if(k=='m')s.a=s.m==2?60:40;if(s.m<2&&s.a>70)s.a=70},i:s=>{const a=s.a/10,m=s.m;return[['表面積',fx(sh(m,a),1)+' cm²'],['這種容器的最小值',fx(sh(m,best[m]),1)],[m==2?'高 ÷ 底邊':'高 ÷ 半徑',fx((m==2?330/(a*a):hv(a))/a,2)]]},note:'三種容器的容積都是 330 毫升。圓柱的半徑最多拉到 7 公分。'});
F.shape=()=>{const k=9,r1=best[0],r2=best[1],a=best[2];let g=front(55,115,r1,hv(r1),k)+front(160,115,r2,hv(r2),k)+`<ellipse cx="160" cy="${X6(115-r2*k)}" rx="${X6(r2*k)}" ry="${X6(r2*k*.22)}" fill="#8d9bb0" stroke="${CL.k}" stroke-width="1.2"/>`;const s=a*k,x=243,y=115;g+=rc(x,y-s,s,s,'#dde6f6','k',1.2)+pg([[x,y-s],[x+14,y-s-11],[x+s+14,y-s-11],[x+s,y-s]],'#f4f7fc','k',1.2)+pg([[x+s,y-s],[x+s+14,y-s-11],[x+s+14,y-11],[x+s,y]],'#c5d3ee','k',1.2);[['有蓋圓柱','h = 2r','S 約 264',55],['無蓋圓柱','h = r','S 約 210',160],['方底紙盒','正方體','S 約 287',275]].forEach(([n,p,q,x])=>g+=tx([x,142],n,11)+tx([x,158],p,11,'b')+tx([x,174],q,10,'m'));return svg('0 0 330 182',g,'三種容器最省料的形狀')};
/* 堆疊 */
F.stack=()=>{let g=rc(14,16,120,104,'n','k',2);for(let i=0;i<5;i++)for(let j=0;j<4;j++)g+=cr([26+i*24,29+j*26],12,'f','b',1.2);g+=rc(172,16,132,104,'n','k',2);for(let j=0;j<4;j++)for(let i=0;i<(j%2?4:5);i++)g+=cr([184+i*24+(j%2?12:0),28+j*R3*12+9],12,'#f7ddc0','o',1.2);return svg('0 0 320 148',g+tx([74,135],'方格排：20 罐',11)+tx([238,135],'錯開排：蜂巢狀',11),'從上面看裝箱的兩種排法')};
F.axes=H.axes;
F.vs=()=>{let g='';[['甲罐',80,3.31,11.5],['同體積的最省罐',225,3.98,7.96]].forEach(([n,x,r,h])=>{g+=front(x,150,r,h,11)+tx([x,174],n,12)+tx([x,190],`半徑 ${fx(r,1)}，高 ${fx(h,1)}`,10,'m')});return svg('0 0 310 200',g,'甲罐和同體積的最省罐子')};
F.cut0=()=>svg('0 0 300 150',sheet(12,8,0)+sheet(160,8,1)+tx([76,136],'方格排列',11)+tx([224,136],'六角排列',11),'兩種剪圓片的排法');

H.cut=F.cut0;

/* 換數字練習 */
/* 先猜、排順序、一步步、配對 */
D.gsFlat=gs('猜猜看：半徑大三成',{q:'先不要看上面的圖。容積固定，半徑比最佳值大 $30\\%$，用料大約多百分之幾？',min:0,max:60,step:1,a:8,tol:2,f:v=>v+'%',r:'$t=1.3$ 時，$\\dfrac{t^2+\\frac{2}{t}}{3}\\approx1.08$，只多約 $7.6\\%$。'});
D.gsVs=gs('甲罐多用多少料？',{q:'兩罐體積都約 $396$。甲罐比最省罐多用百分之幾？',min:0,max:50,step:1,a:3,tol:2,f:v=>v+'%',r:'甲罐約 $308$，最省罐約 $298$。',v:'0 0 310 200',d:()=>F.vs().replace(/^<svg[^>]*>|<\/svg>$/g,'')});
/* ===== 會動的圖 ===== */
const ez=f=>f<0?0:f>1?1:f*f*(3-2*f),C3=[['甲（瘦高）',55,2.5],['乙（中間）',160,3.7],['丙（矮胖）',265,5]];
/* 引發：誰最省 */
D.askCan=ask('哪個罐子最省料？',{q:'三個罐子都裝 $330$ 毫升。哪一個用的鋁最少？',o:['甲（瘦高）','乙（中間）','丙（矮胖）','一樣多'],a:1,ms:2400,v:'0 0 320 290',
 d:t=>{let h='';C3.forEach(([n,x,r])=>{h+=front(x,170,r,hv(r),9)+tx([x,190],n,11);if(t<=0)return;const e=ez(t),a=2*PI*r*r,b=660/r,k=62/320,H1=b*k*e,H2=a*k*e,B=273;h+=rc(x-22,B-H1,44,H1,'f','b',1.4)+rc(x-22,B-H1-H2,44,H2,'#fbe3c0','o',1.4);if(t>=1)h+=tx([x,B-H1-H2-10],fx(a+b,0),12,r==3.7?'r':'k')});if(t>0)h+=tx([160,284],'藍：側面　橘：上下蓋（平方公分）',9,'m');return h},
 r:'乙約 $264$，甲約 $303$，丙約 $289$。瘦高的側面多，矮胖的蓋子大。'});
/* 胖瘦掃一遍：兩部分拉扯 */
D.sweep=dm('胖一點、瘦一點，料用在哪裡？',{v:'0 0 330 200',s:{t:0},loop:['t',0,1,.11],
 d:s=>{const r=3.9-1.5*Math.cos(2*PI*s.t),a=2*PI*r*r,b=660/r,k=150/400,B=172;let h=front(52,B,r,hv(r),8)+tx([52,190],'裝 330 毫升',10,'m');
  h+=rc(114,B-b*k,32,b*k,'f','b',1.4)+rc(114,B-(a+b)*k,32,a*k,'#fbe3c0','o',1.4)+tx([130,B-(a+b)*k-9],fx(a+b,0),12,'r')+tx([130,190],'用料',10);
  const o={x:[2,6],y:[0,400],w:165,h:185,L:28,xt:[2,3,4,5,6],yt:[100,200,300,400],xl:'r',yl:'S'};return h+`<g transform="translate(160,4)">${plt(o,(P,fn)=>fn(x=>660/x,'b',2,5.8,1.4)+fn(x=>2*PI*x*x,'o',2,5.8,1.4)+fn(x=>Sr(x),'r',2.2,5.8,2.2)+cr(P(r,a+b),4,'r')+cr(P(r,a),3,'o')+cr(P(r,b),3,'b'))}</g>`},
 i:s=>{const r=3.9-1.5*Math.cos(2*PI*s.t);return[['半徑',fx(r,1)+' 公分'],['上下蓋（橘）',fx(2*PI*r*r,0)],['側面（藍）',fx(660/r,0)],['合計（紅）',fx(Sr(r),0)]]},note:'看左邊兩色長條：變胖時橘色蓋子長高、藍色側面縮短。兩者相加先降後升，所以中間有最省的半徑。'});
/* 三項相乘固定，相加何時最小 */
D.amgm=dm('三塊料，什麼時候加起來最少？',{v:'0 0 330 200',s:{t:0},loop:['t',0,1,.1],
 d:s=>{const r=3.75-1.25*Math.cos(2*PI*s.t),V=[2*PI*r*r,330/r,330/r],k=150/320,B=170,eq=Math.abs(r-r0())<.12;let h=ln([10,B],[320,B],'m',1.2),y=B;
  [['2πr²','#fbe3c0','o'],['V÷r','f','b'],['V÷r','f','b']].forEach(([n,f,c],i)=>{const x=20+i*56,H=V[i]*k;h+=rc(x,B-H,40,H,f,c,1.4)+tx([x+20,B-H-9],fx(V[i],0),11,c)+tx([x+20,B+13],n,11);y-=H;h+=rc(248,y,44,H,f,c,1.4)});
  const m=B-Sr(r0())*k;return h+ln([196,m],[320,m],'r',1.2,DS)+tx([214,m-8],'最低 264',9,'r')+tx([270,y-9],fx(Sr(r),0),12,'r')+tx([270,B+13],'三塊疊起來',10)+(eq?tx([95,28],'三塊一樣高',13,'r'):'')},
 i:s=>{const r=3.75-1.25*Math.cos(2*PI*s.t);return[['半徑',fx(r,1)+' 公分'],['三項相乘','固定是 2πV²'],['三項相加',fx(Sr(r),0)]]},note:'看三根長條：乘起來固定，疊起來的高度卻會變。三根一樣高時總高最低，也就是蓋子一片等於側面一半。'});
/* 方格排法滑成錯開排 */
D.pack=dm('把圓片錯開排，省下什麼？',{v:'0 0 330 190',s:{t:0},loop:['t',0,1.8,.35],
 d:s=>{const f=ez(s.t),a=17,dy=2*a-(2-R3)*a*f,x0=22,x1=184,y0=28;const board=(x,f,dy)=>{let g='';for(let j=0;j<4;j++)for(let i=0;i<3;i++){const c=[x+a+i*2*a+(j%2)*a*f,y0+a+j*dy];g+=cr(c,a,'f','b',1.4)+cr(c,1.8,'k')}const H=2*a+3*dy;return g+rc(x,y0,6*a+a*f,H,'n','r',1.6,DS)+ln([x+a,y0+a],[x+a+a*f,y0+a+dy],'o',2)+ln([x+a,y0+a],[x+3*a,y0+a],'o',2)};
  return board(x0,0,2*a)+board(x1,f,dy)+tx([x0+51,14],'方格排',12)+tx([x1+59,14],f<.99?'慢慢錯開':'錯開排（六角）',12)+tx([165,182],'橘線：兩個相鄰圓心的距離都是 2r',10,'o')},
 i:s=>{const f=ez(s.t);return[['上下兩排圓心的高度差','r 的 '+fx(2-(2-R3)*f,2)+' 倍']]},note:'看下面一排：它嵌進上一排的凹處，排距從 2r 縮到約 1.73r。圓沒有變，占的板子變小，浪費就少。'});
/* 同容積的三種形狀 */
D.askShape=ask('同樣裝 330，誰的外皮最少？',{q:'球、有蓋圓柱、正方體，各用最省的尺寸。哪一個表面積最小？',o:['正方體','有蓋圓柱','球'],a:2,ms:2200,v:'0 0 330 250',
 d:t=>{const k=9,rs=Math.cbrt(990/(4*PI)),rc0=r0(),a=Math.cbrt(330);let h=cr([60,115-rs*k],rs*k,'#dde6f6','k',1.2)+`<ellipse cx="60" cy="${X6(115-rs*k)}" rx="${X6(rs*k)}" ry="${X6(rs*k*.28)}" fill="none" stroke="${CL.m}" stroke-width="1" stroke-dasharray="3 3"/>`+front(160,110,rc0,2*rc0,k);
  const q=a*k,x=236,y=115;h+=rc(x,y-q,q,q,'#dde6f6','k',1.2)+pg([[x,y-q],[x+14,y-q-11],[x+q+14,y-q-11],[x+q,y-q]],'#f4f7fc','k',1.2)+pg([[x+q,y-q],[x+q+14,y-q-11],[x+q+14,y-11],[x+q,y]],'#c5d3ee','k',1.2);
  [['球',60,4*PI*rs*rs],['有蓋圓柱',160,Sr(rc0)],['正方體',272,6*a*a]].forEach(([n,x,S],i)=>{h+=tx([x,134],n,11);if(t<=0)return;const H=S*.27*ez(t);h+=rc(x-22,236-H,44,H,'f','b',1.4);if(t>=1)h+=tx([x,236-H-9],'約 '+fx(S,0),11,i?'k':'r')});if(t>0)h+=tx([165,245],'表面積（平方公分）',9,'m');return h},
 r:'球約 $231$，有蓋圓柱約 $264$，正方體約 $287$。'});

/* 加大一點半徑：多出的蓋子和省下的側面 */
D.ring=dm('半徑加大一點點，多了什麼、少了什麼？',{v:'0 0 330 200',s:{t:0},loop:['t',0,1,.1],
 d:s=>{const r=3.75-1.25*Math.cos(2*PI*s.t),h=hv(r),up=4*PI*r*.1,down=2*330/(r*r)*.1,eq=Math.abs(r-r0())<.12,k=8,w=r*k,H=h*k,x=70,B=170,e=w*.22;
  let g=front(x,B,r,h,k)+`<ellipse cx="${x}" cy="${X6(B-H)}" rx="${X6(w+3)}" ry="${X6(e+2)}" fill="none" stroke="${CL.o}" stroke-width="4"/>`+`<ellipse cx="${x}" cy="${X6(B)}" rx="${X6(w+3)}" ry="${X6(e+2)}" fill="none" stroke="${CL.o}" stroke-width="4"/>`+tx([x,192],'裝 330 毫升',10,'m');
  [[180,up,'蓋子多','#fbe3c0','o'],[260,down,'側面省','f','b']].forEach(([px,v,n,f,c])=>{const L=v*10;g+=rc(px-25,160-L,50,L,f,c,1.4)+tx([px,160-L-9],fx(v,1),12,c)+tx([px,174],n,11)});
  return g+ln([145,160],[300,160],'m',1.2)+tx([220,16],eq?'剛好打平：h＝2r':up<down?'省得多：再胖一點':'花得多：瘦一點好',13,eq?'r':'k','middle','z')+tx([220,193],'半徑每加 0.1 公分（平方公分）',9,'m')},
 i:s=>{const r=3.75-1.25*Math.cos(2*PI*s.t);return[['半徑',fx(r,1)+' 公分'],['高',fx(hv(r),1)+' 公分'],['高 ÷ 直徑',fx(hv(r)/(2*r),2)]]},note:'看兩根長條：橘色是蓋子多出的環，藍色是側面省下的量。一樣高時再胖再瘦都不划算，這時高等於直徑。'});

/* 照片疊圖：罐子上的 r、h、圓周（照片斜著拍，大約） */
const EL75=(cx,cy,a,b)=>Array.from({length:73},(_,i)=>{const q=-Math.PI/2+i*Math.PI/36;return[cx+a*Math.cos(q),cy+b*Math.sin(q)]});
D.phTin=pho('ph-7-5-tin','鐵罐的哪裡是圓、哪裡是側面？',{play:['t',0,1,.2],o:t=>{if(t<=0)return'';const u=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));let h='';
 const s=u(.6,.8);if(s>0)h+=`<g opacity="${X6(s*.35)}">${pg(EL75(456,197,283,128).slice(18,55).reverse().concat(EL75(455,867,263,163).slice(18,55)),'b','n')}</g>`;
 h+=hl(hp(EL75(456,197,283,128),u(0,.25)),'o',9);if(t>.25)h+=hl(hp(EL75(455,867,263,163),u(.25,.45)),'o',9);
 if(t>.45){h+=hl(hp([[456,197],[739,193]],u(.45,.6)),'r',9)+hl(hp([[739,197],[719,866]],u(.45,.6)),'r',9);if(t>.55)h+=cr([456,197],11,'r')+ht([595,180],'r',62,'r')+ht([782,540],'h',62,'r')}
 if(t>.8)h+=ht([455,385],'上下兩個圓：2πr²',46,'o')+ht([455,600],'側面：2πr × h',54,'b');return h},note:'看橘色兩圈和紅線：兩個圓加一圈側面。側面攤平時，長是一圈圓周 2πr，寬是 h。照片斜著拍，圓看起來是橢圓，位置是大約的。'});

});
