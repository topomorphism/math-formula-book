U('6-8',(D,F,H)=>{
const NM=['車站','學校','公園'],SC=['b','o','g'],SF=['#dfe8fb','#fdf3e3','#e4f3ea'];
const BASE=[[4,1,2],[1,4,1],[1,1,3]];
const mv=(M,x)=>M.map(r=>(r[0]*x[0]+r[1]*x[1]+r[2]*x[2])/6);
const run=(M,x,n,d)=>{const L=[x];for(let i=0;i<n;i++){let y=mv(M,L[i]);if(d)y=y.map((v,j)=>v+d[j]);L.push(y)}return L};
const num=v=>String(Math.round(v*10)/10);
const mtex=M=>`$\\dfrac16\\begin{pmatrix}${M.map(r=>r.join('&')).join('\\\\')}\\end{pmatrix}$`;
const mark=(p,i,c,r=2.8)=>i%4==0?cr(p,r,c):i%4==1?rc(p[0]-r,p[1]-r,2*r,2*r,c,'n'):i%4==2?pg([[p[0],p[1]-r*1.3],[p[0]+r*1.2,p[1]+r],[p[0]-r*1.2,p[1]+r]],c,'n'):pg([[p[0],p[1]-r*1.4],[p[0]+r*1.4,p[1]],[p[0],p[1]+r*1.4],[p[0]-r*1.4,p[1]]],c,'n');
/* 折線圖：series 是各站在每一輪的台數 */
const lines=(ser,names,cols,N,ref,at,upto)=>{const T=upto==null?99:upto,cut=v=>{if(T>=v.length-1)return v.map((y,n)=>[n,y]);const k=Math.floor(T),f=T-k,q=v.slice(0,k+1).map((y,n)=>[n,y]);if(f>0)q.push([k+f,v[k]+(v[k+1]-v[k])*f,1]);return q};const xt=[];for(let i=0;i<=N;i+=N>10?2:1)xt.push(i);
 let s=plt({x:[0,N],y:[0,24],w:330,h:172,L:26,B:24,xt,yt:[0,4,8,12,16,20,24],xl:'輪',yl:'台'},(P,fn)=>{let h='';(ref||[]).forEach(r=>h+=ln(P(0,r[0]),P(N,r[0]),r[1],1,DS));ser.forEach((v,i)=>{const q=cut(v);h+=pt(q.map(c=>P(c[0],c[1])),cols[i],1.8);q.forEach(c=>h+=mark(P(c[0],c[1]),i,cols[i],c[2]?4:2.8))});if(at!=null)h+=ln(P(at,0),P(at,24),'m',1,DS);return h});
 const w=300/names.length;names.forEach((t,i)=>{const x=40+i*w;s+=mark([x,183],i,cols[i],3.2)+tx([x+8,183],t,9.5,cols[i],'start')});return`<g>${s}</g>`};
/* 轉移圖 */
const graph=(N,E,hl,o={})=>{const r=o.r||22;let h='',lab='';const dim=i=>hl>=0&&i!=hl;
 E.forEach(([a,b,t,bend,dir])=>{const A=N[a].p,c=dim(a)?'l':(hl>=0?N[a].c:'k'),w=hl==a?2.4:1.3,tc=dim(a)?'l':N[a].c;
  if(a==b){const u=dir,C=[A[0]+u[0]*(r+9),A[1]+u[1]*(r+9)],a0=Math.atan2(u[1],u[0])+Math.PI,P=[];for(let i=0;i<=30;i++){const q=a0+(48+264*i/30)*RD;P.push([C[0]+12*Math.cos(q),C[1]+12*Math.sin(q)])}h+=pt(P,c,w)+arw(P[27],P[30],c,w);if(t&&!(o.dl&&dim(a)))lab+=tx([A[0]+u[0]*(r+31),A[1]+u[1]*(r+30)],t,10.5,tc)}
  else{const B=N[b].p,d=[B[0]-A[0],B[1]-A[1]],l=Math.hypot(...d),n=[d[1]/l,-d[0]/l],k=bend??14,M=[(A[0]+B[0])/2+n[0]*k*2,(A[1]+B[1])/2+n[1]*k*2];
   const tr=(p,q)=>{const v=[q[0]-p[0],q[1]-p[1]],m=Math.hypot(...v);return[p[0]+v[0]/m*(r+2),p[1]+v[1]/m*(r+2)]},S=tr(A,M),T=tr(B,M),Q=s=>[0,1].map(j=>(1-s)**2*S[j]+2*s*(1-s)*M[j]+s*s*T[j]),P=[];for(let i=0;i<=20;i++)P.push(Q(i/20));h+=pt(P,c,w)+arw(Q(.9),T,c,w);
   const m=Q(.5),q=k<0?-1:1;if(t&&!(o.dl&&dim(a)))lab+=tx([m[0]+n[0]*10*q,m[1]+n[1]*10*q],t,10.5,tc)}});
 N.forEach((v,i)=>{h+=cr(v.p,r,v.f||'f',v.c,2)+tx(v.p,v.n,o.fs||12,v.c)});return h+lab};
const N3=[{p:[78,66],n:'車站',c:'b',f:SF[0]},{p:[252,66],n:'學校',c:'o',f:SF[1]},{p:[165,162],n:'公園',c:'g',f:SF[2]}],U3=[[-.8,-.6],[.8,-.6],[0,1]];
const edges=M=>{const E=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)if(M===null||M[i][j])E.push([j,i,M===null?'':M[i][j]+'/6',15,U3[j]]);return E};
/* 三個站和棋子 */
const BX=[[62,58],[268,58],[165,152]];
const slot=(st,k)=>[BX[st][0]-32.5+(k%6)*13,BX[st][1]-19.5+Math.floor(k/6)*13];
const boxes=(cnt,show=1)=>{let h='';BX.forEach((c,i)=>{h+=rc(c[0]-43,c[1]-30,86,60,SF[i],SC[i],1.8,'rx="8"')+tx([c[0],c[1]-40],NM[i]+(show?'　'+cnt[i]+' 台':''),11.5,SC[i])});return h};
const places=pos=>{const c=[0,0,0];return{P:pos.map(s=>slot(s,c[s]++)),c}};
D.sim=dm('24 台單車擲骰子移動',{v:'0 0 330 190',s:{pos:Array(24).fill(0),old:null,t:1,n:0,sum:[0,0,0],busy:0},
 b:[['走一輪',(s,up)=>{s.old=s.pos.slice();s.pos=s.pos.map(j=>{const d=rnd(6);let q=0;for(let i=0;i<3;i++){q+=BASE[i][j];if(d<q)return i}return 2});s.n++;s.t=0;s.busy=1;const step=()=>{if(!s.alive())return;s.t=Math.min(1,s.t+.08);up();if(s.t<1)setTimeout(step,40);else{s.busy=0;up()}};setTimeout(step,40)},'pri',s=>!!s.busy],
  ['一次走十輪',s=>{for(let k=0;k<10;k++){s.pos=s.pos.map(j=>{const d=rnd(6);let q=0;for(let i=0;i<3;i++){q+=BASE[i][j];if(d<q)return i}return 2});s.n++}s.old=null;s.t=1},'',s=>!!s.busy],
  ['重來',s=>{s.pos=Array(24).fill(0);s.old=null;s.t=1;s.n=0},'',s=>!!s.busy]],
 d:s=>{const a=places(s.pos),o=s.old&&s.t<1?places(s.old):null,t=s.t*s.t*(3-2*s.t);let h=boxes(o?o.c.map(()=>'…'):a.c);a.P.forEach((p,k)=>{const q=o?[o.P[k][0]+(p[0]-o.P[k][0])*t,o.P[k][1]+(p[1]-o.P[k][1])*t]:p;h+=cr(q,4.8,SC[o&&s.t<.5?s.old[k]:s.pos[k]],'k',.6)});return h+tx([165,20],'第 '+s.n+' 輪',12,'k')},
 i:s=>{const c=places(s.pos).c,e=run(BASE,[24,0,0],Math.min(s.n,30)).at(-1);return[['目前（車、學、公）',c.join('、')],['期望值',e.map(v=>fx(v,1)).join('、')]]},note:'看哪裡：左右兩格數字。看到什麼：實際台數忽多忽少，期望值平穩。所以：單次靠骰子，平均才照規則走。'});
F.map=()=>svg('0 0 330 190',boxes([24,0,0])+Array.from({length:24},(_,k)=>cr(slot(0,k),4.8,'b','k',.6)).join(''),'車站、學校、公園三站，24 台單車一開始都在車站');
D.graph=dm('轉移圖',{v:'0 0 330 222',s:{k:0},ch:[['k',['全部','從車站','從學校','從公園']]],d:s=>graph(N3,edges(BASE),s.k-1),i:s=>s.k?`從${NM[s.k-1]}出發的三支箭頭：$${[0,1,2].map(i=>`\\dfrac{${BASE[i][s.k-1]}}{6}`).join('+')}=1$`:'箭頭上的數是下一輪移到終點站的機率，數字顏色和出發站相同。'});
F.g=dfig(D.graph,{k:0});
const matf=ans=>()=>{let h=tx([200,14],'起點（直行）',11,'m')+tx([34,118],'終點',11,'m')+tx([34,134],'（橫列）',10,'m');
 NM.forEach((t,j)=>{h+=rc(112+j*62,54,56,122,SF[j],SC[j],1.4,'rx="7"')+tx([140+j*62,37],'從'+t,11,SC[j]);h+=tx([84,76+j*32],'到'+t,11,'k')});
 BASE.forEach((r,i)=>r.forEach((v,j)=>h+=tx([140+j*62,76+i*32],ans?v+'/6':'?',12,'k')));if(ans)NM.forEach((t,j)=>h+=ln([120+j*62,162],[160+j*62,162],'m',1)+tx([140+j*62,170],'和 1',9.5,'m'));return svg('0 0 330 184',h,'轉移矩陣：每一直行是一個起點站')};
F.mat=matf(1);F.matQ=matf(0);
const powB=n=>{let c=[[1,0,0],[0,1,0],[0,0,1]];for(let k=0;k<n;k++)c=c.map(v=>mv(BASE,v));return c};
D.pow=dm('從不同的站出發，n 輪後在哪裡',{v:'0 0 330 190',s:{n:0},loop:['n',0,11.6,.9],sl:[['n','輪數 <i>n</i>',0,10,1,v=>Math.floor(Math.min(10,v))+' 輪']],
 d:s=>{const n=Math.floor(Math.min(10,s.n)),u=n<10?sm((s.n-n-.5)*2):0,A=powB(n),B=powB(n+1),C=A.map((c,j)=>c.map((v,i)=>v+(B[j][i]-v)*u));let h='';C.forEach((c,j)=>{const X=52+j*96;let y=160;c.forEach((v,i)=>{const H=v*132;if(H>0){h+=rc(X,y-H,56,H,SF[i],SC[i],1.6);if(H>13)h+=tx([X+28,y-H/2],NM[i][0]+' '+fx(v,2),10,SC[i])}y-=H});h+=tx([X+28,175],'從'+NM[j]+'出發',10.5,SC[j])});return h+[10,18].map(v=>ln([46,160-v/24*132],[306,160-v/24*132],'r',1,DS)).join('')+tx([165,13],n+' 輪後的機率（每一條是 Pⁿ 的一個直行）',10.5,'k')},
 i:s=>{const n=Math.floor(Math.min(10,s.n)),C=powB(n);return`$P^{${n}}\\approx\\begin{pmatrix}${[0,1,2].map(i=>C.map(c=>fx(c[i],2)).join('&')).join('\\\\')}\\end{pmatrix}$`},note:'看哪裡：三條長條的分界。看到什麼：原本完全不同，幾輪後對齊紅虛線。所以：$P^n$ 的三個直行愈來愈像。'});
F.pow=dfig(D.pow,{n:2});F.pow8=dfig(D.pow,{n:8});
F.bal=()=>{let h=graph(N3.map((v,i)=>({...v,n:v.n+' '+[10,8,6][i]})),[[0,1,'5/3',15],[1,0,'4/3',15],[1,2,'4/3',15],[2,1,'1',15],[2,0,'2',15],[0,2,'5/3',15]],-1,{r:28,fs:11.5});return svg('0 20 330 180',h,'穩定時車站 10、學校 8、公園 6 台，箭頭是每一輪期望移動的台數')};
const two=(a,b,x0=24,n=10)=>{const L=[x0];for(let i=0;i<n;i++)L.push(L[i]*(1-a/6)+(24-L[i])*b/6);return L};
D.two=dm('兩個站：改變移動機率',{v:'0 0 330 192',s:{a:2,b:1,x:24},sl:[['a','甲到乙 <i>a</i>',0,6,1,v=>v+'/6'],['b','乙到甲 <i>b</i>',0,6,1,v=>v+'/6'],['x','甲站起點',0,24,1,v=>v+' 台']],
 d:s=>{const L=two(s.a,s.b,s.x);return lines([L,L.map(v=>24-v)],['甲站','乙站'],['b','o'],10,s.a+s.b?[[24*s.b/(s.a+s.b),'b']]:[])},
 i:s=>{if(!(s.a+s.b))return[['1 − a − b','1'],['結果','車子都不動']];const r=(6-s.a-s.b)/6;return[['1 − a − b',num(r)],['甲站穩定值',num(24*s.b/(s.a+s.b))+' 台'],['變化情形',s.a+s.b==12?'來回跳，不穩定':r==0?'一輪就到':r>0?'從同一側靠近':'兩側輪流靠近']]},note:'虛線是公式算出的甲站穩定台數。'});
F.two=dfig(D.two,{});
const RULES=[['原本',BASE],['方案甲',[[4,1,1],[1,4,1],[1,1,4]]],['方案乙',[[4,2,2],[1,3,1],[1,1,3]]],['方案丙',[[4,1,4],[1,4,1],[1,1,1]]]];
D.rule=dm('改一個站的規則',{v:'0 0 330 192',s:{k:0},ch:[['k',RULES.map(r=>r[0])]],d:s=>{const L=run(RULES[s.k][1],[24,0,0],10);return lines([0,1,2].map(i=>L.map(x=>x[i])),NM,SC,10)},
 i:s=>{const M=RULES[s.k][1],x=run(M,[24,0,0],60).at(-1);return`$P=$ ${mtex(M)}\n長期台數：車站 ${num(x[0])}、學校 ${num(x[1])}、公園 ${num(x[2])}。`}});
F.rule=dfig(D.rule,{k:1});
const SP=[['三站輪流',i=>{const L=[[24,0,0]];for(let k=0;k<i;k++){const x=L[k];L.push([x[2],x[0],x[1]])}return L},NM,SC,'車站的車全到學校，學校到公園，公園到車站。每 3 輪回到原狀。'],
 ['兩站對調',i=>{const L=[[18,6]];for(let k=0;k<i;k++)L.push([L[k][1],L[k][0]]);return L},['甲站','乙站'],['b','o'],'兩站的車全部交換，台數在 18 和 6 之間跳。'],
 ['分成兩區',i=>{const L=[[20,0,4,0]];for(let k=0;k<i;k++){const x=L[k],m=(x[0]+x[1])/2,n=(x[2]+x[3])/2;L.push([m,m,n,n])}return L},['甲','乙','丙','丁'],['b','o','g','p'],'甲乙互通、丙丁互通，兩區之間沒有車往來。'],
 ['只進不出',i=>{const L=[[24,0,0]];for(let k=0;k<i;k++){const x=L[k];L.push([(4*x[0]+x[1])/6,(x[0]+4*x[1])/6,(x[0]+x[1])/6+x[2]])}return L},['車站','學校','維修站'],['b','o','r'],'進了維修站的車不再出來，最後全部停在維修站。']];
D.special=dm('不一定會停下來',{v:'0 0 330 192',s:{k:0,t:0},ch:[['k',SP.map(r=>r[0])]],ed:s=>{s.t=0},loop:['t',0,12.5,1.5],d:s=>{const S=SP[s.k],L=S[1](10);return lines(S[2].map((_,i)=>L.map(x=>x[i])),S[2],S[3],10,[],null,Math.min(10,s.t))},i:s=>SP[s.k][4],note:'看哪裡：折線有沒有變平。看到什麼：輪流的永遠上下跳，只進不出的全流到一站。所以：能不能混合決定會不會忘掉起點。'});
F.special=dfig(D.special,{k:0,t:10});
D.absorb=dm('送修的機率改變，車子多快進維修站',{v:'0 0 330 192',s:{q:1,t:10},play:['t',0,10,1.5],sl:[['q','車站、學校各站送修機率',1,3,1,v=>v+'/6']],
 d:s=>{const L=[[24,0,0]];for(let k=0;k<10;k++){const x=L[k],q=s.q/6,m=(5-s.q>0?1-q-1/6:1/2);L.push([x[0]*m+x[1]/6,x[0]/6+x[1]*m,x[2]+(x[0]+x[1])*q])}return lines([0,1,2].map(i=>L.map(x=>x[i])),['車站','學校','維修站'],['b','o','r'],10,[],null,s.t)},
 i:s=>{const r=1-s.q/6,n=Math.ceil(Math.log(.5)/Math.log(r)-1e-9);return[['車站和學校合計每輪乘',(6-s.q)+'/6'],['一半以上進維修站','第 '+n+' 輪起']]},note:'看哪裡：紅線。看到什麼：它只升不降，另外兩條一直縮小。所以：車站和學校合計每輪乘同一個小於 1 的數。'});
D.truck=dm('每晚用貨車調車',{v:'0 0 330 192',s:{k:2,t:0},sl:[['k','車站搬到公園 <i>k</i>',0,6,1,v=>v+' 台']],ed:s=>{s.t=0},loop:['t',0,7.6,.75],
 d:s=>{const L=run(BASE,[10,8,6],7,[-s.k,0,s.k]),n=Math.floor(Math.min(6,s.t)),f=n<6?s.t-n:0,a=L[n],m=mv(BASE,a),b=L[n+1],r=sm(f/.4),c=sm((f-.5)/.4),x=a.map((v,i)=>(v+(m[i]-v)*r)+(b[i]-m[i])*c),Y=v=>160-v*6,goal=[10-1.5*s.k,8,6+1.5*s.k];let h=ln([20,160],[320,160],'m',1);
  NM.forEach((t,i)=>{const X=38+i*108;h+=rc(X,Y(x[i]),38,x[i]*6,SF[i],SC[i],1.6)+tx([X+19,Y(x[i])-8],fx(x[i],1),10.5,SC[i])+tx([X+19,174],t,11.5,SC[i])+ln([X-5,Y(goal[i])],[X+43,Y(goal[i])],'r',1.6,DS)});
  const moving=f>.5&&f<.9&&s.k>0,cx=moving?57+216*c:57;h+=PX.car(cx,58,40,{c:'o'})+(moving?tx([cx,30],s.k+' 台',10,'o'):'');
  return h+tx([165,13],s.t>=6?'6 輪之後':'第 '+(n+1)+' 輪'+(f<.45?'：大家騎車':'：貨車調車'),11,'k')+tx([165,188],'紅虛線：長期台數',9.5,'r')},
 i:s=>[['每輪後搬',s.k+' 台'],['長期台數（車、學、公）',[10-1.5*s.k,8,6+1.5*s.k].map(num).join('、')]],note:'起點是原本的穩定狀態 10、8、6。先騎車，再由貨車搬車。'});
F.truck=dfig(D.truck,{k:2,t:7});
F.cyc=()=>svg('0 30 330 165',graph(N3,[[0,1,'1',12],[1,2,'1',12],[2,0,'1',12]],-1),'三站輪流的轉移圖');
F.sep=()=>{const N=[['甲',45,'b'],['乙',125,'o'],['丙',215,'g'],['丁',295,'p']].map(([n,x,c])=>({p:[x,55],n,c}));return svg('0 0 330 112',graph(N,[[0,1,'1/2',13],[1,0,'1/2',13],[2,3,'1/2',13],[3,2,'1/2',13],[0,0,'1/2',0,[0,1]],[1,1,'1/2',0,[0,1]],[2,2,'1/2',0,[0,1]],[3,3,'1/2',0,[0,1]]],-1,{r:17}).replace(/y="(1[0-9]{2}\.?\d*)"/g,(m,y)=>`y="${Math.min(+y,108)}"`)+ln([170,8],[170,104],'m',1,DS),'甲乙一區、丙丁一區，兩區不相通')};
const NR=[{p:[78,66],n:'車站',c:'b',f:SF[0]},{p:[252,66],n:'學校',c:'o',f:SF[1]},{p:[165,162],n:'維修站',c:'r',f:'#f8e1e1'}];
F.abs=()=>svg('0 0 330 222',graph(NR,[[0,0,'4/6',0,U3[0]],[0,1,'1/6',15],[0,2,'1/6',15],[1,1,'4/6',0,U3[1]],[1,0,'1/6',15],[1,2,'1/6',15],[2,2,'1',0,U3[2]]],-1),'維修站只進不出的轉移圖');
F.spread=()=>{const p=10/24,P=[];let c=1;for(let k=0;k<=24;k++){P.push(c*p**k*(1-p)**(24-k));c=c*(24-k)/(k+1)}
 return svg('0 0 330 170',plt({x:[-1,21],y:[0,.18],w:330,h:170,L:30,xt:[0,2,4,6,8,10,12,14,16,18,20],yt:[.04,.08,.12,.16],fy:v=>Math.round(v*100)+'%',xl:'台',yl:'機率',ay:0,ax:-1},(Q)=>P.slice(0,21).map((v,k)=>{const a=Q(k-.4,v),b=Q(k+.4,0);return rc(a[0],a[1],b[0]-a[0],b[1]-a[1],k==10?'b':'f','b',1)}).join('')+tx([Q(16,.13)[0],Q(16,.13)[1]],'期望值 10 台',11,'b')),'穩定後車站台數的機率分布，10 台最常出現，但也常出現 7 到 13 台')};
/* 講義用 */
H.map=F.map;H.gblank=()=>svg('0 0 330 222',graph(N3,edges(null).map(e=>e),-1),'空白轉移圖');
H.g=F.g;H.cyc=F.cyc;H.abs=F.abs;
H.board=()=>{let h='';[[100,100,'車站'],[420,100,'學校'],[260,300,'公園']].forEach(([x,y,t])=>{h+=cr([x,y],94,'n','k',2)+tx([x,y-70],t,18,'k')});return svg('0 0 520 400',h,'三個站的棋盤')};
H.ax=()=>svg('0 0 330 200',plt({x:[0,8],y:[0,24],w:330,h:200,L:26,B:24,xt:[0,1,2,3,4,5,6,7,8],yt:[0,2,4,6,8,10,12,14,16,18,20,22,24],xl:'輪',yl:'台'},()=>''),'空白折線圖');
/* 練習與其他互動 */
const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d==1?String(n):`\\dfrac{${n}}{${d}}`};
D.find=dm('拖曳長條，找不再改變的台數',{v:'0 0 330 174',s:{a:8,b:8},sl:[['a','現在車站',0,24,1,v=>v+' 台'],['b','現在學校',0,24,1,v=>v+' 台']],ed:(s,k)=>{if(s.a+s.b>24){if(k=='a')s.b=24-s.a;else s.a=24-s.b}},
 drag:(s,p)=>{const i=[0,1].find(i=>p[0]>28+i*100&&p[0]<108+i*100);if(i==null)return null;return q=>{const k=i?'b':'a',o=i?s.a:s.b;s[k]=Math.max(0,Math.min(24-o,Math.round((152-q[1])/4.4)))}},
 d:s=>{const x=[s.a,s.b,24-s.a-s.b],y=mv(BASE,x);let h=ln([20,152],[320,152],'m',1);NM.forEach((t,i)=>{const X=36+i*100;h+=rc(X,152-x[i]*4.4,30,x[i]*4.4,'n',SC[i],1.8)+rc(X+36,152-y[i]*4.4,30,y[i]*4.4,SC[i],'n')+tx([X+15,142-x[i]*4.4],String(x[i]),10.5,SC[i])+tx([X+51,144-y[i]*4.4],num(y[i]),10.5,SC[i])+tx([X+33,166],t,11.5,SC[i]);if(i<2)h+=cr([X+15,152-x[i]*4.4],3.5,'#fff',SC[i],1.8)});return h+rc(112,8,10,10,'n','k',1.4)+tx([127,13],'現在',10,'k','start')+rc(176,8,10,10,'k','n')+tx([191,13],'下一輪期望值',10,'k','start')+tx([165,29],'拖曳空心長條頂端，公園＝24 減另兩站',9,'m')},
 i:s=>{const x=[s.a,s.b,24-s.a-s.b],y=mv(BASE,x),m=Math.max(...x.map((v,i)=>Math.abs(v-y[i])));return[['下一輪（車、學、公）',y.map(num).join('、')],['最大的差',m<1e-9?'0，找到穩定狀態了':num(m)+' 台']]}});
