U('14-1',(D,F,H)=>{
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],ca=(a,b)=>[a[0]+b[0],a[1]+b[1]],cs=(a,b)=>[a[0]-b[0],a[1]-b[1]],pl=(r,t)=>[r*Math.cos(t*RD),r*Math.sin(t*RD)],ab=z=>Math.hypot(z[0],z[1]),ag=z=>{const t=Math.atan2(z[1],z[0])/RD;return t<-1e-6?t+360:Math.abs(t)};
const nf=v=>{const x=Math.round(v*100)/100;return String(x===0?0:x)};
const fz=z=>{const a=+nf(z[0]),b=+nf(z[1]);if(!b)return String(a);const i=(Math.abs(b)==1?'':Math.abs(b))+'i';if(!a)return(b<0?'−':'')+i;return String(a).replace('-','−')+(b<0?'−':'+')+i};
/* 複數平面：o 原點位置，u 一單位的像素 */
const PL=(o,u)=>z=>[o[0]+z[0]*u,o[1]-z[1]*u];
const axes=(P,x0,x1,y0,y1,grid=1)=>{let h='';if(grid){for(let x=Math.ceil(x0);x<=x1;x++)h+=ln(P([x,y0]),P([x,y1]),'l',.7);for(let y=Math.ceil(y0);y<=y1;y++)h+=ln(P([x0,y]),P([x1,y]),'l',.7)}const a=P([x1,0]),b=P([0,y1]);return h+arw(P([x0,0]),a,'m',1)+arw(P([0,y0]),b,'m',1)+tx([a[0]-3,a[1]+10],'實軸',8.5,'m','end')+tx([b[0]+5,b[1]+5],'虛軸',8.5,'m','start')+tx([P([0,0])[0]-7,P([0,0])[1]+8],'O',9,'m')};
const dot0=(P,z,c,label,dx=8,dy=-8,a='middle')=>{const q=P(z);return cr(q,3.6,c)+(label?tx([q[0]+dx,q[1]+dy],label,10,c,a):'')};
/* 複數平面上的點 */
F.plane=()=>{const P=PL([150,112],26);let h=axes(P,-4,4,-3,3.4);const z=[3,2];h+=ln(P([3,0]),P(z),'m',1,DS)+ln(P([0,2]),P(z),'m',1,DS)+arw(P([0,0]),P(z),'b',2)+dot0(P,z,'b','3+2i',18,-9)+dot0(P,[-2,1],'r','−2+i',-14,-9)+dot0(P,[0,-2],'g','−2i',16,0)+tx([P([3,0])[0],P([3,0])[1]+10],'3',9)+tx([P([0,2])[0]-8,P([0,2])[1]],'2i',9);return svg('0 0 300 210',h,'複數平面上的三個點')};
/* 乘以 i */
const COL=['b','r','g','o'],NM=['z','iz','i²z','i³z'];
D.ti=dm('每按一次，多乘一個 i',{v:'0 0 330 220',s:{a:3,b:1,n:0},b:[['乘以 i',s=>{s.n=Math.min(3,s.n+1)},'pri',s=>s.n>=3],['重來',s=>{s.n=0}]],
drag:(s,p)=>{const P=PL([165,110],23),q=P([s.a,s.b]);if(Math.hypot(q[0]-p[0],q[1]-p[1])>16)return null;return p=>{s.a=Math.max(-4,Math.min(4,Math.round((p[0]-165)/23)));s.b=Math.max(-4,Math.min(4,Math.round((110-p[1])/23)))}},
d:s=>{const P=PL([165,110],23);let h=axes(P,-4.5,4.5,-4.4,4.4),z=[s.a,s.b];const r=ab(z);if(r>0&&s.n>0)h+=cr(P([0,0]),r*23,'n','m',.8,DS);for(let k=0;k<=s.n;k++){h+=arw(P([0,0]),P(z),COL[k],2);const q=P(z),l=ab(z)||1;h+=cr(q,3.6,COL[k])+tx([q[0]+z[0]/l*14,q[1]-z[1]/l*11-(z[0]||z[1]?0:12)],NM[k],10.5,COL[k]);z=[-z[1],z[0]]}return h},
i:s=>{let z=[s.a,s.b];const out=[];for(let k=0;k<=s.n;k++){out.push([['z','iz','i²z','i³z'][k],fz(z)]);z=[-z[1],z[0]]}return out},note:'藍點可以拖曳。先猜，再按按鈕。'});
F.ti=dfig(D.ti,{n:3});
F.zb=()=>{const P=PL([150,110],23);return svg('0 0 300 220',axes(P,-4.5,4.5,-4.4,4.4)+arw(P([0,0]),P([3,1]),'b',2)+dot0(P,[3,1],'b','z=3+i',20,-9),'複數平面上的 3+i')};
/* 直角三角形整個轉 90 度 */
D.turn=dm('a 和 b 兩段路一起轉 90 度',{v:'0 0 330 190',s:{t:0,a:3,b:1},loop:['t',0,1.6,.3],sl:[['a','實部 <i>a</i>',1,4,1],['b','虛部 <i>b</i>',1,3,1]],
d:s=>{const P=PL([160,150],30),k=Math.min(1,s.t),th=90*k,R=z=>cm(pl(1,th),z),O=P([0,0]),m=[s.a,0],z=[s.a,s.b];let h=axes(P,-3.6,4.6,-.6,4.6);h+=pg([O,P(m),P(z)],'n','m',1,DS)+arc(O,22,0,th,'r',1.6)+pg([O,P(R(m)),P(R(z))],'f','n',0,'fill-opacity=".7"')+ln(O,P(R(m)),'o',3.2)+ln(P(R(m)),P(R(z)),'g',3.2)+arw(O,P(R(z)),'b',2);
 const la=R([s.a/2,-.3]),lb=R([s.a+.3,s.b/2]);h+=tx(P(la),'a',13,'o')+tx(P(lb),'b',13,'g');const q=P(R(z)),u=R(z),l=ab(u);h+=cr(q,3.8,'b')+tx([q[0]+u[0]/l*17,q[1]-u[1]/l*13],k<.02?'z':k>.98?'iz':'',12,'b');return h},
i:s=>{const d=s.t>=1;return[['轉了',Math.round(90*Math.min(1,s.t))+'°'],['橘色邊 a',d?'朝上：ai':s.t<.02?'朝右：a':'轉彎中'],['綠色邊 b',d?'朝左：−b':s.t<.02?'朝上：bi':'轉彎中']]},note:'看橘邊和綠邊的方向。長度沒有變，只是整個轉了九十度。'});
const TRI=[[3,1],[4,1],[3,3]];
const clip=v=>Math.max(0,Math.min(1,v));
D.rot=dm('繞著點 c 轉：搬過去、轉、搬回來',{v:'0 0 330 230',s:{t:90,x:1,y:0,p:3},play:['p',0,3,.7],sl:[['t','旋轉角 <i>θ</i>',0,360,15,v=>v+'°']],
drag:(s,p)=>{const q=PL([165,122],19)([s.x,s.y]);if(Math.hypot(q[0]-p[0],q[1]-p[1])>16)return null;return p=>{s.p=3;s.x=Math.max(-1,Math.min(2,Math.round((p[0]-165)/19)));s.y=Math.max(0,Math.min(2,Math.round((122-p[1])/19)))}},
d:s=>{const P=PL([165,122],19),c=[s.x,s.y],k1=clip(s.p),k2=clip(s.p-1),k3=clip(s.p-2),m=1-k1+k3,C=[c[0]*m,c[1]*m],mv=z=>ca(C,cm(pl(1,s.t*k2),cs(z,c))),w=TRI.map(mv);let h=axes(P,-6,6,-5.4,5.6);h+=pg(TRI.map(P),'n','b',1.2,DS)+pg(w.map(P),'f','r',2.2,'fill-opacity=".75"')+ln(P(C),P(w[0]),'r',1.4)+dot0(P,TRI[0],'b','z',9,7)+dot0(P,w[0],'r',s.p>=3?'w':'',-9,-8)+dot0(P,C,'k','c',-7,9);return h},
i:s=>{const c=[s.x,s.y],w=ca(c,cm(pl(1,s.t),cs([3,1],c)));return[['現在這一步',s.p<1?'① 搬到原點':s.p<2?'② 繞原點轉':s.p<3?'③ 搬回去':'完成'],['z − c',fz(cs([3,1],c))],['轉完的 w',fz(w)]]},note:'按「播放」看三個步驟。黑點 c 可以拖曳，藍色虛線是原來的三角形。'});
F.rot=dfig(D.rot,{});
/* 尋寶 */
const A0=[-3,0],B0c=[3,0];
const tmap=(s,o={})=>{const P=PL([165,160],19),w=[s.x,s.y];let h=axes(P,-7.5,7.5,-3.6,7);const tree=(z,l)=>{const q=P(z);return cr(q,6,'g')+tx([q[0],q[1]+16],l,10,'g')};
 if(!o.blank){const p=ca(A0,cm([0,-1],cs(A0,w))),qq=ca(B0c,cm([0,1],cs(B0c,w)));h+=ln(P(w),P(A0),'b',1.6)+ln(P(A0),P(p),'b',1.6)+ln(P(w),P(B0c),'o',1.6)+ln(P(B0c),P(qq),'o',1.6)+dot0(P,p,'b','P',-9,-7)+dot0(P,qq,'o','Q',9,-7);const wq=P(w);h+=rc(wq[0]-4.5,wq[1]-4.5,9,9,'k','n')+tx([wq[0],wq[1]+13],'枯井 W',9.5);
  if(s.show){const m=[(p[0]+qq[0])/2,(p[1]+qq[1])/2],q=P(m);h+=ln(P(p),P(qq),'m',1,DS)+ln([q[0]-6,q[1]-6],[q[0]+6,q[1]+6],'r',3)+ln([q[0]-6,q[1]+6],[q[0]+6,q[1]-6],'r',3)+tx([q[0],q[1]-13],'寶藏',11,'r')}}
 return h+tree(A0,'榕樹 A')+tree(B0c,'大石 B')};
D.treas=dm('枯井在哪裡，有關係嗎',{v:'0 0 330 235',s:{x:1,y:-2,show:0},
b:[['換一口井的位置',s=>{let x,y;do{x=rnd(7)-3;y=rnd(7)-3}while(x==s.x&&y==s.y);s.x=x;s.y=y},'pri'],['標出寶藏／藏起來',s=>{s.show=1-s.show}]],
drag:(s,p)=>{const q=PL([165,160],19)([s.x,s.y]);if(Math.hypot(q[0]-p[0],q[1]-p[1])>18)return null;return p=>{s.x=Math.max(-3,Math.min(3,Math.round((p[0]-165)/19*2)/2));s.y=Math.max(-3,Math.min(3,Math.round((160-p[1])/19*2)/2))}},
d:s=>tmap(s),i:s=>{const w=[s.x,s.y],p=ca(A0,cm([0,-1],cs(A0,w))),q=ca(B0c,cm([0,1],cs(B0c,w)));return[['井 W',fz(w)],['木樁 P',fz(p)],['木樁 Q',fz(q)],['PQ 中點',s.show?fz([(p[0]+q[0])/2,(p[1]+q[1])/2]):'？']]},note:''});
F.treas=dfig(D.treas,{show:1,x:1,y:-2});
F.tmapb=()=>svg('0 0 330 235',tmap({x:0,y:0},{blank:1}),'只標出榕樹與大石的地圖');
const PQ=w=>[ca(A0,cm([0,-1],cs(A0,w))),ca(B0c,cm([0,1],cs(B0c,w)))];
D.askT=ask('換一口井，寶藏會怎樣？',{q:'枯井的位置沒人知道。如果井換到別的地方，寶藏會怎麼動？',o:['跟著井跑','固定不動','繞著原點轉'],a:1,ms:4500,v:'0 0 330 235',
d:t=>{if(!t)return tmap({x:0,y:0},{blank:1});const W=u=>({x:2.5*Math.sin(2*Math.PI*u),y:-1.5-1.5*Math.cos(2*Math.PI*u)}),P=PL([165,160],19),n=Math.max(1,Math.round(t*60)),L=[0,1].map(j=>Array.from({length:n+1},(_,i)=>{const w=W(t*i/n);return P(PQ([w.x,w.y])[j])}));return tmap({...W(t),show:1})+pt(L[0],'b',1,DS)+pt(L[1],'o',1,DS)},
r:'井繞了一大圈，兩根木樁跟著跑，紅色叉叉一步都沒動。所以不知道井在哪裡也挖得到。'});
D.well=dm('兩根木樁反方向跑，中點不動',{v:'0 0 330 200',s:{t:0},loop:['t',0,1,.14],
d:s=>{const P=PL([165,150],19),a=2*Math.PI*s.t,w=[2*Math.cos(a),-1+2*Math.sin(a)],[p,q]=PQ(w),M=[-2,3],N=[2,3],m1=[-3,3],m2=[3,3];let h=tmap({x:0,y:0},{blank:1});
 const C=Array.from({length:49},(_,i)=>{const b=i/48*2*Math.PI;return PQ([2*Math.cos(b),-1+2*Math.sin(b)])});h+=pt(C.map(c=>P(c[0])),'l',1.4)+pt(C.map(c=>P(c[1])),'l',1.4)+pt(Array.from({length:49},(_,i)=>{const b=i/48*2*Math.PI;return P([2*Math.cos(b),-1+2*Math.sin(b)])}),'m',.8,DS);
 h+=ln(P(p),P(q),'m',1.2,DS)+arw(P([-2,3]),P(p),'b',2.4)+arw(P([2,3]),P(q),'o',2.4)+cr(P([-2,3]),2.6,'b')+cr(P([2,3]),2.6,'o')+dot0(P,p,'b','P',-10,-6)+dot0(P,q,'o','Q',10,-6);const wq=P(w);h+=rc(wq[0]-4.5,wq[1]-4.5,9,9,'k','n')+tx([wq[0]+13,wq[1]],'井',10);const z=P([0,3]);return h+ln([z[0]-6,z[1]-6],[z[0]+6,z[1]+6],'r',3)+ln([z[0]-6,z[1]+6],[z[0]+6,z[1]-6],'r',3)+tx([z[0],z[1]-13],'寶藏',11,'r')},
i:s=>{const a=2*Math.PI*s.t,w=[2*Math.cos(a),-1+2*Math.sin(a)],f=z=>`(${fx(z[0],1)}, ${fx(z[1],1)})`,[p,q]=PQ(w);return[['藍箭頭',f(cs(p,[-2,3]))],['橘箭頭',f(cs(q,[2,3]))],['PQ 中點','(0.0, 3.0)']]},note:'藍、橘兩支箭頭永遠一樣長、方向相反，加起來抵消。'});
/* 極式 */
D.polar=dm('長度和角度決定一個點',{v:'0 0 330 220',s:{r:3,t:60},loop:['t',0,360,30],sl:[['r','長度 <i>r</i>',0.5,4,0.5],['t','角度 <i>θ</i>',0,360,1,v=>Math.round(v)+'°']],
d:s=>{const P=PL([165,110],23),z=pl(s.r,s.t),O=P([0,0]);let h=axes(P,-5,5,-4.4,4.4)+cr(O,s.r*23,'n','m',.8,DS)+ln(P(z),P([z[0],0]),'m',.8,DS)+ln(P(z),P([0,z[1]]),'m',.8,DS)+ln(O,P([z[0],0]),'g',3.4)+ln(O,P([0,z[1]]),'o',3.4)+arw(O,P(z),'b',2.2)+arc(O,15,0,s.t,'r',1.6);const q=P(z),m=pl(27,s.t/2),mm=P([z[0]/2,z[1]/2]),n=pl(10,s.t+90);h+=tx([O[0]+m[0],O[1]-m[1]],'θ',11,'r')+tx([mm[0]+n[0],mm[1]-n[1]],'r',11,'b')+cr(q,3.6,'b')+tx([q[0]+(z[0]<0?-9:9),q[1]+(z[1]<0?9:-9)],'z',11,'b');return h},
i:s=>{const z=pl(s.r,s.t),f=v=>fx(Math.abs(v)<.05?0:v,1);return[['角度 θ',Math.round(s.t)+'°'],['綠色：r cos θ',f(z[0])],['橘色：r sin θ',f(z[1])]]},note:'看綠色影子（實部）和橘色影子（虛部）怎麼跟著點轉。'});
F.polar=dfig(D.polar,{});
/* 乘法 */
D.mul=dm('拖曳 z₁、z₂，看乘積',{v:'0 0 330 230',s:{a:pl(1.5,30),b:pl(1.5,60)},
b:[['z₂ ＝ i',s=>{s.b=[0,1]}],['z₂ ＝ 1+i',s=>{s.b=[1,1]}],['重來',s=>{s.a=pl(1.5,30);s.b=pl(1.5,60)}]],
drag:(s,p)=>{const P=PL([165,115],32),i=nearP([P(s.a),P(s.b)],p,18);if(i<0)return null;const k=i?'b':'a';return p=>{let x=(p[0]-165)/32,y=(115-p[1])/32;const r=Math.hypot(x,y);if(r>1.8){x*=1.8/r;y*=1.8/r}s[k]=[Math.round(x*10)/10,Math.round(y*10)/10]}},
d:s=>{const P=PL([165,115],32),O=P([0,0]),c=cm(s.a,s.b);let h=axes(P,-4.8,4.8,-3.4,3.4);[[s.a,'b','z₁',14],[s.b,'g','z₂',22],[c,'r','z₁z₂',30]].forEach(([z,col,l,R])=>{const r=ab(z),q=P(z);if(r>.05)h+=arc(O,R,0,ag(z),col,1.3)+arw(O,q,col,2.2)+cr(q,3.6,col)+tx([q[0]+z[0]/r*16,q[1]-z[1]/r*12],l,11,col)});return h},
i:s=>{const c=cm(s.a,s.b),f=z=>`長 ${fx(ab(z),1)}，角 ${Math.round(ag(z))%360}°`;return[['z₁',f(s.a)],['z₂',f(s.b)],['z₁z₂',f(c)]]},note:'比較三列的長度和角度。角度超過 360° 時減掉 360°。'});
F.mul=dfig(D.mul,{});
F.mulb=()=>{const P=PL([150,115],40),O=P([0,0]);let h=axes(P,-3,3,-2.5,2.6);[[pl(1.5,30),'b','z₁'],[pl(2,60),'g','z₂']].forEach(([z,c,l])=>{h+=arw(O,P(z),c,2.2)+dot0(P,z,c,l,14,-6)});return svg('0 0 300 230',h,'兩個複數 z1 和 z2')};
D.warp=dm('乘以 z₁：整張格子一起轉、一起放大',{v:'0 0 330 250',s:{t:0,al:45,r:15},loop:['t',0,1.6,.3],sl:[['al','z₁ 的角度',0,150,15,v=>v+'°'],['r','z₁ 的長度',5,15,5,v=>fx(v/10,1)]],
d:s=>{const P=PL([165,180],48),k=clip(s.t),f=cm(pl(1+(s.r/10-1)*k,s.al*k),[1,0]),T=(x,y)=>P(cm(f,[x,y])),O=P([0,0]);let h=axes(P,-3.3,3.3,-1.3,3.6,0);for(let x=0;x<=2;x++)h+=ln(P([x,0]),P([x,1]),'l',1.2);for(let y=0;y<=1;y++)h+=ln(P([0,y]),P([2,y]),'l',1.2);
 h+=pg([T(0,0),T(2,0),T(2,1),T(0,1)],'f','n',0,'fill-opacity=".65"');for(let x=0;x<=2;x++)h+=ln(T(x,0),T(x,1),'b',1);for(let y=0;y<=1;y++)h+=ln(T(0,y),T(2,y),'b',1);
 h+=arw(O,T(1,0),'g',3)+arw(O,T(0,1),'o',3)+arw(O,T(2,1),'r',2.4)+cr(T(2,1),4,'r');const lab=(x,y,t,c,d)=>{const u=cm(f,[x,y]),l=ab(u),q=P(u);return tx([q[0]+u[0]/l*d,q[1]-u[1]/l*d],t,12,c)};const e=s.t>=1,b=s.t<.02;
 h+=lab(1,0,b?'1':e?'z₁':'','g',13)+lab(0,1,b?'i':e?'iz₁':'','o',14)+lab(2,1,b?'z₂':e?'z₁z₂':'','r',22);return h},
i:s=>{const k=clip(s.t),r=1+(s.r/10-1)*k;return[['紅點長度',fx(Math.sqrt(5)*r,1)],['紅點角度',Math.round(26.57+s.al*k)+'°'],['走法','2 格綠＋1 格橘']]},note:'紅點一直是「2 格綠色加 1 格橘色」，格子轉多少，它就跟著轉多少。'});
/* 棣美弗：1+i 的次方 */
F.dmv=()=>{const P=PL([175,135],22),O=P([0,0]);let h=axes(P,-5,3,-1,5),z=[1,0];const L=['1','1+i','2i','−2+2i','−4'],S=[];for(let k=0;k<5;k++){S.push(z);z=cm(z,[1,1])}h+=pt(S.map(P),'m',1,DS);S.forEach((z,k)=>{h+=ln(O,P(z),'b',1.6)+cr(P(z),3.6,k?'r':'b')+tx([P(z)[0]+[10,19,14,-6,-4][k],P(z)[1]+[-9,-6,-6,-11,-11][k]],L[k],10.5,'k')});return svg('0 0 300 165',h,'1+i 的零到四次方')};
/* 等角螺線 */
D.spi=dm('一直乘同一個數',{v:'0 0 330 230',s:{r:108,t:30,n:18,g:0},loop:['g',0,1.35,.18],sl:[['r','每次的長度倍率',90,110,1,v=>fx(v/100,2)],['t','每次轉的角',10,90,5,v=>v+'°'],['n','乘的次數',4,30,1]],
d:s=>{const r=s.r/100,m=Math.min(1,s.g??1)*s.n,N=Math.floor(m+1e-6),Z=Array.from({length:N+1},(_,k)=>pl(r**k,k*s.t)),M=Math.max(1,r**s.n),P=PL([165,115],100/M),O=P([0,0]);let h=ln([20,115],[310,115],'l',1)+ln([165,8],[165,222],'l',1);Z.forEach(z=>h+=ln(O,P(z),'l',1));const C=Array.from({length:Math.floor(m*8)+1},(_,i)=>P(pl(r**(i/8),i/8*s.t))),now=pl(r**m,m*s.t);h+=pt(C,'m',.9,DS)+pt(Z.map(P),'b',1.8)+arw(O,P(now),'r',2);Z.forEach((z,k)=>h+=cr(P(z),k?2.4:3.6,k?'b':'r'));const a=P([1,0]);return h+tx([a[0]+4,a[1]+10],'1',10,'r')},
i:s=>{const N=Math.floor(Math.min(1,s.g??1)*s.n+1e-6);return[['現在是第幾次方',N],['離 O 的距離',fx((s.r/100)**N,2)],['總共轉了',N*s.t+'°']]},note:'每多乘一次：轉同樣的角，長度乘同樣的倍率。畫面會自動縮放。'});
F.spi=dfig(D.spi,{g:1});
/* n 次方根 */
const unitc=(P,u)=>axes(P,-1.45,1.45,-1.3,1.35,0)+cr(P([0,0]),u,'n','m',1);
D.roots=dm('1 的 n 次方根',{v:'0 0 330 220',s:{n:5,m:0},sl:[['n','次數 <i>n</i>',3,12,1]],
d:s=>{const Z=Array.from({length:s.n},(_,k)=>pl(1,360*k/s.n));if(!s.m){const P=PL([165,110],80);let h=unitc(P,80)+pg(Z.map(P),'f','b',1.8,'fill-opacity=".6"');Z.forEach((z,k)=>{const q=P(pl(1.19,360*k/s.n));h+=ln(P([0,0]),P(z),'m',.8)+cr(P(z),3.6,'r')+tx([q[0],q[1]+(k?0:-8)],k?(k==1?'ω':'ω'+String(k).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')):'1',11,'r')});return h}
 const R=1/(2*Math.sin(Math.PI/s.n)),u=Math.min(70,85/R),h0=R*Math.cos(Math.PI/s.n)+R,P=PL([165-u/2,110+h0*u/2],u);let h='',c=[0,0];Z.forEach((z,k)=>{const d=ca(c,z);h+=arw(P(c),P(d),PAL[k%6],2.2);c=d});return h+cr(P([0,0]),4,'k')+tx([P([0,0])[0]-4,P([0,0])[1]+13],'起點＝終點',10)},
i:s=>[['相鄰兩根的夾角',nf(360/s.n)+'°'],['根的個數',s.n]],note:'ω 是角度最小的那個非 1 的根。'});
const SUP=k=>String(k).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join(''),om=k=>k?(k==1?'ω':'ω'+SUP(k)):'1';
const dials=(n,m,y)=>{let h='';const r=Math.min(26,135/n),gap=320/n;for(let k=0;k<n;k++){const c=[5+gap*(k+.5),y],a=360*k/n*m,tip=ca(c,[r*Math.cos(a*RD),-r*Math.sin(a*RD)]);h+=cr(c,r,'n','m',1);for(let j=0;j<=Math.floor(m+1e-6);j++){const b=360*k*j/n*RD;h+=cr([c[0]+r*Math.cos(b),c[1]-r*Math.sin(b)],2.2,'m')}h+=arw(c,tip,PAL[k%6],2.4)+cr([c[0]+r,c[1]],2.6,'r')+tx([c[0],c[1]+r+12],om(k),12,PAL[k%6])}return h};
D.home=dm('每個根連乘 n 次，都回到 1',{v:'0 0 330 120',s:{t:0,n:5},loop:['t',0,1.3,.14],sl:[['n','次數 <i>n</i>',3,6,1]],
d:s=>{const m=Math.min(1,s.t)*s.n,i=Math.floor(m),f=m-i,e=clip(f*1.6),mm=i+e*e*(3-2*e);return tx([165,12],`乘了 ${Math.min(s.n,i)} 次`,12)+dials(s.n,Math.min(s.n,mm),62)},
i:s=>{const i=Math.min(s.n,Math.floor(Math.min(1,s.t)*s.n+1e-6));return[['每根指針代表','一個根'],['回到紅點了嗎',i==s.n?'全部回到 1':'還在走']]},note:'每個指針每一步轉自己的角度。紅點是 1。'});
D.askRoot=ask('z⁵＝1 有幾個解？',{q:'乘五次會回到 $1$ 的複數，有幾個？',o:['只有 1 個','2 個','5 個'],a:2,ms:4500,v:'0 0 330 215',
d:t=>{const c=[165,68],P=PL(c,52);let h=cr(c,52,'n','m',1)+ln([95,68],[235,68],'m',.8)+ln([165,6],[165,130],'m',.8)+cr(P([1,0]),4,'r')+tx([P([1,0])[0]+10,59],'1',12,'r');if(!t)return h;const k=Math.min(5,Math.floor(t*4*5)+1);if(t<.25){for(let j=0;j<k;j++)h+=arw(c,P(pl(1,72*j)),PAL[j],2.2);return h}for(let j=0;j<5;j++){const q=P(pl(1.22,72*j));h+=arw(c,P(pl(1,72*j)),PAL[j],2.2)+(j?tx(q,om(j),11,PAL[j]):'')}return h+dials(5,Math.min(5,(t-.25)/.7*5),170)},
r:'共有 $5$ 個，方向每隔 $72^\\circ$。下面五根指針各走五步，全部停在紅點 $1$。'});
/* 根的和：全部轉一格，看起來一樣 */
D.spin=dm('全部乘以 ω，圖形沒有變',{v:'0 0 330 200',s:{t:0,n:5},loop:['t',0,1.8,.5],sl:[['n','次數 <i>n</i>',3,8,1]],
d:s=>{const k=clip(s.t),e=k*k*(3-2*k),c=[165,100],P=PL(c,72);let h=cr(c,72,'n','m',1,DS);for(let j=0;j<s.n;j++){const a=360*j/s.n;h+=cr(P(pl(1,a)),8,'n','l',2)+tx(P(pl(1.27,a)),om(j),11,'m')}for(let j=0;j<s.n;j++){const z=pl(1,360*(j+e)/s.n);h+=arw(c,P(z),PAL[j%6],2.4)+cr(P(z),4.5,PAL[j%6])}return h+cr(c,5,'k')+tx([165,113],'S',11)},
i:s=>[['每支箭頭轉',fx(360/s.n*clip(s.t),0)+'°'],['整組圖形',s.t>=1?'和原來一模一樣':'轉動中']],note:'箭頭換了位置，整組看起來沒變，所以總和 S 轉完還是 S。只有 0 轉了還是自己。'});
D.chain=dm('把根當箭頭，一支接一支',{v:'0 0 330 230',s:{n:5,p:0},play:['p',0,1,.35],sl:[['n','次數 <i>n</i>',3,12,1]],
d:s=>{const Z=Array.from({length:s.n},(_,k)=>pl(1,360*k/s.n)),R=1/(2*Math.sin(Math.PI/s.n)),u=Math.min(64,90/R),h0=R*Math.cos(Math.PI/s.n)+R,e=clip(s.p),O=[165-e*u/2,115+e*h0*u/2];let h='',c=[0,0];Z.forEach((z,k)=>{const q=clip(e*s.n-k),a=[O[0]+c[0]*u*q,O[1]-c[1]*u*q],b=[a[0]+z[0]*u,a[1]-z[1]*u];h+=arw(a,b,PAL[k%6],2.4);c=ca(c,z)});return h+cr(O,4,'k')+tx([O[0]-5,O[1]+13],e>=1?'起點＝終點':'起點',10)},
i:s=>[['接上了幾支',Math.min(s.n,Math.floor(clip(s.p)*s.n+1e-6))+'／'+s.n],['加總結果',s.p>=1?'回到起點，S＝0':'？']],note:'向量相加就是頭尾相接。按「播放」看最後停在哪裡。'});
F.roots=dfig(D.roots,{n:5});F.chain=dfig(D.roots,{n:5,m:1});
F.circ=()=>{const P=PL([150,110],80);return svg('0 0 300 220',unitc(P,80)+dot0(P,[1,0],'r','1',9,-9),'單位圓上標出 1')};
/* 一般的 n 次方根 */
D.gen=dm('解 zⁿ ＝ a，其中 |a| ＝ 8',{v:'0 0 330 230',s:{n:3,t:90},loop:['t',0,360,30],sl:[['n','次數 <i>n</i>',2,8,1],['t','a 的幅角 <i>θ</i>',0,360,1,v=>Math.round(v)+'°']],
d:s=>{const P=PL([165,115],32),r=8**(1/s.n),O=P([0,0]),Z=Array.from({length:s.n},(_,k)=>pl(r,(s.t+360*k)/s.n));let h=axes(P,-3.4,3.4,-3.3,3.3,0)+cr(O,r*32,'n','m',1);const e=P(pl(3.2,s.t));const lp=pl(84,s.t),ls=pl(27,s.t-90);h+=ln(O,e,'o',1.4,DS)+tx([O[0]+lp[0]+ls[0],O[1]-lp[1]-ls[1]],'a 的方向',9.5,'o');if(s.n>2)h+=pg(Z.map(P),'n','b',1.6);else h+=ln(P(Z[0]),P(Z[1]),'b',1.6);Z.forEach((z,k)=>h+=ln(O,P(z),'b',.8)+cr(P(z),3.8,k?'b':'r'));return h+arc(O,20,0,s.t/s.n,'r',1.6)},
i:s=>[['根的長度',fx(8**(1/s.n),1)],['紅色根的幅角',fx(Math.round(s.t)/s.n,0)+'°'],['相鄰根相差',fx(360/s.n,0)+'°']],note:'a 轉一整圈，每個根只轉 1/n 圈，剛好走到下一個根原來的位置。'});
F.gen=dfig(D.gen,{n:3,t:90});
/* 邊長與面積 */
const side=(n,l)=>()=>{const c=[75,68],V=ngon(n,55,c,0);return svg('0 0 150 136',cr(c,55,'n','m',1,DS)+pg(V,'f','b',1.8)+V.map(v=>ln(c,v,'b',.6)).join(''),l)};
F.s6=['(1) 正六邊形',side(6,'圓內的正六邊形')];F.s12=['(2) 正十二邊形',side(12,'圓內的正十二邊形')];
D.pi=dm('邊數愈多，愈像圓',{v:'0 0 330 215',s:{t:0},loop:['t',0,8,.9],
d:s=>{const L=[3,4,6,8,12,24,96],n=L[Math.min(6,Math.floor(s.t))],c=[165,80],V=ngon(n,70,c,0),X=v=>30+(v-1)/2.4*270;let h=cr(c,70,'n','m',1,DS)+pg(V,'f','b',1.8,'fill-opacity=".8"')+tx(c,'n＝'+n,15,'b');h+=ln([30,185],[300,185],'m',1.2);[1,2,3].forEach(v=>h+=ln([X(v),181],[X(v),189],'m',1)+tx([X(v),198],String(v),10,'m'));h+=ln([X(Math.PI),160],[X(Math.PI),192],'r',2)+tx([X(Math.PI),152],'π',13,'r');const a=n/2*Math.sin(2*Math.PI/n),p=n*Math.sin(Math.PI/n);return h+cr([X(p),185],5,'b')+tx([X(p),173],'周',11,'b')+cr([X(a),185],5,'g')+tx([X(a),207],'面',11,'g')},
i:s=>{const L=[3,4,6,8,12,24,96],n=L[Math.min(6,Math.floor(s.t))];return[['邊數',n],['半周長',fx(n*Math.sin(Math.PI/n),3)],['面積',fx(n/2*Math.sin(2*Math.PI/n),3)]]},note:'藍點是半周長，綠點是面積，兩個都往紅線 π 靠近。'});
/* 長度乘積：讓點 z 走向頂點 1 */
const nearS=(n,x,v,lab)=>{const c=[112,105],P=PL(c,82),z=[x,0],Z=Array.from({length:n},(_,k)=>pl(1,360*k/n));let h=cr(c,82,'n','m',1,DS)+pg(Z.map(P),'n','l',1.4)+ln(P(z),P([1,0]),'m',1.2,DS);for(let k=1;k<n;k++)h+=ln(P(z),P(Z[k]),PAL[(Math.min(k,n-k)-1)%6],2.2);Z.forEach(q=>h+=cr(P(q),3.4,'k'));h+=cr(P(z),5,'r')+tx([P(z)[0],P(z)[1]-12],'z',12,'r')+tx([P([1,0])[0]+10,105],'1',11);
 if(lab){let p=0;for(let j=0;j<n;j++)p+=x**j;const Y=v=>185-v/n*155;h+=rc(262,Y(p),26,185-Y(p),'b','n')+ln([252,185],[298,185],'k',1.2)+ln([252,30],[298,30],'r',1.6,DS)+tx([275,20],'n＝'+n,11,'r')+tx([275,199],'乘積',10)}return h};
D.near=dm('讓點 z 走到頂點 1',{v:'0 0 330 210',s:{t:0,n:6},loop:['t',0,1.5,.2],sl:[['n','邊數 <i>n</i>',3,8,1]],
d:s=>nearS(s.n,clip(s.t),1,1),
i:s=>{const x=clip(s.t);let p=0;for(let j=0;j<s.n;j++)p+=x**j;return[['z 在實軸上',fx(x,2)],['彩色各段相乘',fx(p,2)]]},note:'z 從圓心走到 1。彩色線段的乘積從 1 一路長到 n。'});
D.askD=ask('五段長度乘起來是多少？',{q:'正六邊形，半徑 $1$。從一個頂點到其他五個頂點的長度全部相乘，是多少？',o:['5','6','12'],a:1,ms:4000,v:'0 0 330 210',
d:t=>{if(!t){const c=[112,105],V=ngon(6,82,c,0);return cr(c,82,'n','m',1,DS)+pg(V,'n','l',1.4)+V.slice(1).map((v,i)=>ln(V[0],v,PAL[(Math.min(i+1,5-i)-1)%6],2.2)).join('')+V.map(v=>cr(v,3.4,'k')).join('')+tx([V[0][0]+10,105],'1',11)}return nearS(6,clip(t*1.15),1,1)},
r:'乘積是 $6$。讓紅點從圓心走到頂點 $1$，藍色長條剛好長到 $6$，理由就在小書。'});
/* 頂點連線 */
D.diag=dm('從一個頂點連到其他頂點',{v:'0 0 330 220',s:{n:5},sl:[['n','邊數 <i>n</i>',3,12,1]],
d:s=>{const c=[165,112],V=ngon(s.n,88,c,0);let h=cr(c,88,'n','m',1,DS)+pg(V,'n','l',1.4);for(let k=1;k<s.n;k++)h+=ln(V[0],V[k],PAL[(Math.min(k,s.n-k)-1)%6],2);V.forEach(v=>h+=cr(v,3.4,'k'));return h+cr(c,2,'m')+tx([V[0][0]+10,V[0][1]],'1',11)+tx([c[0],c[1]+11],'半徑 1',9,'m')},
i:s=>{const L=Array.from({length:s.n-1},(_,k)=>2*Math.sin(Math.PI*(k+1)/s.n));return`各段長度：${L.map(nf).join('、')}\n全部相乘：${nf(L.reduce((a,b)=>a*b,1))}`},note:'相同顏色的線段一樣長。'});
F.diag=dfig(D.diag,{n:5});
F.diagb=()=>{const c=[150,112],V=ngon(6,88,c,0);return svg('0 0 300 220',cr(c,88,'n','m',1,DS)+pg(V,'n','l',1.4)+V.slice(1).map(v=>ln(V[0],v,'b',1.8)).join('')+V.map(v=>cr(v,3.4,'k')).join('')+ln(c,V[2],'m',1,DS)+tx([c[0]+2,c[1]-38],'1',11,'m'),'圓內接正六邊形，從一個頂點連到其他五個頂點')};
/* 星形 */
const gcd=(a,b)=>b?gcd(b,a%b):a;
const starS=(n,k,c,r,num,p=1)=>{const V=ngon(n,r,c,90),g=gcd(n,k);let h=cr(c,r,'n','l',1),m=p*n,tip=null;for(let j=0;j<g;j++){const e=Math.min(n/g,Math.max(0,m-j*n/g));if(!e)break;const L=[],i0=Math.floor(e);for(let i=0;i<=i0;i++)L.push(V[(j+i*k)%n]);if(e>i0){const a=V[(j+i0*k)%n],b=V[(j+(i0+1)*k)%n],f=e-i0;L.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}h+=pt(L,PAL[j%6],2.2);tip=[L[L.length-1],PAL[j%6]]}if(p<1&&tip)h+=cr(tip[0],5,tip[1]);V.forEach((v,i)=>{h+=cr(v,2.8,'k');if(num)h+=tx([c[0]+(v[0]-c[0])*1.13,c[1]+(v[1]-c[1])*1.13],String(i),9,'m')});return h};
D.star=dm('每次跳 k 格',{v:'0 0 330 220',s:{n:8,k:3,p:1},play:['p',0,1,.22],sl:[['n','點數 <i>n</i>',5,12,1],['k','每次跳 <i>k</i> 格',1,6,1]],ed:s=>{s.k=Math.min(s.k,Math.floor(s.n/2))},
d:s=>starS(s.n,Math.min(s.k,Math.floor(s.n/2)),[165,112],88,1,s.p??1),i:s=>{const k=Math.min(s.k,Math.floor(s.n/2)),g=gcd(s.n,k);return[['最大公因數',`(${s.n}, ${k}) ＝ ${g}`],['分成幾個封閉圖形',g],['一筆能走完嗎',g==1?'能':'不能']]},note:'按「播放」看線一段一段走。換一種顏色代表筆要提起來重新開始。'});
D.askStar=ask('哪一個一筆畫得完？',{q:'圓上 $8$ 個點。左邊每次跳 $2$ 格，右邊每次跳 $3$ 格，一直連到回到出發點。',o:['左邊跳 2 格','右邊跳 3 格','兩個都可以'],a:1,ms:4500,v:'0 0 330 180',
d:t=>[2,3].map((k,i)=>starS(8,k,[85+i*160,80],62,0,t)+tx([85+i*160,162],'跳 '+k+' 格',12)).join(''),r:'右邊一筆走完 $8$ 個點。左邊走 $4$ 步就回到起點，要換一個點重畫第二個正方形。'});
const stf=(n,k,l)=>()=>svg('0 0 120 116',starS(n,k,[60,58],52),l);
F.st52=['(1) n＝5，k＝2',stf(5,2,'五角星')];F.st62=['(2) n＝6，k＝2',stf(6,2,'六角星')];F.st83=['(3) n＝8，k＝3',stf(8,3,'八角星')];
F.star=dfig(D.star,{n:7,k:2,p:1});
F.stb=()=>{const c=[150,110],V=ngon(7,88,c,90);return svg('0 0 300 220',cr(c,88,'n','l',1)+V.map((v,i)=>cr(v,4,'k')+tx([c[0]+(v[0]-c[0])*1.14,c[1]+(v[1]-c[1])*1.14],String(i),11)).join(''),'圓上七個等分點')};
/* 講義 */
H.hgrid=()=>{const P=PL([150,150],28);let h=axes(P,-5,5,-5,5);h+=dot0(P,[3,1],'k','z=3+i',20,-9);for(const v of[-4,-2,2,4])h+=tx([P([v,0])[0],P([v,0])[1]+10],String(v),9,'m')+tx([P([0,v])[0]-9,P([0,v])[1]],String(v),9,'m');return svg('0 0 300 300',h,'方格紙上的複數平面')};
H.tmapb=F.tmapb;
H.pent=()=>{const c=[150,150],P=PL(c,120);let h=cr(c,120,'n','k',1.4)+ln([16,150],[284,150],'m',.8)+ln([150,16],[150,284],'m',.8);for(let a=0;a<360;a+=6){const big=a%30==0;h+=ln(P(pl(big?.93:.96,a)),P(pl(1,a)),'k',big?1.4:.7);if(big)h+=tx(P(pl(1.13,a)),a+'°',8.5,'m')}return svg('0 0 300 300',h+cr(c,2.6,'k')+cr(P([1,0]),4,'k')+tx([256,141],'1',11),'有角度刻度的單位圓')};
const dots=n=>()=>{const c=[75,75],V=ngon(n,58,c,90);return svg('0 0 150 150',cr(c,58,'n','l',1)+V.map((v,i)=>cr(v,3,'k')+tx([c[0]+(v[0]-c[0])*1.17,c[1]+(v[1]-c[1])*1.17],String(i),9)).join(''),n+' 個等分點')};
H.d9=dots(9);H.d12=dots(12);
H.sgrid=()=>{const P=PL([170,190],20);let h=axes(P,-8,10,-8,8);return svg('0 0 380 380',h+dot0(P,[1,0],'k','1',5,-9),'畫螺線用的方格紙')};

/* 換數字練習 */
const fa=(a,b)=>{let s=a?String(a):'';if(b){const m=Math.abs(b);s+=(b<0?'-':a?'+':'')+(m==1?'':m)+'i'}return s||'0'},mm=z=>`$${fa(z[0],z[1])}$`;
const uniq=(a,cand)=>{const o=[a];for(const c of cand)if(!o.includes(c)&&o.length<4)o.push(c);return o};
const nz=(a,b)=>{let v;do v=rint(a,b);while(!v);return v};
D.prRot=pr('練習：繞著點旋轉',()=>{const c=[nz(-3,3),nz(-3,3)],d=[nz(-4,4),nz(-4,4)],z=[c[0]+d[0],c[1]+d[1]],g=pick([1,-1]),r=g>0?[-d[1],d[0]]:[d[1],-d[0]],w=[c[0]+r[0],c[1]+r[1]];
  return{q:`$z=${fa(...z)}$ 繞 $c=${fa(...c)}$ ${g>0?'逆':'順'}時針轉 $90^\\circ$，得到哪一點？`,
    o:uniq(mm(w),[mm([c[0]-r[0],c[1]-r[1]]),mm(g>0?[-z[1],z[0]]:[z[1],-z[0]]),mm(r),mm([c[0]-d[0],c[1]-d[1]]),mm([w[0]+1,w[1]])]),
    s:`$z-c=${fa(...d)}$。\n乘以 $${g>0?'i':'-i'}$ 得 $${fa(...r)}$。\n再加上 $c$，得 $${fa(...w)}$。`}});
D.prDm=pr('練習：棣美弗定理',()=>{const r=pick([1,2,3]),t=pick([15,20,30,40,45,50,60,75,80]),n=rint(3,6),L=r**n,A=(n*t)%360,f=(l,a)=>`長 $${l}$，角 $${a}^\\circ$`;
  return{q:`$z$ 的長度是 $${r}$、幅角 $${t}^\\circ$。$z^{${n}}$ 是哪一個？（角度取 $0^\\circ$ 到 $360^\\circ$）`,
    o:uniq(f(L,A),[f(r*n,A),f(L,(t+n)%360),f(L,(A+t)%360),f(r*n,(t+n)%360),f(L,(A+180)%360)]),
    s:`長度取 $${n}$ 次方：$${r}^{${n}}=${L}$。\n角度乘 $${n}$：$${n}\\times${t}^\\circ=${n*t}^\\circ$${n*t>=360?`，減去整圈得 $${A}^\\circ$`:''}。`}});
D.prStar=pr('練習：幾個封閉圖形',()=>{const n=rint(8,30),k=rint(2,Math.floor(n/2)),g=gcd(n,k),w=rint(0,1);
  return{q:`圓上 $${n}$ 個等分點，每次跳 $${k}$ 格。${w?'每個封閉圖形經過幾個點':'會分成幾個封閉圖形'}？`,a:w?n/g:g,s:`$(${n},${k})=${g}$。\n${w?`每個圖形有 $${n}\\div${g}=${n/g}$ 個點。`:`故分成 $${g}$ 個圖形。`}`}});
/* 上課用：猜根的角度 */
D.askG=ask('z³＝8i 的根在哪裡？',{q:'有一個根的長度是 $2$。它的幅角是多少度，立方後才會指向 $8i$？',o:['90°','30°','45°','60°'],a:1,ms:4000,v:'0 0 330 230',
d:t=>{const P=PL([165,115],32),O=P([0,0]);let h=axes(P,-3.4,3.4,-3.3,3.3,0)+cr(O,64,'n','m',1,DS);const e=P([0,3]);h+=ln(O,e,'o',1.4,DS)+cr(e,3.6,'o')+tx([e[0]+26,e[1]+4],'8i 的方向',10,'o');if(!t)return h;const th=30*clip(t/.55),z=pl(2,th),w=pl(3,3*th);h+=arc(O,20,0,th,'r',1.8)+arc(O,32,0,3*th,'o',1.8)+arw(O,P(w),'o',2.2)+arw(O,P(z),'r',2.4)+tx([P(z)[0]+14,P(z)[1]-4],'z',12,'r')+tx([P(w)[0]-13,P(w)[1]+4],'z³',12,'o');if(t>.65){const Z=[30,150,270].map(a=>pl(2,a)),n=t>.85?2:1;for(let k=1;k<=n;k++)h+=arw(O,P(Z[k]),'b',2.2)+cr(P(Z[k]),3.8,'b');if(t>=1)h+=pg(Z.map(P),'n','b',1.4,DS)}return h},
r:'角度乘 $3$ 要得到 $90^\\circ$，所以是 $30^\\circ$。$150^\\circ$、$270^\\circ$ 乘 $3$ 後多繞一圈、兩圈，也指向 $8i$。'});

/* 照片疊圖：鸚鵡螺外緣和等角螺線（中心與倍率由外緣 16 個點擬合，誤差約 3%） */
const NAU=th=>{const r=Math.exp(5.389+.12081*th);return[342+r*Math.cos(th),430+r*Math.sin(th)]};
D.phNaut=pho('ph-14-1-nautilus','鸚鵡螺外緣是什麼曲線？',{play:['t',0,1,.25],o:(t,s)=>{if(t<=0)return'';
 let h=hl(hp(Array.from({length:81},(_,i)=>NAU(.2+4.75*i/80)),Math.min(1,t*2.2)),'r',7);
 for(let k=0;k<6;k++){if(t<.48+k*.08)break;const th=.3+k*Math.PI/4,p=NAU(th),c=[342,430],m=[c[0]+(p[0]-c[0])*.78,c[1]+(p[1]-c[1])*.78];h+=hl([c,p],'b',5)+ht(m,fx(2.136**(k/8),2),34,'b')}
 if(t>=.95)h+=ht([670,610],'每轉 45°',38,'r')+ht([670,660],'半徑約乘 1.10',38,'r');return h},note:'看藍色半徑上的數字（以第一條為 1）：每轉 45°，長度大約都乘 1.10。紅線是等角螺線，和外緣很接近；照片略斜，數字是大約值。'});
/* 照片疊圖：三葉片 */
D.phTurb=pho('ph-14-1-turbines','三支葉片向量加起來是多少？',{play:['t',0,1,.25],o:(t,s)=>{if(t<=0)return'';const H=[207,163],CL=['b','r','g'];
 let h='';[[235,46],[108,170],[262,274]].forEach((q,i)=>{const u=Math.min(1,Math.max(0,t*4-i*.4));if(u>0)h+=arw(H,[H[0]+(q[0]-H[0])*u,H[1]+(q[1]-H[1])*u],CL[i],7)});
 if(t>.55){const V=[90,210,330].map(a=>[100*Math.cos(a*RD),-100*Math.sin(a*RD)]);let c=[425,135];V.forEach((v,i)=>{const u=Math.min(1,Math.max(0,(t-.55)*8-i));if(u>0)h+=arw(c,[c[0]+v[0]*u,c[1]+v[1]*u],CL[i],7);c=[c[0]+v[0],c[1]+v[1]]})}
 if(t>=.95)h+=ht([385,185],'頭尾相接：和是 0',34,'r');return h},note:'左邊是照片上的葉片方向，右邊是理想的三支（等長、互成 120°）頭尾相接，回到起點。照片斜著拍，量到的角度不會剛好 120°。'});

});
