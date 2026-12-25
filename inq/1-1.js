U('1-1',(D,F,H)=>{
const S={L:15,lit:{}},OP=.2,save=()=>{},toast=()=>{},FIG=F;
const V={A:[0,0,0],B:[1,0,0],C:[1,1,0],D:[0,1,0],E:[0,0,1],F:[1,0,1],G:[1,1,1],H:[0,1,1]};
const ED=['AB','BC','DC','AD','EF','FG','HG','EH','AE','BF','CG','DH'].map(n=>({n,a:V[n[0]],b:V[n[1]]}));
const FC=[{n:'左',v:'ADHE',o:[-1,0,0]},{n:'右',v:'BCGF',o:[1,0,0]},{n:'前',v:'ABFE',o:[0,-1,0]},{n:'後',v:'DCGH',o:[0,1,0]},{n:'底',v:'ABCD',o:[0,0,-1]},{n:'頂',v:'EFGH',o:[0,0,1]}];
FC.forEach(f=>f.p=[...f.v].map(c=>V[c]));
const PC=['#1f5fbf','#d13c3c','#1f8f55'];
const onF=(p,f)=>{const i=f>>1,s=f&1;return Math.abs(p[i]-s)<1e-6};
const facesAt=p=>[0,1,2,3,4,5].filter(f=>onF(p,f));
const planeOf=(a,b,c)=>{const m=crs(sub(b,a),sub(c,a));if(len(m)<1e-7)return null;const n=unit(m);return{n,c:dot(n,a)}};
function section({n,c}){const ps=[];const put=p=>{if(!ps.some(q=>len(sub(p,q))<1e-5))ps.push(p)};
 for(const e of ED){const u=dot(n,e.a)-c,w=dot(n,e.b)-c;if(Math.abs(u)<1e-7)put(e.a);if(Math.abs(w)<1e-7)put(e.b);if(u*w<0&&Math.abs(u)>=1e-7&&Math.abs(w)>=1e-7)put(mix(e.a,e.b,u/(u-w)))}
 if(ps.length<3)return[];const m=mul(ps.reduce((a,b)=>add(a,b)),1/ps.length),x=unit(sub(ps[0],m)),y=crs(n,x);
 return ps.map(p=>[Math.atan2(dot(sub(p,m),y),dot(sub(p,m),x)),p]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])}
const cyc=(p,i)=>p[(i+p.length)%p.length];
const sides=p=>p.map((a,i)=>len(sub(cyc(p,i+1),a)));
const angs=p=>p.map((a,i)=>{const u=sub(cyc(p,i-1),a),w=sub(cyc(p,i+1),a);return Math.acos(Math.max(-1,Math.min(1,dot(u,w)/len(u)/len(w))))*180/Math.PI});
const area=p=>{let s=[0,0,0];p.forEach((a,i)=>s=add(s,crs(a,cyc(p,i+1))));return len(s)/2},peri=p=>sides(p).reduce((a,b)=>a+b,0);
const edgeFace=(a,b)=>facesAt(a).find(f=>onF(b,f));
function kind(p,tol=.006){const n=p.length;if(n<3)return'';const s=sides(p),g=angs(p),eq=(a,b)=>Math.abs(a-b)<tol*Math.max(a,b,.05),ang=(a,b)=>Math.abs(a-b)<tol*100;
 const par=(i,j)=>{const u=unit(sub(cyc(p,i+1),p[i])),w=unit(sub(cyc(p,j+1),p[j]));return len(crs(u,w))<tol*1.5};
 if(n==3){const k=[eq(s[0],s[1]),eq(s[1],s[2]),eq(s[0],s[2])].filter(Boolean).length;return k==3?'eq':k?'iso':'sca'}
 if(n==4){const a=par(0,2),b=par(1,3);if(a&&b){const r=ang(g[0],90),q=eq(s[0],s[1]);return r&&q?'sq':r?'rect':q?'rho':'para'}if(a||b)return(a?eq(s[1],s[3]):eq(s[0],s[2]))?'itr':'tra';return'quad'}
 if(n==5)return'pen';if(n==6)return s.every(x=>eq(x,s[0]))&&g.every(x=>ang(x,120))?'hexr':'hex';return''}
/* 圖鑑：每種切口的示範平面（稜長為 1） */
const T=[['eq','正三角形',3,[.25,0,1],[1,.75,1],[1,0,.25]],['iso','等腰三角形',3,[.5,0,1],[1,.5,1],[1,0,.05]],['sca','不等邊三角形',3,[.6,0,1],[1,.65,1],[1,0,.05]],
['sq','正方形',4,[0,0,.5],[1,0,.5],[0,1,.5]],['rect','長方形',4,[0,0,.2],[1,0,.2],[0,1,.85]],['rho','菱形',4,[0,0,0],[1,0,.5],[0,1,.5]],['para','平行四邊形',4,[0,0,.1],[1,0,.35],[0,1,.6]],['itr','等腰梯形',4,[.5,0,1],[1,.5,1],[0,0,0]],['tra','梯形',4,[.65,0,1],[1,.5,1],[.37,0,0]],
['pen','五邊形',5,[.5,0,1],[0,.5,1],[1,1,.4]],['hexr','正六邊形',6,[.5,0,0],[0,0,.5],[1,1,.5]],['hex','六邊形（非正）',6,[.3,0,0],[0,0,.3],[1,.7,0]]].map(([id,n,k,a,b,c])=>({id,n,k,pl:planeOf(a,b,c)}));
const TN=Object.fromEntries(T.map(t=>[t.id,t.n]));TN.quad='四邊形';
const cm=x=>(x*S.L).toFixed(1).replace(/\.0$/,''),cm2=x=>(x*S.L*S.L).toFixed(1);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let live=0;
function tween(ms,f,done){const me=live;if(calm){f(1);done&&done();return}const t0=performance.now();const g=t=>{if(me!==live)return;const k=Math.min(1,Math.max(0,(t-t0)/ms));f(k*k*(3-2*k));k<1?requestAnimationFrame(g):done&&done()};requestAnimationFrame(g)}
/* ===== 3D 畫面（平行投影） ===== */
const R1=x=>x.toFixed(2);
class Scene{constructor(svg,o={}){Object.assign(this,{yaw:-62,pit:20,k:72,cx:0,cy:0},o);this.el=svg;svg.setAttribute('viewBox',o.vb||'-80 -66 160 132');this.basis();let d=null;
 if(o.still)return;
 svg.onpointerdown=e=>{const q=this.at(e);d={x:e.clientX,y:e.clientY,m:0,g:o.grab&&o.grab(q)};svg.setPointerCapture(e.pointerId)};
 svg.onpointermove=e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;d.m+=Math.abs(dx)+Math.abs(dy);d.x=e.clientX;d.y=e.clientY;if(d.g)d.g(this.at(e));else if(d.m>5){this.yaw-=dx*.4;this.pit=Math.max(-89,Math.min(89,this.pit+dy*.4));this.draw()}};
 svg.onpointerup=e=>{if(d&&!d.g&&d.m<=5&&o.tap)o.tap(this.at(e));d=null};svg.onpointercancel=()=>d=null}
 at(e){const m=this.el.getScreenCTM().inverse();return[m.a*e.clientX+m.e,m.d*e.clientY+m.f]}
 basis(){const y=this.yaw*Math.PI/180,p=this.pit*Math.PI/180,c=Math.cos,s=Math.sin;this.d=[c(p)*c(y),c(p)*s(y),s(p)];this.r=[-s(y),c(y),0];this.u=[-s(p)*c(y),-s(p)*s(y),c(p)]}
 P(p){const q=[p[0]-.5,p[1]-.5,p[2]-.5];return[dot(this.r,q)*this.k+this.cx,-dot(this.u,q)*this.k+this.cy]}
 draw(){this.basis();this.el.innerHTML=this.paint(this)}
 front(f){return dot(FC[f].o,this.d)>1e-6}
 poly(ps,a){return`<polygon points="${ps.map(p=>this.P(p).map(R1).join()).join(' ')}" ${a}/>`}
 line(a,b,c,w=1,x=''){const p=this.P(a),q=this.P(b);return`<line x1="${R1(p[0])}" y1="${R1(p[1])}" x2="${R1(q[0])}" y2="${R1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`}
 dotp(p,c,r=2){const q=this.P(p);return`<circle cx="${R1(q[0])}" cy="${R1(q[1])}" r="${r}" fill="${c}" stroke="#fff" stroke-width=".7"/>`}
 lab(p,t,c='#17222e',s=7,off=6){const q=this.P(p),l=Math.hypot(q[0]-this.cx,q[1]-this.cy)||1;return`<text x="${R1(q[0]+(q[0]-this.cx)/l*off)}" y="${R1(q[1]+(q[1]-this.cy)/l*off+s*.36)}" font-size="${s}" font-weight="700" text-anchor="middle" fill="${c}" stroke="#fcfdff" stroke-width="1.6" paint-order="stroke">${t}</text>`}
 hid(e){return!facesAt(mix(e.a,e.b,.5)).some(f=>this.front(f))}
 back(o={}){let s='';FC.forEach((f,i)=>{if(!this.front(i))s+=this.poly(f.p,`fill="${o.hi?.[i]||'#dbe6f1'}" fill-opacity="${o.hi?.[i]?.length?.28:.35}"`)});ED.forEach(e=>{if(this.hid(e))s+=o.rod?this.line(e.a,e.b,'#9aa8b5',2.2):this.line(e.a,e.b,'#7e8d9b',.8,'stroke-dasharray="2.6 2.2"')});return s}
 fore(o={}){let s='';FC.forEach((f,i)=>{if(this.front(i)&&!o.rod)s+=this.poly(f.p,`fill="${o.hi?.[i]||'#fff'}" fill-opacity="${o.hi?.[i]?.25:.22}"`)});ED.forEach(e=>{if(!this.hid(e))s+=this.line(e.a,e.b,o.rod?'#3d4c5a':'#22303d',o.rod?2.8:1.3)});if(!o.nolab)for(const n in V)s+=this.lab(V[n],n,'#33424f',6.4);return s}
 sec(ps,o={}){if(ps.length<3)return['',''];let b='',f='';ps.forEach((a,i)=>{const c=cyc(ps,i+1),q=edgeFace(a,c),h=q!=null&&!this.front(q),col=o.pair&&q!=null?PC[q>>1]:o.col||'#2352c8',l=this.line(a,c,col,o.w||1.9,h&&!o.rod?'stroke-dasharray="3.4 2.6"':'');h?b+=l:f+=l});return[this.poly(ps,`fill="${o.fill||'#2352c8'}" fill-opacity="${o.op??OP}"`)+b,f]}
 halves(pl,gap,o={}){const sh=(n)=>{const l=.5+.28*n[2]+.16*dot(n,[.55,-.8,0]);return o.tofu?`hsl(42 55% ${R1(80+l*15)}%)`:`hsl(210 42% ${R1(72+l*20)}%)`};let out=[];const cut=section(pl);
  for(const sg of[-1,1]){const mv=mul(pl.n,sg*gap/2);let s='';FC.forEach((f,i)=>{if(!this.front(i))return;const q=clip(f.p,pl,sg);if(q.length>2)s+=this.poly(q.map(p=>add(p,mv)),`fill="${sh(f.o)}" stroke="#3a4854" stroke-width=".8" stroke-linejoin="round"`)});
   if(cut.length>2&&-sg*dot(pl.n,this.d)>0)s+=this.poly(cut.map(p=>add(p,mv)),'fill="#9db7f2" stroke="#2352c8" stroke-width="1.2" stroke-linejoin="round"');out.push(s)}
  return dot(pl.n,this.d)>0?out[0]+out[1]:out[1]+out[0]}
 edge(q,lim=9){let best=null;ED.forEach((e,i)=>{const a=this.P(e.a),b=this.P(e.b),u=[b[0]-a[0],b[1]-a[1]],l=dot(u,u);if(l<1)return;const t=Math.max(0,Math.min(1,((q[0]-a[0])*u[0]+(q[1]-a[1])*u[1])/l)),d=Math.hypot(a[0]+u[0]*t-q[0],a[1]+u[1]*t-q[1])+(this.hid(e)?1.2:0);if(d<lim&&(!best||d<best.d))best={e:i,t,d}});return best}
 turn(y,p,ms=900){const y0=this.yaw,p0=this.pit;let dy=((y-y0)%360+540)%360-180;tween(ms,k=>{this.yaw=y0+dy*k;this.pit=p0+(p-p0)*k;this.draw()})}}