const cAdd=(s,n)=>{for(let k=0;k<n;k++){let c=0;for(let j=0;j<24;j++)if(rnd(12)<5)c++;s.h[c]++;s.n++;s.last=c}};
D.count=dm('穩定後去車站數車',{v:'0 0 330 170',s:{h:Array(25).fill(0),n:0,last:null},b:[['數一次',s=>cAdd(s,1),'pri'],['數一百次',s=>cAdd(s,100),'pri'],['重來',s=>{s.h=Array(25).fill(0);s.n=0;s.last=null}]],
 d:s=>{const m=Math.max(1,...s.h),X=k=>24+k*14;let h=ln([14,140],[350-24,140],'m',1);for(let k=0;k<=20;k++){const H=s.h[k]/m*104;if(H)h+=rc(X(k)-5,140-H,10,H,k==s.last?'o':'f','b',1);if(k%2==0)h+=tx([X(k),151],String(k),9,'m')}h+=ln([X(10),24],[X(10),140],'r',1,DS)+tx([X(10),15],'期望值 10 台',10,'r')+tx([165,164],'車站的台數',10,'m');if(s.n)h+=tx([14,30],'最高 '+m+' 次',9,'m','start');return h},
 i:s=>{const in7=sumA(s.h.slice(7,14)),over=sumA(s.h.slice(21));return[['數了幾次',String(s.n)],['最近一次',s.last==null?'還沒有':s.last+' 台'],['落在 7 到 13 台',s.n?fx(100*in7/s.n,1)+'%':'理論約 85%']]},note:'假設每台車在車站的機率都是 10/24，且彼此獨立。橘色是最近一次。'});

