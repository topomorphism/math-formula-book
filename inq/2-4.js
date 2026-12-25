U('2-4',(D,F,H)=>{
/* 共用：直線裁切到矩形或圓（數學座標，單位公分） */
const clipB=(p,u,B)=>{let a=-1e4,b=1e4;const e=[[u[0],p[0],B[0],B[1]],[u[1],p[1],B[2],B[3]]];for(const[du,q,lo,hi]of e){if(Math.abs(du)<1e-9){if(q<lo-1e-9||q>hi+1e-9)return null}else{let x=(lo-q)/du,y=(hi-q)/du;if(x>y)[x,y]=[y,x];a=Math.max(a,x);b=Math.min(b,y)}}return a<b?[[p[0]+u[0]*a,p[1]+u[1]*a],[p[0]+u[0]*b,p[1]+u[1]*b]]:null};
const clipC=(p,u,r)=>{const L=Math.hypot(u[0],u[1]),v=[u[0]/L,u[1]/L],m=p[0]*v[0]+p[1]*v[1],D2=m*m-(p[0]**2+p[1]**2-r*r);if(D2<=1e-9)return null;const h=Math.sqrt(D2);return[[p[0]+v[0]*(-m-h),p[1]+v[1]*(-m-h)],[p[0]+v[0]*(-m+h),p[1]+v[1]*(-m+h)]]};
/* P 摺到 F 的摺痕（中垂線） */
const bis=(P,F)=>({p:[(P[0]+F[0])/2,(P[1]+F[1])/2],u:[-(F[1]-P[1]),F[0]-P[0]]});
const curve=(X,f,a,b,B,c,w,n=240)=>{let s='',S=[];for(let i=0;i<=n;i++){const q=f(a+(b-a)*i/n);if(q[0]>=B[0]-.01&&q[0]<=B[1]+.01&&q[1]>=B[2]-.01&&q[1]<=B[3]+.01)S.push(X(q));else{s+=pt(S,c,w);S=[]}}return s+pt(S,c,w)};
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),f1=v=>fx(Math.abs(v)<.05?0:v,1);
const dot0=(X,p,l,c='k',dx=9,dy=-8,r=3.4)=>{const q=X(p);return cr(q,r,c)+(l?tx([q[0]+dx,q[1]+dy],l,11,c):'')};
/* ===== 拋物線畫面：直線 y=0，F=(a,h) ===== */
const PX=p=>[160+15*p[0],190-15*p[1]],IX=q=>[(q[0]-160)/15,(190-q[1])/15],PB=[-10.2,10.2,-.9,12];
const paper=()=>rc(7,10,306,193.5,'#fbfcff','l',1)+ln(PX([-10.2,0]),PX([10.2,0]),'k',1.8)+tx([300,196],'d',11);
const crease=(X,P,F,B,c='b',w=1,q='')=>{const L=bis(P,F),s=clipB(L.p,L.u,B);return s?ln(X(s[0]),X(s[1]),c,w,q):''};
const pc=(F,c='r',w=2.2)=>curve(PX,x=>[x,((x-F[0])**2+F[1]**2)/(2*F[1])],-10.2,10.2,PB,c,w);
const many=(F,n)=>{let o='';for(let i=0;i<n;i++)o+=crease(PX,[-10+20*i/(n-1),0],F,PB,'b',.8,'stroke-opacity=".75"');return o};
const dragF=(s,p)=>{if(dist(p,PX([s.x,s.h]))>22)return null;return q=>{const m=IX(q);s.x=Math.max(-5,Math.min(5,Math.round(m[0]*2)/2));s.h=Math.max(1,Math.min(8,Math.round(m[1]*2)/2))}};
/* 摺一次 */
D.fold=dm('把直線上的點摺到 F',{v:'0 0 320 210',s:{x:0,h:5,t:5,f:1},ch:[['f',['只看摺痕','加上 PF 與量測點']]],sl:[['t','<i>P</i> 的位置',-9,9,1,v=>v]],
 drag:(s,p)=>{if(dist(p,PX([s.x,s.h]))<20)return dragF(s,p);if(Math.abs(p[1]-190)<22)return q=>{s.t=Math.max(-9,Math.min(9,Math.round(IX(q)[0])))};return null},
 d:s=>{const F=[s.x,s.h],P=[s.t,0],M=[(s.t+s.x)/2,s.h/2];let o=paper()+crease(PX,P,F,PB,'b',2);if(s.f){const L=bis(P,F),k=1.6/Math.hypot(...L.u),Q=[M[0]+L.u[0]*k*(L.u[1]>0?1:-1),M[1]+Math.abs(L.u[1])*k];o+=ln(PX(F),PX(P),'m',1.2,DS)+ln(PX(Q),PX(F),'o',1.5)+ln(PX(Q),PX(P),'o',1.5)+dot0(PX,M,'M','m',10,8,2.6)+dot0(PX,Q,'Q','o',10,-4)}return o+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,P,'P','k',9,-9,4)},
 i:s=>{const F=[s.x,s.h],P=[s.t,0],L=bis(P,F),k=1.6/Math.hypot(...L.u),M=L.p,Q=[M[0]+L.u[0]*k*(L.u[1]>0?1:-1),M[1]+Math.abs(L.u[1])*k];return s.f?[['QF（公分）',fx(dist(Q,F),1)],['QP（公分）',fx(dist(Q,P),1)]]:[['摺痕','PF 的中垂線']]},note:'拖曳 P 或 F 看看。摺的時候 P 和 F 重合，所以摺痕是對稱軸。'});
F.fold=dfig(D.fold,{f:1});
/* 很多摺痕 */
D.par=dm('摺痕愈多，曲線愈清楚',{v:'0 0 320 210',s:{x:0,h:4,n:15,c:0},sl:[['n','摺痕數',3,61,2,v=>v+' 條'],['h','<i>F</i> 到直線的距離',1,8,.5,v=>v+' 公分']],ch:[['c',['只看摺痕','畫出曲線']]],drag:dragF,
 d:s=>{const F=[s.x,s.h];return paper()+many(F,s.n)+(s.c?pc(F):'')+dot0(PX,F,'F','r',0,-11,4.5)},note:'拖曳紅點可以移動焦點。'});
F.par=dfig(D.par,{n:31});F.par2=['(1) 7 條摺痕',dfig(D.par,{n:7})];F.par3=['(2) 41 條摺痕',dfig(D.par,{n:41})];
F.blank=()=>svg('0 0 320 210',paper()+dot0(PX,[0,4],'F','r',0,-11,4.5),'紙上一條直線和一個點');
/* 定義 */
D.def=dm('曲線上的點到焦點和到準線',{v:'0 0 320 210',s:{t:6,h:4},sl:[['t','<i>T</i> 的左右位置',-8,8,.5,v=>v],['h','<i>F</i> 到準線的距離',2,6,.5,v=>v+' 公分']],
 d:s=>{const F=[0,s.h],T=[s.t,(s.t*s.t+s.h*s.h)/(2*s.h)],H=[s.t,0];let o=paper()+pc(F);if(T[1]<=12)o+=ln(PX(T),PX(F),'o',2)+ln(PX(T),PX(H),'g',2)+dot0(PX,H,'H','k',9,-8,2.8)+dot0(PX,T,'T','b',s.t<0?-10:10,2);else o+=tx([160,30],'T 超出紙面',11,'m');return o+dot0(PX,F,'F','r',0,-11,4)+dot0(PX,[0,s.h/2],'V','m',0,11,2.6)},
 i:s=>{const v=(s.t*s.t+s.h*s.h)/(2*s.h);return[['TF（公分）',fx(Math.hypot(s.t,v-s.h),1)],['TH（公分）',fx(v,1)]]},note:'V 是頂點，在焦點和準線的正中間。'});
F.def=dfig(D.def,{});
/* 切點 */
D.tan=dm('摺痕在哪一點碰到曲線',{v:'0 0 320 210',s:{x:0,h:4,t:6,q:3},sl:[['t','<i>P</i> 的位置',-8,8,.5,v=>v],['q','在摺痕上移動 <i>Q</i>',-6,6,.5,v=>v]],
 d:s=>{const F=[0,s.h],P=[s.t,0],T=[s.t,(s.t*s.t+s.h*s.h)/(2*s.h)],m=s.t/s.h,Q=[T[0]+s.q,T[1]+m*s.q],vis=p=>Math.abs(p[0])<=10&&p[1]<=11.9&&p[1]>=-.8;let o=paper()+pc(F,'r',1.8)+crease(PX,P,F,PB,'b',1.8)+ln(PX(F),PX(P),'m',1,DS);if(vis(T))o+=ln(PX(F),PX(T),'o',1.8)+ln(PX(T),PX(P),'g',1.8)+dot0(PX,T,'T','r',-10,-6);if(s.q&&vis(Q))o+=ln(PX(Q),PX(F),'p',1.2,DS)+ln(PX(Q),PX([Q[0],0]),'p',1.2,DS)+dot0(PX,Q,'Q','p',9,7);return o+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,P,'P','k',9,-9,4)},
 i:s=>{const v=(s.t*s.t+s.h*s.h)/(2*s.h),Q=[s.t+s.q,v+s.t/s.h*s.q];return[['TF 與 TP',fx(Math.hypot(s.t,v-s.h),1)+'、'+fx(v,1)],['QF',fx(Math.hypot(Q[0],Q[1]-s.h),1)],['Q 到直線 d',fx(Math.abs(Q[1]),1)]]},note:'TP 和直線 d 垂直。Q 離開 T 之後，QF 就比 Q 到 d 的距離長。'});