function clip(ps,{n,c},sg){const out=[];ps.forEach((a,i)=>{const b=cyc(ps,i+1),u=sg*(dot(n,a)-c),w=sg*(dot(n,b)-c);if(u>=-1e-9)out.push(a);if(u*w<-1e-14)out.push(mix(a,b,u/(u-w)))});return out}
/* 切口真實形狀 */
function flat(ps,o={}){if(ps.length<3)return'';const n=planeOf(ps[0],ps[1],ps[2]).n;let x=unit(sub(ps[1],ps[0])),y=crs(n,x);let q=ps.map(p=>[dot(sub(p,ps[0]),x),-dot(sub(p,ps[0]),y)]);
 const mn=[0,1].map(i=>Math.min(...q.map(p=>p[i]))),mx=[0,1].map(i=>Math.max(...q.map(p=>p[i]))),k=Math.min(100,(o.fit?70:62)/Math.max(mx[0]-mn[0],mx[1]-mn[1]));q=q.map(p=>[(p[0]-(mn[0]+mx[0])/2)*k,(p[1]-(mn[1]+mx[1])/2)*k]);
 let s=`<polygon points="${q.map(p=>p.map(R1).join()).join(' ')}" fill="#2352c8" fill-opacity=".18" stroke="#2352c8" stroke-width="1.4" stroke-linejoin="round"/>`;
 if(!o.bare){const S0=sides(ps),A=angs(ps);q.forEach((p,i)=>{const r=cyc(q,i+1),m=[(p[0]+r[0])/2,(p[1]+r[1])/2],l=Math.hypot(...m)||1;const tx=(X,Y,t,c,z)=>`<text x="${R1(X)}" y="${R1(Y+z*.36)}" font-size="${z}" text-anchor="middle" font-weight="700" fill="${c}">${t}</text>`;
  if(S0[i]>.09)s+=tx(m[0]*(1+7/l),m[1]*(1+6/l),cm(S0[i]),'#17222e',5);const pl=Math.hypot(...p)||1;if(S0[i]>.12&&sides(ps)[(i+ps.length-1)%ps.length]>.12)s+=tx(p[0]*(1-9/pl),p[1]*(1-8/pl),Math.round(A[i])+'°','#5a6a79',4.2)})}
 return s}
/* ===== 圖 ===== */
const B0='#2352c8',INK='#15202b';
const still=(o,f)=>{const s=Object.create(Scene.prototype);Object.assign(s,{yaw:-62,pit:20,k:72,cx:0,cy:0},o);s.basis();return`<svg viewBox="${o.vb||'-68 -66 136 132'}" role="img" aria-label="${o.al||'正立方體截面圖'}">${f(s)}</svg>`};
const cube=(pl,o={},x)=>still(o,s=>{const[b,f]=s.sec(section(pl),{pair:o.pair,w:o.w||1.6,op:o.op});return s.back()+b+s.fore({nolab:o.nolab})+f+(x?x(s):'')});
const tp=id=>T.find(t=>t.id==id).pl;
const small=(id,o)=>()=>cube(tp(id),{nolab:1,...o});
const nope=p=>()=>`<svg viewBox="-50 -40 100 80" role="img" aria-label="切不出來的形狀"><polygon points="${p}" fill="#fde9e6" stroke="#b3372b" stroke-width="1.6" stroke-dasharray="4 3"/></svg>`;
const OO=V.F,tri=(w)=>[[1-w[0],0,1],[1,w[1],1],[1,0,1-w[2]]];
const triArt=(s,w)=>{const p=tri(w);return p.map((x,i)=>s.line(OO,x,PC[i],2.2)).join('')+p.map((x,i)=>s.dotp(x,PC[i],2.4)+s.lab(x,'PQR'[i],PC[i],8,8)).join('')+s.dotp(OO,INK,2.4)+s.lab(OO,'O',INK,8,7)};
const hts=[.2,.6,13/15,7/15];
Object.assign(FIG,{
 intro:['',()=>cube(tp('pen'),{al:'正立方體 ABCD-EFGH 與五邊形截面'})],
 four:['',()=>still({},s=>{const p=[V.A,V.B,V.C,V.D].map((v,i)=>[v[0],v[1],hts[i]]),[b,f]=s.sec(p);return s.back()+b+s.fore()+f+p.map((x,i)=>s.line([V.A,V.B,V.C,V.D][i],x,PC[i%2],2.4)).join('')+p.map((x,i)=>s.dotp(x,PC[i%2],2.6)+s.lab(x,'PQRS'[i],PC[i%2],8,-9)).join('')})],
 s3:['(1) 三個面：三角形',small('iso')],s4:['(2) 四個面：四邊形',small('para')],s5:['(3) 五個面：五邊形',small('pen')],s6:['(4) 六個面：六邊形',small('hex')],
 pair:['',()=>cube(tp('hex'),{pair:1,w:2.8,op:.12})],
 tri:['',()=>cube(planeOf(...tri([.6,.75,.5])),{nolab:1,yaw:-52,pit:24},s=>triArt(s,[.6,.75,.5]))],
 n1:['(1) 直角三角形',nope('-34,24 34,24 -34,-24')],n2:['(2) 直角梯形',nope('-34,24 34,24 10,-22 -34,-22')],n3:['(3) 正五邊形',nope('0,-32 34,-7 21,32 -21,32 -34,-7')],n4:['(4) 七邊形',nope('0,-33 27,-20 34,8 15,31 -15,31 -34,8 -27,-20')],
 k1:['(1) $t=\\frac12a$',()=>cube(kD(.5),{nolab:1,yaw:-70,pit:16})],k2:['(2) $t=a$',()=>cube(kD(1),{nolab:1,yaw:-70,pit:16})],k3:['(3) $t=\\frac54a$',()=>cube(kD(1.25),{nolab:1,yaw:-70,pit:16})],k4:['(4) $t=\\frac32a$',()=>cube(kD(1.5),{nolab:1,yaw:-70,pit:16})],
 net:['',()=>`<svg viewBox="-92 -36 184 72" role="img" aria-label="六個面攤平後的直線">${unfold(1.3)}</svg>`],
 rect:['',()=>cube(planeOf(V.A,V.B,V.G))],
 corner:['',()=>still({yaw:-52,pit:24,k:66},s=>s.halves(planeOf(...tri([.6,.75,.5])),.4))]
});
const kD=k=>({n:unit([1,-1,1]),c:(k-1)/Math.sqrt(3)}),kA=k=>Math.sqrt(3)/2*(k<=1?k*k:k<=2?-2*k*k+6*k-3:(3-k)**2),kP=k=>3*Math.SQRT2*Math.min(k,1,3-k);
/* 把六個面依序攤平 */
function unfold(k){k=Math.max(1.001,Math.min(1.999,k));const ps=section(kD(k)),fs=ps.map((p,i)=>edgeFace(p,cyc(ps,i+1)));const pos=[];const place=(f,a,b,a2,b2,away)=>{const u=sub(b,a),c=mul(FC[f].p.reduce((x,y)=>add(x,y)),.25),w=sub(c,mul(add(a,b),.5)),wn=mul(w,2),u2=[b2[0]-a2[0],b2[1]-a2[1]];let p2=[-u2[1],u2[0]];const m=[(a2[0]+b2[0])/2,(a2[1]+b2[1])/2];if(away&&(p2[0]*(away[0]-m[0])+p2[1]*(away[1]-m[1]))>0)p2=[u2[1],-u2[0]];return p=>{const q=sub(p,a),s=dot(q,u),t=dot(q,wn);return[a2[0]+s*u2[0]+t*p2[0],a2[1]+s*u2[1]+t*p2[1]]}};
 const edgeOf=p=>ED.find(e=>{const q=sub(p,e.a),d=sub(e.b,e.a);return len(sub(q,mul(d,dot(q,d))))<1e-6});let e=edgeOf(ps[0]),M=place(fs[0],e.a,e.b,[0,0],[0,1],null);const sq=[],ln=[];
 for(let i=0;i<6;i++){sq.push(FC[fs[i]].p.map(M));ln.push(M(ps[i]));if(i==5){ln.push(M(ps[0]));break}const n=edgeOf(ps[i+1]),c=sq[i].reduce((x,y)=>add(x,y)).map(v=>v/4);M=place(fs[i+1],n.a,n.b,M(n.a),M(n.b),c)}
 const d=sub(ln[6],ln[0]),L=len(d),r=p=>{const q=sub(p,ln[0]);return[(q[0]*d[0]+q[1]*d[1])/L,(-q[0]*d[1]+q[1]*d[0])/L]};const z=30,all=sq.map(q=>q.map(r)),xs=all.flat().map(p=>p[0]),ys=all.flat().map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
 const at=p=>R1((p[0]-(x0+x1)/2)*z)+','+R1((p[1]-(y0+y1)/2)*z);return all.map((q,i)=>`<polygon points="${q.map(at).join(' ')}" fill="${PC[fs[i]>>1]}" fill-opacity=".14" stroke="#56636f" stroke-width=".7"/>`).join('')+`<polyline points="${ln.map(r).map(at).join(' ')}" fill="none" stroke="#d13c3c" stroke-width="2.4"/>`+ln.map(r).map(p=>{const[a,b]=at(p).split(',');return`<circle cx="${a}" cy="${b}" r="1.9" fill="#d13c3c"/>`}).join('')}