/* 穩定時：水在流，水面不動 */
D.balance=dm('穩定時，車子停了嗎？',{v:'0 0 330 214',s:{t:0},loop:['t',0,4,.5],
 d:s=>{const r=26,N=[{p:[62,58],n:'車站 10',c:'b',f:SF[0]},{p:[268,58],n:'學校 8',c:'o',f:SF[1]},{p:[165,160],n:'公園 6',c:'g',f:SF[2]}],E=[[0,1,'5/3',5],[1,0,'4/3',4],[1,2,'4/3',4],[2,1,'1',3],[2,0,'2',6],[0,2,'5/3',5]];let h=graph(N,E.map(e=>[e[0],e[1],e[2],15]),-1,{r,fs:11.5});
  E.forEach(([a,b,,k])=>{const A=N[a].p,B=N[b].p,d=[B[0]-A[0],B[1]-A[1]],l=Math.hypot(...d),n=[d[1]/l,-d[0]/l],M=[(A[0]+B[0])/2+n[0]*30,(A[1]+B[1])/2+n[1]*30],tr=p=>{const v=[M[0]-p[0],M[1]-p[1]],m=Math.hypot(...v);return[p[0]+v[0]/m*(r+2),p[1]+v[1]/m*(r+2)]},S=tr(A),T=tr(B);for(let i=0;i<k;i++){const u=(s.t/4+i/k)%1;h+=cr([0,1].map(j=>(1-u)**2*S[j]+2*u*(1-u)*M[j]+u*u*T[j]),3.2,SC[a],'#fff',.8)}});
  return h+tx([62,18],'進 10/3　出 10/3',10,'b')+tx([268,18],'進 8/3　出 8/3',10,'o')+tx([165,202],'進 3　出 3',10,'g')},
 note:'看哪裡：每個圓上下的「進、出」。看到什麼：車一直在流，三站台數卻不變。所以：$PX=X$ 是進出相等，車沒有停下來。'});