F.tan=dfig(D.tan,{});
/* 包絡線：過某點的摺痕有幾條 */
const roots=(x,y,h)=>{const d=x*x-2*h*y+h*h;return Math.abs(d)<.6?[x]:d>0?[x-Math.sqrt(d),x+Math.sqrt(d)]:[]};
D.env=dm('通過 Q 的摺痕有幾條',{v:'0 0 320 210',s:{x:0,h:4,qx:6,qy:2},b:[['放在紙的上方中間',s=>{s.qx=0;s.qy=8}],['放在曲線上',s=>{s.qx=4;s.qy=4}],['放在曲線外',s=>{s.qx=6;s.qy=2}]],
 drag:(s,p)=>{const f=q=>{const m=IX(q);s.qx=Math.max(-9,Math.min(9,Math.round(m[0]*2)/2));s.qy=Math.max(.5,Math.min(11,Math.round(m[1]*2)/2))};f(p);return f},
 d:s=>{const F=[0,s.h],Q=[s.qx,s.qy],R=roots(s.qx,s.qy,s.h);let o=paper()+many(F,25).replace(/stroke-opacity=".75"/g,'stroke-opacity=".25"')+pc(F,'r',1.6);R.forEach(t=>o+=crease(PX,[t,0],F,PB,'o',2.2));return o+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,Q,'Q','k',10,7,4.5)},
 i:s=>{const n=roots(s.qx,s.qy,s.h).length;return[['通過 Q 的摺痕',n+' 條'],['Q 的位置',n==2?'曲線外側':n==1?'曲線上':'曲線內側']]},note:'拖曳 Q。粗橘線是通過 Q 的摺痕。'});
F.env=dfig(D.env,{});
/* 方程式與量測點 */
const eqF=lab=>()=>{const X=p=>[160+14*p[0],160-14*p[1]];let o='';for(let i=-10;i<=10;i+=2)o+=ln(X([i,-2.6]),X([i,10]),'l',.6)+(i?tx([X([i,0])[0],170],String(i),8,'m'):'');for(let j=2;j<=10;j+=2)o+=ln(X([-10.5,j]),X([10.5,j]),'l',.6)+tx([154,X([0,j])[1]],String(j),8,'m','end');o+=ln(X([-10.5,0]),X([10.8,0]),'m',1)+ln(X([0,-2.8]),X([0,10.8]),'m',1)+ln(X([-10.5,-2]),X([10.5,-2]),'k',1.8)+tx([292,197],'y = −2',9.5,'k','end')+curve(X,x=>[x,x*x/8],-9,9,[-10,10,-3,10],'r',2.2);for(const[x,l,dx]of lab?[[4,'(4, 2)',20],[6,'(6, 4.5)',24],[8,'(8, 8)',20]]:[])o+=dot0(X,[x,x*x/8],'','b')+tx([X([x,x*x/8])[0]+dx,X([x,x*x/8])[1]+4],l,9.5,'b');return svg('0 0 320 206',o+dot0(X,[0,2],'F(0, 2)','r',-32,-4,4)+tx([314,152],'x',10,'m')+tx([168,9],'y',10,'m'),'坐標平面上的拋物線 x²＝8y')};F.eq=eqF(1);F.eq0=eqF(0);
/* 三種焦距 */
F.wid=()=>{let o='';const X=p=>[160+14*p[0],172-14*p[1]];o+=ln(X([0,-1]),X([0,11.5]),'m',1,DS)+ln(X([-10.5,0]),X([10.5,0]),'m',1);[[.5,'b','c = 0.5',4.7,10.8],[1,'r','c = 1',7.3,9.4],[3,'g','c = 3',9.4,6.2]].forEach(([c,k,l,lx,ly])=>{o+=curve(X,x=>[x,x*x/(4*c)],-10.5,10.5,[-11,11,-1,11],k,2.2)+dot0(X,[0,c],'',k,0,0,3)+tx(X([lx,ly]),l,10,k)});return svg('0 0 320 196',o+tx([172,184],'頂點',9,'m','start'),'三條焦距不同的拋物線')};
/* 反射 */
D.ref=dm('平行光射進拋物面鏡',{v:'0 0 320 210',s:{k:4,h:4},sl:[['k','入射光的位置',-8,8,1,v=>v],['h','<i>F</i> 到準線的距離',2,6,.5,v=>v+' 公分']],ch:[['a',['一條光','很多條光']]],
 d:s=>{const F=[0,s.h],xs=s.a?[-8,-6,-4,-2,2,4,6,8]:[s.k];let o=rc(7,10,306,193.5,'#fbfcff','l',1)+pc(F,'k',2.4);xs.forEach(x=>{const T=[x,(x*x+s.h*s.h)/(2*s.h)];if(T[1]>11)return;o+=arw(PX([x,12]),PX([x,(12+T[1])/2]),'o',1.6)+ln(PX([x,(12+T[1])/2]),PX(T),'o',1.6)+arw(PX(T),PX([(x+0)/2,(T[1]+s.h)/2]),'r',1.6)+ln(PX([x/2,(T[1]+s.h)/2]),PX(F),'r',1.6)+dot0(PX,T,'','k',0,0,2.4);if(!s.a){o+=ln(PX(T),PX([x,0]),'m',1,DS)+dot0(PX,[x,0],'P','k',9,-8,3);const u=[1,x/s.h],L=Math.hypot(...u),g=2.4/L;o+=ln(PX([T[0]-u[0]*g,T[1]-u[1]*g]),PX([T[0]+u[0]*g,T[1]+u[1]*g]),'b',1.8)+tx([PX(T)[0]+(x<0?-10:10),PX(T)[1]+4],'T',11)}});return o+ln(PX([-10.2,0]),PX([10.2,0]),'k',1,DS)+dot0(PX,F,'F','r',0,11,4)},
 i:s=>{if(s.a)return'每一條平行軸的光，反射後都通過焦點 $F$。';const x=s.k;if((x*x+s.h*s.h)/(2*s.h)>11)return'光打在紙面外，請把位置移近中間。';if(!x)return'打在頂點的光原路折回，同樣通過 $F$。';const a=Math.atan2(s.h,Math.abs(x))/RD;return[['入射光與切線夾角',fx(a,1)+'°'],['反射光與切線夾角',fx(a,1)+'°']]},note:'藍色短線是 T 點的切線，也就是摺痕。'});