/* ===== 互動 ===== */
const SV='<div class="dview"><svg class="scene" role="img" aria-label="可拖曳旋轉的正立方體"></svg></div>';
const rg=(id,l,a,b,st=1)=>`<label><span class="dl">${l}</span><output class="dv"></output><input id="${id}" type="range" min="${a}" max="${b}" step="${st}"></label>`;
const tile=(k,v)=>`<div class="di"><span class="dk">${k}</span><span class="dvv">${v}</span></div>`;
const btn=(t,a='',c='')=>`<button type="button" class="chip ${c}" ${a}>${t}</button>`;
const press=(r,sel,f)=>$$(sel,r).forEach(b=>b.setAttribute('aria-pressed',!!f(b)));
const show=(r,id,v,t)=>{const e=$(id,r);if(document.activeElement!==e)e.value=v;e.previousElementSibling.textContent=t};
const hint=t=>`<p class="dnote">${t}</p>`;
const sc=(r,o)=>new Scene($('.scene',r),o);
const near=(v,L,w)=>L.find(a=>Math.abs(a-v)<w)??v;
const collect=k=>{if(!TN[k]||k=='quad')return;const w=S.lit[k];S.lit[k]=1;save();toast(w?`「${TN[k]}」已經收集過了`:`新發現：「${TN[k]}」（${Object.keys(S.lit).length}／12）`)};
let CUT={az:-45,tl:40,of:.35};
const toP=c=>{const a=c.az*Math.PI/180,t=c.tl*Math.PI/180,n=[Math.sin(t)*Math.cos(a),Math.sin(t)*Math.sin(a),Math.cos(t)],h=(Math.abs(n[0])+Math.abs(n[1])+Math.abs(n[2]))/2;return{n,c:dot(n,[.5,.5,.5])+c.of*h}};
const fromP=p=>{let{n,c}=p;if(n[2]<-1e-9||Math.abs(n[2])<1e-9&&n[0]<0){n=mul(n,-1);c=-c}const h=(Math.abs(n[0])+Math.abs(n[1])+Math.abs(n[2]))/2;return{az:Math.atan2(n[1],n[0])*180/Math.PI,tl:Math.acos(Math.min(1,n[2]))*180/Math.PI,of:(c-dot(n,[.5,.5,.5]))/h}};
const HOW={eq:'在同一個頂點的三條稜上，取三段等長。',iso:'在同一個頂點的三條稜上取三段，恰有兩段等長。',sca:'在同一個頂點的三條稜上取三段，都不等長。',sq:'平行一個面切。',rect:'平行一條稜，再斜斜切下去。',rho:'過兩個相對頂點，再過另外兩條稜的中點。',para:'四個頂點分別在四條互相平行的稜上。',itr:'平行一條面對角線，切到四個面。',tra:'和等腰梯形的切法相近，但往旁邊偏一點，不對稱。',pen:'切到五個面，只避開一個面。',hexr:'過六條稜的中點。',hex:'切到全部六個面，但不過各稜中點。'};
/* 作圖步驟 */
function builder(cfg){return{cfg,t:cfg.t,h:SV+`<div class="dinfo" id="st"></div><div class="dtog">${btn('退一步','id="sb"')}${btn('下一步','id="sf"','pri')}${btn('重來','id="sr"')}</div>`,run(r){let i=0;const Q=cfg.steps;
 const s=sc(r,{k:cfg.k||70,cx:cfg.cx||0,cy:cfg.cy||0,yaw:cfg.yaw??-62,pit:cfg.pit??20,paint:s=>{const now=Q[i],hi={};if(now.f!=null)[].concat(now.f).forEach(f=>hi[f]='#ffd23f');let a='',b='',lb='';const dn=[];
  for(let j=0;j<=i;j++){const q=Q[j],col=j==i?'#c62f2f':B0;(q.ext||[]).forEach(([x,y])=>a+=s.line(cfg.p[x]||V[x],cfg.p[y]||V[y],j==i?'#7a1fa2':'#a98bb8',1.1,'stroke-dasharray="2.4 2"'));(q.seg||[]).forEach(([x,y])=>{const f=edgeFace(cfg.p[x],cfg.p[y]),h=!s.front(f),l=s.line(cfg.p[x],cfg.p[y],col,2.2,h?'stroke-dasharray="3.4 2.6"':'');h?a+=l:b+=l});(q.pt||[]).forEach(x=>dn.push([x,cfg.help?.includes(x)?'#7a1fa2':j?'#c62f2f':B0]))}
  dn.forEach(([x,c])=>lb+=s.dotp(cfg.p[x],c,2.4)+s.lab(cfg.p[x],x,c,8,-9));const fl=now.fill?s.sec(section(planeOf(cfg.p.P,cfg.p.Q,cfg.p.R))):['',''];return s.back({hi})+fl[0]+a+s.fore({hi})+b+lb}});
 const up=()=>{$('#st',r).innerHTML=`<b>第 ${i+1}／${Q.length} 步</b>　${inl(Q[i].t)}`;$('#sb',r).disabled=!i;$('#sf',r).disabled=i==Q.length-1;s.draw()};$('#sf',r).onclick=()=>{i++;up()};$('#sb',r).onclick=()=>{i--;up()};$('#sr',r).onclick=()=>{i=0;up()};up()}}}