/* ===== 會動的圖 ===== */
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const sm=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};
const step1=(j,u,M=BASE)=>{const d=u*6;let c=0;for(let i=0;i<3;i++){c+=M[i][j];if(d<c)return i}return 2};
const cnt3=pos=>[0,1,2].map(i=>pos.filter(v=>v==i).length);
/* 一次固定的實際模擬：挑第 5 輪剛好是 10、8、6 的那一次，給引發畫面用 */
const HIST=(()=>{for(let seed=1;seed<4000;seed++){const r=rng(seed*7919),L=[Array(24).fill(0)];for(let n=0;n<5;n++)L.push(L[n].map(j=>step1(j,r())));if(cnt3(L[5]).join()=='10,8,6')return L}return[Array(24).fill(0)]})();
const carsAt=(A,B,u)=>{const a=places(A).P,b=places(B).P,e=sm(u);return a.map((p,k)=>cr([p[0]+(b[k][0]-p[0])*e,p[1]+(b[k][1]-p[1])*e],4.8,SC[u<.5?A[k]:B[k]],'k',.6)).join('')};
D.askFive=ask('24 台都從車站出發，五輪後在哪裡？',{q:'第 $5$ 輪結束時，哪一站的車最多？',o:['學校','車站','公園','三站一樣多'],a:1,ms:5000,v:'0 0 330 190',
 d:t=>{const T=Math.min(HIST.length-1,t*5),n=Math.min(HIST.length-2,Math.floor(T)),u=t>=1?1:Math.min(1,(T-n)*1.4),show=u<1?n:n+1;return boxes(u>0&&u<1?['…','…','…']:cnt3(HIST[show]))+carsAt(HIST[n],HIST[n+1],u)+tx([165,20],'第 '+show+' 輪',12,'k')},
 r:'這一次模擬的結果是車站 $10$、學校 $8$、公園 $6$ 台。每次擲出來會有一點不同，等一下自己做。'});