F.ref=dfig(D.ref,{a:1});F.ref1=dfig(D.ref,{});
/* ===== 圓形紙：O 在原點，半徑 10 ===== */
const conic=(X,O,F,r,B,c='r',w=2.2)=>{const d=dist(O,F),a=r/2,e=d/2,m=[(O[0]+F[0])/2,(O[1]+F[1])/2],u=d<1e-6?[1,0]:[(F[0]-O[0])/d,(F[1]-O[1])/d],v=[-u[1],u[0]],at=(x,y)=>[m[0]+x*u[0]+y*v[0],m[1]+x*u[1]+y*v[1]];if(Math.abs(d-r)<.15)return'';if(d<r){const b=Math.sqrt(a*a-e*e);return curve(X,t=>at(a*Math.cos(t),b*Math.sin(t)),0,2*Math.PI,B,c,w)}const b=Math.sqrt(e*e-a*a);return[1,-1].map(k=>curve(X,t=>at(k*a*Math.cosh(t),b*Math.sinh(t)),-5,5,B,c,w,400)).join('')};
const circ=(X,O,F,r,n,B,q='')=>{let o='';const d=dist(O,F);for(let i=0;i<n;i++){const t=2*Math.PI*(i+.5*0)/n,P=[O[0]+r*Math.cos(t),O[1]+r*Math.sin(t)];if(dist(P,F)<.05)continue;const L=bis(P,F),s=d<r-.15?clipC([L.p[0]-O[0],L.p[1]-O[1]],L.u,r):clipB(L.p,L.u,B);if(!s)continue;const a=d<r-.15?s.map(p=>[p[0]+O[0],p[1]+O[1]]):s;o+=ln(X(a[0]),X(a[1]),'b',.8,'stroke-opacity=".7"')}return o};
const CX=p=>[118+7.6*p[0],112-7.6*p[1]],CI=q=>[(q[0]-118)/7.6,(112-q[1])/7.6],CB=[-15,26,-14,14];
D.circ=dm('拖曳點 F，看摺出什麼',{v:'0 0 320 224',s:{fx:6,fy:0,n:30,c:0},sl:[['n','摺痕數',6,72,6,v=>v+' 條']],ch:[['c',['只看摺痕','畫出曲線']]],
 b:[['F 在圓心',s=>{s.fx=0;s.fy=0}],['F 在圓內',s=>{s.fx=6;s.fy=0}],['F 在圓上',s=>{s.fx=10;s.fy=0}],['F 在圓外',s=>{s.fx=16.5;s.fy=0}]],
 drag:(s,p)=>{if(dist(p,CX([s.fx,s.fy]))>24)return null;return q=>{let m=CI(q),x=Math.max(-13,Math.min(24,Math.round(m[0]*2)/2)),y=Math.max(-12,Math.min(12,Math.round(m[1]*2)/2)),d=Math.hypot(x,y);if(d<.8){x=0;y=0}else if(Math.abs(d-10)<.5){x*=10/d;y*=10/d}s.fx=x;s.fy=y}},
 d:s=>{const O=[0,0],F=[s.fx,s.fy];return rc(2,2,316,220,'#fbfcff','l',1)+circ(CX,O,F,10,s.n,[-15,26,-14,14])+cr(CX(O),76,'n','k',1.6)+(s.c?conic(CX,O,F,10,[-15,26,-14,14]):'')+dot0(CX,O,'O','k',-9,9,3)+dot0(CX,F,'F','r',9,-10,4.5)},
 i:s=>{const d=Math.hypot(s.fx,s.fy);return[['OF（半徑 10）',f1(d)+' 公分'],['曲線',d<.05?'圓':Math.abs(d-10)<.15?'摺痕全過圓心':d<10?'橢圓':'雙曲線']]},note:'拖曳紅點。圓心是 O，圓的半徑是 10 公分。'});
F.ellc=dfig(D.circ,{n:48});F.hypc=dfig(D.circ,{fx:16.5,n:48});
const mini=(d,n=36)=>{const X=p=>[75+5.6*p[0],70-5.6*p[1]],O=[0,0],Fp=[d,0];return svg('0 0 150 140',circ(X,O,Fp,10,n,[-11,11,-11,11])+cr(X(O),56,'n','k',1.3)+conic(X,O,Fp,10,[-11,11,-11,11],'r',1.8)+dot0(X,O,'O','k',-8,9,2.6)+(d?dot0(X,Fp,'F','r',d>9?8:2,-10,3.2):tx([86,61],'F',11,'r')),'圓形紙摺痕')};
F.s0=['(1) F 在圓心',()=>mini(0)];F.s1=['(2) F 靠近圓心',()=>mini(3)];F.s2=['(3) F 靠近圓周',()=>mini(8.5)];F.s3=['(4) F 在圓周上',()=>mini(10,24)];
/* 一條摺痕與切點：EX 橢圓，HX 雙曲線 */
const foot=(O,F,r,a)=>{const u=[Math.cos(a*RD),Math.sin(a*RD)],P=[O[0]+r*u[0],O[1]+r*u[1]],W=[F[0]-O[0],F[1]-O[1]],d2=W[0]**2+W[1]**2,den=2*(r-u[0]*W[0]-u[1]*W[1]),t=Math.abs(den)<.05?null:(r*r-d2)/den;return{u,P,t,T:t===null?null:[O[0]+t*u[0],O[1]+t*u[1]]}};
const EX=p=>[130+9.6*p[0],112-9.6*p[1]],EB=[-13,19,-11.5,11.5];
D.ell=dm('轉動 P，看距離和',{v:'0 0 320 224',s:{a:60,d:6,m:0},ch:[['m',['和先自己算','顯示和']]],sl:[['a','<i>P</i> 在圓上的位置',0,360,5,v=>v+'°'],['d','<i>OF</i> 的長度',0,9,1,v=>v+' 公分']],
 drag:(s,p)=>{const f=q=>{s.a=(Math.round(Math.atan2(112-q[1],q[0]-EX([0,0])[0])/RD/5)*5+360)%360};return dist(p,EX([10*Math.cos(s.a*RD),10*Math.sin(s.a*RD)]))<22?f:null},
 d:s=>{const O=[0,0],Fp=[s.d,0],g=foot(O,Fp,10,s.a),L=bis(g.P,Fp),c=clipC(L.p,L.u,10);return cr(EX(O),96,'#fbfcff','k',1.5)+conic(EX,O,Fp,10,EB,'r',1.6)+(c?ln(EX(c[0]),EX(c[1]),'b',1.8):'')+ln(EX(O),EX(g.P),'m',1,DS)+ln(EX(g.P),EX(Fp),'m',1,DS)+ln(EX(O),EX(g.T),'g',2.4)+ln(EX(g.T),EX(Fp),'o',2.4)+dot0(EX,O,'O','k',-9,9,3)+dot0(EX,g.P,'P','k',g.u[0]*11,-g.u[1]*11,4.5)+dot0(EX,g.T,'T','r',-g.u[1]*11,-g.u[0]*11)+(s.d?dot0(EX,Fp,'F','r',8,10,3.6):tx([140,103],'F',11,'r'))},
 i:s=>{const g=foot([0,0],[s.d,0],10,s.a);return[['TO',fx(g.t,1)],['TF',fx(10-g.t,1)],['TO＋TF',s.m?'10.0':'？']]},note:'拖曳 P。藍線是摺痕，T 是摺痕和半徑 OP 的交點。'});
F.ell=dfig(D.ell,{});
const HX=p=>[160+11*p[0],112-11*p[1]],HB=[-14,14,-9.8,9.8];
D.hyp=dm('F 在圓外時，看距離差',{v:'0 0 320 224',s:{a:30,d:10,c:0,m:0},ch:[['c',['只看摺痕與交點','畫出曲線']],['m',['差先自己算','顯示差']]],sl:[['a','<i>P</i> 在圓上的位置',0,360,5,v=>v+'°'],['d','<i>OF</i> 的長度',7,14,1,v=>v+' 公分']],
 drag:(s,p)=>{const f=q=>{s.a=(Math.round(Math.atan2(112-q[1],q[0]-HX([-s.d/2,0])[0])/RD/5)*5+360)%360};return dist(p,HX([-s.d/2+6*Math.cos(s.a*RD),6*Math.sin(s.a*RD)]))<22?f:null},
 d:s=>{const O=[-s.d/2,0],Fp=[s.d/2,0],g=foot(O,Fp,6,s.a),L=bis(g.P,Fp),c=clipB(L.p,L.u,HB),ok=g.T&&Math.abs(g.T[0])<=14&&Math.abs(g.T[1])<=9.8;let o=rc(2,2,316,220,'#fbfcff','l',1)+cr(HX(O),66,'n','k',1.5)+(s.c?conic(HX,O,Fp,6,HB,'r',1.8):'')+(c?ln(HX(c[0]),HX(c[1]),'b',1.8):'')+ln(HX(g.P),HX(Fp),'m',1,DS);const l=clipB(O,g.u,HB);if(l)o+=ln(HX(l[0]),HX(l[1]),'m',1,DS);if(ok)o+=ln(HX(O),HX(g.T),'g',2.4)+ln(HX(g.T),HX(Fp),'o',2.4)+dot0(HX,g.T,'T','r',-g.u[1]*11,-g.u[0]*11);return o+dot0(HX,O,'O','k',-9,9,3)+dot0(HX,g.P,'P','k',-g.u[0]*10+g.u[1]*4,g.u[1]*10+g.u[0]*4,4)+dot0(HX,Fp,'F','r',9,10,3.6)},
 i:s=>{const g=foot([-s.d/2,0],[s.d/2,0],6,s.a);if(g.t===null||Math.abs(g.t)>60)return'摺痕和直線 $OP$ 幾乎平行，交點跑到很遠的地方。這條摺痕接近漸近線。';return[['TO',fx(Math.abs(g.t),1)],['TF',fx(Math.abs(6-g.t),1)],['兩者的差',s.m?'6.0':'？']]},note:'圓的半徑是 6 公分。虛線是直線 OP，它和摺痕交於 T。'});
