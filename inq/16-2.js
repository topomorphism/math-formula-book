U('16-2',(D,F,H)=>{
const YE='#f2b705';
const G=(xr,yr,bx)=>{const[x0,x1]=xr,[y0,y1]=yr,[L,T,W,H]=bx,X=x=>L+(x-x0)/(x1-x0)*W,Y=y=>T+H-(y-y0)/(y1-y0)*H;return{X,Y,P:(x,y)=>[X(x),Y(y)],x0,x1,y0,y1,
 curve(f,c='k',w=2.2,a=x0,b=x1){let h='',run=[];for(let i=0;i<=200;i++){const x=a+(b-a)*i/200,y=f(x);if(y<=y1+1e-9&&y>=y0-1e-9)run.push(this.P(x,y));else{h+=pt(run,c,w);run=[]}}return h+pt(run,c,w)},
 axis(xs=[],ys=[],ax=0,ay=y0){let h=ln(this.P(x0,ay),this.P(x1,ay),'m',1)+ln(this.P(Math.max(x0,Math.min(x1,ax)),y0),this.P(Math.max(x0,Math.min(x1,ax)),y1),'l',1);xs.forEach(x=>h+=tx([X(x),Y(ay)+10],num(x),9,'m'));ys.forEach(y=>h+=tx([X(ax)-6,Y(y)],num(y),9,'m','end'));return h}}};
const num=v=>(v<0?'−':'')+Math.abs(+(+v).toFixed(2));
const f2=v=>{const s=fx(Math.abs(v),2);return(v<-.0049?'−':'')+s};
const walker=(p,c='#2352c8')=>PX.man(p[0],p[1],30,{c});
const descend=(x0,eta,n,dg)=>{const P=[x0];for(let i=0;i<n;i++)P.push(P[i]-eta*dg(P[i]));return P};
/* 沿折點序列移動：回傳目前位置 */
const at=(P,t)=>{const i=Math.min(P.length-2,Math.max(0,Math.floor(t))),f=Math.max(0,Math.min(1,t-i));return{i,f,x:P[i]+(P[i+1]-P[i])*f}};
/* 開場：霧 */
const hill=x=>.16*(x-1)*(x-1)+.3;
const W1=G([-5,6],[0,7],[15,20,300,140]);
const WP=descend(-4.2,1.3,8,x=>.32*(x-1));
const fog=(x,r)=>{const p=W1.P(x,hill(x));return`<path d="M0 0H330V180H0Z M${p[0]-r} ${p[1]-12}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z" fill="#cfd8e3" fill-opacity=".93" fill-rule="evenodd"/>`};
const walkFig=(t,clear)=>{const{x}=at(WP,t),p=W1.P(x,hill(x));return W1.curve(hill,'k',2.6)+walker(p)+(clear?'':fog(x,42))};
D.askWay=ask('濃霧裡要怎麼走',{q:'看不見谷底，哪一個做法最可靠？',o:['一直往前走','踩踩看哪邊低','每步隨便挑'],a:1,ms:4200,v:'0 0 330 180',d:t=>walkFig(t*8,t>=1),r:'每一步只看腳下哪邊低，就能走到谷底。霧散開後可以看到整座山。'});
D.walk=dm('一步一步走下去',{v:'0 0 330 180',s:{t:0},loop:['t',0,10,1.3],d:s=>walkFig(Math.min(8,s.t),0)+tx([60,16],'第 '+Math.min(8,Math.floor(s.t))+' 步',11),note:'小人只看得到圓圈裡的地面。注意步子在接近谷底時變小。'});
/* 切線斜率 */
const S=G([-.5,4],[-2,14],[30,10,190,170]);
const secFig=h=>{const x=2,f=v=>v*v,m=2*x+h,L=v=>4+m*(v-2);let o=S.axis([1,2,3,4],[4,8,12])+S.curve(f,'k',2.4)+S.curve(v=>4+4*(v-2),'r',1.4,.6,4)+S.curve(L,'b',2.2,.6,4);
 o+=ln(S.P(x,4),S.P(x+h,4),'o',2)+ln(S.P(x+h,4),S.P(x+h,f(x+h)),'o',2)+cr(S.P(x,4),4.5,'k')+cr(S.P(x+h,f(x+h)),4.5,'b');
 return o+tx([276,40],'h = '+fx(h,2),13,'o')+tx([276,72],'割線斜率',11,'b')+tx([276,92],fx(m,2),18,'b')+tx([276,130],'切線斜率',11,'r')+tx([276,150],'4',18,'r')};
D.slope=dm('割線貼近切線',{v:'0 0 330 195',s:{t:0},loop:['t',0,1.4,.2],sl:[['t','縮小 h',0,1,.01,v=>'h = '+fx(Math.max(.02,1.6*(1-Math.min(1,v))),2)]],
 d:s=>secFig(Math.max(.02,1.6*(1-Math.min(1,s.t)))),note:'看藍色割線轉向紅色切線，藍色數字趨近 $4=2\\times2$。'});
F.sec=()=>svg('0 0 330 195',secFig(1),'割線與切線');
/* 拖球 */
const B=G([-5.5,5.5],[-3,30],[20,10,290,170]),sq=x=>x*x;
const ballFig=(x,eta)=>{const g=2*x,n=x-eta*g;let o=B.axis([-4,-2,0,2,4],[10,20])+B.curve(sq,'k',2.4)+ln(B.P(x-1,x*x-g),B.P(x+1,x*x+g),'r',2)+cr(B.P(x,x*x),7,'b');
 if(Math.abs(n-x)>.02){o+=cr(B.P(n,n*n),6,'n',YE,3)+arw([B.X(x),B.Y(-2)],[B.X(n),B.Y(-2)],n<x?'o':'o',2.6)}
 return o+tx([165,20],'斜率 '+f2(g)+(g>0?'（往左走）':g<0?'（往右走）':'（不動）'),11,'r')};
D.ball=dm('拖球看下一步',{v:'0 0 330 196',s:{x:4,e:2},sl:[['e','步伐大小 η',1,4,1,v=>fx(v/10,1)]],b:[['走一步',s=>{s.x=s.x*(1-2*s.e/10)},'pri'],['回到右邊',s=>{s.x=4}]],
 drag:(s,p)=>q=>{s.x=Math.max(-5,Math.min(5,Math.round((q[0]-20)/290*11*2-11)/2))},d:s=>ballFig(s.x,s.e/10),i:s=>[['目前 x',f2(s.x)],['下一個 x',f2(s.x*(1-s.e/5))]],note:'紅線是腳下的斜坡，橘色箭頭指向下一步，黃圈是新位置。'});
F.ball=dfig(D.ball,{});
/* 三步手算 */
const V=G([1,8],[0,18],[34,10,250,165]),v3=x=>(x-3)*(x-3)+1,dv=x=>2*(x-3);
const vbase=()=>V.axis([2,3,4,5,6,7],[4,8,12,16],1,0)+V.curve(v3,'k',2.4);
const hopFig=(eta,t)=>{const P=descend(7,eta,3,dv),n=Math.min(3,Math.floor(t));let o=vbase();
 for(let i=0;i<=n;i++){o+=cr(V.P(P[i],v3(P[i])),i==n?0:4.5,'m')+ln(V.P(P[i],v3(P[i])),V.P(P[i],0),'l',1,DS)}
 const a=at(P,t),p=t>=3?V.P(P[3],v3(P[3])):[V.X(a.x),V.Y(v3(a.x))-Math.sin(Math.PI*a.f)*16];o+=cr(p,7,'b');
 return o+tx([150,22],'x：'+P.slice(0,n+1).map(v=>+v.toFixed(2)).join(' → '),12,'b')};
D.hop=dm('三步走向谷底',{v:'0 0 330 195',s:{m:0,t:0},loop:['t',0,4.5,.9],ch:[['m',['η = 0.1','η = 0.25']]],d:s=>hopFig([.1,.25][s.m],Math.min(3,s.t)),note:'虛線標出走過的位置。比較兩種步伐，相鄰虛線的間隔怎麼縮短。'});
F.val3=()=>svg('0 0 330 195',vbase()+cr(V.P(7,17),7,'b')+tx([V.X(7)-14,V.Y(17)+8],'起點',11,'b','end'),'拋物線與起點');
H.val0=()=>svg('0 0 330 195',vbase()+cr(V.P(7,17),5,'k'),'y=(x−3)²+1 與起點');
/* 錯多少的山 */
const DT=[[1,3],[2,5],[3,5]],E=m=>14*(m-2)*(m-2)+3;
const A=G([0,3.6],[0,10],[22,18,120,140]),Bm=G([-.2,4.2],[0,62],[186,18,135,140]);
const lossFig=(m,path,lab=1)=>{let o=A.axis([1,2,3],[2,4,6,8])+Bm.axis([0,1,2,3,4],[20,40,60])+ln(A.P(0,0),A.P(Math.min(3.6,10/Math.max(m,.01)),Math.min(10,3.6*m)),'b',2.4);
 DT.forEach(([x,y])=>{o+=ln(A.P(x,y),A.P(x,m*x),'r',2.2)+cr(A.P(x,y),4.5,'k')});
 o+=Bm.curve(E,'k',2);if(path)path.forEach(v=>o+=cr(Bm.P(v,E(v)),3.5,'o'));o+=cr(Bm.P(m,Math.min(62,E(m))),6,'r','k',.8);
 return o+tx([82,10],'資料與直線 y=mx',10)+tx([254,10],'總錯誤 E(m)',10)+(lab?tx([82,183],'m = '+fx(m,2),12,'b')+tx([254,183],'E = '+fx(E(m),2),12,'r'):'')};
D.loss=dm('轉直線，看錯多少',{v:'0 0 330 192',s:{m:5},sl:[['m','斜率 m',0,40,1,v=>fx(v/10,1)]],d:s=>lossFig(s.m/10),note:'左邊紅色短線是每一筆猜錯的距離。右邊紅點是三段平方加起來的值。'});
F.loss=dfig(D.loss,{m:10});
const EG=[.01,.025,.06];
const MS=e=>descend(0,e,12,m=>28*(m-2));
D.train=dm('直線自己轉到最好',{v:'0 0 330 192',s:{e:1,t:0},loop:['t',0,13,1.4],ch:[['e',['η = 0.01','η = 0.025','η = 0.06']]],d:s=>{const P=MS(EG[s.e]),a=at(P,s.t),n=Math.min(12,Math.floor(s.t));return lossFig(a.x,P.slice(0,n+1))},
 i:s=>{const n=Math.min(12,Math.floor(s.t));return[['步數',n+' 步'],['公比 1−28η',f2(1-28*EG[s.e])]]},note:'橘點是走過的位置。$\\eta=0.06$ 時紅點左右跳，仍然停在谷底。'});
F.vertex=()=>svg('0 0 330 192',lossFig(2,[0,1.4,1.82,1.946]),'下山停在頂點 m=2');
/* 公比 */
const nl=G([-6,6],[0,1],[20,0,290,100]);
const geoFig=(eta,t)=>{const r=1-2*eta,P=Array.from({length:7},(_,i)=>5*r**i),n=Math.min(6,Math.floor(t));let o=ln([nl.X(0),20],[nl.X(0),185],'m',1.2,DS)+tx([nl.X(0),12],'谷底 0',10,'m');
 for(let i=0;i<=n;i++){const y=32+i*23;o+=ln([nl.X(0),y],[nl.X(P[i]),y],i==n?'o':'b',9)+tx([14,y],'x'+'₀₁₂₃₄₅₆'[i],11,'k','start')+tx([nl.X(P[i])+(P[i]<0?-8:8),y],f2(P[i]),10,'k',P[i]<0?'end':'start')}return o};
D.geo=dm('每一步乘同一個數',{v:'0 0 330 190',s:{e:2,t:0},loop:['t',0,8,1.2],sl:[['e','η',1,9,1,v=>fx(v/20,2)]],d:s=>geoFig(s.e/20,s.t),i:s=>[['公比 1−2η',f2(1-s.e/10)]],note:'長條是和谷底的距離。下一條永遠是上一條乘公比。'});
/* 五種走法 */
const RG=G([-9,9],[-6,81],[15,8,300,172]);
const regFig=(eta,t)=>{const r=1-2*eta,P=Array.from({length:11},(_,i)=>5*r**i),n=Math.min(9,Math.floor(t));let o=RG.axis([-5,0,5],[])+RG.curve(sq,'k',2);
 for(let i=0;i<n;i++)o+=ln(RG.P(P[i],P[i]**2),RG.P(P[i+1],P[i+1]**2),'o',1.3);
 for(let i=0;i<=n;i++)if(Math.abs(P[i])<=9)o+=cr(RG.P(P[i],P[i]**2),3.5,'m');
 const a=at(P.slice(0,11),Math.min(10,t)),x=a.x;if(Math.abs(x)<=9)o+=cr(RG.P(x,x*x),7,'b');
 const name=eta<.5-1e-9?'同側靠近':Math.abs(eta-.5)<1e-9?'一步到':eta<1-1e-9?'左右跳，靠近':Math.abs(eta-1)<1e-9?'兩邊來回':'愈走愈遠';
 return o+tx([165,16],'r = '+f2(r)+'　'+name,12,eta>1?'r':'b')};
D.regime=dm('改步伐看球怎麼走',{v:'0 0 330 196',s:{e:4,t:0},loop:['t',0,11,1.5],sl:[['e','η',1,22,1,v=>fx(v/20,2)]],d:s=>regFig(s.e/20,s.t),note:'依序試 $\\eta=0.2$、$0.5$、$0.8$、$1$、$1.1$，看球是在同一側、左右跳，還是愈跳愈高。'});
F.par0=()=>svg('0 0 330 196',RG.axis([-5,0,5],[])+RG.curve(sq,'k',2.4)+cr(RG.P(5,25),7,'b')+tx([RG.X(5)+12,RG.Y(25)+6],'起點 5',11,'b','start'),'y=x² 與起點 5');
D.askBig=ask('步伐加大會更快嗎',{q:'$y=x^2$ 從 $5$ 出發。$\\eta=1.05$ 比 $\\eta=0.25$ 更快到谷底嗎？',o:['更快','差不多','反而愈走愈遠'],a:2,ms:4200,v:'0 0 330 196',d:t=>t>0?regFig(1.05,t*7):RG.axis([-5,0,5],[])+RG.curve(sq,'k',2.4)+cr(RG.P(5,25),7,'b'),r:'每一步跨過谷底跳到另一邊，而且比原來更遠。'});
/* 愈走愈遠 */
const blowFig=t=>{let o=ln([30,150],[320,150],'m',1.2);const n=Math.min(10,Math.floor(t));for(let i=0;i<=10;i++){const x=42+i*27;o+=tx([x,162],String(i),9,'m');if(i<=n){[[1.1,'b',-9],[1.2,'o',1]].forEach(([r,c,dx])=>{const v=5*r**i,h=v*4;o+=rc(x+dx,150-h,8,h,c,'n')})}}
 return o+tx([40,18],'|x|：藍 r=−1.1，橘 r=−1.2',11,'k','start')+tx([40,38],'第 '+n+' 步：'+fx(5*1.1**n,1)+' 與 '+fx(5*1.2**n,1),11,'k','start')+tx([175,176],'步數',9,'m')};
D.blow=dm('距離一步乘一次',{v:'0 0 330 182',s:{t:0},loop:['t',0,12,1.5],d:s=>blowFig(s.t),note:'公比只差 $0.1$，$10$ 步後一個約 $13$，另一個約 $31$。'});
F.grow=dfig(D.blow,{t:10});
/* 寬谷與窄谷 */
const widthFig=(eta,t)=>{let o='';[[1,0,'寬谷 a=1'],[4,165,'窄谷 a=4']].forEach(([a,dx,name])=>{const g=G([-4,4],[-4,a*16],[14+dx,24,140,140]),r=1-2*a*eta,P=Array.from({length:9},(_,i)=>2*r**i),f=x=>a*x*x,n=Math.min(7,Math.floor(t));
 o+=g.axis([0],[])+g.curve(f,'k',2);for(let i=0;i<n;i++)if(Math.abs(P[i])<=4&&Math.abs(P[i+1])<=4)o+=ln(g.P(P[i],f(P[i])),g.P(P[i+1],f(P[i+1])),'o',1.3);const x=at(P,Math.min(8,t)).x;if(Math.abs(x)<=4)o+=cr(g.P(x,f(x)),6,'b');o+=tx([84+dx,14],name,11)+tx([84+dx,182],'公比 '+f2(r),11,Math.abs(r)>1?'r':'b')});return o};
D.width=dm('同樣的步伐，兩種谷',{v:'0 0 330 192',s:{e:4,t:0},loop:['t',0,9,1.3],sl:[['e','η（兩邊相同）',1,12,1,v=>fx(v/20,2)]],d:s=>widthFig(s.e/20,s.t),note:'$\\eta=0.3$ 時左邊很快到底，右邊愈跳愈遠，跳出畫面。'});
/* 雙谷 */
const q4=x=>x**4/4-x**3/3-x*x,dq=x=>x*(x-2)*(x+1);
const Qg=G([-2.2,3.2],[-4,4],[20,8,290,172]);
const qbase=(lab=1)=>Qg.axis([-2,-1,1,2,3],[-2,2],0,-4)+Qg.curve(q4,'k',2.4)+(lab?tx([Qg.X(-1),Qg.Y(q4(-1))+16],'淺谷',11,'m')+tx([Qg.X(2),Qg.Y(q4(2))+14],'深谷',11,'m'):'');
const qfig=(x0,t)=>{const P=descend(x0,.1,30,dq),n=Math.min(30,Math.floor(t));let o=qbase();for(let i=0;i<n;i++)o+=cr(Qg.P(P[i],q4(P[i])),3,'o');const x=at(P,t).x;return o+cr(Qg.P(x,q4(x)),7,'b')+tx([165,16],'起點 '+num(x0)+'　目前 x = '+f2(x),11,'b')};
D.valley=dm('換起點，停在哪',{v:'0 0 330 196',s:{a:-5,t:0},loop:['t',0,26,3.5],sl:[['a','起點',-20,30,1,v=>fx(v/10,1)]],d:s=>qfig(s.a/10,s.t),note:'橘點是走過的腳印。把起點從 $-0.1$ 移到 $0.1$，看球換到哪一個谷。起點剛好是 $0$ 時不動。'});
F.quartic=()=>svg('0 0 330 196',qbase()+[-1,0,2].map(x=>cr(Qg.P(x,q4(x)),5,'r')).join('')+tx([Qg.X(0),Qg.Y(0)-12],'小山頂',11,'m'),'有兩個谷的曲線');
H.q0=()=>svg('0 0 330 196',qbase(0)+[-.5,.5].map(x=>cr(Qg.P(x,q4(x)),4,'k')).join(''),'有兩個谷的曲線與兩個起點');
D.askValley=ask('會走到哪一個谷',{q:'從 $x=-0.5$ 出發，最後停在哪裡？',o:['左邊淺谷','右邊深谷','中間山頂'],a:0,ms:3200,v:'0 0 330 196',d:t=>t>0?qfig(-.5,t*16):qbase()+cr(Qg.P(-.5,q4(-.5)),7,'b'),r:'起點在山頂左邊，斜率一直把它往左推，停在淺谷。右邊更深，它不知道。'});
/* 平地 */
const FL=[[x=>x*x,x=>2*x,'谷底'],[x=>-x*x,x=>-2*x,'山頂'],[x=>x*x*x,x=>3*x*x,'平台']];
D.flat=dm('左右各探一步',{v:'0 0 330 190',s:{m:0,t:0},loop:['t',0,3.6,.8],ch:[['m',['y = x²','y = −x²','y = x³']]],d:s=>{const[f,df,name]=FL[s.m],g=G([-2,2],[-4.2,4.2],[30,8,270,150]);let o=g.axis([-1,0,1],[],0,-4.2)+g.curve(x=>s.m==2?f(x):f(x),'k',2.4)+cr(g.P(0,0),7,'b');
 [[-1,1],[1,2]].forEach(([x,k])=>{if(s.t>=k-.5){const m=df(x);o+=ln(g.P(x-.4,f(x)-.4*m),g.P(x+.4,f(x)+.4*m),'r',3)+cr(g.P(x,f(x)),4,'r')+tx([g.X(x),g.Y(f(x))+(s.m==1?-16:x<0&&s.m==2?18:-16)],m>0?'斜率正':'斜率負',11,'r')}});
 if(s.t>=2.6)o+=tx([165,178],'結論：'+name,14,'b');return o},note:'先看左邊、再看右邊的紅色小坡。左負右正才是谷底。'});
/* 兩個方向 */
const bm=(x,y)=>[165+x*27,95-y*27];
const contour=()=>{let o='';[2,8,18,32].forEach(z=>{const P=Array.from({length:81},(_,i)=>{const a=i/80*2*Math.PI;return bm(Math.sqrt(z)*Math.cos(a),Math.sqrt(z)/2*Math.sin(a))});o+=pt(P,'l',1.6)+tx([bm(Math.sqrt(z),0)[0]-9,bm(0,0)[1]-8],String(z),9,'m')});return o+ln(bm(-5,0),bm(5,0),'m',1)+ln(bm(0,-2.8),bm(0,2.8),'m',1)+tx([310,108],'x',11)+tx([176,14],'y',11)+cr(bm(0,0),3.5,'k')};
const path2=eta=>{const P=[[4,2]];for(let i=0;i<10;i++){const[x,y]=P[i];P.push([x*(1-2*eta),y*(1-8*eta)])}return P};
const bowlFig=(eta,t)=>{const P=path2(eta),n=Math.min(10,Math.floor(t)),i=Math.min(9,Math.floor(t)),f=Math.min(1,t-i),c=[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f];return contour()+pt([...P.slice(0,i+1),c].map(p=>bm(...p)),'o',2.4)+P.slice(0,n+1).map(p=>cr(bm(...p),3,'o')).join('')+cr(bm(...c),6,'b')};
D.bowl=dm('在橢圓等高線上下山',{v:'0 0 330 190',s:{e:4,t:0},loop:['t',0,11,1.2],sl:[['e','η',1,4,1,v=>fx(v/20,2)]],d:s=>bowlFig(s.e/20,s.t),i:s=>[['x 的公比',f2(1-s.e/10)],['y 的公比',f2(1-8*s.e/20)]],note:'同一圈上高度相同。$y$ 的公比是負的時候，路徑上下跳。'});
F.bowl=()=>svg('0 0 330 190',bowlFig(.2,10),'等高線上的鋸齒路徑');
/* 練習 */
D.prStep=pr('練習：走一步',()=>{const p=rint(-3,3),x=p+pick([-6,-5,-4,-3,-2,2,3,4,5,6]),k=pick([1,2,3,4]),eta=k/10,g=2*(x-p),n=+(x-eta*g).toFixed(2);const fp=p==0?'x^2':`(x${p>0?'-'+p:'+'+(-p)})^2`;return{q:`在 $y=${fp}$ 上，$x=${x}$、$\\eta=${eta}$。走一步後 $x$ 是多少？`,a:n,tol:.006,s:`斜率 $2\\times(${x-p})=${g}$。新位置 $=${x}-${eta}\\times(${g})=${n}$。`}});
D.prRatio=pr('練習：n 步之後',()=>{const r=pick([2,-2,3,-3,.5,-.5]),n=rint(2,4),x=Math.abs(r)<1?pick([16,32,48,64,80]):pick([1,2,3,4,5]),v=x*r**n;return{q:`公比 $r=${r}$、$x_0=${x}$。$x_{${n}}$ 是多少？`,a:v,tol:.006,s:`$x_{${n}}=(${r})^{${n}}\\times${x}=${v}$。`}});

});