/* 40 組同時模擬 */
const GR=(()=>{const L=[];for(let g=0;g<40;g++){const r=rng(1234+g*977);r();r();let pos=Array(24).fill(0);const h=[24];for(let n=0;n<8;n++){pos=pos.map(j=>step1(j,r()));h.push(cnt3(pos)[0])}L.push(h)}return L})();
const GX=k=>20+k*12;
const dotsAt=n=>{const c={};return GR.map(h=>{const k=h[n];c[k]=(c[k]||0)+1;return[GX(k),c[k]-1]})};
const DOT=Array.from({length:9},(_,n)=>dotsAt(n));
const EXP=run(BASE,[24,0,0],8).map(x=>x[0]);
D.avg=dm('同時模擬 40 次：車站台數怎麼變',{v:'0 0 330 178',s:{t:0},loop:['t',0,10.4,1],sl:[['t','輪數',0,8,1,v=>Math.floor(Math.min(8,v))+' 輪']],
 d:s=>{const n=Math.floor(Math.min(8,s.t)),u=n<8?sm((s.t-n-.5)*2):0,a=DOT[n],b=DOT[Math.min(8,n+1)],gap=n==0?3.2:n==1?Math.min(8,3.2+u*5):8;
  const gapOf=m=>Math.min(8,118/Math.max(...DOT[m].map(p=>p[1]+1))),g0=gapOf(n),g1=gapOf(Math.min(8,n+1));
  let h=ln([14,142],[316,142],'m',1.2);for(let k=0;k<=24;k+=2)h+=ln([GX(k),142],[GX(k),145],'m',1)+tx([GX(k),153],String(k),9,'m');h+=tx([165,168],'車站的台數（一個點是一次模擬）',10,'m');
  a.forEach((p,i)=>{const y0=138-p[1]*g0,y1=138-b[i][1]*g1,x=p[0]+(b[i][0]-p[0])*u;h+=cr([x,y0+(y1-y0)*u],Math.max(1.6,Math.min(3.6,(g0+(g1-g0)*u)/2)),'b','n')});
  const e=EXP[n]+(EXP[Math.min(8,n+1)]-EXP[n])*u,m=sumA(GR.map(q=>q[n]+(q[Math.min(8,n+1)]-q[n])*u))/40;
  h+=ln([GX(e),26],[GX(e),142],'r',1.4,DS)+tx([GX(e),18],'期望值',10,'r')+pg([[GX(m),143],[GX(m)-6,133],[GX(m)+6,133]],'o','k',.8);return h+tx([14,14],'第 '+n+' 輪',12,'k','start')+tx([14,30],'▲ 40 次平均',9.5,'o','start')},
 i:s=>{const n=Math.floor(Math.min(8,s.t)),v=GR.map(q=>q[n]);return[['40 次平均',fx(sumA(v)/40,1)+' 台'],['期望值',fx(EXP[n],1)+' 台'],['最少到最多',Math.min(...v)+' 到 '+Math.max(...v)]]},note:'看哪裡：橘色三角和紅虛線。看到什麼：每一次散得很開，平均卻貼著期望值。所以：期望值是很多次的平均。（模擬 40 次，示例）'});