F.hyp=dfig(D.hyp,{c:1});
/* 方程式圖 */
F.eqe=()=>{const X=p=>[160+22*p[0],108-22*p[1]];let o=ln(X([-6.4,0]),X([6.6,0]),'m',1)+ln(X([0,-4.6]),X([0,4.7]),'m',1)+curve(X,t=>[5*Math.cos(t),4*Math.sin(t)],0,2*Math.PI,[-7,7,-5,5],'r',2.2)+ln(X([0,4]),X([3,0]),'o',1.6)+ln(X([0,0]),X([3,0]),'b',2.6)+ln(X([0,0]),X([0,4]),'g',2.6);o+=dot0(X,[-3,0],'O(−3, 0)','k',0,13)+dot0(X,[3,0],'F(3, 0)','r',0,13)+dot0(X,[0,4],'(0, 4)','k',22,-6,3)+dot0(X,[5,0],'(5, 0)','k',20,-9,3)+tx(X([-.35,2]),'b',12,'g')+tx([X([1.5,0])[0],101],'c',12,'b')+tx(X([2.05,2.25]),'a',12,'o')+tx([312,100],'x',10,'m')+tx([150,8],'y',10,'m');return svg('0 0 320 214',o,'橢圓的 a、b、c')};
F.eqh=()=>{const X=p=>[160+15*p[0],108-12*p[1]*1.25];let o=ln(X([-10,0]),X([10.2,0]),'m',1)+ln(X([0,-6.6]),X([0,6.8]),'m',1)+rc(115,48,90,120,'n','m',1,DS);o+=ln(X([-5,-20/3]),X([5,20/3]),'g',1.2,DS)+ln(X([-5,20/3]),X([5,-20/3]),'g',1.2,DS);for(const k of[1,-1])o+=curve(X,t=>[k*3*Math.cosh(t),4*Math.sinh(t)],-1.5,1.5,[-10,10,-6.6,6.6],'r',2.2);o+=dot0(X,[-5,0],'O(−5, 0)','k',-4,13)+dot0(X,[5,0],'F(5, 0)','r',6,13)+dot0(X,[3,0],'','k',0,0,2.6)+ln(X([0,0]),X([3,0]),'b',2.6)+ln(X([3,0]),X([3,4]),'o',2.6)+tx([X([1.5,0])[0],117],'a',12,'b')+tx([X([3,2])[0]+8,X([3,2])[1]],'b',12,'o')+tx([262,20],'漸近線',10,'g')+tx([310,100],'x',10,'m')+tx([170,8],'y',10,'m');return svg('0 0 320 220',o,'雙曲線與漸近線')};
/* 橢圓、雙曲線的反射 */
D.lens=dm('從一個焦點出發的光',{v:'0 0 320 224',s:{k:0,a:70},ch:[['k',['橢圓','雙曲線']]],sl:[['a','光的方向',0,360,5,v=>v+'°']],
 d:s=>{if(!s.k){const O=[0,0],Fp=[6,0],g=foot(O,Fp,10,s.a),X=p=>[95+19*p[0],112-19*p[1]],u=g.u,k=2/Math.hypot(...bis(g.P,Fp).u),v=bis(g.P,Fp).u,T=g.T;return rc(2,2,316,220,'#fbfcff','l',1)+conic(X,O,Fp,10,[-4,12,-6,6],'k',2.4)+ln(X([T[0]-v[0]*k,T[1]-v[1]*k]),X([T[0]+v[0]*k,T[1]+v[1]*k]),'b',1.8)+arw(X(O),X([T[0]/2,T[1]/2]),'o',1.8)+ln(X([T[0]/2,T[1]/2]),X(T),'o',1.8)+arw(X(T),X([(T[0]+6)/2,T[1]/2]),'r',1.8)+ln(X([(T[0]+6)/2,T[1]/2]),X(Fp),'r',1.8)+dot0(X,O,'F₁','k',-4,14,4)+dot0(X,Fp,'F₂','r',4,14,4)+dot0(X,T,'T','b',u[0]*12,-u[1]*12)}
 const X=p=>[160+13*p[0],112-13*p[1]],th=(s.a/360*2-1)*1.3,T=[3*Math.cosh(th),4*Math.sinh(th)],F1=[-5,0],F2=[5,0],l=dist(T,F2),b=[(F2[0]-T[0])/l,(F2[1]-T[1])/l],g=[3*Math.sinh(th),4*Math.cosh(th)],L=Math.hypot(...g),n=[g[0]/L,g[1]/L],S=[T[0]-4.5*b[0],T[1]-4.5*b[1]],t2=[T[0]-n[0]*2.2,T[1]-n[1]*2.2],t3=[T[0]+n[0]*2.2,T[1]+n[1]*2.2],mid=(P,Q)=>[(P[0]+Q[0])/2,(P[1]+Q[1])/2];
 /* 光射向右焦點 F₂，碰到右支後反射到左焦點 F₁ */
 return rc(2,2,316,220,'#fbfcff','l',1)+[1,-1].map(k=>curve(X,t=>[k*3*Math.cosh(t),4*Math.sinh(t)],-2,2,[-11.5,11.5,-8,8],k>0?'k':'m',k>0?2.4:1.2)).join('')+ln(X(t2),X(t3),'b',1.8)+arw(X(S),X(mid(S,T)),'o',1.8)+ln(X(mid(S,T)),X(T),'o',1.8)+ln(X(T),X(F2),'o',1.1,DS)+arw(X(T),X(mid(T,F1)),'r',1.8)+ln(X(mid(T,F1)),X(F1),'r',1.8)+dot0(X,F1,'F₁','k',-2,14,4)+dot0(X,F2,'F₂','r',4,14,4)+dot0(X,T,'T','b',11,T[1]<0?8:-8)},
 i:s=>s.k?'射向焦點 $F_2$ 的光（橘），碰到鏡面後轉向另一個焦點 $F_1$（紅）。虛線是原本的去向。':'從焦點 $F_1$ 出發的光（橘），反射後一定通過另一個焦點 $F_2$（紅）。',note:'藍色短線是 T 點的切線（摺痕）。雙曲線模式用滑桿移動 T。'});