const d3=(()=>{const p=.4,q=.5,r=.5,X=[-r*p/(1-p),-p/(1-p),0],Q=[1,q,0],P=[0,0,p],R=[r,1,1],t=-X[1]/(q-X[1]),U=mix(X,Q,t),d=sub(Q,U),W=add(R,d,-r/d[0]),e=sub(W,P),Z=add(Q,e,(1-q)/e[1]);return{P,Q,R,X,K:[r,1,0],U,W,Z}})();
const faceDemo=pr=>({t:pr?'同色的邊互相平行':'數一數截到幾個面',h:SV+'<div class="dtog" id="k"></div><div class="dinfo" id="i"></div>'+hint('拖曳圖形可以旋轉。'),run(r){let i=pr?11:2;const L=[['三角形',2],['四邊形',8],['五邊形',9],['六邊形',11]];const s=sc(r,{k:70,paint:s=>{const[b,f]=s.sec(section(T[i].pl),{pair:pr,w:2.6,op:pr?.12:.22});return s.back()+b+s.fore()+f}});
 const up=()=>{const ps=section(T[i].pl),u=ps.map((p,j)=>edgeFace(p,cyc(ps,j+1)));$('#k',r).innerHTML=L.map(([n,j])=>btn(n,`data-j="${j}" aria-pressed="${j==i}"`)).join('');$('#i',r).innerHTML=`截到 <b>${u.length}</b> 個面：`+FC.map((f,j)=>`<span class="fc ${u.includes(j)?'':'off'}" style="background:${pr?PC[j>>1]:B0}">${f.n}</span>`).join('');s.draw()};$('#k',r).onclick=e=>{const j=e.target.dataset.j;if(j){i=+j;up()}};up()}});
const kDemo=per=>({t:per?'滑動切面，看周長與攤平圖':'沿體對角線移動切面',h:SV+`<div class="dctl">${rg('t','切面位置 <i>t</i>／<i>a</i>',2,298)}</div><div class="dtog">${btn('播放','id="pl"','pri')}${btn('t＝a','data-t="100"')}${btn('正中央','data-t="150"')}${btn('t＝2a','data-t="200"')}</div><div class="dinfo gr"><div class="dgrid" id="i"></div></div>`+(per?'<svg id="un" viewBox="-92 -36 184 72" role="img" aria-label="六個面攤平圖"></svg>':'<svg id="gr" viewBox="0 0 200 84" role="img" aria-label="面積曲線"></svg>'),run(r){let k=per?1.2:.5,run=0;const me=live;
 const s=sc(r,{k:68,yaw:-70,pit:16,paint:s=>{const[b,f]=s.sec(section(kD(k)));return s.back()+s.line(V.D,V.F,'#8a5a2b',.8,'stroke-dasharray="1 2"')+b+s.fore()+f}});
 const up=()=>{show(r,'#t',k*100,k.toFixed(2));$('#i',r).innerHTML=tile('形狀',TN[kind(section(kD(k)))])+(per?tile('周長',cm(kP(k))+' 公分'):tile('面積',cm2(kA(k))+' 平方公分'));
  if(per)$('#un',r).innerHTML=k>1&&k<2?unfold(k):'<text x="0" y="3" text-anchor="middle" font-size="7" fill="#5a6a79">截面是六邊形時才顯示攤平圖</text>';
  else{const X=q=>10+q*60,Y=v=>66-v/1.35*52;let a='',b='';for(let q=0;q<=3.001;q+=.03){const c=(q?'L':'M')+R1(X(q))+' '+R1(Y(kA(q)));a+=c;if(q<=k)b+=c}$('#gr',r).innerHTML=`<path d="M10 8V66H196" fill="none" stroke="#5a6a79" stroke-width=".8"/><path d="M70 66V12M130 66V12" stroke="#dde4ea"/><path d="${a}" fill="none" stroke="#cdd9f3" stroke-width="2"/><path d="${b}" fill="none" stroke="${B0}" stroke-width="2.2"/><circle cx="${X(k)}" cy="${Y(kA(k))}" r="3" fill="${B0}"/>${[['三角形',40],['六邊形',100],['三角形',160]].map(([n,x])=>`<text x="${x}" y="77" font-size="8" text-anchor="middle" fill="#5a6a79">${n}</text>`).join('')}<text x="14" y="14" font-size="8" fill="#5a6a79">面積</text>`}s.draw()};
 const stop=()=>{run=0;$('#pl',r).textContent='播放'};$('#t',r).oninput=e=>{stop();k=e.target.value/100;up()};$$('[data-t]',r).forEach(b=>b.onclick=()=>{stop();k=b.dataset.t/100;up()});
 $('#pl',r).onclick=()=>{if(run)return stop();run=1;$('#pl',r).textContent='暫停';if(k>2.9)k=.02;let t0=performance.now();const g=t=>{if(!run||me!==live)return;k=Math.min(2.98,k+(t-t0)/3000);t0=t;up();k>=2.98?stop():requestAnimationFrame(g)};requestAnimationFrame(g)};r.up=up;up()}});
const triDemo=vol=>({t:vol?'拖曳三點，看切下的體積':'拖曳三點，能做出直角嗎',h:SV+`<div class="dctl">${rg('p0','<i>p</i>＝<i>OP</i>',4,100)}${rg('p1','<i>q</i>＝<i>OQ</i>',4,100)}${rg('p2','<i>r</i>＝<i>OR</i>',4,100)}</div>${vol?`<div class="dtog">${btn('切開','id="op"')}</div>`:''}<div class="dinfo gr"><div class="dgrid" id="i"></div></div>`+hint('可以拖圖上的 P、Q、R，也可以用滑桿。'),run(r){const w=vol?[1,1,1]:[.6,.75,.5];let g=0;
 const s=sc(r,{k:vol?60:70,yaw:-52,pit:24,paint:s=>{const pl=planeOf(...tri(w));if(g)return s.halves(pl,g);const[b,f]=s.sec(tri(w));return s.back()+b+s.fore({nolab:1})+f+triArt(s,w)},
 grab:q=>{if(g)return null;const p=tri(w).map(x=>s.P(x)),i=p.findIndex(x=>Math.hypot(x[0]-q[0],x[1]-q[1])<11);if(i<0)return null;return q=>{const a=s.P(OO),b=s.P([V.E,V.G,V.B][i]),u=[b[0]-a[0],b[1]-a[1]];w[i]=Math.max(.04,Math.min(1,((q[0]-a[0])*u[0]+(q[1]-a[1])*u[1])/dot(u,u)));up()}}});
 const up=()=>{w.forEach((v,i)=>show(r,'#p'+i,v*100,cm(v)));const A=angs(tri(w)),v=w[0]*w[1]*w[2]/6;$('#i',r).innerHTML=vol?tile('切下的體積',(v*S.L**3).toFixed(1)+' 立方公分')+tile('佔全部',(v*100).toFixed(1)+'%'):A.map((a,i)=>tile('∠'+'PQR'[i],a.toFixed(1)+'°')).join('')+tile('截面面積',cm2(area(tri(w)))+' 平方公分');s.draw()};
 [0,1,2].forEach(i=>$('#p'+i,r).oninput=e=>{w[i]=e.target.value/100;up()});if(vol)$('#op',r).onclick=()=>{if(g){g=0;$('#op',r).textContent='切開';return up()}$('#op',r).textContent='合起來';tween(700,k=>{g=.01+.45*k;s.draw()})};r.up=up;up()}});