/* 一台車在轉移圖上走 */
const NW=[{p:[58,62],n:'車站',c:'b',f:SF[0]},{p:[182,62],n:'學校',c:'o',f:SF[1]},{p:[116,152],n:'公園',c:'g',f:SF[2]}];
const PATH=(()=>{const r=rng(20250);r();r();const p=[0];for(let k=0;k<80;k++)p.push(step1(p[k],r()));return p})();
const carOn=(a,b,u)=>{const A=NW[a].p,r=22;if(a==b){const w=U3[a],C=[A[0]+w[0]*(r+9),A[1]+w[1]*(r+9)],a0=Math.atan2(w[1],w[0])+Math.PI,q=a0+(48+264*u)*RD;return[C[0]+12*Math.cos(q),C[1]+12*Math.sin(q)]}
 const B=NW[b].p,d=[B[0]-A[0],B[1]-A[1]],l=Math.hypot(...d),n=[d[1]/l,-d[0]/l],M=[(A[0]+B[0])/2+n[0]*30,(A[1]+B[1])/2+n[1]*30],tr=p=>{const v=[M[0]-p[0],M[1]-p[1]],m=Math.hypot(...v);return[p[0]+v[0]/m*24,p[1]+v[1]/m*24]},S=tr(A),T=tr(B);return[0,1].map(j=>(1-u)**2*S[j]+2*u*(1-u)*M[j]+u*u*T[j])};