F.lens=dfig(D.lens,{});F.lens2=dfig(D.lens,{k:1,a:260});
/* 圓愈大愈像拋物線 */
F.lim=()=>{const X=p=>[160+14*p[0],170-14*p[1]];let o=ln(X([-11,0]),X([11,0]),'k',1.8);const h=4;[[6,'m','r = 6'],[12,'g','r = 12'],[40,'b','r = 40']].forEach(([r,c,l],i)=>{const O=[0,r],Fp=[0,h],a=r/2,e=(r-h)/2,b=Math.sqrt(a*a-e*e),m=(r+h)/2;o+=curve(X,t=>[b*Math.sin(t),m-a*Math.cos(t)],-Math.PI,Math.PI,[-11,11,-1,11.6],c,1.6,500)+tx([22,20+i*13],l,10,c,'start')});o+=curve(X,x=>[x,(x*x+16)/8],-11,11,[-11,11,-1,11.6],'r',2.4,500)+tx([22,59],'拋物線',10,'r','start')+dot0(X,[0,4],'F','r',0,-10,4)+tx([310,180],'d',11);return svg('0 0 320 188',o,'圓愈大時的橢圓逼近拋物線')};
/* ===== 講義 ===== */
H.blank=F.blank;H.fold=F.fold;H.tan=()=>dfig(D.tan,{q:0})().replace(/<polyline[^>]*stroke="#c62f2f"[^>]*\/>/g,'');H.env=F.par;H.ell=F.ell;H.hyp=dfig(D.hyp,{c:0});H.lens=()=>F.lens().replace(/<(line|polygon)[^>]*#c62f2f[^>]*>(<\/(line|polygon)>)?/g,'');
F.cin=()=>svg('0 0 320 210',cr([150,105],90,'#fbfcff','k',1.6)+cr([150,105],3.6,'k')+cr([204,105],4.5,'r')+tx([140,116],'O',13)+tx([216,94],'F',13,'r'),'圓和圓內一點');
H.cblank=()=>svg('0 0 200 190',cr([95,95],85,'n','k',1.4)+cr([95,95],3,'k')+cr([146,95],3.6,'k')+tx([86,104],'O',13)+tx([156,86],'F',13),'圓和圓內一點');
H.oblank=()=>svg('0 0 250 150',cr([80,75],60,'n','k',1.4)+cr([80,75],3,'k')+cr([180,75],3.6,'k')+tx([72,85],'O',13)+tx([190,66],'F',13),'圓和圓外一點');
H.tri=()=>{const d=dfig(D.ell,{a:65,d:6})().replace(/<polyline[^>]*stroke="#c62f2f"[^>]*\/>/g,'');return d};
/* 列印用底圖：37.8 單位＝1 公分 */
H.tmpl=()=>{const k=37.8,x0=340,y0=330;let o=ln([-4,y0],[684,y0],'k',1.6);for(let i=-9;i<=9;i++)o+=cr([x0+i*k,y0],3,'k')+tx([x0+i*k,y0+18],String(Math.abs(i)),13);o+=cr([x0,y0-4*k],5,'k')+tx([x0+18,y0-4*k],'F',20)+tx([670,y0-14],'d',18);return svg('-8 0 696 360',o,'摺紙底圖')};

/* ===== 增加的互動 ===== */
const sq_=n=>{let k=1,m=n;for(let i=2;i*i<=m;i++)while(m%(i*i)==0){m/=i*i;k*=i}return m==1?String(k):(k==1?'':k)+`\\sqrt{${m}}`};
D.prEq=pr('練習：拋物線方程式',()=>{const h=2*rint(1,6),c=h/2,m=rint(1,4),x=2*c*m,q=rint(0,2);
if(q==0)return{q:`焦點在直線 $d$ 上方 $${h}$ 公分。以頂點為原點，離軸 $${x}$ 公分的點，比頂點高幾公分？`,a:c*m*m,u:'公分',s:`$c=${c}$，方程式 $x^2=${4*c}y$。\n代入 $x=${x}$，$y=${x*x}\\div${4*c}=${c*m*m}$。`};
if(q==1)return{q:`焦點在直線 $d$ 上方 $${h}$ 公分。以頂點為原點，離軸 $${x}$ 公分的點，比直線 $d$ 高幾公分？`,a:c*m*m+c,u:'公分',s:`$c=${c}$，$y=\\dfrac{${x*x}}{${4*c}}=${c*m*m}$。\n頂點比 $d$ 高 $${c}$ 公分。\n故共 $${c*m*m+c}$ 公分。`};
return{q:`拋物線 $x^2=4cy$ 通過點 $(${x},${c*m*m})$，且 $c>0$。$c$ 是多少？`,a:c,s:`代入得 $${x*x}=4c\\times${c*m*m}$。\n故 $c=${c}$。`}});
D.abc=dm('拖曳焦點 F，看 a、b、c',{v:'0 0 320 214',s:{c:30},sl:[['c','<i>c</i>',0,48,1,v=>fx(v/10,1)]],
drag:(s,p)=>{if(dist(p,[160+22*s.c/10,108])>22)return null;return q=>{s.c=Math.max(0,Math.min(48,Math.round((q[0]-160)/22*10)))}},
d:s=>{const c=s.c/10,a=5,b=Math.sqrt(a*a-c*c),X=p=>[160+22*p[0],108-22*p[1]];return ln(X([-6.4,0]),X([6.6,0]),'m',1)+ln(X([0,-5.2]),X([0,4.7]),'m',1)+curve(X,t=>[a*Math.cos(t),b*Math.sin(t)],0,2*Math.PI,[-7,7,-5.2,5.2],'r',2.2)+ln(X([0,b]),X([c,0]),'o',1.8)+ln(X([0,0]),X([c,0]),'b',2.6)+ln(X([0,0]),X([0,b]),'g',2.6)+dot0(X,[-c,0],'','k',0,0,3.6)+dot0(X,[c,0],'','r',0,0,5)+tx([X([0,b/2])[0]-10,X([0,b/2])[1]],'b',12,'g')+(c>.6?tx([X([c/2,0])[0],119],'c',12,'b'):'')+tx([X([c/2,b/2])[0]+10,X([c/2,b/2])[1]-4],'a',12,'o')},
i:s=>{const c=s.c/10,b=Math.sqrt(25-c*c);return[['a',  '5'],['c',fx(c,1)],['b',fx(b,1)],['b² + c²',fx(b*b+c*c,0)]]},note:'長軸固定 10（a＝5）。紅點和黑點是兩個焦點。'});
D.prAB=pr('練習：橢圓的 a、b、c',()=>{const[x,y,z]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]),q=rint(0,3),sw=rint(0,1),b=sw?x:y,c=sw?y:x;
if(q==0)return{q:`圓半徑 $r=${2*z}$、$OF=${2*c}$，摺出的橢圓短軸長是多少？`,a:2*b,s:`$a=${z}$、$c=${c}$，$b=\\sqrt{${z*z}-${c*c}}=${b}$。\n故短軸長 $${2*b}$。`};
if(q==1)return{q:`要摺出 $\\dfrac{x^2}{${z*z}}+\\dfrac{y^2}{${b*b}}=1$，$OF$ 要取多少？`,a:2*c,s:`$c=\\sqrt{${z*z}-${b*b}}=${c}$。\n故 $OF=2c=${2*c}$。`};
if(q==2)return{q:`橢圓長軸長 $${2*z}$、短軸長 $${2*b}$。兩焦點相距多少？`,a:2*c,s:`$a=${z}$、$b=${b}$，$c=${c}$。\n故焦距 $2c=${2*c}$。`};
return{q:`要摺出 $\\dfrac{x^2}{${z*z}}+\\dfrac{y^2}{${b*b}}=1$，圓半徑要取多少？`,a:2*z,s:`長軸 $2a=${2*z}$ 等於圓半徑。`}});
/* ===== 會動的圖 ===== */
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
/* 半平面裁切：保留 (p−M)·n 的符號為 k 的部分 */
const half=(P,M,n,k)=>{const d=p=>k*((p[0]-M[0])*n[0]+(p[1]-M[1])*n[1]),o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],x=d(a),y=d(b);if(x>=0)o.push(a);if(x*y<0){const t=x/(x-y);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}});return o};
D.foldA=dm('掀起紙，把 P 蓋到 F',{v:'0 0 320 210',s:{t:0,x:5},loop:['t',0,1.5,.3],sl:[['x','<i>P</i> 的位置',-7,7,1,v=>v]],
 d:s=>{const F=[0,4],P=[s.x,0],M=[s.x/2,2],L=Math.hypot(s.x,4),n=[s.x/L,-4/L],th=Math.PI*sm(s.t),R=[[-10.2,-.9],[10.2,-.9],[10.2,11.8],[-10.2,11.8]];
  const fold=p=>{const d=(p[0]-M[0])*n[0]+(p[1]-M[1])*n[1],k=d*(1-Math.cos(th)),q=PX([p[0]-n[0]*k,p[1]-n[1]*k]);return[q[0],q[1]-Math.max(0,d)*Math.sin(th)*3]};
  const Q=[M[0]+4/L*3,M[1]+s.x/L*3];
  let o=pg(half(R,M,n,-1).map(PX),'#fbfcff','l',1)+ln(PX([-10.2,0]),PX([10.2,0]),'k',1,DS)+pg(half(R,M,n,1).map(fold),th>Math.PI/2?'#d6e2fb':'#e9eefc','m',1,'fill-opacity=".78"');
  o+=pt(half([[-10.2,0],[10.2,0],[10.2,-.01],[-10.2,-.01]],M,n,1).slice(0,2).map(fold),'k',1.8)+crease(PX,P,F,[-10.2,10.2,-.9,11.8],'b',2.4)+ln(PX(Q),PX(F),'o',1.8,DS)+ln(PX(Q),fold(P),'o',2.4)+dot0(PX,Q,'Q','o',10,6)+dot0(PX,F,'F','r',-10,-8,4.5);const p=fold(P);return o+cr(p,4,'k')+tx([p[0]+10,p[1]-8],'P',11)},
 i:s=>{const F=[0,4],P=[s.x,0],L=Math.hypot(s.x,4),Q=[s.x/2+12/L,2+s.x*3/L],v=fx(dist(Q,F),1);return[['QP（公分）',fx(dist(Q,P),1)],['QF（公分）',v],['P 蓋到 F 了嗎',s.t>=1?'蓋到了':'還沒']]},note:'看橘色實線：紙翻過去時，它正好蓋上虛線。所以 QP＝QF，摺痕上每一點都是如此。'});
/* 引發：拋物線 */
D.askPar=ask('把直線上的點一個個摺到 F，紙上會浮現什麼？',{q:'先猜，再看摺很多次的結果。',o:['直線交於一點','一個圓','一條彎的邊界','雜亂沒有形狀'],a:2,ms:3600,v:'0 0 320 210',
 d:t=>{const F=[0,4];let o=paper();const n=33,m=Math.round(t*n);for(let i=0;i<m;i++)o+=crease(PX,[-10+20*i/(n-1),0],F,PB,'b',.8,'stroke-opacity=".75"');if(t>0&&t<1){const P=[-10+20*t,0];o+=crease(PX,P,F,PB,'o',2)+ln(PX(F),PX(P),'m',1,DS)+dot0(PX,P,'P','k',9,-9,4)}return o+dot0(PX,F,'F','r',0,-11,4.5)},r:'摺痕中間空出一塊，邊界是一條彎曲的線。'});