/* 橡皮筋 */
function loop(ps){const n=ps.length;let best=null;if(n<3)return{};const go=(o,u,l)=>{const a=ps[o.at(-1)];if(o.length==n){for(const f of facesAt(a))if(!u.includes(f)&&onF(ps[0],f)){const L=l+len(sub(ps[0],a));if(!best||L<best.l-1e-9)best={l:L,o}}return}for(let i=1;i<n;i++)if(!o.includes(i))for(const f of facesAt(a))if(!u.includes(f)&&onF(ps[i],f))go([...o,i],[...u,f],l+len(sub(ps[i],a)))};go([0],[],0);return best?{ps:best.o.map(i=>ps[i]),l:best.l}:{}}
function flatn(ps){let b=null;const n=ps.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){const a=len(crs(sub(ps[j],ps[i]),sub(ps[k],ps[i])));if(!b||a>b.a+1e-9)b={a,pl:planeOf(ps[i],ps[j],ps[k])}}if(!b?.pl)return null;const dv=ps.map(p=>Math.abs(dot(b.pl.n,p)-b.pl.c));return{pl:b.pl,dv,mx:Math.max(...dv)}}
const EX=[['歪四邊形',['AE',.2],['BF',.6],['CG',.4],['DH',.6]],['歪六邊形',['AE',.3],['AB',.3],['BC',.3],['CG',.7],['HG',.7],['EH',.7]],['五邊形',['EF',.5],['EH',.5],['DH',.8],['CG',.4],['BF',.8]],['正六邊形',['AB',.5],['AE',.5],['EH',.5],['HG',.5],['CG',.5],['BC',.5]]];
Object.assign(D,{
 slice:{t:'切開正立方體，看看切口',h:SV+`<div class="dtog" id="k"></div><div class="dtog">${btn('切開','id="op"','pri')}</div><div class="dinfo" id="i"></div>`+hint('先猜切口的形狀再切開；拖曳圖形可以旋轉。'),run(r){const C=[['直直切',planeOf([.5,0,0],[.5,1,0],[.5,0,1])],['切掉一角',T[2].pl],['斜切到底',T[7].pl],['從正中央斜切',T[10].pl]];let i=1,g=0;
  const s=sc(r,{k:58,paint:s=>{const p=C[i][1];if(g)return s.halves(p,g);const q=section(p),m=mul(q.reduce((a,b)=>add(a,b)),1/q.length),x=unit(crs(p.n,Math.abs(p.n[2])<.95?[0,0,1]:[1,0,0])),y=crs(p.n,x);return s.halves(p,0)+s.poly([[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>add(add(m,x,a*.75),y,b*.75)),'fill="#8fa3b5" fill-opacity=".4" stroke="#5d7183" stroke-width=".6"')}});
  const up=()=>{$('#k',r).innerHTML=C.map((c,j)=>btn(c[0],`data-j="${j}" aria-pressed="${j==i}"`)).join('');$('#op',r).textContent=g?'合起來':'切開';$('#i',r).innerHTML=g?`切口是<b>${TN[kind(section(C[i][1]))]}</b>。`:'切口會是什麼形狀？';s.draw()};$('#k',r).onclick=e=>{const j=e.target.dataset.j;if(j){i=+j;g=0;up()}};$('#op',r).onclick=()=>{if(g){g=0;return up()}g=.01;up();tween(800,k=>{g=.01+.44*k;s.draw()})};up()}},
 cut:{t:'自由切割台',h:SV+`<div class="dctl">${rg('of','位置',-98,98)}${rg('tl','傾斜角度',0,90)}${rg('az','傾斜方向',-180,180)}</div><div class="cutr"><svg id="fl" viewBox="-56 -44 112 88" role="img" aria-label="截面的真實形狀"></svg><div><b id="nm"></b><p class="dk" id="ms"></p>${btn('收進圖鑑','id="co"','pri')}</div></div>`+hint('下面的小圖是截面的真實形狀與邊長（公分）。拖曳立體圖可以旋轉。'),run(r){let ps=[];
  const s=sc(r,{k:66,paint:s=>{const pl=toP(CUT),[b,f]=s.sec(ps),m=add([.5,.5,.5],pl.n,pl.c-dot(pl.n,[.5,.5,.5])),x=unit(crs(pl.n,Math.abs(pl.n[2])<.95?[0,0,1]:[1,0,0])),y=crs(pl.n,x);return s.poly([[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,c])=>add(add(m,x,a*.78),y,c*.78)),`fill="${B0}" fill-opacity=".06" stroke="${B0}" stroke-width=".5"`)+s.back()+b+s.fore()+f}});
  const up=()=>{ps=section(toP(CUT));show(r,'#of',CUT.of*100,Math.round(CUT.of*100)+'%');show(r,'#tl',CUT.tl,+CUT.tl.toFixed(1)+'°');show(r,'#az',CUT.az,Math.round(CUT.az)+'°');$('#nm',r).textContent=ps.length?TN[kind(ps)]:'沒有切到';$('#ms',r).innerHTML=ps.length?`周長 ${cm(peri(ps))} 公分<br>面積 ${cm2(area(ps))} 平方公分`:'';$('#co',r).disabled=!ps.length;$('#fl',r).innerHTML=flat(ps);s.draw()};
  $('#of',r).oninput=e=>{CUT.of=near(+e.target.value,[0],2)/100;up()};$('#tl',r).oninput=e=>{CUT.tl=near(+e.target.value,[35.264389682754654,54.735610317245346],.8);up()};$('#az',r).oninput=e=>{CUT.az=near(+e.target.value,[-180,-135,-90,-45,0,45,90,135,180],2.5);up()};$('#co',r).onclick=()=>collect(kind(ps));r.up=up;up()}},
 atlas:{t:'我的截面圖鑑',h:'<div id="v"></div><div class="atb"><i></i></div><div class="cells" id="c"></div>'+`<div class="dtog">${btn('重新收集','id="rs"')}</div>`,run(r){let sel=null;const up=()=>{const n=Object.keys(S.lit).length;$('.atb i',r).style.width=n/12*100+'%';$('#c',r).innerHTML=T.map(t=>`<button type="button" class="cell ${S.lit[t.id]?'lit':''}" data-i="${t.id}" aria-pressed="${sel==t.id}">${S.lit[t.id]?small(t.id,{w:2.4})():'<span class="qq">？</span>'}<span>${t.n}</span></button>`).join('');const t=T.find(t=>t.id==sel);$('#v',r).innerHTML=t?`<div class="dinfo"><b>${t.n}</b>${S.lit[sel]?'（已收集）':''}<br>提示：${HOW[sel]}<div class="dtog">${btn('放到切割台看','id="go"','pri')}</div></div>`:`<div class="dinfo">已收集 <b>${n}</b>／12 種。點一格看提示。</div>`;if(t)$('#go',r).onclick=()=>{CUT=fromP(t.pl);location.hash='t1-p2'}};
  $('#c',r).onclick=e=>{const b=e.target.closest('.cell');if(b){sel=sel==b.dataset.i?null:b.dataset.i;up();$('#v',r).scrollIntoView({block:'nearest'})}};$('#rs',r).onclick=()=>{const o=S.lit;S.lit={};save();up();toast('圖鑑已清空',()=>{S.lit=o;save();up()})};up()}},
 band:{t:'點出橡皮筋的位置，檢查是不是平面',h:SV+`<div class="dinfo" id="m"></div><div class="dtog">${btn('從側面看','id="sd"')}${btn('轉回來','id="bk"')}${btn('清空','id="cl"')}</div><div class="dtog" id="e"></div>`+hint('點稜可以新增位置（最多 6 點），拖曳圓點可以移動。'),run(r){const ld=x=>x.slice(1).map(([n,t])=>({e:ED.findIndex(e=>e.n==n),t})),pos=b=>mix(ED[b.e].a,ED[b.e].b,b.t),sn=t=>Math.max(0,Math.min(1,Math.round(t*S.L*2)/2/S.L));let Bd=ld(EX[0]),q={},fl=null;
  const s=sc(r,{k:66,paint:s=>{const P=Bd.map(pos),[b,f]=q.ps?s.sec(q.ps,{col:'#b3372b',fill:B0,op:fl&&fl.mx*S.L<.5?.25:0,w:2.2,rod:1}):['',''];return s.back({rod:1})+b+s.fore({rod:1})+f+P.map((p,i)=>{const bad=fl&&fl.dv[i]*S.L>=.5;return(bad?s.line(p,add(p,fl.pl.n,fl.pl.c-dot(fl.pl.n,p)),'#7a1fa2',1.3,'stroke-dasharray="2 1.6"'):'')+s.dotp(p,bad?'#7a1fa2':'#b3372b',3.6)}).join('')},
  grab:a=>{let i=-1,d=11;Bd.forEach((b,j)=>{const p=s.P(pos(b)),h=Math.hypot(p[0]-a[0],p[1]-a[1]);if(h<d){d=h;i=j}});if(i<0)return null;return a=>{const n=s.edge(a,30);if(n&&!Bd.some((b,j)=>j!=i&&b.e==n.e)){Bd[i]={e:n.e,t:sn(n.t)};up()}}},
  tap:a=>{const n=s.edge(a,12);if(!n)return;if(Bd.length>5)return toast('最多 6 個點');if(Bd.some(b=>b.e==n.e))return toast('同一條稜上只需要一個點');Bd.push({e:n.e,t:sn(n.t)});up()}});
  const up=()=>{const P=Bd.map(pos);q=loop(P);fl=P.length>2?flatn(P):null;const e=fl?fl.mx*S.L:0,m=$('#m',r);m.innerHTML=P.length<3?'在稜上點出至少三個位置。':!q.ps?'這些點圍不成一圈：有一段沒有貼在面上，或整圈都在同一個面。':e<.05?`<b class="g">是平面</b>，截面是${TN[kind(q.ps)]}，橡皮筋長 ${cm(q.l)} 公分。`:`<b class="b">不是平面</b>，紫色的點偏離了 ${e.toFixed(1)} 公分。`;$('#sd',r).disabled=!q.ps;s.draw()};
  $('#sd',r).onclick=()=>{const n=fl.pl.n,h=Math.hypot(n[0],n[1])<1e-6?[.42,-.9,0]:unit([n[1],-n[0],0]),g=h[1]>0?mul(h,-1):h;s.turn(Math.atan2(g[1],g[0])*180/Math.PI,0)};$('#bk',r).onclick=()=>s.turn(-62,20);$('#cl',r).onclick=()=>{const o=Bd;Bd=[];up();toast('已清空',()=>{Bd=o;up()})};$('#e',r).innerHTML=EX.map((x,i)=>btn(x[0],`data-i="${i}"`)).join('');$('#e',r).onclick=e=>{const i=e.target.dataset.i;if(i){Bd=ld(EX[i]);up()}};r.up=up;up()}},
 count:faceDemo(0),pair:faceDemo(1),tri:triDemo(0),vol:triDemo(1),scan:kDemo(0),unfold:kDemo(1),
 draw1:builder({t:'逐步作圖：平行線法',p:{P:[0,0,4/15],Q:[1,0,.6],R:[0,1,8/15],S:[1,1,13/15]},steps:[{t:'先看 $P,Q,R$ 哪兩點在同一個面上。',pt:['P','Q','R']},{t:'$P,Q$ 都在前面：連接 $PQ$。',f:2,seg:[['P','Q']]},{t:'$P,R$ 都在左面：連接 $PR$。',f:0,seg:[['P','R']]},{t:'右面和左面平行：過 $Q$ 作 $PR$ 的平行線，交 $CG$ 於 $S$。',f:[0,1],seg:[['Q','S']],pt:['S']},{t:'$R,S$ 都在後面：連接 $RS$。',f:3,seg:[['R','S']]},{t:'完成，截面 $PQSR$ 是平行四邊形。',fill:1}]}),
 draw2:builder({t:'逐步作圖：延長線法',k:58,cx:2,cy:8,yaw:-15,pit:30,help:['X','Y'],p:{P:[.5,0,1],Q:[0,.5,1],R:[1,1,.4],X:[1,-.5,1],Y:[-.5,1,1],S:[1,0,.8],T:[0,1,.8]},steps:[{t:'$P$ 在 $EF$ 上、$Q$ 在 $EH$ 上、$R$ 在 $CG$ 上。',pt:['P','Q','R']},{t:'$P,Q$ 都在頂面：連接 $PQ$。$R$ 和它們都不同面，怎麼辦？',f:5,seg:[['P','Q']]},{t:'延長 $PQ$，交 $GF$、$GH$ 的延長線於 $X,Y$。',f:5,ext:[['P','X'],['Q','Y'],['F','X'],['H','Y']],pt:['X','Y']},{t:'$X,R$ 都在右面所在的平面：連接 $XR$，交 $BF$ 於 $S$。',f:1,ext:[['X','S']],seg:[['S','R']],pt:['S']},{t:'$Y,R$ 都在後面所在的平面：連接 $YR$，交 $DH$ 於 $T$。',f:3,ext:[['Y','T']],seg:[['T','R']],pt:['T']},{t:'在前面連接 $PS$，在左面連接 $QT$。',f:[2,0],seg:[['P','S'],['Q','T']]},{t:'完成，截面 $PSRTQ$ 是五邊形。',fill:1}]}),
 draw3:builder({t:'逐步作圖：投影法',k:46,cx:16,cy:-12,pit:26,help:['X','K'],p:d3,steps:[{t:'$P$ 在 $AE$ 上、$Q$ 在 $BC$ 上、$R$ 在 $HG$ 上，兩兩不同面。',pt:['P','Q','R']},{t:'作 $R$ 在底面的投影 $K$，它在 $DC$ 上；$P$ 的投影是 $A$。',ext:[['R','K']],pt:['K']},{t:'延長 $RP$ 與 $KA$，交於 $X$。$X$ 在切面上，也在底面所在的平面上。',f:4,ext:[['R','X'],['K','X']],pt:['X']},{t:'在底面連接 $XQ$，交 $AB$ 於 $U$，得到第一條截線 $UQ$。',f:4,ext:[['X','U']],seg:[['U','Q']],pt:['U']},{t:'$P,U$ 都在前面：連接 $PU$。',f:2,seg:[['P','U']]},{t:'頂面和底面平行：過 $R$ 作 $UQ$ 的平行線，交 $EH$ 於 $W$，再連接 $PW$。',f:[4,5],seg:[['R','W'],['P','W']],pt:['W']},{t:'右面和左面平行：過 $Q$ 作 $PW$ 的平行線，交 $CG$ 於 $Z$，再連接 $RZ$。',f:[0,1],seg:[['Q','Z'],['Z','R']],pt:['Z']},{t:'完成，截面 $PUQZRW$ 是六邊形。',fill:1}]}),
 max:{t:'比一比，哪個截面最大',h:SV+'<div class="dtog" id="k"></div><div class="dinfo gr"><div class="dgrid" id="i"></div></div>',run(r){const L=[['正三角形',kD(2)],['正方形',T[3].pl],['正六邊形',T[10].pl],['長方形',planeOf(V.A,V.B,V.G)]];let i=3;const s=sc(r,{k:70,paint:s=>{const[b,f]=s.sec(section(L[i][1]));return s.back()+b+s.fore()+f}});const up=()=>{const a=area(section(L[i][1]));$('#k',r).innerHTML=L.map((c,j)=>btn(c[0],`data-j="${j}" aria-pressed="${j==i}"`)).join('');$('#i',r).innerHTML=tile('面積',cm2(a)+' 平方公分')+tile('是稜長平方的',a.toFixed(2)+' 倍');s.draw()};$('#k',r).onclick=e=>{const j=e.target.dataset.j;if(j){i=+j;up()}};r.up=up;up()}}
});
/* 1-1 新增的互動：D.名稱=pr(…) 等 */
{const g=(a,b)=>b?g(b,a%b):Math.abs(a),fr=(n,d)=>{const k=g(n,d)||1;n/=k;d/=k;return d==1?String(n):`\\dfrac{${n}}{${d}}`};
D.prFour=pr('練習：第四點的高度',()=>{const L=pick([10,12,15,20]);let a,b,d,c;do{a=rint(1,L-1);b=rint(1,L-1);d=rint(1,L-1);c=b+d-a}while(c<0||c>L);
 return{q:`稜長 $${L}$ 公分。$P,Q,S$ 在稜 $AE,BF,DH$ 上，$h_A=${a}$、$h_B=${b}$、$h_D=${d}$。\n$R$ 在稜 $CG$ 上，$h_C$ 是多少時四點共平面？`,a:c,u:'公分',s:`$h_A+h_C=h_B+h_D$，即 $${a}+h_C=${b}+${d}$。\n故 $h_C=${c}$。`}});
D.cutMt=mt('配對：形狀和切法',{q:'把截面形狀和切法配成一對。',p:[['正三角形','三稜取等長','三邊都是同樣長的面對角線。'],['正方形','平行一個面','截面和那個面全等。'],['長方形','過兩條相對的稜','兩邊是稜，兩邊是面對角線。'],['菱形','相對頂點＋兩稜中點','過兩個相對頂點與另外兩條稜的中點，四邊等長。'],['正六邊形','過六條稜中點','切面通過中心，垂直一條體對角線。']]});
D.prTri=pr('練習：三角形截面的內積',()=>{const p=rint(1,6),q=rint(1,6),r=rint(1,6),k=pick([0,1,2]),V=['P','Q','R'],v=[p,q,r][k],o=V.filter((x,i)=>i!=k),head=`切掉頂點 $O$，$OP=${p}$、$OQ=${q}$、$OR=${r}$。\n`;
 if(rnd(2))return{q:head+`$\\overrightarrow{${V[k]}${o[0]}}\\cdot\\overrightarrow{${V[k]}${o[1]}}$ 是多少？`,a:v*v,s:`兩兩垂直的向量內積為 $0$，只剩 $O${V[k]}^2$。\n內積 $=${v}^2=${v*v}$。`};
 const x=p*p*q*q+q*q*r*r+r*r*p*p;return{q:head+'截面面積的平方 $S^2$ 是多少？可以寫分數。',a:x/4,as:fr(x,4),s:`$S^2=\\dfrac14(p^2q^2+q^2r^2+r^2p^2)$。\n$=\\dfrac14(${p*p*q*q}+${q*q*r*r}+${r*r*p*p})=${fr(x,4)}$。`}});
{const cb=(pl,extra)=>cube(pl,{nolab:1},extra).replace('<svg ','<svg x="-68" y="-66" width="136" height="132" ');
/* 底在左右兩面，一腰在前面：讓腰垂直底邊時，切面平行一組稜 */
const skew=planeOf([0,.15,1],[1,.6,1],[1,1,.55]),flat=planeOf([.25,0,0],[.25,1,0],[.75,0,1]);
D.trapSt=st('一步一步看：直角梯形為什麼不行',{v:'-68 -66 136 132',s:[
{t:'直角梯形要有兩條平行的底，和一條垂直底邊的腰。',d:()=>cb(skew)},
{t:'四邊形用到四個面，其中有一組相對的面。設兩底在左、右兩面，腰在前、後、頂、底的某個面上。'},
{t:'設切面法向量是 $(l,m,n)$。底邊方向是 $(0,n,-m)$，前面的腰是 $(n,0,-l)$，頂面的腰是 $(m,-l,0)$。'},
{t:'腰和底邊垂直時，內積是 $0$：前面的腰得 $lm=0$，頂面的腰得 $ln=0$。所以 $l,m,n$ 至少有一個是 $0$。'},
{t:'也就是切面平行某一組稜。這時四邊形變成長方形（圖是一個例子），不再是梯形。',d:()=>cb(flat)},
{t:'故正立方體切不出直角梯形。'}]});}
D.drawOd=od('排出平行線法的步驟',{q:'$P,Q,R$ 在稜 $AE,BF,DH$ 上，依序點選作圖步驟。',p:['找出在同一個面上的兩點','連接 $PQ$ 與 $PR$','過 $Q$ 作 $PR$ 的平行線，交 $CG$ 於 $S$','連接 $RS$，得到截面 $PQSR$'],r:'最後可以用「後面的 $RS$ 平行前面的 $PQ$」檢查畫得對不對。'});
D.prExt=pr('練習：延長線法求長度',()=>{const a=pick([6,8,9,10,12,15,18]),k=3*rint(1,Math.floor((a-1)/3)),f=k/3;
 return{q:`稜長 $${a}$，$P,Q$ 是 $EF,EH$ 的中點，$R$ 在 $CG$ 上且 $CR=${a-k}$。\n切面交 $BF$ 於 $S$，求 $BS$。`,a:a-f,s:`$GR=${a}-${a-k}=${k}$。\n$\\dfrac{FS}{GR}=\\dfrac{XF}{XG}=\\dfrac13$，所以 $FS=${f}$。\n故 $BS=${a}-${f}=${a-f}$。`}});
D.prProj=pr('練習：投影法的相似形',()=>{const[a,k,d]=pick([[4,3,5],[12,5,13],[8,6,10],[12,9,15],[15,8,17],[24,7,25]]),h=rint(1,a-1),n=d*h,m=a-h;
 return{q:`稜長 $${a}$，$P$ 在 $AE$ 上，$AP=${h}$；$R$ 在 $HG$ 上，$HR=${k}$。\n$K$ 是 $R$ 在底面的投影，直線 $RP$ 交直線 $KA$ 於 $X$。求 $XA$。可以寫分數。`,a:n/m,as:fr(n,m),s:`$DK=HR=${k}$，$AK=\\sqrt{${a}^2+${k}^2}=${d}$。\n$\\dfrac{XA}{XA+${d}}=\\dfrac{AP}{KR}=\\dfrac{${h}}{${a}}$。\n故 $XA=${fr(n,m)}$。`}});
D.prArea=pr('練習：移動切面的面積',()=>{const a=pick([2,3,4,6]),t=rint(1,3*a-1),[v,name,f]=t<=a?[t*t,'三角形',`t^2=${t}^2`]:t<2*a?[-2*t*t+6*a*t-3*a*a,'六邊形',`-2t^2+6at-3a^2=-2\\times${t*t}+${6*a*t}-${3*a*a}`]:[(3*a-t)**2,'三角形',`(3a-t)^2=${3*a-t}^2`];
 return{q:`稜長 $a=${a}$，切面垂直體對角線 $DF$，$t=${t}$。\n截面面積是 $\\sqrt3$ 的幾倍？可以寫分數。`,a:v/2,as:fr(v,2),s:`此時截面是${name}。\n$S=\\dfrac{\\sqrt3}{2}(${f})$。\n故是 $\\sqrt3$ 的 $${fr(v,2)}$ 倍。`}});
D.prPeri=pr('練習：三個階段的周長',()=>{const a=pick([4,5,6,8,10]),z=rnd(3),t=z==0?rint(1,a-1):z==1?rint(a+1,2*a-1):rint(2*a+1,3*a-1),v=z==0?3*t:z==1?3*a:3*(3*a-t);
 return{q:`稜長 $a=${a}$，切面垂直體對角線 $DF$，$t=${t}$。\n截面周長是 $\\sqrt2$ 的幾倍？`,a:v,s:z==0?`$t<a$，是正三角形，邊長 $\\sqrt2t$。\n周長 $=3\\sqrt2\\times${t}=${v}\\sqrt2$。`:z==1?`$a<t<2a$，是六邊形，周長固定是 $3\\sqrt2a$。\n周長 $=${v}\\sqrt2$。`:`$t>2a$，是正三角形，邊長 $\\sqrt2(3a-t)$。\n周長 $=3\\sqrt2\\times${3*a-t}=${v}\\sqrt2$。`}});
D.shadowGs=gs('猜猜看：影子有多大',{q:'光線沿體對角線照射，紙面和光線垂直。\n影子面積是稜長平方的幾倍？',min:1,max:2.5,step:.01,s:1.2,a:1.73,tol:.05,f:v=>(+v).toFixed(2)+' 倍',v:'-90 -74 180 148',
 d:(v,L)=>{const Q=prj({yaw:45,pit:Math.atan(Math.SQRT1_2)/RD},66),C=SOL.cub,W=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>[x/2,y/2,z/2]))),F=hull(W);
  return solid(W,F,Q,{fill:L?'b':'f',op:L?.45:.3,dash:L?0:1})},
 r:'三個看得到的面，和光線的夾角都相同，投影後面積各是 $\\dfrac{1}{\\sqrt3}a^2$。\n影子是正六邊形，面積 $\\sqrt3a^2\\approx1.73a^2$，比任何截面都大。'});