D.walk=dm('跟著一台車走：它常常在哪裡？',{v:'0 0 330 212',s:{t:0},loop:['t',0,66,1.3],
 d:s=>{const k=Math.min(60,Math.floor(s.t)),u=s.t>=60?0:sm((s.t-k)*1.5),a=PATH[k],b=PATH[k+1],V=[0,0,0];for(let i=0;i<=k;i++)V[PATH[i]]++;
  let h=graph(NW,edges(BASE),a,{dl:1});const p=carOn(a,b,u);h+=cr(p,7,'#fff','k',2)+cr(p,3.5,SC[a]);
  h+=tx([276,18],'停留比例',10.5,'k');NM.forEach((t,i)=>{const X=232+i*32,f=V[i]/(k+1),th=[10,8,6][i]/24;h+=rc(X,150-f*100,24,f*100,SF[i],SC[i],1.5)+ln([X-3,150-th*100],[X+27,150-th*100],'r',1.6)+tx([X+12,162],t,10,SC[i])+tx([X+12,175],fx(f,2),9.5,SC[i])});return h+ln([228,150],[326,150],'m',1)+tx([276,192],'紅線：長期比例',9.5,'r')},
 i:s=>{const k=Math.min(60,Math.floor(s.t));return[['走了幾輪',String(k)],['現在在',NM[PATH[k]]]]},note:'看哪裡：亮起的三支箭頭和右邊長條。看到什麼：走得愈久，長條愈靠近紅線。所以：三支箭頭分掉全部的機會，和是 1。'});
/* 分流再匯合 */
const FX=[[24,0,0],[16,4,4],[10,8,6]];
D.flow=dm('下一輪的車從哪裡來？',{v:'0 0 330 206',s:{t:0,k:0},ch:[['k',['第 1 輪','第 2 輪','穩定時']]],ed:s=>{s.t=0},play:['t',0,1,.35],
 d:s=>{const x=FX[s.k],H=2.3,top=i=>26+i*62,y=mv(BASE,x),t=s.t;let h=tx([52,12],'現在',11,'k')+tx([264,12],'下一輪',11,'k'),inY=[0,1,2].map(i=>top(i)),g='';
  x.forEach((v,j)=>{let out=top(j);if(v)h+=rc(46,top(j),24,v*H,SC[j],'n');h+=tx([43,top(j)+Math.max(7,v*H/2)],NM[j]+' '+num(v),10.5,SC[j],'end');
   for(let i=0;i<3;i++){const w=BASE[i][j]*v/6*H;if(!w)continue;const a=out,b=inY[i];out+=w;inY[i]+=w;const U=[],L=[],N=Math.max(1,Math.round(28*Math.min(1,t/.85)));for(let q=0;q<=N;q++){const u=Math.min(1,t/.85)*q/N,X=70+u*182,Y=a+(b-a)*sm(u);U.push([X,Y]);L.unshift([X,Y+w])}if(t>0){g+=pg(U.concat(L),SC[j],'#fff',.6,'fill-opacity=".42"');const E=Math.min(1,t/.85);if(E<1)g+=cr([70+E*182,a+(b-a)*sm(E)+w/2],3,SC[j])}}});
  let yy=[0,1,2].map(i=>top(i));if(t>=.85){x.forEach((v,j)=>{for(let i=0;i<3;i++){const w=BASE[i][j]*v/6*H;if(!w)continue;g+=rc(252,yy[i],24,w,SC[j],'#fff',.8);yy[i]+=w}})}
  [0,1,2].forEach(i=>{g+=tx([280,top(i)+Math.max(7,y[i]*H/2)],NM[i]+(t>=.85?' '+num(y[i]):''),10.5,SC[i],'start')});return h+g},
 i:s=>{const x=FX[s.k],y=mv(BASE,x);return s.t<.85?[['按「播放」','看每一站分成幾股']]:[0,1,2].map(i=>[NM[i],[0,1,2].map(j=>BASE[i][j]+'/6×'+x[j]).join('＋')+'＝'+num(y[i])])},note:'看哪裡：右邊同一站收到的三股顏色。看到什麼：三股加起來就是下一輪台數。所以：矩陣的一橫列乘台數。'});
/* 第 n 輪的長條圖長出來 */
D.askTen=ask('乘很多次之後，車站剩幾台？',{q:'第 $10$ 輪車站的期望台數，最接近哪一個？',o:['8 台','10 台','16 台','0 台'],a:1,ms:4500,v:'0 0 330 192',
 d:t=>{const L=run(BASE,[24,0,0],10);return lines([0,1,2].map(i=>L.map(x=>x[i])),NM,SC,10,[],null,t<=0?1:1+9*t)},r:'車站從 $24$ 一路下降，停在 $10$ 附近；學校約 $8$ 台、公園約 $6$ 台。'});
