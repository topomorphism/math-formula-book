U('11-5',(D,F,H)=>{
const n2=v=>+(+v).toFixed(2);
/* 方蓋（半徑 1），只畫看得到的面；zc 是切到的高度 */
const cap=(Q,o={})=>{const N=16,zc=o.zc??1,top=Math.asin(Math.max(-1,Math.min(1,zc))),lv=[];for(let i=0;i<=N;i++)lv.push(-Math.PI/2+(top+Math.PI/2)*i/N);
 const see=v=>Q(v)[2]-Q([0,0,0])[2]<-1e-9,P=(x,y,z)=>Q([x,y,z]);let h='',edge='';
 const F=[[1,0],[-1,0],[0,1],[0,-1]];
 F.forEach(([sx,sy])=>{for(let i=0;i<N;i++){const a=lv[i],b=lv[i+1],m=(a+b)/2;if(!see([sx*Math.cos(m),sy*Math.cos(m),Math.sin(m)]))continue;
  const pts=[a,b].map((t,j)=>{const w=Math.cos(t),z=Math.sin(t),L=sx?[[sx*w,-w,z],[sx*w,w,z]]:[[-w,sy*w,z],[w,sy*w,z]];return j?L.reverse():L}).flat().map(p=>P(...p));
  const c=sx?(sx>0?'#c9d8f7':'#dfe8fb'):(sy>0?'#f6cfc8':'#fbe2de');h+=`<polygon points="${pts.map(p=>n2(p[0])+','+n2(p[1])).join(' ')}" fill="${c}" stroke="${c}" stroke-width=".8"/>`;if(i&&i%2==0)h+=ln(pts[0],pts[1],'m',.7)}});
 for(const sx of[1,-1])for(const sy of[1,-1])for(let i=0;i<N;i++){const a=lv[i],b=lv[i+1],m=(a+b)/2,c=Math.cos(m),s=Math.sin(m);if(see([sx*c,0,s])||see([0,sy*c,s]))edge+=ln(P(sx*Math.cos(a),sy*Math.cos(a),Math.sin(a)),P(sx*Math.cos(b),sy*Math.cos(b),Math.sin(b)),'k',1.3)}
 if(zc<1){const w=Math.sqrt(1-zc*zc);h+=pg([P(-w,-w,zc),P(w,-w,zc),P(w,w,zc),P(-w,w,zc)],'#f4c9a0','k',1.3)}
 return h+edge};
const wire=(Q,axis)=>{let h='';const L=1.9,pt3=(t,u)=>axis?[Math.cos(t),u,Math.sin(t)]:[u,Math.cos(t),Math.sin(t)],col=axis?'b':'r';
 for(const u of[-L,L]){const P=[];for(let i=0;i<=32;i++)P.push(Q(pt3(i*Math.PI/16,u)));h+=pt(P,col,1.2)}
 for(let i=0;i<8;i++){const t=i*Math.PI/4;h+=ln(Q(pt3(t,-L)),Q(pt3(t,L)),col,.7,'opacity=".55"')}return h};
const pipes=(yaw,pit,c=[165,90],k=52)=>{const Q=prj({yaw,pit},k,c);return cap(Q)+wire(Q,0)+wire(Q,1)};
F.pipes=()=>svg('0 0 330 180',pipes(-55,28),'兩根垂直相交的圓柱');
const wires=()=>{const Q=prj({yaw:-55,pit:28},52,[165,90]);return wire(Q,0)+wire(Q,1)};
F.pipesW=()=>svg('0 0 330 180',wires(),'兩根垂直相交的圓管');H.pipes=F.pipesW;
/* 切片：左 3D，右俯視 */
const sq=(cx,cy,a,fill,col='k')=>rc(cx-a,cy-a,2*a,2*a,fill,col,1.4);
const slc=(z,lab)=>{const Q=prj({yaw:-55,pit:25},58,[88,92]),w=Math.sqrt(Math.max(1-z*z,0));let h=cap(Q,{zc:z})+sq(248,86,60,'n','m')+(w>0?sq(248,86,60*w,'#f4c9a0'):cr([248,86],2,'k'))+tx([248,14],'切口（由上看）',10)+tx([88,172],'高度 z 以上切掉',9,'m');if(lab)h+=tx([248,162],'邊長 '+fx(2*w*5,1),11)+tx([248,178],'r＝5 時',9,'m');return h};
D.slice=dm('水平切一刀（r＝5）',{v:'0 0 330 188',s:{z:30},loop:['z',-49,49,16],sl:[['z','高度 z',-49,49,1,v=>fx(v/10,1)]],d:s=>slc(s.z/50,1),
 i:s=>{const z=s.z/10;return[['邊長 $2\\sqrt{25-z^2}$',fx(2*Math.sqrt(25-z*z),1)],['面積',fx(4*(25-z*z),0)]]}});
D.sliceC=dm('水平切一刀',{v:'0 0 330 188',s:{z:30},loop:['z',-49,49,16],sl:[['z','高度 z',-49,49,1,v=>fx(v/10,1)]],d:s=>slc(s.z/50,0),i:s=>'切口是什麼形狀？邊長怎麼用 $r$、$z$ 寫？'});
F.slice=dfig(D.slice,{});
/* 階梯模型 */
const stack=()=>{const Q=prj({yaw:-55,pit:22},60,[165,88]);let h='';for(let i=0;i<10;i++){const z0=-1+i*.2,m=z0+.1,w=Math.sqrt(1-m*m),z1=z0+.2;const V=[[-w,-w],[w,-w],[w,w],[-w,w]];
 for(let j=0;j<4;j++){const p=V[j],q=V[(j+1)%4],n=[(p[0]+q[0])/2,(p[1]+q[1])/2,0];if(Q(n)[2]-Q([0,0,0])[2]<0)h+=pg([Q([...p,z0]),Q([...q,z0]),Q([...q,z1]),Q([...p,z1])],j%2?'#c9d8f7':'#f6cfc8','k',.8)}h+=pg(V.map(p=>Q([...p,z1])),'#fdf0dc','k',.8)}return h};
F.stack=()=>svg('0 0 330 176',stack(),'十層正方形疊成的方蓋');
/* 展開圖 */
const lens=(cx,cy,r,col='k',fill='f',w=1.4)=>{const P=[],B=[];for(let i=0;i<=40;i++){const t=-Math.PI/2+Math.PI*i/40;P.push([cx+r*Math.cos(t),cy+r*t]);B.push([cx-r*Math.cos(t),cy+r*t])}return pg([...P,...B.reverse()],fill,col,w)};
D.net=dm('四片展開圖',{v:'0 0 330 190',s:{r:20},sl:[['r','半徑 r',10,30,1,v=>fx(v/10,1)+' 公分']],
 d:s=>{const r=s.r*1.3;let h='';for(let i=0;i<4;i++)h+=lens(165+(i-1.5)*2*r,92,r,'k',i%2?'#f8d7d2':'#dfe8fb');return h+ln([165-4*r,92],[165+4*r,92],'m',.7,DS)+tx([165,182],'虛線是最寬處；相鄰兩片在此相接',9,'m')},
 i:s=>[['每片最寬 $2r$',fx(s.r/5,1)+' 公分'],['每片長 $\\pi r$',fx(Math.PI*s.r/10,1)+' 公分']]});
F.net=dfig(D.net,{});
H.netH=()=>{let h='';for(let i=0;i<4;i++)h+=lens(23+i*44,36,22,'#000000','n',.4);return svg('0 0 178 72',h,'四片展開圖')};
/* 內切圓 */
const inb=(z,show)=>{const w=Math.sqrt(Math.max(1-z*z,0)),Y=92-z*66;let h=cr([80,92],66,'f','b',1.4)+ln([14,Y],[146,Y],'r',1.4,DS)+ln([80-66*w,Y],[80+66*w,Y],'r',3)+tx([80,14],'側面看球',10)+tx([250,14],'這一層由上看',10)+sq(250,92,66,'n','m');
 h+=sq(250,92,66*w,'#f4c9a0')+cr([250,92],66*w,'f','b',1.4);return h+(show?tx([250,176],'圓／正方形＝π／4',10):tx([80,176],'高度可調',9,'m'))};
D.inball=dm('球的切口和方蓋的切口',{v:'0 0 330 188',s:{z:40},loop:['z',-90,90,30],sl:[['z','高度 z',-90,90,1,v=>fx(v/100)+' r']],d:s=>inb(s.z/100,0),i:s=>{const a=1-(s.z/100)**2;return[['圓面積',fx(a)+'πr²'],['正方形面積',fx(4*a)+'r²']]}});
F.inball=dfig(D.inball,{});H.sqblank=()=>svg('0 0 200 200',sq(100,100,90,'n','k')+ln([10,100],[190,100],'m',.6,DS)+ln([100,10],[100,190],'m',.6,DS),'正方形');
/* 推斜的紙牌 */
const deck=(k,hi)=>{let h='';for(let i=0;i<14;i++){const y=22+i*10,c=i==hi?'#f4c9a0':i%2?'f':'#fdf0dc';h+=rc(42,y,70,9,c,'k',.8)+rc(203+(13-i)*k-6.5*k,y,70,9,c,'k',.8)}const y=26.5+hi*10;return h+ln([20,y],[310,y],'r',1,DS)+ln([20,22],[310,22],'m',.7)+ln([20,161],[310,161],'m',.7)+tx([77,12],'直直疊',10)+tx([238,12],'推斜',10)+tx([77,175],'每張寬 70',9)+tx([238,175],'每張寬還是 70',9)};
D.shear=dm('兩疊一樣的紙牌',{v:'0 0 330 188',s:{t:.2},loop:['t',0,1,.12],d:s=>deck(6*Math.sin(2*Math.PI*s.t),Math.floor((s.t*3%1)*14)),i:s=>[['同一高度','兩邊一樣寬'],['張數','都是 14 張']],note:'橘色是同一高度的兩張。看它們的寬度有沒有差別。'});
F.shear=dfig(D.shear,{t:.2});
/* 八分之一 */
const eighth=(z,lab)=>{const Q=prj({yaw:-55,pit:25},100,[72,132]),X=(x,y,zz)=>Q([x-.5,y-.5,zz]),w=Math.sqrt(Math.max(1-z*z,0));let h='';
 const C=[[0,0],[1,0],[1,1],[0,1]];C.forEach((p,i)=>{const q=C[(i+1)%4];h+=ln(X(...p,0),X(...q,0),'m',.8)+ln(X(...p,1),X(...q,1),'m',.8)+ln(X(...p,0),X(...p,1),'m',.8)});
 h+=pg(C.map(p=>X(...p,z)),'#d5dde5','k',1)+pg([X(0,0,z),X(w,0,z),X(w,w,z),X(0,w,z)],'#f8d7d2','r',1.3);
 for(const[a,b]of[[1,0],[1,1],[0,1]]){const P=[];for(let i=0;i<=20;i++){const t=i/20*Math.PI/2;P.push(X(a*Math.cos(t),b*Math.cos(t),Math.sin(t)))}h+=pt(P,'r',1.2)}
 const x0=200,y0=34,u=110;h+=rc(x0,y0,u,u,'#d5dde5','k',1.2)+(w>0?rc(x0,y0+u*(1-w),u*w,u*w,'#f8d7d2','r',1.3):'')+tx([x0+u/2,18],'這一層由上看',10)+tx([x0+u/2,162],'紅：方蓋　灰：剩下',9)+tx([72,178],'小立方體邊長 r',9,'m');
 if(lab)h+=tx([x0+u/2,178],'剩下面積＝'+fx(z*z)+' r²',10);return h};
D.eighth=dm('立方體減掉八分之一方蓋',{v:'0 0 330 188',s:{z:60},loop:['z',0,100,16],sl:[['z','高度 z',0,100,1,v=>fx(v/100)+' r']],d:s=>eighth(s.z/100,1),i:s=>{const z=s.z/100;return[['方蓋切口',fx(1-z*z)+' r²'],['剩下',fx(z*z)+' r²']]}});
D.eighthC=dm('立方體減掉八分之一方蓋',{v:'0 0 330 188',s:{z:60},loop:['z',0,100,16],sl:[['z','高度 z',0,100,1,v=>fx(v/100)+' r']],d:s=>eighth(s.z/100,0),i:s=>'紅色方形邊長是多少？灰色面積呢？'});
F.eighthF=dfig(D.eighth,{z:60});F.eighth=F.eighthF;H.eighthH=()=>svg('0 0 330 188',eighth(.6,0).replace('紅：方蓋　灰：剩下','內側方形：方蓋切口'),'小立方體與八分之一方蓋');
/* 三個四角錐拼立方體 */
const pyr=(s,gap)=>{const Q=prj(s,73,[165,98]);const faces=[];[[0,'#c9d8f7'],[1,'#f6cfc8'],[2,'#f4c9a0']].forEach(([ax,col])=>{const off=[0,0,0];off[ax]=gap;const P=(a,b)=>{const v=[0,0,0];v[ax]=1;v[(ax+1)%3]=a;v[(ax+2)%3]=b;return v};
 const ap=[0,0,0],B=[P(0,0),P(1,0),P(1,1),P(0,1)],F=[B,...B.map((p,i)=>[ap,p,B[(i+1)%4]])];F.forEach(f=>{const W=f.map(v=>v.map((x,i)=>x-.5+off[i]));const q=W.map(Q);faces.push({q,col,d:sumA(q.map(p=>p[2]))/q.length})})});
 return faces.sort((a,b)=>b.d-a.d).map(f=>pg(f.q,f.col,'k',.9,'fill-opacity=".85"')).join('')};
const pyrCfg=()=>({v:'0 0 330 196',rot:1,s:{yaw:-50,pit:22,t:.3},loop:['t',0,1,.15],d:s=>pyr(s,.6*Math.max(0,Math.min(1,.5-.85*Math.cos(2*Math.PI*s.t))))});
D.pyr=dm('三個四角錐',{...pyrCfg(),i:s=>'三個顏色的四角錐全等，合起來沒有縫隙也沒有重疊。可拖曳旋轉。'});
D.pyrC=dm('三個一樣的立體',{...pyrCfg(),s:{yaw:-50,pit:22,t:0}});
F.pyr=dfig(D.pyr,{});
/* 黎曼和 */
D.riem=dm('階梯體積（r＝1）',{v:'0 0 330 180',s:{n:6},loop:['n',3,41,4],sl:[['n','層數',3,40,1,v=>Math.floor(v)+' 層']],
 d:s=>{const n=Math.min(40,Math.floor(s.n)),R=75,d=2*R/n;let h='';for(let i=0;i<n;i++){const z=-1+(i+.5)*2/n,w=Math.sqrt(1-z*z)*R;h+=rc(150-w,165-(i+1)*d,2*w,d,'f','b',.8)}return h+cr([150,90],R,'n','r',1.6)+tx([283,80],'藍：各層',9,'b')+tx([283,100],'紅：側面輪廓',9,'r')},
 i:s=>{const n=Math.min(40,Math.floor(s.n));let S=0;for(let i=0;i<n;i++){const z=-1+(i+.5)*2/n;S+=4*(1-z*z)*2/n}return[['階梯體積',fx(S,2)],['方蓋體積','約 5.33']]}});
F.riem=dfig(D.riem,{});
D.area=dm('一片的面積（r＝1）',{v:'0 0 330 180',s:{n:8},loop:['n',4,41,4],sl:[['n','切成幾條',4,40,1,v=>Math.floor(v)+' 條']],
 d:s=>{const n=Math.min(40,Math.floor(s.n)),r=52,d=Math.PI*r/n;let h='';for(let i=0;i<n;i++){const t=-Math.PI/2+(i+.5)*Math.PI/n,w=r*Math.cos(t);h+=rc(120-w,90+r*t-d/2,2*w,d,'f','b',.7)}return h+lens(120,90,r,'r','n',1.6)+tx([260,80],'紅：一片的邊界',9,'r')+tx([260,100],'藍：細長條',9,'b')},
 i:s=>{const n=Math.min(40,Math.floor(s.n));let S=0;for(let i=0;i<n;i++){const t=-Math.PI/2+(i+.5)*Math.PI/n;S+=2*Math.cos(t)*Math.PI/n}return[['一片面積',fx(S,2)],['四片合計',fx(4*S,2)]]}});
F.area=dfig(D.area,{});
/* 附件：同心正方形，viewBox 單位公釐 */
H.nest=()=>{let h='';[99.5,95.4,86.6,71.4,43.6].forEach(a=>{h+=rc(50-a/2,50-a/2,a,a,'n','k',.4)});return svg('0 0 100 100',h+ln([50,0],[50,100],'m',.2,DS)+ln([0,50],[100,50],'m',.2,DS),'五種正方形樣版')};

/* ===== 會動的圖 ===== */
const ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
/* 引發：兩根圓管，只留重疊，再轉到正上方 */
D.askShape=ask('兩根圓管重疊的部分是什麼形狀？',{q:'猜一個，再看重疊的部分。',o:['一顆球','四片彎面的立體','正立方體'],a:1,ms:3400,v:'0 0 330 190',d:t=>{const a=ez(t/.45),b=ez((t-.6)/.4),Q=prj({yaw:-55+55*b,pit:28+62*b},50,[165,95]),w=wire(Q,0)+wire(Q,1);return(a>0?`<g opacity="${n2(a)}">${cap(Q)}</g>`:'')+`<g opacity="${n2(1-.93*a)}">${w}</g>`+(b>.98?tx([270,95],'由上看是正方形',10):'')},r:'重疊部分是四片彎曲的面圍成的立體。轉到正上方看，輪廓是正方形，所以它不是球。'});
/* 三個方向 */
D.views=dm('繞著方蓋看三個方向',{v:'0 0 330 190',s:{t:.7},loop:['t',0,3,.3],d:s=>{const K=[[0,0],[-90,0],[0,90]],T=s.t%3,k=Math.floor(T),f=T-k,e=ez((f-.55)/.45),A=K[k],B=K[(k+1)%3],Q=prj({yaw:A[0]+(B[0]-A[0])*e,pit:A[1]+(B[1]-A[1])*e},66,[100,96]),cur=e<.02?k:e>.98?(k+1)%3:-1;let h=cap(Q);if(cur==2)h+=rc(34,30,132,132,'n','r',2.4);else if(cur>=0)h+=cr([100,96],66,'n','r',2.4);const N=['沿 y 軸看','沿 x 軸看','由上往下'];for(let i=0;i<3;i++){const y=34+i*62,c=i==cur?'r':'l',w=i==cur?2.4:1.2;h+=i==2?rc(226,y-18,36,36,'n',c,w):cr([244,y],19,'n',c,w);h+=tx([298,y],N[i],9,i==cur?'r':'k')}return h},note:'停下來的時候看紅框：兩次是圓，一次是正方形。'});
/* 弦長 → 兩條長帶 → 正方形 */
D.chord=dm('兩條一樣寬的長帶',{v:'0 0 330 190',s:{t:.1},loop:['t',0,1,.13],d:s=>{const z=.9*Math.sin(2*Math.PI*s.t),w=Math.sqrt(1-z*z),R=62,O=[76,98],Y=O[1]-z*R,C=[245,98],a=R*w;return cr(O,R,'f','b',1.4)+ln([O[0]-a,Y],[O[0]+a,Y],'m',1.4)+ln([O[0],Y],[O[0]+a,Y],'r',3.4)+ln(O,[O[0],Y],'g',2.4)+ln(O,[O[0]+a,Y],'k',1.6)+cr(O,2.6,'k')+tx([O[0]+a/2,Y+(z>=0?-9:9)],'w',11,'r')+tx([O[0]-8,(O[1]+Y)/2],'z',11,'g')+tx([O[0]+a/2+8,(O[1]+Y)/2+(z>=0?7:-7)],'r',11)+tx([76,14],'沿管子看進去',10)+rc(C[0]-a,30,2*a,136,'#2f6fe0','n',0,'fill-opacity=".22"')+rc(C[0]-68,C[1]-a,136,2*a,'#d8483e','n',0,'fill-opacity=".22"')+rc(C[0]-a,C[1]-a,2*a,2*a,'n','k',2)+ln([C[0],C[1]],[C[0]+a,C[1]],'r',3.4)+tx([C[0]+a/2,C[1]-9],'w',11,'r')+tx([C[0],14],'這個高度由上看',10)+tx([C[0],178],'邊長 2w 的正方形',10)+tx([76,178],'w＝√(r²－z²)',11,'r')}});
/* 一層層疊起來 */
const stk=(Q,n,m)=>{let h='';const dz=2/n;for(let i=0;i<m;i++){const z0=-1+i*dz,z1=z0+dz,z=z0+dz/2,w=Math.sqrt(1-z*z),V=[[-w,-w],[w,-w],[w,w],[-w,w]],sw=n>20?.3:.8;for(let j=0;j<4;j++){const p=V[j],q=V[(j+1)%4],nn=[(p[0]+q[0])/2,(p[1]+q[1])/2,0];if(Q(nn)[2]-Q([0,0,0])[2]<0)h+=pg([Q([...p,z0]),Q([...q,z0]),Q([...q,z1]),Q([...p,z1])],j%2?'#c9d8f7':'#f6cfc8','k',sw)}h+=pg(V.map(p=>Q([...p,z1])),i==m-1&&m<n?'#f4c9a0':'#fdf0dc','k',sw)}return h};
D.build=dm('一層一層疊上去（r＝5 公分）',{v:'0 0 330 190',s:{t:1,m:0},ch:[['m',['10 層','20 層','40 層']]],loop:['t',0,1.45,.2],d:s=>{const n=[10,20,40][s.m],m=Math.floor(Math.min(1,s.t)*n+1e-6),Q=prj({yaw:-55,pit:22},64,[104,97]);let V=0;for(let i=0;i<m;i++){const z=-5+(i+.5)*10/n;V+=4*(25-z*z)*10/n}s.V=V;s.mm=m;const y=170-140*V/700;return stk(Q,n,m)+rc(240,30,30,140,'n','m',1)+rc(240,y,30,170-y,'#f4c9a0','k',1)+ln([232,170-140*2000/3/700],[282,170-140*2000/3/700],'r',1.6,DS)+tx([305,170-140*2000/3/700],'667',10,'r')+tx([255,182],'累積體積',9)},i:s=>[['已疊層數',Math.floor(Math.min(1,s.t)*[10,20,40][s.m]+1e-6)+' 層'],['累積體積',Math.round(s.V||0)+' 立方公分']],note:'紅色虛線是方蓋的體積，約 667 立方公分。'});
/* 一片攤平：圓柱面等長展開 */
const flat=e=>{const N=24,c=Math.cos,L=[],Rt=[],Q=prj({yaw:35+55*e,pit:25*(1-e)},52+10*(1-e),[165,95]),P=(th,u)=>{const Rr=1/Math.max(1e-4,1-e);return Q([1-Rr*(1-c(th/Rr)),u*c(th),Rr*Math.sin(th/Rr)])};for(let i=0;i<=N;i++){const th=-Math.PI/2+Math.PI*i/N;L.push(P(th,-1));Rt.push(P(th,1))}const g=1-3*e;let h=g>0?`<g opacity="${n2(g*.75)}">${cap(Q)}</g>`:'';h+=pg([...L,...Rt.reverse()],'#f8d7d2','r',2);for(let i=3;i<N;i+=3){const th=-Math.PI/2+Math.PI*i/N;h+=ln(P(th,-1),P(th,1),'m',.7)}return h};
const cmpL=(cx,cy,k,f,col)=>{const A=[],B=[];for(let i=0;i<=30;i++){const s=-Math.PI/2+Math.PI*i/30,w=f(s);A.push([cx+k*w,cy-k*s]);B.push([cx-k*w,cy-k*s])}return pt(A,col,1.6,DS)+pt(B,col,1.6,DS)};
D.askNet=ask('攤平後的邊界是哪一種線？',{q:'把一片彎曲的面攤平，邊界是哪一種線？',o:['圓弧','拋物線','餘弦曲線'],a:2,ms:3200,v:'0 0 330 190',d:t=>{const e=ez(t/.7);let h=flat(e);if(t>.8){const R=(Math.PI*Math.PI/4+1)/2;h+=cmpL(165,95,52,s=>Math.sqrt(R*R-s*s)-(R-1),'g')+cmpL(165,95,52,s=>1-4*s*s/Math.PI/Math.PI,'b')+tx([268,70],'紅：真正邊界',9,'r')+tx([268,90],'綠虛線：圓弧',9,'g')+tx([268,110],'藍虛線：拋物線',9,'b')}return h},r:'紅色邊界是餘弦曲線。圓弧比它胖，拋物線也比它寬一點。'});
D.unroll=dm('半寬跟著角度起伏',{v:'0 0 330 190',s:{t:.72},loop:['t',0,1.35,.17],d:s=>{const k=46,th=-Math.PI/2+Math.PI*Math.min(1,s.t),c=Math.cos(th),O=[52,98],p=[O[0]+k*c,O[1]-k*Math.sin(th)],C=[245,98],y=C[1]-k*th,A=[],B=[],arcP=[],full=[];for(let i=0;i<=30;i++){const a=-Math.PI/2+(th+Math.PI/2)*i/30;arcP.push([O[0]+k*Math.cos(a),O[1]-k*Math.sin(a)]);A.push([C[0]+k*Math.cos(a),C[1]-k*a]);B.push([C[0]-k*Math.cos(a),C[1]-k*a])}for(let i=0;i<=30;i++){const a=-Math.PI/2+Math.PI*i/30;full.push([O[0]+k*Math.cos(a),O[1]-k*Math.sin(a)])}return pt(full,'l',1.6)+ln([O[0],O[1]-k-8],[O[0],O[1]+k+8],'m',.8,DS)+pt(arcP,'b',3)+ln(O,p,'k',1.2)+ln([O[0],p[1]],p,'r',3.2)+cr(p,3.6,'b')+pt(A,'r',2)+pt(B,'r',2)+ln([C[0],C[1]-k*1.57],[C[0],C[1]+k*1.57],'b',2,DS)+ln([C[0]-k*c,y],[C[0]+k*c,y],'r',3.2)+cr([C[0],y],3.6,'b')+ln(p,[C[0]-k*c,y],'m',.6,DS)+tx([62,14],'沿管子看：繞圓走',10)+tx([C[0],10],'攤平的一片',10)+tx([152,180],'藍：走過的弧長　紅：半寬 r cos θ',9)}});
/* 一起縮放，比值不變 */
D.ratio=dm('兩個面積一起變',{v:'0 0 330 188',s:{t:.14},loop:['t',0,1,.11],d:s=>{const z=.96*Math.sin(2*Math.PI*s.t),w=Math.sqrt(1-z*z),R=52,S=4*w*w,C=Math.PI*w*w,H=110/4,pair=(c,a)=>sq(c[0],c[1],a,'#f4c9a0')+cr(c,a,'f','b',1.4);return pair([64,96],R*w)+pair([182,96],R)+tx([64,22],'實際大小',10)+tx([182,22],'放大到一樣大',10)+tx([182,166],'看起來完全沒變',9)+ln([250,150],[322,150],'k',1)+rc(258,150-H*S,22,H*S,'#f4c9a0','k',1)+rc(294,150-H*C,22,H*C,'f','b',1.2)+tx([269,162],'方',9)+tx([305,162],'圓',9)+tx([286,22],'面積',10)},i:s=>{const w2=1-(.96*Math.sin(2*Math.PI*s.t))**2;return[['正方形面積',fx(4*w2)+' r²'],['圓面積',fx(Math.PI*w2)+' r²'],['圓÷正方形',fx(Math.PI/4)]]}});
/* 兩個立體一層層蓋起來 */
D.twin=dm('同時往上蓋，每層一樣多',{v:'0 0 330 205',s:{t:.65},loop:['t',0,1.35,.17],d:s=>{const z=Math.min(1,s.t),N=16,m=Math.floor(z*N+1e-6),A=prj({yaw:-55,pit:24},68,[82,104]),B=prj({yaw:-55,pit:24},68,[248,104]);const X=(Q,x,y,h)=>Q([x-.5,y-.5,h]);let h='';for(const Q of[A,B]){const C=[[0,0],[1,0],[1,1],[0,1]];C.forEach((p,i)=>{const q=C[(i+1)%4];h+=ln(X(Q,...p,0),X(Q,...q,0),'m',.7)+ln(X(Q,...p,1),X(Q,...q,1),'m',.7)+ln(X(Q,...p,0),X(Q,...p,1),'m',.7)})}const Lp=(a,hh)=>{const w=Math.sqrt(Math.max(0,1-a*a));return[[w,0],[1,0],[1,1],[0,1],[0,w],[w,w]].map(p=>X(A,...p,hh))},Sp=(a,hh)=>[[0,0],[a,0],[a,a],[0,a]].map(p=>X(B,...p,hh));for(let i=1;i<=m;i++){const a=i/N;h+=pg(Lp(a,a),'#d5dde5','m',.6,'fill-opacity=".75"')+pg(Sp(a,a),'#f4c9a0','m',.6,'fill-opacity=".75"')}h+=pg(Lp(z,z),'#aebccb','k',1.6)+pg(Sp(z,z),'#ef8a34','k',1.6);return h+tx([82,14],'立方體挖掉方蓋',10)+tx([248,14],'倒立四角錐',10)+tx([165,188],'高度 z＝'+fx(z)+' r',10)+tx([82,201],'L 形＝'+fx(z*z)+' r²',10)+tx([248,201],'正方形＝'+fx(z*z)+' r²',10)}});
/* 八塊合一 */
const oct=(Q,sx,sy,sz,off)=>{const N=8,P=(x,y,z)=>Q([sx*(x+off),sy*(y+off),sz*(z+off)]),see=n=>Q([sx*n[0],sy*n[1],sz*n[2]])[2]-Q([0,0,0])[2]<-1e-9,c=Math.cos,sn=Math.sin,T=i=>Math.PI/2*i/N;let h='';
 if(see([-1,0,0]))h+=pg([P(0,0,0),...Array.from({length:N+1},(_,i)=>P(0,c(T(i)),sn(T(i))))],'#d5dde5','k',.9);
 if(see([0,-1,0]))h+=pg([P(0,0,0),...Array.from({length:N+1},(_,i)=>P(c(T(i)),0,sn(T(i))))],'#c3cdd8','k',.9);
 if(see([0,0,-1]))h+=pg([P(0,0,0),P(1,0,0),P(1,1,0),P(0,1,0)],'#e6ebf1','k',.9);
 for(const ax of[0,1]){const col=ax?'#f6cfc8':'#c9d8f7';for(let i=0;i<N;i++){const a=T(i),b=T(i+1),m=(a+b)/2;if(!see(ax?[0,c(m),sn(m)]:[c(m),0,sn(m)]))continue;const q=(t,u)=>ax?P(u*c(t),c(t),sn(t)):P(c(t),u*c(t),sn(t));h+=pg([q(a,0),q(a,1),q(b,1),q(b,0)],col,col,.8)}}
 const e=Array.from({length:N+1},(_,i)=>P(c(T(i)),c(T(i)),sn(T(i))));return h+pt(e,'k',1.1)};
const eightPic=(yaw,off)=>{const Q=prj({yaw,pit:25},off>.02?49:49+19*(1-off/.02),[165,102]),L=[];for(const a of[1,-1])for(const b of[1,-1])for(const c of[1,-1])L.push([a,b,c,Q([a*(.4+off),b*(.4+off),c*(.3+off)])[2]]);return L.sort((p,q)=>q[3]-p[3]).map(p=>oct(Q,p[0],p[1],p[2],off)).join('')};
D.eight=dm('八個八分之一合成方蓋',{v:'0 0 330 200',s:{t:.45,yaw:-55},loop:['t',0,1.5,.2],d:s=>{const off=.55*(1-ez((s.t-.15)/.85));return eightPic(-55,off)},i:s=>[['每一塊','r³－r³/3＝2r³/3'],['八塊合起來','16r³/3']],note:'灰色是切開的平面，藍色和紅色是原來兩根圓柱的表面。'});
/* 歷史時間線 */
const tline=t=>{const L=[['《九章算術》','球體積算法不準'],['劉徽（三世紀）','方蓋：球是蓋的 π/4'],['祖沖之、祖暅（五、六世紀）','算出方蓋 → 球體積'],['唐代李淳風等的注','記下祖暅的推導']];let h=ln([40,22],[40,172],'m',1.4);L.forEach((p,i)=>{const y=28+i*46,a=ez(t*5-i);h+=cr([40,y],7,a>.5?(i==1?'r':'b'):'l')+(a>0?`<g opacity="${n2(a)}">${tx([56,y-7],p[0],10,'k','start')+tx([56,y+9],p[1],10,i==1?'r':'m','start','z')}</g>`:tx([56,y],'？',11,'m','start'))});return h};
D.askHist=ask('劉徽完成了哪一步？',{q:'劉徽自己完成了哪一步？',o:['算出方蓋體積','找到球和方蓋的比','兩件都完成'],a:1,ms:3000,v:'0 0 330 190',d:t=>tline(t),r:'劉徽得到球和方蓋的比是 $\\pi：4$，沒有算出方蓋。兩百多年後祖氏父子才補上。'});
/* 圓切成細三角形排開 */
D.cone=dm('尖端在中心，高都是半徑',{v:'0 0 330 180',s:{t:.5},loop:['t',0,1.5,.2],d:s=>{const e=ez((s.t-.1)/.9),N=16,R=46,O=[165,58],b=2*R*Math.sin(Math.PI/N),x0=165-N*b/2;let h='';for(let i=0;i<N;i++){const hf=Math.PI/N,am=-Math.PI/2+2*hf*(i+.5),dA=Math.atan2(Math.sin(Math.PI/2-am),Math.cos(Math.PI/2-am)),g=am+dA*e,P=[O[0]+(x0+(i+.5)*b-O[0])*e,O[1]+(165-R*Math.cos(hf)-O[1])*e];h+=pg([P,[P[0]+R*Math.cos(g-hf),P[1]+R*Math.sin(g-hf)],[P[0]+R*Math.cos(g+hf),P[1]+R*Math.sin(g+hf)]],i%2?'f':'#f8d7d2','k',.8)}if(e>.98)h+=ln([x0-6,165],[x0-6,165-R],'g',2.4)+tx([x0-14,142],'r',11,'g')+tx([165,176],'底邊總長＝圓周，面積＝圓周×r÷2',9);return h},note:'三角形切得愈細，高愈接近 r。立體版換成小角錐，面積換成體積。'});

/* ===== 照片疊圖 ===== */
D.phGroin=pho('ph-11-5-groin','抬頭看拱頂，兩條交線怎麼走？',{o:t=>{if(t<=0)return'';const a=Math.min(1,t/.6),O=[450,452];let h=hl(hp([[135,55],O,[722,875]],a),'r',7)+hl(hp([[728,75],O,[165,890]],a),'b',7);if(t>.6)h+=hl([[135,55],[728,75],[722,875],[165,890]],'g',5,1)+ht([450,250],'兩條交線',40,'k')+ht([450,700],'外框：四邊形',36,'g');return h},note:'紅、藍兩線交在正中央。方蓋從正上方看也是外框加兩條對角線。這個天花板的外框偏長方形，只是很像。'});

});