/* P 沿直線走，摺痕與切點一路掃出來 */
const traceO={v:'0 0 320 210',s:{t:0,h:4,c:1},loop:['t',0,1.3,.14],sl:[['h','<i>F</i> 到直線的距離',2,6,1,v=>v+' 公分']],ch:[['c',['只看摺痕','加上切點的軌跡']]],
 d:s=>{const F=[0,s.h],x=-9+18*Math.min(1,s.t),P=[x,0],T=[x,(x*x+s.h*s.h)/(2*s.h)];let o=paper();for(let a=-9;a<=x+1e-9;a+=.75)o+=crease(PX,[a,0],F,PB,'b',.8,'stroke-opacity=".55"');o+=crease(PX,P,F,PB,'o',2.2)+ln(PX(F),PX(P),'m',1,DS);
  if(s.c){o+=curve(PX,u=>[u,(u*u+s.h*s.h)/(2*s.h)],-9,x,PB,'r',2.4);if(T[1]<=12)o+=ln(PX(P),PX(T),'g',2)+ln(PX(F),PX(T),'o',1.6)+dot0(PX,T,'T','r',-10,-4)}return o+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,P,'P','k',9,-9,4)},
 i:s=>{const x=-9+18*Math.min(1,s.t),v=(x*x+s.h*s.h)/(2*s.h);return s.c?[['P 的位置',fx(x,1)],['TF（公分）',fx(Math.hypot(x,v-s.h),1)],['TP（公分）',fx(v,1)]]:[['P 的位置',fx(x,1)],['摺痕',Math.floor((x+9)/.75+1)+' 條']]},note:'看橘色摺痕和切點 T：P 走到哪裡，TF 和 TP 兩個讀數都一樣。所以 T 走出的就是拋物線。'};
D.trace=dm('P 走一趟，曲線就掃出來了',traceO);
D.traceL=dm('P 走一趟，摺痕一條條留下',{...traceO,s:{t:0,h:4,c:0}});
/* Q 在摺痕上滑動，兩段距離比一比 */
D.qrun=dm('讓 Q 沿著摺痕滑動',{v:'0 0 400 210',s:{t:0},loop:['t',0,1,.14],
 d:s=>{const F=[0,4],P=[4,0],T=[4,4],q=-3.5*Math.cos(2*Math.PI*s.t),Q=[4+q,4+q],a=dist(Q,F),b=Q[1];let o=paper()+pc(F,'r',1.8)+crease(PX,P,F,PB,'b',1.8)+ln(PX(Q),PX(F),'p',2.4)+ln(PX(Q),PX(P),'p',1.2,DS)+ln(PX(Q),PX([Q[0],0]),'g',2.4)+dot0(PX,T,'T','r',-10,-6)+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,P,'P','k',9,9,4)+dot0(PX,Q,'Q','p',10,4,4.5);
  const bar=(x,v,c,l)=>rc(x,190-15*v,22,15*v,c,'n')+tx([x+11,200],l,10,c);return o+ln([322,190],[396,190],'k',1.2)+bar(330,a,'p','QF')+bar(364,b,'g','到 d')+(a-b>.03?ln([328,190-15*b],[388,190-15*b],'m',1,DS):tx([358,190-15*a-12],'一樣高',10,'r'))},
 i:s=>{const q=-3.5*Math.cos(2*Math.PI*s.t),Q=[4+q,4+q],a=dist(Q,[0,4]);return[['QF（公分）',fx(a,1)],['Q 到直線 d',fx(Q[1],1)],['QF 多出',fx(a-Q[1],1)]]},note:'看兩條長條：紫色從不比綠色短，只有 Q 走到 T 才一樣高。所以摺痕只在 T 碰到拋物線。'});
/* Q 從外側走進內側，摺痕由兩條併成一條再消失 */
const envY=t=>t<.4?.6+(3.125-.6)*t/.4:t<.6?3.125:3.125+(7-3.125)*Math.min(1,(t-.6)/.4);
D.envRun=dm('Q 往上走，通過它的摺痕怎麼變？',{v:'0 0 320 210',s:{t:0},loop:['t',0,1.2,.14],
 d:s=>{const F=[0,4],Q=[3,envY(s.t)],R=roots(3,Q[1],4);let o=paper()+many(F,25).replace(/stroke-opacity=".75"/g,'stroke-opacity=".22"')+pc(F,'r',1.6)+ln(PX([3,.6]),PX([3,7]),'m',1,DS);R.forEach(t=>o+=crease(PX,[t,0],F,PB,'o',2.4));return o+dot0(PX,F,'F','r',-10,-8,4)+dot0(PX,Q,'Q','k',10,7,4.5)},
 i:s=>{const n=roots(3,envY(s.t),4).length;return[['通過 Q 的摺痕',n+' 條'],['Q 的位置',n==2?'曲線外側':n==1?'曲線上':'曲線內側']]},note:'看兩條粗橘線：Q 靠近曲線時它們併成一條，進到內側就消失。所以摺痕圍出的邊界是拋物線。'});
/* 引發：橢圓 */
D.askEll=ask('把圓周上的點一個個摺到圓內的 F，會出現什麼？',{q:'$F$ 在圓內，不是圓心。',o:['圓','橢圓','拋物線','雙曲線'],a:1,ms:3600,v:'0 0 320 224',
 d:t=>{const O=[0,0],F=[6,0],n=36,m=Math.round(t*n);let o=rc(2,2,316,220,'#fbfcff','l',1)+cr(CX(O),76,'n','k',1.6);for(let i=0;i<m;i++){const a=2*Math.PI*i/n,L=bis([10*Math.cos(a),10*Math.sin(a)],F),c=clipC(L.p,L.u,10);if(c)o+=ln(CX(c[0]),CX(c[1]),'b',.8,'stroke-opacity=".7"')}if(t>0&&t<1){const a=2*Math.PI*t,P=[10*Math.cos(a),10*Math.sin(a)],L=bis(P,F),c=clipC(L.p,L.u,10);if(c)o+=ln(CX(c[0]),CX(c[1]),'o',2);o+=ln(CX(P),CX(F),'m',1,DS)+dot0(CX,P,'P','k',9,-9,4)}return o+dot0(CX,O,'O','k',-9,9,3)+dot0(CX,F,'F','r',9,-10,4.5)},r:'摺痕圍出橢圓，$O$ 和 $F$ 都在裡面。'});
/* P 繞一圈，T 掃出橢圓 */
const EY=p=>[130+9.2*p[0],104-9.2*p[1]];
D.ellRun=dm('P 繞一圈，T 走出什麼？',{v:'0 0 320 236',s:{t:0,d:6,m:0},loop:['t',0,1.2,.13],ch:[['m',['和先自己算','顯示和']]],sl:[['d','<i>OF</i> 的長度',0,9,1,v=>v+' 公分']],
 d:s=>{const O=[0,0],F=[s.d,0],a=360*Math.min(1,s.t)+40,g=foot(O,F,10,a),tr=[];for(let i=0;i<=120;i++){const h=foot(O,F,10,40+360*Math.min(1,s.t)*i/120);tr.push(EY(h.T))}const L=bis(g.P,F),c=clipC(L.p,L.u,10),x=64,w=19.2;
  return cr(EY(O),92,'#fbfcff','k',1.5)+(c?ln(EY(c[0]),EY(c[1]),'b',1.4):'')+pt(tr,'r',2.4)+ln(EY(g.P),EY(F),'m',1,DS)+ln(EY(g.T),EY(g.P),'m',1,DS)+ln(EY(O),EY(g.T),'g',3)+ln(EY(g.T),EY(F),'o',3)+dot0(EY,O,'O','k',-9,9,3)+dot0(EY,F,s.d?'F':'','r',8,10,3.6)+dot0(EY,g.P,'P','k',g.u[0]*10,-g.u[1]*10,4)+dot0(EY,g.T,'T','r',-g.u[1]*11,-g.u[0]*11)
  +tx([x-6,218],'接起來',10,'m','end')+rc(x,212,w*g.t,12,'g','n')+rc(x+w*g.t,212,w*(10-g.t),12,'o','n')+ln([x+192,207],[x+192,229],'k',1.2,DS)},
 i:s=>{const g=foot([0,0],[s.d,0],10,360*Math.min(1,s.t)+40);return[['TO',fx(g.t,1)],['TF',fx(10-g.t,1)],['TO＋TF',s.m?'10.0':'？']]},note:'看下面的長條：綠色和橘色一直在消長，右端卻不動。所以 TO＋TF 固定，T 走出橢圓。'});