/* 三角形一輪一輪縮小 */
const TC=[[150,18],[250,190],[50,190]];
const pos3=x=>[0,1].map(k=>(x[0]*TC[0][k]+x[1]*TC[1][k]+x[2]*TC[2][k])/24);
const CORN=[[24,0,0],[0,24,0],[0,0,24]].map(c=>run(BASE,c,7));
D.shrink=dm('所有可能的起點，一輪後跑到哪裡？',{v:'0 0 330 212',s:{t:0},loop:['t',0,7.4,.8],sl:[['t','輪數',0,6,1,v=>Math.floor(Math.min(6,v))+' 輪']],
 d:s=>{const n=Math.floor(Math.min(6,s.t)),u=n<6?sm((s.t-n-.4)/.6):0,Q=CORN.map(c=>c[n].map((v,i)=>v+(c[n+1][i]-v)*u)),P=Q.map(pos3);let h=pg(TC,'n','m',1.2);
  for(let m=0;m<=n;m++)h+=pg(CORN.map(c=>pos3(c[m])),'n','l',1);h+=pg(P,'f','b',1.6,'fill-opacity=".8"');P.forEach((p,j)=>{h+=pt(CORN[j].slice(0,n+1).map(pos3).concat([p]),SC[j],1.4)+cr(p,4.5,SC[j],'#fff',1)});
  const z=pos3([10,8,6]);h+=cr(z,2.6,'r')+ln(z,[232,82],'r',.8)+tx([236,76],'10、8、6',10.5,'r','start');
  return h+tx([150,9],'全在車站',10.5,'b')+tx([254,202],'全在學校',10.5,'o')+tx([46,202],'全在公園',10.5,'g')+tx([14,20],'第 '+n+' 輪',12,'k','start')},
 i:s=>{const n=Math.floor(Math.min(6,s.t)),v=CORN.map(c=>c[n][0]);return[['車站台數的最大差距',fx(Math.max(...v)-Math.min(...v),1)+' 台'],['從車站出發',CORN[0][n].map(a=>fx(a,1)).join('、')]]},note:'看哪裡：藍色三角形。看到什麼：每走一輪就縮小，最後縮到一點。所以：不管起點，都靠近 10、8、6。'});
/* 兩個水缸 */
D.tanks=dm('兩缸水互相抽：差距怎麼變？',{v:'0 0 330 206',s:{t:0,a:2,b:1},loop:['t',0,6.6,.8],sl:[['a','甲抽到乙 <i>a</i>',1,5,1,v=>v+'/6'],['b','乙抽到甲 <i>b</i>',1,5,1,v=>v+'/6']],
 d:s=>{const L=two(s.a,s.b,24,7),n=Math.floor(Math.min(5,s.t)),u=n<5?sm((s.t-n-.2)/.8):0,v=L[n]+(L[n+1]-L[n])*u,st=24*s.b/(s.a+s.b),Y=w=>150-w*5;let h='';
  [[40,v,st,'甲','b'],[220,24-v,24-st,'乙','o']].forEach(([X,w,z,nm,c])=>{h+=rc(X,Y(w),70,w*5,c=='b'?'#bcd2f7':'#f6dcb0','n')+pt([[X,22],[X,150],[X+70,150],[X+70,22]],'k',2)+ln([X-6,Y(z)],[X+76,Y(z)],'r',1.4,DS)+tx([X+35,164],nm+'缸 '+fx(w,1),11.5,c)});
  const mid=u>0&&u<1;const fa=L[n]*s.a/6,fb=(24-L[n])*s.b/6;
  h+=arw([122,62],[208,62],'b',Math.max(1,fa/3))+tx([165,50],'甲→乙 '+fx(fa,1),10,'b')+arw([208,104],[122,104],'o',Math.max(1,fb/3))+tx([165,118],'乙→甲 '+fx(fb,1),10,'o');
  if(mid)for(let i=0;i<3;i++){const p=(u*2+i/3)%1;h+=cr([122+86*p,62],2.6,'b')+cr([208-86*p,104],2.6,'o')}
  h+=tx([165,14],'第 '+n+' 輪',12,'k')+tx([165,142],'紅線＝穩定',9.5,'r');
  h+=tx([14,184],'和紅線的差',10,'m','start');for(let i=0;i<=n;i++){const d=Math.abs(L[i]-st),X=92+i*40;h+=rc(X,202-d,26,Math.max(.8,d),'r','n')+tx([X+13,196-d],fx(d,1),9,'r')}return h},
 i:s=>[['1 − a − b',fx((6-s.a-s.b)/6,2)],['甲缸穩定值',fx(24*s.b/(s.a+s.b),1)+' 台']],note:'看哪裡：下面紅色長條。看到什麼：每一根都是前一根乘同一個數。所以：差距每輪乘 $1-a-b$。'});

D.phBike=pho('ph-6-8-ubike','單車站的台數什麼時候不變？',{o:(t,s)=>{if(t<=0)return'';const a=Math.min(1,t/.3),b=Math.max(0,Math.min(1,(t-.3)/.3)),c=Math.max(0,Math.min(1,(t-.6)/.3));
 const L=[[12,112],[300,102],[548,132],[548,182],[300,290],[165,398],[12,398],[12,112]],R=[[782,142],[896,112],[896,300],[782,160],[782,142]];
 let h=hl(hp(L,a),'b')+hl(hp(R,a),'b');if(a>=1)h+=ht([690,62],'現在停著的車',38,'b');
 const go=(P,u,col,name,at)=>{if(u<=0)return'';const Q=hp(P,u);let g=hl(Q,col,10);if(u>=1){const e=P[P.length-1],d=P[P.length-2];const l=Math.hypot(e[0]-d[0],e[1]-d[1]),u=[(e[0]-d[0])/l,(e[1]-d[1])/l],q=(k,w)=>[e[0]+u[0]*k-u[1]*w,e[1]+u[1]*k+u[0]*w];g+=pg([q(30,0),q(-8,20),q(-8,-20)],col,'#fff',3)+ht(at,name,40,col)}return g};
 h+=go([[235,330],[330,405],[430,445]],b,'o','移出',[270,440])+go([[730,440],[620,360],[455,268]],b,'g','移入',[755,410]);
 if(c>0)h+=`<g opacity="${c}">`+ht([585,494],'移出＝移入，台數不變',38,'r')+'</g>';return h},note:'看哪裡：出去和進來兩支箭頭。看到什麼：兩邊一樣多時，停著的台數不變。所以：穩定是進出相等，車沒有停住。（箭頭是示意，不是現場實際流量）'});

});