D.prVol=pr('練習：切下角以後',()=>{const a=pick([6,8,9,10,12]),p=rint(2,a),q=rint(2,a),r=rint(2,a),n=p*q*r,left=rnd(2),v=left?6*a**3-n:n;
 return{q:`稜長 $${a}$ 的正立方體，沿 $OP=${p}$、$OQ=${q}$、$OR=${r}$ 切掉一個角。\n${left?'剩下':'切下'}的體積是多少？可以寫分數。`,a:v/6,as:fr(v,6),s:`切下的體積 $=\\dfrac16\\times${p}\\times${q}\\times${r}=${fr(n,6)}$。`+(left?`\n剩下 $=${a}^3-${fr(n,6)}=${fr(v,6)}$。`:'')}});}

/* ===== 會動的圖 ===== */
{const C=[0,1].flatMap(x=>[0,1].flatMap(y=>[0,1].map(z=>[x,y,z]))),FC=hull(C),EE=edgesOf(FC),
/* 平面 n·p＝c 的截面頂點，依角度排好 */
sec=(n,c)=>{const P=[];EE.forEach(([i,j])=>{const a=dot(n,C[i])-c,b=dot(n,C[j])-c;if(a*b<-1e-12){const t=a/(a-b);P.push(add(C[i],mul(sub(C[j],C[i]),t)))}else if(Math.abs(a)<1e-9)P.push(C[i]);else if(Math.abs(b)<1e-9)P.push(C[j])});const U=P.filter((p,i)=>P.findIndex(q=>len(sub(p,q))<1e-6)==i);if(U.length<3)return U;const m=mul(U.reduce((a,b)=>add(a,b)),1/U.length),u=unit(sub(U[0],m)),v=crs(unit(n),u);return U.map(p=>[p,Math.atan2(dot(sub(p,m),v),dot(sub(p,m),u))]).sort((a,b)=>a[1]-b[1]).map(x=>x[0])},
cen5=p=>sub(p,[.5,.5,.5]),Qc=(s,k,c)=>{const q=prj(s,k,c);return p=>q(cen5(p))},
box=(Q,k,o={})=>solid(C,FC,Object.assign(p=>Q(p),{k}),{op:.12,w:1.3,...o}),
onF=(p,q,f)=>{const n=unit(fnor(C,f)),d=dot(n,C[f[0]]);return Math.abs(dot(n,p)-d)<1e-6&&Math.abs(dot(n,q)-d)<1e-6};
/* 沿體對角線推切面，旁邊同步畫面積 */
const A1=t=>Math.sqrt(3)/2*(t<=1?t*t:t<=2?-2*t*t+6*t-3:(3-t)**2);
D.sweep=dm('推著切面走，看截面和面積一起變',{v:'0 0 330 170',s:{t:.4,yaw:-58,pit:18},loop:['t',.02,2.98,.36],sl:[['t','切面的位置 <i>t</i>',.02,2.98,.02,v=>(+v).toFixed(1)+' a']],d:s=>{const Q=Qc(s,82,[80,88]),P=sec([1,1,1],s.t),k=P.length>3?'o':'b';let h=box(Q,82)+(P.length>2?pg(P.map(Q),k,k,2.2,'fill-opacity=".45"'):'');const X=t=>178+t/3*138,Y=a=>146-a/1.4*112;h+=arw([178,146],[324,146],'m',1)+arw([178,146],[178,22],'m',1)+tx([176,12],'面積',9,'m','start')+tx([318,157],'t',10,'m');[1,2,3].forEach(i=>h+=ln([X(i),146],[X(i),22],'l',.7)+tx([X(i),157],i==1?'a':i+'a',8.5,'m',i==3?'end':'middle'));const L=[];for(let i=0;i<=90;i++)L.push([X(i/30),Y(A1(i/30))]);const m=Math.round(s.t*30);return h+pt(L,'l',2)+pt(L.slice(0,m+1),'b',2.6)+ln([X(s.t),146],[X(s.t),Y(A1(s.t))],'r',1,DS)+cr([X(s.t),Y(A1(s.t))],4,'r')+tx([X(.5),32],'三角形',8.5,'b')+tx([X(1.5),32],'六邊形',8.5,'o')+tx([X(2.5),32],'三角形',8.5,'b')},i:s=>[['形狀',s.t<=1||s.t>=2?'正三角形':Math.abs(s.t-1.5)<.02?'正六邊形':'六邊形'],['面積',(A1(s.t)).toFixed(2)+' a²']],note:'拉滑桿可以停在想看的位置。'});
/* 六面攤平：橡皮筋變直線 */
const strip=(k,t)=>{const P=sec([1,1,1],k),n=6,fs=P.map((p,i)=>FC.findIndex(f=>onF(p,P[(i+1)%n],f)));/* 第 i 段在面 fs[i]，P[i+1] 在 fs[i] 與 fs[i+1] 的公共稜上 */
 const N=fs.map(f=>unit(fnor(C,FC[f]))),ax=[];for(let i=1;i<n;i++){const e=FC[fs[i-1]].filter(v=>FC[fs[i]].includes(v));ax[i]=[C[e[0]],unit(sub(C[e[1]],C[e[0]]))]}
 const mv=(p,i)=>{for(let j=i;j>0;j--){const[a,u]=ax[j],sg=dot(crs(N[j],N[j-1]),u)>0?1:-1;p=rotA(p,a,u,sg*Math.PI/2*t)}return p};
 return{F:fs.map((f,i)=>FC[f].map(v=>mv(C[v],i))),S:P.map((p,i)=>[mv(p,i),mv(P[(i+1)%n],i)]),n:N[0]}};
D.flat=dm('把六個面攤平，橡皮筋變成一條直線',{v:'0 0 330 170',s:{t:0,k:15},loop:['t',0,1.5,.22],sl:[['k','切面的位置 <i>t</i>',11,19,1,v=>fx(v/10,1)+' a']],d:s=>{const e=Math.min(1,s.t),w=e*e*(3-2*e),{F:G,S,n}=strip(s.k/10,w);/* 相機由斜看轉到正對第一個面 */
 const ty=Math.atan2(n[1],n[0])/RD+90,tp=Math.asin(Math.max(-1,Math.min(1,n[2])))/RD,q0=prj({yaw:ty-34*(1-w),pit:tp+(tp>45?-24:24)*(1-w)},1),A=G.flat().map(q0),d0=q0(S[0][0]),d1=q0(S[5][1]),an=-Math.atan2(d1[1]-d0[1],d1[0]-d0[0])*w,R0=p=>[p[0]*Math.cos(an)-p[1]*Math.sin(an),p[0]*Math.sin(an)+p[1]*Math.cos(an),p[2]],B=A.map(R0),x=B.map(p=>p[0]),y=B.map(p=>p[1]),lx=Math.min(...x),hx=Math.max(...x),ly=Math.min(...y),hy=Math.max(...y),k=Math.min(290/(hx-lx),136/(hy-ly),92),Q=p=>{const r=R0(q0(p));return[165+(r[0]-(lx+hx)/2)*k,85+(r[1]-(ly+hy)/2)*k,r[2]]};
 const o=G.map((f,i)=>[f,i,f.reduce((a,p)=>a+Q(p)[2],0)]).sort((a,b)=>b[2]-a[2]);return o.map(([f,i])=>pg(f.map(Q),i%2?'#e9f1ff':'#d5e3fb','b',1,'fill-opacity=".82"')).join('')+S.map(([a,b])=>ln(Q(a),Q(b),'r',2.8)).join('')},i:s=>{const a=s.k/10-1,b=2-s.k/10;return[['相鄰兩段',`${fx(a*Math.SQRT2,1)} a 和 ${fx(b*Math.SQRT2,1)} a`],['六段合計','約 '+fx(3*Math.SQRT2,1)+' a，沒有變']]},note:'紅線是橡皮筋。換一個切面位置再看，攤平後還是同樣長的直線。'});
/* 刀痕：一個面一條 */
D.marks=dm('一個面留下一條刀痕',{v:'0 0 330 170',s:{t:0,m:3,yaw:-58,pit:20},ch:[['m',['3 個面','4 個面','5 個面','6 個面']]],loop:['t',0,7.4,1],ed:s=>{s.t=0},init:s=>{s.L=[[[1,1,1],.8],[[1,.35,0],.75],[[1,1,1.6],1.4],[[1,1,1],1.5]].map(([n,c])=>sec(n,c))},d:s=>{const Q=Qc(s,92,[92,86]),P=s.L[s.m],n=P.length,k=Math.min(n,Math.floor(s.t)),f=Math.min(1,s.t-k);let h='';FC.forEach((q,i)=>{const at=P.findIndex((p,j)=>onF(p,P[(j+1)%n],q));if(at>=0&&at<=k&&(at<k||f<1)&&s.t<n)if(at==k)h+=pg(q.map(v=>Q(C[v])),'#ffe39a','n',0,'fill-opacity=".75"')});h+=box(Q,92,{op:.08});if(k>=n)h+=pg(P.map(Q),'b','n',0,'fill-opacity=".35"');P.forEach((p,j)=>{const b=P[(j+1)%n];if(j<k)h+=ln(Q(p),Q(b),'r',2.8);else if(j==k)h+=ln(Q(p),Q(add(p,mul(sub(b,p),f))),'r',2.8)});for(let j=0;j<n;j++)h+=rc(196+(j%3)*42,46+Math.floor(j/3)*44,34,34,j<k?'#ffe39a':'#fff','m',1.2)+(j<k?ln([200+(j%3)*42,74+Math.floor(j/3)*44],[226+(j%3)*42,54+Math.floor(j/3)*44],'r',2.4):'');return h+tx([256,30],'有刀痕的面',9.5,'m')},i:s=>[['切到的面',Math.min(s.m+3,Math.floor(s.t))+' 個'],['截面的邊',Math.min(s.m+3,Math.floor(s.t))+' 條']],note:'黃色是刀子正在穿過的面。刀痕接成一圈，截面就完成了。'});
/* 四腳椅：第四點上下移動 */
D.stool=dm('第四點要停在哪裡，整圈才是平的？',{v:'0 0 330 180',s:{t:0,b:9,c:7,yaw:-60,pit:16},rot:1,loop:['t',0,2,.3],sl:[['b','<i>h<sub>B</sub></i>',6,12,1,v=>v+' 公分'],['c','<i>h<sub>D</sub></i>',5,9,1,v=>v+' 公分']],d:s=>{const L=15,Q=Qc(s,104,[165,94]),h=[3,s.b,s.b+s.c-3,s.c],g=s.t<.35?s.t/.35:s.t<1.35?1:Math.max(0,1-(s.t-1.35)/.35),off=s.t<1.7?0:1;s.r=Math.min(15,s.t<.35||s.t>=1.35?h[2]-6*(1-(s.t<.35?g:g)):h[2]);if(s.t>=1.7)s.r=Math.max(0,h[2]-6*(1-0));const ok=Math.abs(s.r-h[2])<.05,Z=[[0,0,h[0]/L],[1,0,h[1]/L],[1,1,s.r/L],[0,1,h[3]/L]],q=Z.map(Q);s.ok=ok;return box(Q,104,{op:.05})+(ok?pg(q,'#bfe6cd','g',2.4,'fill-opacity=".7"'):pg([q[0],q[1],q[3]],'#cfe0fb','n',0,'fill-opacity=".85"')+pg([q[1],q[2],q[3]],'#f6d3b0','n',0,'fill-opacity=".85"')+ln(q[1],q[3],'m',1.2,DS)+pg(q,'n','o',2.2))+q.map((p,i)=>cr(p,3.6,i==2?'r':'b')+tx([p[0]+(p[0]<165?-10:10),p[1]-6],'PQRS'[i],10,i==2?'r':'b')).join('')},i:s=>[['$h_A+h_C$',fx(3+s.r,0)],['$h_B+h_D$',s.b+s.c],['整圈',s.ok?'是平的':'沿虛線折起來了']],note:'$h_A=3$，紅點 $R$ 上下移動。只有一個高度能讓四點貼在同一個平面上。'});
/* 旋轉的正立方體與影子 */
D.shadowSpin=dm('轉動正立方體，影子什麼時候最大？',{v:'0 0 330 180',s:{t:0},loop:['t',0,1,.11],d:s=>{/* 光線由上往下；先轉到頂點朝上，再倒回來 */const u=s.t,w=u<.4?u/.4:u<.6?1:1-(u-.6)/.4,e=w*w*(3-2*w),ax=unit([1,-1,0]),an=Math.acos(1/Math.sqrt(3))*e,V8=C.map(p=>rotA(cen5(p),[0,0,0],ax,an)),Q=prj({yaw:-30,pit:24},70,[165,72]),W=V8,nz=[[1,0,0],[0,1,0],[0,0,1]].map(a=>Math.abs(rotA(a,[0,0,0],ax,an)[2]));s.a=sumA(nz);const up=Object.assign(p=>Q(p),{k:74}),g=V8.map(p=>[p[0],p[1],-1.05]),pr2=g.map(p=>Q(p)),H=(()=>{const P=pr2.map(p=>[p[0],p[1]]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=q=>{const r=[];for(const p of q){while(r.length>1&&c(r.at(-2),r.at(-1),p)<=1e-6)r.pop();r.push(p)}r.pop();return r};return[...h(P),...h([...P].reverse())]})();let o=pg([[-1.35,-1.35],[1.35,-1.35],[1.35,1.35],[-1.35,1.35]].map(([x,y])=>Q([x*.95,y*.95,-1.05])),'#fbf6e6','#d9c78f',1);o+=pg(H,'#7d8796','n',0,'fill-opacity=".75"');[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]].forEach(([x,y])=>o+=arw(Q([x,y,.75]),Q([x,y,.35]),'#e0a526',1.6));return o+solid(W,FC,up,{fill:'#8fb0f5',op:.8,w:1.4,dash:0})},i:s=>[['影子面積',fx(s.a,2)+' a²'],['比一比',s.a>1.72?'最大，正六邊形':s.a<1.02?'最小，正方形':'介於兩者之間']],note:'光線由正上方照下來。平放時影子是 1 a²，頂點朝上時約 1.73 a²。'});}

/* 照片疊圖：黃鐵礦 */
});