/* F 在圓外：兩段相減 */
const HY=p=>[160+10*p[0],92-10*p[1]],HYB=[-15,15,-8.4,8.4];
D.hypRun=dm('P 繞一圈，看兩段距離怎麼變',{v:'0 0 320 236',s:{t:0,d:10,m:0},loop:['t',0,1,.09],ch:[['m',['差先自己算','顯示差']]],sl:[['d','<i>OF</i> 的長度',7,14,1,v=>v+' 公分']],
 d:s=>{const O=[-s.d/2,0],F=[s.d/2,0],a=360*s.t+20,g=foot(O,F,6,a);let o=rc(2,2,316,232,'#fbfcff','l',1)+cr(HY(O),60,'n','k',1.5);const br=[];let S=[];for(let i=0;i<=240;i++){const h=foot(O,F,6,20+360*s.t*i/240),ok=h.T&&Math.abs(h.T[0])<=15&&Math.abs(h.T[1])<=8.4;if(ok&&(!S.length||dist(S[S.length-1],HY(h.T))<60))S.push(HY(h.T));else{br.push(S);S=ok?[HY(h.T)]:[]}}br.push(S);o+=br.map(q=>pt(q,'r',2.4)).join('');
  const L=bis(g.P,F),c=clipB(L.p,L.u,HYB),ok=g.T&&Math.abs(g.T[0])<=15&&Math.abs(g.T[1])<=8.4,l=clipB(O,g.u,HYB);if(c)o+=ln(HY(c[0]),HY(c[1]),'b',1.4);if(l)o+=ln(HY(l[0]),HY(l[1]),'m',1,DS);o+=ln(HY(g.P),HY(F),'m',1,DS);
  if(ok)o+=ln(HY(O),HY(g.T),'g',2.6)+ln(HY(g.T),HY(F),'o',2.6)+dot0(HY,g.T,'T','r',-g.u[1]*11,-g.u[0]*11);o+=dot0(HY,O,'O','k',-9,9,3)+dot0(HY,g.P,'P','k',-g.u[0]*10+g.u[1]*4,g.u[1]*10+g.u[0]*4,4)+dot0(HY,F,'F','r',9,10,3.6);
  o+=rc(3,184,314,50,'#fff','n');if(g.t!==null&&Math.abs(g.t)<=60){const u=Math.abs(g.t),v=Math.abs(6-g.t),k=Math.min(10,262/Math.max(u,v)),m=Math.min(u,v);o+=tx([36,195],'TO',10,'g','end')+rc(42,189,k*u,11,'g','n')+tx([36,215],'TF',10,'o','end')+rc(42,209,k*v,11,'o','n')+ln([42+k*m,185],[42+k*m,226],'m',1,DS)+ln([42+k*m,228],[42+k*Math.max(u,v),228],'r',3)}else o+=tx([160,210],'T 跑到紙外很遠的地方',11,'m');return o},
 i:s=>{const g=foot([-s.d/2,0],[s.d/2,0],6,360*s.t+20),far=g.t===null||Math.abs(g.t)>60;return[['TO',far?'很遠':fx(Math.abs(g.t),1)],['TF',far?'很遠':fx(Math.abs(6-g.t),1)],['紅色多出的部分',s.m?'6.0':'？']]},note:'看紅色短線：兩條長條忽長忽短，相差的那一段不變。所以距離差固定，T 走出雙曲線。'});
/* 一起出發、一起到達 */
const waveO=k=>({v:'0 0 320 224',s:{t:0,k},loop:['t',0,1.35,.2],ch:[['k',['橢圓','拋物線']]],
 d:s=>{const u=Math.min(1,s.t);let o=rc(2,2,316,220,'#fbfcff','l',1);
  if(!s.k){const O=[0,0],F=[6,0],X=p=>[160+22*(p[0]-3),112-22*p[1]];o+=conic(X,O,F,10,[-4,12,-6,6],'k',2.4);for(let i=0;i<16;i++){const g=foot(O,F,10,i*22.5+8),T=g.T,L=10*u,A=L<g.t?[g.u[0]*L,g.u[1]*L]:[T[0]+(F[0]-T[0])*(L-g.t)/(10-g.t),T[1]+(F[1]-T[1])*(L-g.t)/(10-g.t)];o+=pt(L<g.t?[X(O),X(A)]:[X(O),X(T),X(A)],i%4?'#b9cdfa':'o',i%4?1:1.6)+cr(X(A),3.6,'r')}return o+dot0(X,O,'O','k',-4,14,4)+dot0(X,F,'F','r',4,14,4)}
  const c=2.5,F=[0,c],X=p=>[160+20*p[0],160-20*p[1]],top=7,L=(top+c)*u,P=[];o+=ln(X([-7,-c]),X([7,-c]),'m',1.2,DS)+tx([X([6.6,-c])[0],X([0,-c])[1]-8],'準線',9,'m')+curve(X,x=>[x,x*x/(4*c)],-7,7,[-8,8,-1,8],'k',2.4)+ln(X([-6.5,top]),X([6.5,top]),'m',1,DS);
  for(const x of[-6,-4.5,-3,-1.5,0,1.5,3,4.5,6]){const y=x*x/(4*c),h=top-y,d=y+c,A=L<h?[x,top-L]:[x*(1-(L-h)/d),y+(c-y)*(L-h)/d];o+=pt(L<h?[X([x,top]),X(A)]:[X([x,top]),X([x,y]),X(A)],'o',1.2);if(L>h){const G=[x,y-(L-h)];o+=ln(X([x,y]),X(G),'m',1,DS)+cr(X(G),2.6,'n','m',1.2)}P.push(X(A))}return o+P.map(p=>cr(p,3.8,'r')).join('')+dot0(X,F,'F','r',0,-11,4)},
 i:s=>{const u=Math.min(1,s.t),L=(s.k?9.5:10)*u;return[['每一道走了',fx(L,1)+' 公分'],['狀態',u>=1?'同時到達 F':'前進中']]},note:'看紅點：它們走的路一樣長，所以同一瞬間到達 F。拋物線的灰色空心點是沒有鏡子時會走到的地方。'});
D.waveE=dm('一起出發的光，什麼時候到？',waveO(0));
D.waveP=dm('平行光一起出發，什麼時候到？',waveO(1));
/* 圓愈來愈大 */
D.growR=dm('把圓慢慢變大',{v:'0 0 320 196',s:{t:0},play:['t',0,1,.16],sl:[['t','圓的大小',0,1,.01,v=>'r = '+Math.round(6*50**v)]],
 d:s=>{const r=6*50**s.t,h=4,X=p=>[160+13*p[0],172-13*p[1]],B=[-12,12,-.6,12.5],a=r/2,b=Math.sqrt(2*r-4),m=(r+h)/2,w=Math.asin(Math.min(1,12/r));
  return rc(2,2,316,192,'#fbfcff','l',1)+ln(X([-12,0]),X([12,0]),'k',1.2,DS)+curve(X,u=>[r*Math.sin(u),r-r*Math.cos(u)],-(r<12?Math.PI:w),r<12?Math.PI:w,B,'m',1.8,300)+curve(X,x=>[x,(x*x+16)/8],-12,12,B,'r',4,300)+curve(X,u=>[b*Math.sin(u),m-a*Math.cos(u)],-Math.PI,Math.PI,B,'b',2,2000)+dot0(X,[0,h],'F','r',0,-10,4)+tx([60,187],'紅：拋物線',10,'r','start')+tx([140,187],'藍：橢圓',10,'b','start')+tx([220,187],'灰：圓',10,'m','start')},
 i:s=>{const r=6*50**s.t,x=6,b2=2*r-4,y=(r+4)/2-r/2*Math.sqrt(1-x*x/b2);return[['圓半徑',Math.round(r)+' 公分'],['x＝6 處的高度：橢圓',x*x<b2?fx(y,1):'無'],['拋物線','6.5']]},note:'看藍色橢圓：圓愈大，它愈貼近紅色拋物線。所以直線摺法是圓愈變愈大的極限。'});

/* 方程式怎麼來：直角三角形跟著 T 走 */
D.eqRun=dm('x² 和 y 為什麼綁在一起？',{v:'0 0 320 214',s:{t:0},loop:['t',0,1,.12],
 d:s=>{const x=6.5*Math.cos(2*Math.PI*s.t),c=2,y=x*x/8,X=p=>[112+14*p[0],150-14*p[1]];let o=ln(X([-7.6,0]),X([7.6,0]),'l',1)+ln(X([0,-2.6]),X([0,9]),'l',1)+ln(X([-7.6,-2]),X([7.6,-2]),'k',1.8)+curve(X,u=>[u,u*u/8],-7.6,7.6,[-7.8,7.8,-3,9],'r',2)+ln(X([x,y]),X([x,-2]),'g',2.6)+ln(X([x,y]),X([0,c]),'o',2.6)+ln(X([0,c]),X([x,c]),'b',2.6)+ln(X([x,c]),X([x,y]),'p',2.6)+dot0(X,[0,c],'F','r',-9,-8,3.6)+dot0(X,[x,y],'T','r',x<0?-10:10,-6);
  o+=tx([234,40],'藍：橫的 x',10,'b','start')+tx([234,58],'紫：直的 y−2',10,'p','start')+tx([234,76],'橘：TF',10,'o','start')+tx([234,94],'綠：TH＝y＋2',10,'g','start')+tx([234,120],'TF＝TH',11,'k','start');return o},
 i:s=>{const x=6.5*Math.cos(2*Math.PI*s.t),y=x*x/8;return[['x²',fx(x*x,1)],['(y＋2)²−(y−2)²',fx((y+2)**2-(y-2)**2,1)],['8y',fx(8*y,1)]]},note:'看直角三角形：斜邊和綠線一樣長，用畢氏定理相減，只剩 x²＝8y，三格數字一直相等。'});
