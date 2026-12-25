U('7-6',(D,F,H)=>{
/* 花瓶：示例數據，內半徑（公分），高度每 2 公分一筆 */
const R0=[4,4.9,5.6,5.9,5.7,5,4.1,3.3,3,3.3,4],HS=R0.map((v,i)=>2*i),PI=Math.PI;
/* 平滑曲線（通過每個資料點） */
const crf=(R,h)=>{const i=Math.min(9,Math.max(0,Math.floor(h/2))),t=h/2-i,m=j=>j<=0?R[1]-R[0]:j>=10?R[10]-R[9]:(R[j+1]-R[j-1])/2,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*R[i]+(t3-2*t2+t)*m(i)+(-2*t3+3*t2)*R[i+1]+(t3-t2)*m(i+1)};
const rm=h=>crf(R0,h);
const vint=(f,a=0,b=20,n=800)=>{const d=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=PI*f(a+(i+.5)*d)**2*d;return s};
const VM=vint(rm),num=v=>Math.round(v).toLocaleString();
/* 切片：m=0 下和 1 中間高度 2 上和 */
const cuts=(f,n,m,H=20)=>Array.from({length:n},(_,i)=>{const d=H/n,a=i*d;if(m==1)return[a,d,f(a+d/2)];let lo=1e9,hi=0;for(let j=0;j<=40;j++){const v=f(a+d*j/40);lo=Math.min(lo,v);hi=Math.max(hi,v)}return[a,d,m?hi:lo]});
const vsum=c=>c.reduce((s,[a,d,r])=>s+PI*r*r*d,0);
/* 花瓶側面：cx 中軸、by 底、k 每公分像素 */
const side=(f,cx,by,k,sg,H=20,n=100)=>Array.from({length:n+1},(_,i)=>[cx+sg*f(H*i/n)*k,by-H*i/n*k]);
const vase=(f,cx,by,k,fill='#eef3fd',c='k',w=1.6)=>{const R=side(f,cx,by,k,1),L=side(f,cx,by,k,-1);return pg([...R,...[...L].reverse()],fill,'n',0)+pt(R,c,w)+pt(L,c,w)+ln(L[0],R[0],c,w)};
const axisH=(cx,by,k,x,lab=1)=>{let o=ln([x,by],[x,by-20*k],'m',1);for(let h=0;h<=20;h+=2)o+=ln([x-3,by-h*k],[x,by-h*k],'m',1)+(lab&&h%4==0?tx([x-6,by-h*k],String(h),8,'m','end'):'');return o+tx([x,by-20*k-9],'h（公分）',8,'m')};
/* 1 量圓周 */
F.vase=()=>svg('0 0 200 196',vase(rm,110,184,8)+axisH(110,184,8,42),'花瓶的側面');
F.vase0=()=>svg('0 0 330 200',vase(rm,90,180,8)+vase(()=>4.5,250,180,8)+tx([90,11],'花瓶',11)+tx([250,11],'圓柱形容器',11)+tx([90,192],'高 20 公分',9,'m')+tx([250,192],'高 20，半徑 4.5 公分',9,'m'),'花瓶和圓柱');
/* 2 瓶壁與量測誤差 */
const Vt=(t,b)=>{const a=R0.map(r=>(r+.2+b-t)**2);return 2*PI*(sumA(a)-(a[0]+a[10])/2)};
D.thick=dm('半徑差一點，體積差多少',{v:'0 0 330 130',s:{t:2,b:0},sl:[['t','扣掉的瓶壁厚',0,5,1,v=>v+' 毫米'],['b','每個半徑的量測偏差',-3,3,1,v=>(v>0?'+':'')+v+' 毫米']],d:s=>{const V=Vt(s.t/10,s.b/10),k=.17;return tx([8,30],'算出來',10,'k','start')+rc(62,18,V*k,24,'#8fb0f5','b',1.2)+tx([62+V*k-5,30],num(V),10,'k','end','n')+tx([8,74],'裝水量',10,'k','start')+rc(62,62,1320*k,24,'#d3ecd9','g',1.2)+tx([62+1320*k-5,74],'1,320',10,'k','end','n')+ln([62+1320*k,8],[62+1320*k,98],'r',1.2,DS)+tx([165,115],'單位：毫升（示例數據）',9,'m')},i:s=>{const V=Vt(s.t/10,s.b/10);return[['梯形法體積',num(V)+' 毫升'],['和裝水量相差',(V>1320?'+':'')+fx((V-1320)/13.2,1)+'%']]},note:'實際瓶壁厚 2 毫米。外半徑減掉瓶壁厚，才是裝水的內半徑。'});
F.thick=dfig(D.thick,{t:0});
/* 3 外形 */
D.prof=dm('拖曳紅點，改變瓶子的外形',{v:'0 0 330 200',s:{R:[...R0]},drag:(s,p)=>{const i=nearP(s.R.map((r,i)=>[100+r*8,184-HS[i]*8]),p,9);if(i<0)return null;return q=>{s.R[i]=Math.round(Math.max(1,Math.min(7,(q[0]-100)/8))*10)/10}},b:[['回到原花瓶',s=>{s.R=[...R0]}],['變成圓柱',s=>{s.R=R0.map(()=>4.5)}],['變成圓台',s=>{s.R=R0.map((r,i)=>3+i*.3)}]],d:s=>{const f=h=>Math.max(.3,crf(s.R,h));let o=vase(f,100,184,8)+axisH(100,184,8,30)+ln([100,188],[100,18],'m',.8,DS);s.R.forEach((r,i)=>o+=cr([100+r*8,184-HS[i]*8],3.6,'r'));o+=tx([204,14],'高度 h',9,'m')+tx([274,14],'半徑 r',9,'m');s.R.forEach((r,i)=>{const y=184-i*16;o+=tx([204,y],String(HS[i]),9,'k','middle','n')+tx([274,y],fx(r,1),9,'k','middle','n')});return o},i:s=>[['體積（平滑外形）',num(vint(h=>Math.max(.3,crf(s.R,h))))+' 毫升']],note:'單位是公分。1 立方公分就是 1 毫升。'});
F.prof=()=>plot({x:[0,20],y:[0,7],w:320,h:170,xt:[4,8,12,16,20],yt:[2,4,6],xl:'h',yl:'r'},(P,fn)=>fn(rm,'b')+R0.map((r,i)=>cr(P(HS[i],r),3,'r')).join(''),'半徑與高度的關係圖');
/* 4 切片 */
const slabs=(c,cx,by,k,col='#8fb0f5')=>c.map(([a,d,r])=>rc(cx-r*k,by-(a+d)*k,2*r*k,d*k,col,'b',.8,'fill-opacity=".6"')).join('');
F.disc=()=>{const k=8,cx=90,by=184,r=rm(9);return svg('0 0 330 200',vase(rm,cx,by,k)+rc(cx-r*k,by-10*k,2*r*k,2*k,'#8fb0f5','b',1.4)+arw([cx+r*k+8,by-9*k],[190,by-9*k],'m')+`<ellipse cx="250" cy="76" rx="${r*9}" ry="12" fill="#dfe8fb" stroke="#2352c8"/>`+ln([250-r*9,76],[250-r*9,112],'b')+ln([250+r*9,76],[250+r*9,112],'b')+`<path d="M${250-r*9} 112 A${r*9} 12 0 0 0 ${250+r*9} 112" fill="none" stroke="#2352c8"/>`+ln([250,76],[250+r*9,76],'r',1.8)+tx([250+r*4.5,70],'r',11,'r')+tx([250+r*9+10,96],'Δh',10,'k')+tx([250,140],'一片近似一個圓柱',10),'花瓶切下一片')};
D.slice=dm('用圓柱薄片疊出花瓶',{v:'0 0 330 200',s:{n:5,m:0},ch:[['m',['下和（取最小）','中間高度','上和（取最大）']]],sl:[['n','切幾片',1,40]],d:s=>{const k=8.4,cx=165,by=186;return vase(rm,cx,by,k,'n','m',1)+slabs(cuts(rm,s.n,s.m),cx,by,k)+pt(side(rm,cx,by,k,1),'k',1.4)+pt(side(rm,cx,by,k,-1),'k',1.4)},i:s=>{const v=vsum(cuts(rm,s.n,s.m));return[['每片厚',fx(20/s.n,1)+' 公分'],['圓柱總和',num(v)+' 毫升'],['和平滑外形相差',(v>VM?'+':'')+fx((v-VM)/VM*100,1)+'%']]}});
F.low=dfig(D.slice,{n:5,m:0});F.up=dfig(D.slice,{n:5,m:2});F.riem=dfig(D.slice,{n:20,m:1});
F.sums=['(1) 下和',()=>svg('90 8 150 186',vase(rm,165,186,8.4,'n','m',1)+slabs(cuts(rm,5,0),165,186,8.4)+pt(side(rm,165,186,8.4,1),'k',1.4)+pt(side(rm,165,186,8.4,-1),'k',1.4),'下和')];
F.sumu=['(2) 上和',()=>svg('90 8 150 186',slabs(cuts(rm,5,2),165,186,8.4,'#f7dfc6')+pt(side(rm,165,186,8.4,1),'k',1.4)+pt(side(rm,165,186,8.4,-1),'k',1.4),'上和')];
/* 5 圓台、梯形、辛普森 */
const DL=[10,5,4,2];
D.frus=dm('切片當成圓柱，還是圓台',{v:'0 0 330 200',s:{k:2,m:1},ch:[['k',['厚 10','厚 5','厚 4','厚 2']],['m',['圓柱（下端半徑）','圓台（兩端半徑）']]],d:s=>{const d=DL[s.k],n=20/d,k=8.4,cx=165,by=186;let o=vase(rm,cx,by,k,'n','m',1);for(let i=0;i<n;i++){const a=rm(i*d),b=s.m?rm((i+1)*d):a,y=by-i*d*k,z=by-(i+1)*d*k;o+=pg([[cx-a*k,y],[cx+a*k,y],[cx+b*k,z],[cx-b*k,z]],'#8fb0f5','b',1,'fill-opacity=".55"')}return o},i:s=>{const d=DL[s.k],n=20/d,r=Array.from({length:n+1},(_,i)=>rm(i*d)),A=r.map(x=>PI*x*x);let cy=0,fr=0,tr=0,sp=0;for(let i=0;i<n;i++){cy+=A[i]*d;tr+=(A[i]+A[i+1])*d/2;fr+=PI*d/3*(r[i]**2+r[i]*r[i+1]+r[i+1]**2)}if(n%2==0){for(let i=0;i<n;i+=2)sp+=d/3*(A[i]+4*A[i+1]+A[i+2])}return[['圓柱和',num(cy)],['圓台和',num(fr)],['梯形法',num(tr)],['辛普森法',n%2?'片數要偶數':num(sp)]]},note:'單位是毫升。梯形法是把上下兩個截面積取平均。'});
F.frus=dfig(D.frus,{k:2,m:1});
F.frus1=()=>svg('0 0 330 150',[[70,0,'圓柱'],[230,1,'圓台']].map(([cx,m,t])=>{const a=50,b=m?30:50;return `<ellipse cx="${cx}" cy="110" rx="${a}" ry="11" fill="#dfe8fb" stroke="#2352c8"/>`+pg([[cx-a,110],[cx+a,110],[cx+b,50],[cx-b,50]],'#dfe8fb','n',0)+ln([cx-a,110],[cx-b,50],'b')+ln([cx+a,110],[cx+b,50],'b')+`<ellipse cx="${cx}" cy="50" rx="${b}" ry="${m?7:11}" fill="#c9d9fb" stroke="#2352c8"/>`+ln([cx,110],[cx+a,110],'r',1.6)+tx([cx+25,103],m?'r₁':'r',11,'r','middle','n')+(m?ln([cx,50],[cx+b,50],'r',1.6)+tx([cx+15,36],'r₂',11,'r','middle','n'):'')+tx([cx,138],t,11)}).join('')+ln([150,50],[150,110],'m')+tx([165,80],'Δh',11),'圓柱與圓台');
F.parab=()=>{const A=h=>PI*rm(h)**2,y0=A(12),y1=A(16),y2=A(20),q=x=>y0*(x-16)*(x-20)/32-y1*(x-12)*(x-20)/16+y2*(x-12)*(x-16)/32;return plot({x:[10,22],y:[0,70],w:320,h:170,L:36,xt:[12,16,20],yt:[20,40,60],xl:'h',yl:'A(h)'},(P,fn)=>pg([P(12,0),...Array.from({length:41},(_,i)=>P(12+i/5,q(12+i/5))),P(20,0)],'#dfe8fb','n',0)+fn(q,'b',12,20)+pt([P(12,y0),P(16,y1),P(20,y2)],'o',1.6,DS)+[[12,y0],[16,y1],[20,y2]].map(([x,y])=>cr(P(x,y),3.4,'r')).join('')+tx(P(16,64),'藍：拋物線　橘：梯形',9),'用拋物線接三個截面積')};
/* 6 收斂 */
D.conv=dm('片數愈多，三種和怎麼變',{v:'0 0 330 190',s:{n:10},sl:[['n','最多切到幾片',5,80,5,v=>v+' 片']],d:s=>plt({x:[0,s.n],y:[600,2000],w:330,h:190,L:40,xt:[1,2,3,4].map(i=>i*s.n/4).map(Math.round),yt:[800,1000,1200,1400,1600,1800],ay:600,xl:'片數',yl:'毫升'},(P,fn)=>{let o=fn(()=>VM,'m',0,s.n,1,DS);for(const[m,c]of[[2,'o'],[0,'b'],[1,'g']])for(let n=1;n<=s.n;n++){const v=vsum(cuts(rm,n,m));if(v>=600&&v<=2000)o+=cr(P(n,v),s.n>40?1.6:2.4,c)}return o+tx(P(s.n*.62,1800),'橘：上和',9,'o')+tx(P(s.n*.62,800),'藍：下和',9,'b')+tx(P(s.n*.9,1500),'綠：中間',9,'g')}),i:s=>{const L=vsum(cuts(rm,s.n,0)),U=vsum(cuts(rm,s.n,2)),M=vsum(cuts(rm,s.n,1));return[[s.n+' 片下和',num(L)],['上和',num(U)],['上下相差',num(U-L)],['中間高度',num(M)]]}});
F.conv=dfig(D.conv,{n:40});
/* 7 旋轉體 */
const hull2=P=>{P=[...P].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),f=Q=>{const h=[];for(const p of Q){while(h.length>1&&c(h.at(-2),h.at(-1),p)<=0)h.pop();h.push(p)}h.pop();return h};return[...f(P),...f([...P].reverse())]};
const revO={v:'0 0 330 180',loop:['a',0,480,70],s:{a:0,n:10,m:0,yaw:-62,pit:22},rot:1,ch:[['m',['旋轉曲面','切成圓片']]],sl:[['a','旋轉角度',0,360,10,v=>Math.round(Math.min(360,v))+'°'],['n','圓片數',2,20]],d:s=>{const A=Math.min(360,s.a),Q=prj(s,7,[165,90]),P=(r,h,t)=>Q([r*Math.cos(t*RD),r*Math.sin(t*RD),h-10]),ring=(r,h,a=360)=>Array.from({length:49},(_,i)=>P(r,h,a*i/48));let o=ln(P(0,-1,0),P(0,22,0),'m',1,DS);if(s.m){const c=cuts(rm,s.n,1);if(s.pit<0)c.reverse();c.forEach(([a,d,r])=>{const lo=ring(r,a),hi=ring(r,a+d);o+=pg(hull2([...lo,...hi]),'#8fb0f5','b',.9)+pg(s.pit<0?lo:hi,'#c9d9fb','b',.9)})}else{const prof=t=>Array.from({length:41},(_,i)=>P(rm(i/2),i/2,t));for(let t=0;t<=A;t+=20)o+=pt(prof(t),'#7d9be0',1);for(const h of[0,4,8,12,16,20])o+=pt(ring(rm(h),h,A),'#7d9be0',1);o+=pg([P(0,0,0),...prof(0),P(0,20,0)],'#f7dfc6','o',1.6,'fill-opacity=".75"')+pt(prof(A),'b',2.6)}return o},i:s=>s.m?[[s.n+' 片圓片和',num(vsum(cuts(rm,s.n,1)))+' 毫升'],['積分值',num(VM)+' 毫升']]:'橘色區域繞中間的虛線轉一圈，就掃出整個花瓶。',note:'看藍線繞虛線掃一圈：曲線上每一點都畫出一個圓，所以任何高度切開，截面都是圓。拖曳可換視角。'};
D.rev=dm('外形曲線繞軸旋轉',revO);
D.revS=dm('外形曲線繞軸旋轉',{...revO,sl:[['a','旋轉角度',0,360,10,v=>Math.round(Math.min(360,v))+'°']],note:null});
F.rev=dfig(D.rev,{a:240});F.revs=dfig(D.rev,{m:1,n:10});
/* 8 球與圓錐 */
const SH=[[h=>Math.sqrt(Math.max(0,25-(h-5)**2)),4*PI*125/3],[h=>5-h/2,PI*25*10/3],[h=>5,PI*25*10]];
D.shape=dm('用切片檢查三種立體',{v:'0 0 330 170',s:{k:0,n:5},ch:[['k',['球（半徑 5）','圓錐（底半徑 5，高 10）','圓柱（半徑 5，高 10）']]],sl:[['n','切幾片',1,40,1,v=>Math.floor(v)]],loop:['n',1,48,6],d:s=>{const f=SH[s.k][0],k=13,cx=165,by=152,c=cuts(f,Math.floor(Math.min(40,s.n)),1,10);return slabs(c,cx,by,k)+pt(side(f,cx,by,k,1,10,200),'k',1.6)+pt(side(f,cx,by,k,-1,10,200),'k',1.6)+ln([cx-f(0)*k,by],[cx+f(0)*k,by],'k',1.6)+(s.k==2?ln([cx-65,by-130],[cx+65,by-130],'k',1.6):'')},i:s=>{const v=vsum(cuts(SH[s.k][0],Math.floor(Math.min(40,s.n)),1,10)),e=SH[s.k][1];return[['切片和',fx(v,1)],['公式值',fx(e,1)],['相差',fx(Math.abs(v-e)/e*100<.05?0:(v-e)/e*100,1)+'%']]},note:'看片數自己增加：階梯愈來愈貼近外形，切片和就停在公式值上。單位是立方公分。'});
F.shape=dfig(D.shape,{k:0,n:10});
F.cone=()=>svg('0 0 330 170',pg([[50,140],[270,140],[270,50]],'f','b',1.6)+ln([50,140],[300,140],'m',1)+ln([50,160],[50,20],'m',1)+rc(160,95,8,45,'#8fb0f5','b',1)+tx([164,150],'x',11)+tx([272,152],'h',11)+tx([282,95],'r',11)+tx([42,150],'O',11)+tx([135,68],'y＝(r／h)x',11,'b','middle','n'),'直線繞 x 軸得到圓錐');
/* 9 配函數 */
const q1=x=>4+.625*x-37/720*x*x,q2=x=>3-(x-16)/80+21/320*(x-16)**2,c3=[.00361791,-.118094,.923465,3.775524],q3=x=>((c3[0]*x+c3[1])*x+c3[2])*x+c3[3];
const FIT=[x=>4.48,q3,x=>x<=12?q1(x):q2(x)];
D.fit=dm('哪一條曲線最貼近資料',{v:'0 0 330 180',s:{k:0},ch:[['k',['一個圓柱','一條三次曲線','兩段二次曲線']]],d:s=>plt({x:[0,20],y:[0,7],w:330,h:180,xt:[4,8,12,16,20],yt:[2,4,6],xl:'h',yl:'r'},(P,fn)=>{let o=R0.map((r,i)=>ln(P(HS[i],r),P(HS[i],FIT[s.k](HS[i])),'r',1.6)).join('');return o+fn(FIT[s.k],s.k==2?'g':'b')+R0.map((r,i)=>cr(P(HS[i],r),3,'k')).join('')}),i:s=>{const v=vint(FIT[s.k]),e=Math.max(...R0.map((r,i)=>Math.abs(FIT[s.k](HS[i])-r)));return[['積分體積',num(v)+' 毫升'],['最大的半徑誤差',fx(e,1)+' 公分'],['和裝水 1320 相差',(v>1320?'+':'')+fx((v-1320)/13.2,1)+'%']]},note:'紅色短線是殘差，也就是資料點和曲線的上下差距。'});
F.fit=dfig(D.fit,{k:2});F.data=()=>plot({x:[0,20],y:[0,7],w:320,h:170,xt:[4,8,12,16,20],yt:[2,4,6],xl:'h',yl:'r'},(P,fn)=>R0.map((r,i)=>cr(P(HS[i],r),3,'k')).join(''),'量到的半徑資料');
F.water=()=>svg('0 0 330 190',vase(rm,70,176,7.6,'n')+pg([...side(rm,70,176,7.6,1,20),...side(rm,70,176,7.6,-1,20).reverse()],'#c9d9fb','n',0,'fill-opacity=".8"')+tx([70,12],'裝滿到瓶口',10)+arw([135,90],[185,90],'m',1.6)+tx([160,78],'倒入',10)+rc(215,40,50,136,'n','k',1.6)+rc(216,66,48,109,'#c9d9fb','n',0)+Array.from({length:12},(_,i)=>ln([215,166-i*10],[227,166-i*10],'k',.8)).join('')+tx([240,26],'量筒',10)+tx([300,66],'讀刻度',10),'把花瓶裝滿的水倒進量筒');
/* 10 卡瓦列里 */
const off=(i,s)=>Math.sin(i*.7)*s*4.5;
D.cav=dm('把薄片推歪，體積會變嗎',{v:'0 0 330 180',s:{s:0,k:0},ch:[['k',['圓片','正方形片','橢圓片']]],loop:['s',0,14,3],note:'看每一層只是左右平移，面積和厚度都沒變，所以加起來的體積也不變。',sl:[['s','推歪的程度',0,10,1,v=>Math.round(Math.min(10,v))]],d:s=>{const m=Math.min(10,s.s);const w=[6,5.317,8][s.k]*12;let o='';for(let i=0;i<10;i++)o+=rc(90-w/2+off(i,m),150-(i+1)*13,w,13,'#8fb0f5','b',1);o+=ln([20,150],[170,150],'m')+tx([90,166],'側面看',10)+tx([255,166],'從上面看一片',10);if(s.k==0)o+=cr([255,80],36,'#c9d9fb','b',1.4);else if(s.k==1)o+=rc(255-31.9,80-31.9,63.8,63.8,'#c9d9fb','b',1.4);else o+=`<ellipse cx="255" cy="80" rx="48" ry="27" fill="#c9d9fb" stroke="#2352c8" stroke-width="1.4"/>`;return o},i:s=>[['一片的面積',['π×3²≈28.3','5.32²≈28.3','π×4×2.25≈28.3'][s.k]],['10 片，每片厚 1','約 283 立方公分']],});
F.cav=dfig(D.cav,{s:7});
/* 11 水位 */
const TB=(()=>{const a=[0];for(let i=1;i<=400;i++){a.push(a[i-1]+PI*rm((i-.5)/20)**2*.05)}return a})(),RC=Math.sqrt(VM/20/PI);
const hOf=(k,V)=>{if(k)return Math.min(20,V/(PI*RC*RC));if(V>=TB[400])return 20;let i=1;while(TB[i]<V)i++;return (i-1+(V-TB[i-1])/(TB[i]-TB[i-1]))/20};
D.fill=dm('每秒倒 50 毫升，水位怎麼升',{v:'0 0 330 180',s:{t:12,k:0},ch:[['k',['花瓶','圓柱（容量相同）']]],sl:[['t','倒水時間',0,27,1,v=>fx(v,0)+' 秒']],play:['t',0,27,4],d:s=>{const f=s.k?()=>RC:rm,h=hOf(s.k,50*s.t),k=7.4,cx=58,by=166;let o=vase(f,cx,by,k,'n');if(h>0)o+=pg([...side(f,cx,by,k,1,h,60),...side(f,cx,by,k,-1,h,60).reverse()],'#8fb0f5','n',0,'fill-opacity=".7"');o+=vase(f,cx,by,k,'n');return o+`<g transform="translate(112,6)">`+plt({x:[0,28],y:[0,22],w:214,h:170,xt:[5,10,15,20,25],yt:[5,10,15,20],xl:'t（秒）',yl:'h'},(P,fn)=>fn(t=>hOf(s.k,50*t),'b',0,Math.max(.01,s.t))+cr(P(s.t,h),4,'r'))+'</g>'},note:'看右邊曲線的斜度：瓶子細的地方，水面面積小，同樣 50 毫升就堆得高，曲線比較陡。',i:s=>{const h=hOf(s.k,50*s.t),r=s.k?RC:rm(h);return[['水位',fx(h,1)+' 公分'],['水面半徑',fx(r,1)+' 公分'],['水位上升速率',h>=20?'已滿':fx(50/(PI*r*r),1)+' 公分／秒']]}});
F.fill=dfig(D.fill,{t:14});
/* 講義圖 */
H.vase=()=>{const k=12,cx=170,by=256;let o=vase(rm,cx,by,k,'#ffffff');for(let h=0;h<=20;h+=2)o+=ln([cx-80,by-h*k],[cx+80,by-h*k],'m',.8,DS)+tx([cx-86,by-h*k],String(h),9,'k','end','n');return svg('60 0 220 268',o,'花瓶每兩公分一條量測線')};
H.grid=()=>plot({x:[0,20],y:[0,7],w:320,h:200,xt:[2,4,6,8,10,12,14,16,18,20],yt:[1,2,3,4,5,6,7],xl:'h',yl:'r'},()=>'','描點用的方格');
H.outline=()=>svg('90 8 150 186',vase(rm,165,186,8.4,'#ffffff')+Array.from({length:6},(_,i)=>ln([103,186-i*4*8.4],[227,186-i*4*8.4],'m',.8,DS)+tx([97,186-i*4*8.4],String(4*i),9,'k','middle','n')).join(''),'花瓶分成五段');
H.disc=F.disc;H.frus=F.frus1;H.cone=F.cone;H.water=F.water;H.cav=F.cav;
H.data=()=>plot({x:[0,20],y:[0,7],w:320,h:180,xt:[2,4,6,8,10,12,14,16,18,20],yt:[1,2,3,4,5,6],xl:'h',yl:'r'},(P,fn)=>R0.map((r,i)=>cr(P(HS[i],r),3,'k')).join(''),'量到的半徑資料');

/* 上課用：一片真正的花瓶（上下半徑不同） */
F.disc0=()=>{const k=8,cx=90,by=184,a=rm(8),b=rm(10),X=250,A=a*10,B=b*10;return svg('0 0 330 200',vase(rm,cx,by,k)+pg([[cx-a*k,by-8*k],[cx+a*k,by-8*k],[cx+b*k,by-10*k],[cx-b*k,by-10*k]],'#8fb0f5','b',1.4)+arw([cx+a*k+8,by-9*k],[175,by-9*k],'m')+`<ellipse cx="${X}" cy="112" rx="${X6(A)}" ry="12" fill="#dfe8fb" stroke="#2352c8"/>`+pg([[X-A,112],[X+A,112],[X+B,72],[X-B,72]],'#dfe8fb','n',0)+ln([X-A,112],[X-B,72],'b')+ln([X+A,112],[X+B,72],'b')+`<ellipse cx="${X}" cy="72" rx="${X6(B)}" ry="11" fill="#c9d9fb" stroke="#2352c8"/>`+ln([X,72],[X+B,72],'r',1.6)+ln([X,112],[X+A,112],'r',1.6)+tx([X,52],'上緣半徑',10,'r')+tx([X,140],'下緣半徑',10,'r'),'花瓶切下的一片，上下半徑不同')};
/* 換數字練習 */
D.prIn=pr('練習：周長換內半徑',()=>{const C=rint(180,400)/10,t=pick([.1,.2,.3,.4,.5]),a=C/(2*PI)-t;
 return{q:`外圓周 $${C}$ 公分，瓶壁厚 $${t}$ 公分。內半徑約幾公分？\n四捨五入到小數第一位。`,a,tol:.06,as:fx(a,1),u:'公分',s:`外半徑 $=${C}\\div2\\pi\\approx${fx(C/(2*PI),1)}$。\n減掉 $${t}$（用沒有先四捨五入的值算），得約 $${fx(a,1)}$ 公分。`}});
D.prSum=pr('練習：下和與上和',()=>{const d=pick([1,2,3,4]),r=[rint(1,3)];for(let i=0;i<3;i++)r.push(r[i]+rint(1,2));const up=rint(0,1),u=r.slice(up,3+up),sq=u.map(x=>x*x),a=d*sumA(sq);
 return{q:`半徑一直遞增，每隔 $${d}$ 公分量一次，依序是 $${r.join(',\\ ')}$（公分）。\n${up?'上和':'下和'}是幾 $\\pi$？`,a,u:'π',s:`${up?'每片用上端':'每片用下端'}的半徑：$${u.join(',\\ ')}$。\n$\\pi\\times${d}\\times(${sq.join('+')})=${a}\\pi$。`}});
/* 先猜、一步步、配對、排順序 */
const cn=k=>{const n=6,X=40,Y=90,L=200,H=60;let g=ln([X-10,Y],[X+L+40,Y],'m',1,DS);
 if(k>=1&&k<5)for(let i=1;i<=n;i++){const h=H*i/n;g+=rc(X+L*(i-1)/n,Y-h,L/n,2*h,'#c9d9fb','b',1)}
 g+=pg([[X,Y],[X+L,Y-H],[X+L,Y+H]],k>=5?'#c9d9fb':'n','r',1.6)+tx([X+L+14,Y-H/2],'r',11)+ln([X,166],[X+L,166],'m')+tx([X+L/2,175],'h',11);
 if(k>=2&&k<5)g+=tx([X+L*3.5/n,14],'第 k 片半徑 rk／n，厚 h／n',10)+ln([X+L*3.5/n,22],[X+L*3.5/n,Y-H*4/n],'o',1.2);
 if(k>=5)g+=tx([X+L/2,16],'體積 = πr²h ÷ 3',13,'r');return g};
D.stCone=st('用黎曼和求圓錐',{v:'0 0 330 180',s:[{t:'圓錐底半徑 $r$、高 $h$，軸放在 $x$ 軸上。',d:()=>cn(0)},{t:'把高切成 $n$ 等分，每一片用右端半徑當圓柱。',d:()=>cn(1)},{t:'第 $k$ 片半徑是 $\\dfrac{rk}{n}$，厚 $\\dfrac{h}{n}$。',d:()=>cn(2)},{t:'相加得 $\\dfrac{\\pi r^2h}{n^3}(1^2+2^2+\\dots+n^2)$。',d:()=>cn(3)},{t:'代入平方和公式，得 $\\pi r^2h\\cdot\\dfrac{(n+1)(2n+1)}{6n^2}$。',d:()=>cn(4)},{t:'$n\\to\\infty$ 時分式趨近 $\\dfrac13$，故 $V=\\dfrac13\\pi r^2h$。',d:()=>cn(5)}]});
/* ===== 會動的圖 ===== */
const C01=v=>Math.max(0,Math.min(1,v));
D.askVase=ask('花瓶和圓柱，誰裝得多',{q:'兩個容器都高 $20$ 公分，圓柱半徑 $4.5$ 公分。哪一個裝得多？',o:['圓柱多','花瓶多','完全一樣'],a:1,ms:3000,v:'0 0 330 200',
 d:(t,k)=>{const n=Math.round(t*10),K=7.6,by=172;let o='';[[rm,80,'花瓶'],[()=>4.5,250,'圓柱']].forEach(([f,cx,nm])=>{const c=cuts(f,10,1).slice(0,n);o+=vase(f,cx,by,K,'n')+slabs(c,cx,by,K)+vase(f,cx,by,K,'n')+tx([cx,11],nm,11)+tx([cx,189],n?num(n==10?vint(f):vsum(c))+' 毫升':'？ 毫升',11,n==10?'r':'k')});return o+(n?tx([165,100],'疊了 '+n+' 片',10,'m'):'')},
 r:'花瓶約 $1328$ 毫升，圓柱約 $1272$ 毫升（示例數據）。胖的部分多裝的，比細的部分少裝的多一點。'});
D.wrap=dm('圓滾一圈，紙條有多長',{v:'0 0 330 160',s:{t:0,r:5},loop:['t',0,1.5,.25],sl:[['r','外半徑',3,6,1,v=>v+' 公分']],
 d:s=>{const u=C01(s.t),R=s.r*5,C=2*PI*R,x0=20+R+(286-2*R-C)/2,x=x0+C*u,y=88,a=u*2*PI;let o=ln([8,y],[322,y],'m',1)+cr([x,y-R],R,'#c9d9fb','b',1.6);
  const rest=Array.from({length:61},(_,i)=>{const q=a+(2*PI-a)*i/60;return[x-R*Math.sin(q-a),y-R+R*Math.cos(q-a)]});
  if(u<1)o+=pt(rest,'o',4);if(u>0)o+=ln([x0,y],[x,y],'o',4);o+=ln([x,y-R],[x,y],'r',1.8)+tx([x+9,y-R/2],'r',11,'r');
  for(let i=0;i<4;i++){const a1=x0+2*R*i,a2=Math.min(x0+C,a1+2*R);o+=ln([a1+1,y+18],[a2-1,y+18],i<3?'b':'r',5)+(i<3?tx([(a1+a2)/2,y+32],'直徑',9,'b'):'')}
  return o+tx([x0+C,y+47],'多一小段',9,'r','end')+tx([165,152],'紙條攤平的長度，是直徑的三倍多一點',10)},
 i:s=>[['外半徑',s.r+' 公分'],['紙條長 2πr',fx(2*PI*s.r,1)+' 公分'],['長 ÷ 直徑',s.t>=1?'3.14':'量量看']],note:'看圓滾一圈留下的紙條：長度是 2πr。所以量到紙條長 C，除以 2π 就是外半徑。'});
D.askWall=ask('忘了扣瓶壁會差多少',{q:'瓶壁厚 $2$ 毫米。直接用外面量的半徑算，體積大約比裝水量多多少？',o:['9% 左右','1% 左右','3% 左右'],a:0,ms:2600,v:'0 0 330 180',
 d:(t,k)=>{const cx=68,cy=74,r=44,u=C01(t*1.6),w=C01(t*1.6-.6);let o=cr([cx,cy],r+6,'#f7dfc6','o',1.4)+cr([cx,cy],r,'#c9d9fb','b',1.4)+ln([cx,cy],[cx+r,cy],'b',1.6)+tx([cx+r/2,cy-9],'內半徑',9,'b')+tx([cx,138],'橘色是瓶壁（畫厚了）',9,'o');
  o+=tx([146,44],'裝水量',10,'k','start')+rc(146,54,150,20,'#c9d9fb','b',1.2)+tx([221,64],'100%',10)+tx([146,94],'用外半徑算',10,'k','start')+rc(146,104,150,20,'#c9d9fb','b',1.2);
  if(t>0)o+=rc(296,104,13.5*u,20,'#f7dfc6','o',1.2)+ln([296,48],[296,130],'r',1,DS);if(w>0)o+=tx([310,140],'多約 '+Math.round(9*w)+'%',11,'r','end');else o+=tx([310,140],'多多少？',11,'m','end');return o},
 r:'半徑大約多 $4$ 到 $5\\%$，面積是半徑平方，所以多約 $9\\%$。'});
const SL=cuts(rm,10,1);
D.disc1=dm('一片一片切下來加總',{v:'0 0 330 200',s:{t:0},loop:['t',0,11.5,1.2],
 d:s=>{const i=Math.min(9,Math.floor(s.t)),f=s.t>=10?1:s.t-i,m=C01(f*2),[a,d,r]=SL[i],K=8,by=180,cx=70,X=cx+(245-cx)*m,Y=by-(a+d)*K+(70-(by-(a+d)*K))*m,w=r*K*(1+.1*m),h=d*K*(1+m);
  let o=vase(rm,cx,by,K)+slabs(SL.slice(0,i),cx,by,K,'#d3ecd9')+rc(cx-r*K,by-(a+d)*K,2*r*K,d*K,'n','r',1.4,DS);
  o+=rc(X-w,Y,2*w,h,'#8fb0f5','n',0)+`<ellipse cx="${X6(X)}" cy="${X6(Y+h)}" rx="${X6(w)}" ry="${X6(9*m)}" fill="#8fb0f5" stroke="#2352c8"/>`+ln([X-w,Y],[X-w,Y+h],'b')+ln([X+w,Y],[X+w,Y+h],'b')+`<ellipse cx="${X6(X)}" cy="${X6(Y)}" rx="${X6(w)}" ry="${X6(9*m)}" fill="#c9d9fb" stroke="#2352c8"/>`;
  if(m>=1)o+=ln([X,Y],[X+w,Y],'r',1.8)+tx([245,44],'半徑 r ＝ '+fx(r,1),11,'r')+tx([245,h+Y+26],'厚 Δh ＝ 2',11)+tx([245,h+Y+46],'π r² Δh ≈ '+Math.round(PI*r*r*d),11,'b');
  return o+tx([70,192],'綠色：已經算過',9,'g')},
 i:s=>{const i=Math.min(9,Math.floor(s.t)),done=s.t>=10?10:i+(s.t-i>=.5?1:0);return[['第幾片',(i+1)+'／10'],['已加總',num(vsum(SL.slice(0,done)))+' 毫升']]},note:'看每一片怎麼變成圓柱：體積是 πr²Δh，十片加起來就是整個花瓶。半徑取中間高度，算體積不先四捨五入（示例數據）。'});
const PA=[12,16,20].map(h=>PI*rm(h)**2),qA=x=>PA[0]*(x-16)*(x-20)/32-PA[1]*(x-12)*(x-20)/16+PA[2]*(x-12)*(x-16)/32,lA=x=>x<=16?PA[0]+(PA[1]-PA[0])*(x-12)/4:PA[1]+(PA[2]-PA[1])*(x-16)/4;
const ST=(PA[0]+2*PA[1]+PA[2])*2,SS=4/3*(PA[0]+4*PA[1]+PA[2]),SV=vint(rm,12,20);
D.simp=dm('直線彎成拋物線',{v:'0 0 330 190',s:{t:0},play:['t',0,1,.3],
 d:s=>plt({x:[10,22],y:[0,70],w:330,h:190,L:36,xt:[12,16,20],yt:[20,40,60],xl:'h',yl:'A(h)'},(P,fn)=>{const u=C01(s.t),g=x=>lA(x)+(qA(x)-lA(x))*u,N=Array.from({length:41},(_,i)=>12+i/5);return pg([P(12,0),...N.map(x=>P(x,g(x))),P(20,0)],'#dfe8fb','n',0)+pt([[12,PA[0]],[16,PA[1]],[20,PA[2]]].map(p=>P(...p)),'o',1.4,DS)+pt(N.map(x=>P(x,g(x))),'b',2)+fn(h=>PI*rm(h)**2,'g',12,20,1.2)+[0,1,2].map(i=>cr(P(12+4*i,PA[i]),3.6,'r')).join('')+tx(P(16,66),'綠：平滑外形　藍：用來估的線',9)}),
 i:s=>[['藍線下的面積',Math.round(ST+(SS-ST)*C01(s.t))+' 毫升'],['平滑外形',Math.round(SV)+' 毫升']],note:'按播放：直線彎成拋物線，貼近綠色外形，面積誤差跟著變小。只看高度 12 到 20 公分。'});
F.ring2=()=>{const cx=70,cy=68,r=44,e=9;return svg('0 0 330 140',cr([cx,cy],r+e,'#f7dfc6','o',1.2)+cr([cx,cy],r,'#c9d9fb','b',1.2)+ln([cx,cy],[cx+r,cy],'b',1.4)+tx([cx+r/2,cy-9],'r',11,'b')+tx([cx+r+e+9,cy],'er',10,'o')+arw([140,cy],[164,cy],'m')+rc(174,58,146,18,'#f7dfc6','o',1.2)+tx([247,46],'長約 2πr',11)+tx([247,90],'寬 er',11,'o')+tx([247,116],'面積約 2πr × er',11),'圓多出的一圈拉直成長條')};
/* 一直變胖的花盆：圓環往下掉，拼成一層 */
const ringFall=(cx,n,u)=>{const H=120,by=150,d=H/n,rr=i=>18+44*i/n;let o='';for(let i=0;i<n;i++){const a=rr(i),b=rr(i+1),y=by-(i+1)*d,Y=y+(by-d-y)*u;o+=rc(cx-a,y,2*a,d,'#c9d9fb','b',.8);if(u>0&&i)o+=rc(cx-b,y,b-a,d,'n','o',.6,DS)+rc(cx+a,y,b-a,d,'n','o',.6,DS);o+=rc(cx-b,Y,b-a,d,i%2?'#f2b36b':'#f7dfc6','o',.8)+rc(cx+a,Y,b-a,d,i%2?'#f2b36b':'#f7dfc6','o',.8)}return o};
D.askHalf=ask('片數加倍，橘色部分剩多少',{q:'藍色是下和，橘色是上和多出來的部分。片數變 $2$ 倍，$U-L$ 變成原來的幾分之幾？',o:['四分之一','一半','不一定'],a:1,ms:3200,v:'0 0 330 180',
 d:(t,k)=>{const u=C01(t*1.3),e=u*u*(3-2*u);return ringFall(84,4,e)+ringFall(246,8,e)+tx([84,14],'4 片',11)+tx([246,14],'8 片',11)+(u>=1?tx([84,166],'橘色一層，厚 Δh',10,'o')+tx([246,166],'厚度只剩一半',10,'o'):tx([165,168],'橘色全部落到底層會怎樣？',10,'m'))},
 r:'圓環落到底層，剛好拼成一個大圓環。它的厚度就是一片的厚度，片數加倍、厚度減半，$U-L$ 也減半。'});
const RN=[5,10,20,40,80,160],RV=RN.map(n=>[0,2].map(m=>vsum(cuts(rm,n,m))));
D.riemAsk=ask('下和與上和往哪裡走',{q:'片數一直加倍：$5,10,20,40,80,160$。下和與上和會怎樣？',o:['兩個都一直變大','夾到同一個數','永遠差一樣多'],a:1,ms:4200,v:'0 0 330 180',
 d:(t,k)=>{const j=Math.min(5,Math.floor(t*6)),n=t?RN[j]:5,K=7.4,cx=56,by=166;let o=slabs(cuts(rm,n,1),cx,by,K)+vase(rm,cx,by,K,'n')+tx([cx,11],n+' 片',11);
  return o+`<g transform="translate(108,4)">`+plt({x:[0,7],y:[600,2000],w:220,h:172,L:36,ay:600,yt:[800,1200,1600],xl:'片',yl:'毫升'},(P,fn)=>{let q='';for(let i=0;i<=j;i++){q+=tx([P(i+1,600)[0],P(i+1,600)[1]+9],String(RN[i]),8,'m');if(t){q+=cr(P(i+1,RV[i][0]),3,'b')+cr(P(i+1,RV[i][1]),3,'o')+ln(P(i+1,RV[i][0]),P(i+1,RV[i][1]),'m',.8,DS)}}if(t>=1)q+=fn(()=>VM,'g',0,7,1.2,DS)+tx(P(5,1700),'橘：上和',9,'o')+tx(P(5,900),'藍：下和',9,'b')+tx(P(2.2,1880),'虛線約 '+num(VM),10,'g');else if(!t)q+=tx(P(3.5,1400),'？',20,'m');return q})+'</g>'},
 r:'下和往上、上和往下，兩邊夾到約 $1328$ 毫升。這個被夾住的數就是積分值。'});
const PV=[500,500,320];
D.pour=dm('量筒太小，分次倒',{v:'0 0 330 190',s:{t:0},play:['t',0,3,.45],
 d:s=>{const j=Math.min(2,Math.floor(s.t)),f=s.t>=3?1:s.t-j,u=C01(f*1.25),now=PV[j]*u,out=sumA(PV.slice(0,j))+now,h=hOf(0,Math.max(0,1320-out)),K=7.2,cx=62,by=170;
  let o=vase(rm,cx,by,K,'n');if(h>.1)o+=pg([...side(rm,cx,by,K,1,h,50),...side(rm,cx,by,K,-1,h,50).reverse()],'#8fb0f5','n',0,'fill-opacity=".7"');o+=vase(rm,cx,by,K,'n')+tx([cx,12],'花瓶',10);
  const H=130*now/500;o+=rc(170,170-H,44,H,'#8fb0f5','n',0)+rc(170,30,44,140,'n','k',1.4)+Array.from({length:6},(_,i)=>ln([170,170-i*26],[182,170-i*26],'k',.8)+tx([165,170-i*26],String(i*100),8,'m','end')).join('')+tx([192,18],'500 毫升量筒',10);
  if(u>0&&u<1)o+=arw([108,70],[166,70],'b',2);
  o+=tx([276,44],'紀錄',11);PV.forEach((v,i)=>{const done=i<j||(i==j&&u>=1);o+=tx([276,66+i*22],'第'+'一二三'[i]+'次 '+(done?v:'……'),11,done?'k':'m')});if(s.t>=3-1e-6||(j==2&&u>=1))o+=ln([238,124],[314,124],'k',1)+tx([276,142],'合計 1,320',11,'r');return o},
 note:'看花瓶水面下降、量筒上升：一次裝不下，就分次倒，每次記下來再相加（示例數據）。'});
D.frusWhy=dm('圓台＝大圓錐減小圓錐',{v:'0 0 330 180',s:{t:0},loop:['t',0,3.6,.55],
 d:s=>{const cx=110,yb=160,yt=100,r=36,R=66,ya=yt-(yb-yt)*r/(R-r),a=C01(s.t),b=C01(s.t-1.4),dx=130*b;
  const cone=(x,y0,y1,w,f,c)=>pg([[x-w,y1],[x+w,y1],[x,y0]],f,c,1.4)+`<ellipse cx="${X6(x)}" cy="${y1}" rx="${w}" ry="7" fill="none" stroke="${cl(c)}"/>`;
  let o=pg([[cx-R,yb],[cx+R,yb],[cx+r,yt],[cx-r,yt]],'#c9d9fb','b',1.6)+`<ellipse cx="${cx}" cy="${yb}" rx="${R}" ry="9" fill="none" stroke="#2352c8"/>`+`<ellipse cx="${cx}" cy="${yt}" rx="${r}" ry="6" fill="#dfe8fb" stroke="#2352c8"/>`+tx([cx,135],'圓台',11,'b');
  if(a>0){const top=yt+(ya-yt)*a,w=r*(1-a);o+=ln([cx-r,yt],[cx-w,top],'o',1.6,DS)+ln([cx+r,yt],[cx+w,top],'o',1.6,DS)}
  if(a>=1)o+=cone(cx+dx,ya,yt,r,'#f7dfc6','o')+(b>=1?tx([cx+dx,yt+22],'小圓錐（拿掉）',11,'o'):tx([cx+dx+52,ya+30],'補上的小圓錐',10,'o','start'));
  return o+tx([322,166],s.t>=2.4?'圓台 ＝ 大圓錐 − 小圓錐':s.t>=1?'延長側邊，補成大圓錐':'圓台的側邊延長會交在一點',11,'k','end')},
 note:'看虛線：側邊延長後交在一點。圓錐體積會算，大的減小的就是圓台，式子裡的三項由此約分而來。'});

/* 照片疊圖（座標是照片像素） */
const VY=[180,230,300,360,420,470,520,580,640,700,750,800,850,900,950,1000,1040,1075],VW=[153,162,176,188,202,224,276,336,372,374,358,335,308,272,225,165,172,155];
const vR=y=>{let i=0;while(i<VY.length-2&&y>VY[i+1])i++;return VW[i]+(VW[i+1]-VW[i])*(y-VY[i])/(VY[i+1]-VY[i])};
const elp=(cx,cy,rx,ry,c,w,f='none',op=1)=>`<ellipse cx="${X6(cx)}" cy="${X6(cy)}" rx="${X6(rx)}" ry="${X6(ry)}" fill="${f}" fill-opacity="${op}" stroke="${cl(c)}" stroke-width="${w}"/>`;
D.phVase=pho('ph-7-6-vase','把瓶子看成一片片圓柱',{o:(t,s)=>{if(t<=0)return'';const cx=448,u=Math.min(1,t*2),L=Array.from({length:61},(_,i)=>{const y=180+895*i/60;return[cx-vR(y),y]}),R=L.map(([x,y])=>[2*cx-x,y]);
  let h=hl([[cx,40],[cx,1120]],'b',5)+hl(hp(L,u),'r',8)+hl(hp(R,u),'r',8);
  if(t>.5){const n=Math.ceil((t-.5)*2*4);[900,700,500,330].slice(0,n).forEach(y=>{const a=vR(y-22),b=vR(y+22),r=vR(y);h+=pg([[cx-r,y-22],[cx+r,y-22],[cx+r,y+22],[cx-r,y+22]],'#8fb0f5','n',0,'fill-opacity=".55"')+elp(cx,y+22,r,r*.09,'b',5)+elp(cx,y-22,r,r*.09,'b',5,'#c9d9fb',.7)});if(n>=2)h+=hl([[cx,700],[cx+vR(700),700]],'o',7)+ht([cx+vR(700)/2,665],'半徑 r',46,'o')}return h},i:s=>s.t<.98?[['瓶身','按「疊上數學」']]:[['薄片','每片近似一個圓柱']],note:'看紅色輪廓和藍色薄片：每一片的半徑就是那個高度的輪廓到中軸的距離。瓶耳不算在內。照片有透視，只是大約。'});
const PT=[[219,177,66],[262,166,52],[300,150,40],[362,146,30]];
D.phPot=pho('ph-7-6-pottery','轉一圈，每個高度都是圓',{o:(t,s)=>{if(t<=0)return'';const cx=350;let h=hl([[cx,70],[cx,450]],'b',6);const L=[[173,219],[182,255],[198,295],[203,330],[205,362]];if(t>.1)h+=hl(hp(L,(t-.1)*3),'r',8);
  const a=Math.max(0,Math.min(1,(t-.4)/.6))*2*Math.PI;if(a>0){PT.forEach(([y,r,ry],i)=>{const q=Array.from({length:61},(_,k)=>{const th=Math.PI+a*k/60;return[cx+r*Math.cos(th),y+ry*Math.sin(th)]});h+=hl(q,i%2?'o':'b',5)});const th=Math.PI+a;h+=hl([[cx,262],[cx+166*Math.cos(th),262+52*Math.sin(th)]],'r',6)}return h+ht([cx+70,100],'旋轉軸',40,'b')},i:s=>s.t<.98?[['碗壁','按「疊上數學」']]:[['每個高度','是一個圓']],note:'看紅色曲線繞藍色軸轉一圈：掃出碗的外形，每個高度留下一個圓（照片裡看成橢圓）。'});

});