/* 過焦點的弦：正方形 */
D.latus=dm('過焦點的弦為什麼是 4c？',{v:'0 0 320 200',s:{t:0},loop:['t',0,1,.11],
 d:s=>{const c=2-Math.cos(2*Math.PI*s.t),X=p=>[160+17*p[0],145-17*p[1]];return ln(X([-9,-c]),X([9,-c]),'k',1.8)+curve(X,u=>[u,u*u/(4*c)],-9,9,[-9,9,-3.5,8.5],'r',2.2)+pg([[0,c],[2*c,c],[2*c,-c],[0,-c]].map(X),'f','n',0,'fill-opacity=".7"')+ln(X([0,c]),X([2*c,c]),'o',3)+ln(X([2*c,c]),X([2*c,-c]),'g',3)+ln(X([-2*c,c]),X([0,c]),'b',3)+dot0(X,[0,c],'F','r',0,-11,4)+dot0(X,[2*c,c],'T','r',10,-6)+dot0(X,[0,0],'','m',0,0,2.6)+tx([X([c,c])[0],X([c,c])[1]-9],'2c',11,'o')+tx([X([2*c,0])[0]+13,X([2*c,0])[1]],'2c',11,'g')+tx([X([-c,c])[0],X([-c,c])[1]-9],'2c',11,'b')},
 i:s=>{const c=2-Math.cos(2*Math.PI*s.t);return[['c',fx(c,1)],['焦點到準線 2c',fx(2*c,1)],['弦長 4c',fx(4*c,1)]]},note:'看淡藍色正方形：TF 要等於 T 到準線的高 2c，所以半條弦是 2c，整條弦是 4c。'});
/* b²＝a²−c²：T 走到短軸端點 */
D.abcRun=dm('b 藏在哪個直角三角形？',{v:'0 0 320 232',s:{t:0,c:30},loop:['t',0,1.6,.2],sl:[['c','<i>c</i>',0,45,5,v=>fx(v/10,1)]],
 d:s=>{const c=s.c/10,a=5,b=Math.sqrt(25-c*c),X=p=>[160+22*p[0],104-19*p[1]],th=Math.PI/2*sm(s.t),T=[a*Math.cos(th),b*Math.sin(th)],d1=dist(T,[-c,0]),d2=dist(T,[c,0]),w=24;let o=ln(X([-6,0]),X([6,0]),'m',1)+curve(X,u=>[a*Math.cos(u),b*Math.sin(u)],0,2*Math.PI,[-7,7,-6,6],'r',2)+ln(X([-c,0]),X(T),'g',2.6)+ln(X([c,0]),X(T),'o',2.6);if(s.t>=1)o+=ln(X([0,0]),X([0,b]),'p',2.6)+ln(X([0,0]),X([c,0]),'b',3)+tx([X([0,b/2])[0]-10,X([0,b/2])[1]],'b',12,'p')+tx([X([c/2,0])[0],116],'c',12,'b')+tx([X([c/2,b/2])[0]+12,X([c/2,b/2])[1]-4],'a',12,'o');
  o+=dot0(X,[-c,0],'','k',0,0,3.6)+dot0(X,[c,0],'','r',0,0,4)+dot0(X,T,'T','r',9,-8);return o+rc(40,208,w*d1,13,'g','n')+rc(40+w*d1,208,w*d2,13,'o','n')+ln([160,202],[160,228],'k',1.2,DS)+tx([160,196],'中點＝a',9,'m')},
 i:s=>{const c=s.c/10;return[['a','5'],['c',fx(c,1)],['b',fx(Math.sqrt(25-c*c),1)]]},note:'看下面的長條：總長固定 10。T 走到最高點時兩段一樣長，各是 5，直角三角形給出 b²＝a²−c²。'});
/* 漸近線：FP 快要和圓相切 */
const asA=s=>10+(Math.acos(.6)/RD-10)*sm(Math.min(1,s.t));
D.asym=dm('T 跑到無限遠時，摺痕變成什麼？',{v:'0 0 320 224',s:{t:0},loop:['t',0,1.5,.16],
 d:s=>{const O=[-5,0],F=[5,0],g=foot(O,F,6,asA(s)),L=bis(g.P,F),c=clipB(L.p,L.u,HB),l=clipB(O,g.u,HB),ok=g.T&&Math.abs(g.T[0])<=14&&Math.abs(g.T[1])<=9.8,end=s.t>=1;let o=rc(2,2,316,220,'#fbfcff','l',1)+cr(HX(O),66,'n','k',1.5)+conic(HX,O,F,6,HB,'r',1.8)+(c?ln(HX(c[0]),HX(c[1]),end?'g':'b',end?3:1.8):'')+(l?ln(HX(l[0]),HX(l[1]),'m',1,DS):'')+ln(HX(g.P),HX(F),'o',1.6)+ln(HX(O),HX(g.P),'p',1.6);if(ok&&!end)o+=dot0(HX,g.T,'T','r',-10,-6);if(end)o+=tx([262,28],'漸近線',12,'g');return o+dot0(HX,O,'O','k',-9,9,3)+dot0(HX,g.P,'P','k',-2,-11,4)+dot0(HX,F,'F','r',9,10,3.6)},
 i:s=>{const g=foot([-5,0],[5,0],6,asA(s)),far=s.t>=1||g.t===null||g.t>60;return[['TO',far?'非常遠':fx(g.t,1)],['∠OPF',fx(Math.acos(((-5-g.P[0])*(5-g.P[0])+g.P[1]*g.P[1])/(dist(g.P,[-5,0])*dist(g.P,[5,0])))/RD,0)+'°']]},note:'看虛線和摺痕：∠OPF 變成 90° 時兩線平行，T 跑到無限遠。這條摺痕就是漸近線。'});

/* 照片疊圖（曲線用公式算，再對準照片像素） */
const ftY=x=>.0048491*x*x-4.2909*x+1188.9;
D.phFt=pho('ph-2-4-fountain','水柱拱成什麼曲線？',{o:(t,s)=>{if(t<=0)return'';const P=Array.from({length:81},(_,i)=>{const x=89+694*i/80;return[x,ftY(x)]});let h=hl(hp(P,Math.min(1,t*1.6)),'r',7);if(t>.65)h+=hl([[442.5,150],[442.5,860]],'b',5)+cr([442.5,ftY(442.5)],13,'b')+ht([545,190],'頂點',38,'b')+ht([350,880],'軸',38,'b');return h},i:s=>s.t<.98?[['水柱','按「疊上數學」']]:[['曲線','拋物線（大約）']],note:'看紅線：它用一個二次式畫出，沿著水柱走。藍線是軸，左右兩邊彎法相同。照片斜著拍，只能大約貼合。'});
const lpY=x=>205.1+75.16*Math.sqrt(1+((x-522.2)/140.56)**2);
D.phLamp=pho('ph-2-4-lamp','牆上的光影邊緣是什麼曲線？',{o:(t,s)=>{if(t<=0)return'';const P=Array.from({length:91},(_,i)=>{const x=50+830*i/90;return[x,lpY(x)]});let h=hl(hp(P,Math.min(1,t*1.6)),'r',7);if(t>.65){const m=75.16/140.56,L=k=>[[50,205.1+k*m*(50-522.2)],[880,205.1+k*m*(880-522.2)]];h+=[1,-1].map(k=>`<line x1="${L(k)[0][0]}" y1="${L(k)[0][1]}" x2="${L(k)[1][0]}" y2="${L(k)[1][1]}" stroke="#9fc0ff" stroke-width="5" stroke-dasharray="16 12"/>`).join('')+ht([190,540],'紅：雙曲線的一支',38,'r')+ht([190,100],'藍虛線：漸近線',36,'b')}return h},i:s=>s.t<.98?[['邊緣','按「疊上數學」']]:[['邊緣','雙曲線的一支']],note:'看明暗交界：紅線用雙曲線公式畫出，愈往兩邊愈貼近藍色虛線，所以邊緣愈來愈直。'});

});
