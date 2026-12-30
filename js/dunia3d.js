// Dunia 3D: satu pulau per mata pelajaran. Tanpa WebGL, papan 2D dipakai.
(()=>{
if(!window.THREE)return;
let R;try{R=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"})}catch(e){return}
const T=THREE,S=new T.Scene(),C=new T.PerspectiveCamera(50,2,.5,2000),V=(x,y,z)=>new T.Vector3(x,y,z);
R.setPixelRatio(1);
{const c=document.createElement("canvas");c.width=4;c.height=256;const g=c.getContext("2d"),l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,"#2f8fe0");l.addColorStop(.7,"#9fdcff");l.addColorStop(1,"#fff0cf");g.fillStyle=l;g.fillRect(0,0,4,256);S.background=new T.CanvasTexture(c)}S.fog=new T.Fog(0xcdeeff,300,1500);
S.add(new T.HemisphereLight(0xdff3ff,0x4a6b3a,.75));
const sun=new T.DirectionalLight(0xfff0cc,.9);S.add(sun,sun.target);
const mats={},mat=(c,o)=>mats[c+JSON.stringify(o||0)]||(mats[c+JSON.stringify(o||0)]=new T.MeshLambertMaterial(Object.assign({color:c},o&&o.transparent?{transparent:true,opacity:o.opacity}:{},o&&o.side?{side:o.side}:{})));
let W=new T.Group();
function M(g,c,x,y,z,par=W,o){const m=new T.Mesh(g,mat(c,o));m.position.set(x,y,z);par.add(m);return m}
const cyl=(a,b,h,s=16)=>new T.CylinderGeometry(a,b,h,s),box=(x,y,z)=>new T.BoxGeometry(x,y,z),cone=(r,h,s=12)=>new T.ConeGeometry(r,h,s),ball=r=>new T.SphereGeometry(r,12,9);
const wave={value:0},sm=new T.MeshPhongMaterial({color:0x1299c2,shininess:70,flatShading:true});
sm.onBeforeCompile=s=>{s.uniforms.t=wave;s.vertexShader="uniform float t;\n"+s.vertexShader.replace("#include <begin_vertex>","vec3 transformed=vec3(position);vec4 wp=modelMatrix*vec4(position,1.);transformed.z+=sin(wp.x*.25+t*1.3)*.22+cos(wp.z*.3+t)*.18;")};
const sea=new T.Mesh(new T.PlaneGeometry(1600,1600,160,160),sm);sea.rotation.x=-Math.PI/2;S.add(sea);
function palm(x,z){for(let i=0;i<5;i++)M(cyl(.18,.25,.8,8),0x8a5a2b,x+i*i*.04,1.8+i*.75,z);for(let i=0;i<7;i++){const h=new T.Group();h.position.set(x+.65,5.2,z);h.rotation.y=i*.9;W.add(h);const l=M(cone(.4,2.6,5),i%2?0x1f8a3b:0x2fa84a,1.1,-.15,0,h);l.rotation.z=-1.85;l.scale.z=.2}}
const house=(x,z,c)=>{M(box(2.4,1.8,2.2),0xf2dfb8,x,2.3,z);M(cone(2.1,1.5,4),c,x,3.95,z).rotation.y=Math.PI/4;M(box(.6,1,.1),0x5d3a1a,x,1.9,z+1.12)};
const flag=(x,z)=>{M(cyl(.1,.1,6),0xdddddd,x,4.4,z);M(box(1.8,.6,.1),0xe53935,x+.9,7,z);M(box(1.8,.6,.1),0xffffff,x+.9,6.4,z)};
const deco=[ // urut sesuai mata pelajaran
(x,z)=>{M(cyl(3,3.2,.6),0xe8dcc0,x,1.7,z);for(let i=0;i<6;i++)M(cyl(.2,.2,3),0xffffff,x+Math.cos(i)*2.4,3.4,z+Math.sin(i)*2.4);M(new T.SphereGeometry(3,20,10,0,6.3,0,1.57),0x2e9e8f,x,4.8,z)},
(x,z)=>{M(box(6,3,3),0xcfc6b4,x,2.9,z);[-3.5,3.5].forEach(d=>{M(cyl(.9,1.1,4.5),0xcfc6b4,x+d,3.6,z);M(cone(1.3,1.6),0xc0392b,x+d,6.6,z)});flag(x,z)},
(x,z)=>{house(x-4,z,0xc0563b);house(x,z-1.5,0x3b7ac0);house(x+4,z,0xd9a02b)},
(x,z)=>[[0,10],[4.5,7],[-4,6]].forEach(([d,h])=>{M(cone(3.6,h,14),0x7d7468,x+d,1.4+h/2,z);M(cone(1.23,h*.34,14),0xffffff,x+d,1.45+h*.84,z)}),
(x,z)=>{M(box(6,6,2),0x6f7a72,x,4.4,z-2);M(box(1.8,6,.3),0xbdefff,x,4.4,z-.9,W,{transparent:true,opacity:.75});M(cyl(3.2,3.2,.2,28),0x35c4e8,x,1.55,z+1,W,{roughness:.1})},
(x,z)=>{M(cyl(1.3,1.7,8),0xd9c7a0,x,5.4,z);M(cyl(.9,.9,.2),0xffffff,x,8,z+1.4).rotation.x=1.57;M(cone(1.8,2.4,4),0x2c4a8a,x,10.6,z)},
(x,z)=>{[-4,4].forEach(d=>{[-1.5,1.5].forEach(e=>M(cyl(.15,.15,2.4),0xffffff,x+d,2.6,z+e));M(box(.2,.2,3.2),0xffffff,x+d,3.8,z)});M(ball(.8),0xffffff,x,2.2,z)},
(x,z)=>[0xe53935,0xfdd835,0x1e88e5,0x8e24aa].forEach((c,i)=>{M(cyl(.3,.5,2),0x9b9588,x-4+i*2.7,2.4,z);M(new T.OctahedronGeometry(1.1),c,x-4+i*2.7,4.4,z)}),
(x,z)=>{[-2.5,2.5].forEach(d=>[-1.5,1.5].forEach(e=>M(cyl(.2,.2,2.6),0x6b4423,x+d,2.7,z+e)));M(cone(5,1.6,4),0x8a3b22,x,4.6,z).rotation.y=.785;M(cone(2.6,2.4,4),0x6e2d18,x,6,z).rotation.y=.785}];
function label(text,p,sx,sy){const c=document.createElement("canvas");c.width=512;c.height=96;const g=c.getContext("2d");g.font="bold 46px sans-serif";g.textAlign="center";g.lineWidth=9;g.strokeStyle="#fff";g.strokeText(text,256,62);g.fillStyle="#173b2f";g.fillText(text,256,62);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));s.scale.set(sx,sy,1);s.position.copy(p);W.add(s)}
const tc={Q:0x3fa9f5,M:0xff8a3d,X:0xb05cff,B:0xffe14d,R:0xe5483f,H:0xffc107,J:0xa9713f,F:0xffffff};
let rad=14,centers=[],spots=[],gems=[],wkey="",span=80,mid=V(0,0,0);
function build(){if(!G.seed)G.seed=1+rnd(99999);const key=G.m.join()+"|"+per()+"|"+G.seed;if(key==wkey)return;wkey=key;S.remove(W);W=new T.Group();S.add(W);centers=[];spots=[];gems=[];
const n=per();rad=Math.max(14,n*1.1);const D=rad*2+30;let s=G.seed*7919;const rn=()=>(s=s*16807%2147483647)/2147483647;let head=rn()*6.28;centers=[V(0,1.4,0)];
for(let i=1;i<=G.m.length;i++){const p=centers[i-1];let c,t=0;do{const an=head+(rn()-.5)*2.4+(t>20?rn()*6.28:0),d=D*(1+rn()*.35)*(1+Math.floor(t/60)*.3);c=p.clone().add(V(Math.cos(an)*d,0,Math.sin(an)*d));t++}while(centers.some(o=>o.distanceTo(c)<D));head=Math.atan2(c.z-p.z,c.x-p.x);centers.push(c)}
for(let j=0;j<18;j++){const c=centers[j%centers.length],an=rn()*6.28,d=rad+22+rn()*40,x=c.x+Math.cos(an)*d,z=c.z+Math.sin(an)*d;if(centers.every(o=>Math.hypot(o.x-x,o.z-z)>rad+20)){const r=2+rn()*3;M(cyl(r,r+1.5,1.2,11),0xf0dca0,x,.6,z);if(j%3)palm(x,z);else M(ball(r*.6),0x7d7468,x,1.2,z)}}

G.m.forEach((m,i)=>{const c=centers[i],nx=centers[i+1],pv=centers[i-1],sudut=v=>Math.atan2(v.z-c.z,v.x-c.x),a0=pv?sudut(pv):nx?sudut(nx)+Math.PI:Math.PI;
let sw=nx?(sudut(nx)-a0+Math.PI*4)%(Math.PI*2):Math.PI*1.5;if(sw<Math.PI)sw-=Math.PI*2;sw=Math.sign(sw)*Math.min(Math.abs(sw),Math.PI*1.7);
[[rad+1.5,rad+3,.8,0xf6e3ab,.4],[rad,rad+1,.8,0x46a852,1]].forEach(([a,b,h,color,y])=>{const g=cyl(a,b,h,64),q=g.attributes.position;for(let j=0;j<q.count;j++){const an=Math.atan2(q.getZ(j),q.getX(j)),f=1+.06*Math.sin(an*3+i)+.03*Math.sin(an*7);q.setX(j,q.getX(j)*f);q.setZ(j,q.getZ(j)*f)}g.computeVertexNormals();M(g,color,c.x,y,c.z)});
deco[m](c.x,c.z);label(MP[m],V(c.x,13,c.z),16,3);
for(let j=0;j<8;j++){const an=j*.785+.3,x=c.x+Math.cos(an)*rad*.85,z=c.z+Math.sin(an)*rad*.85;if(j%2)palm(x,z);else M(ball(.8),0x2e7d32,x,1.6,z).scale.y=.7}
for(let k=0;k<n;k++){const an=a0+sw*k/(n-1),rr=rad*(.72+(k%2)*.05);spots.push(V(c.x+Math.cos(an)*rr,1.75,c.z+Math.sin(an)*rr))}});
spots.forEach((p,j)=>{const t=tile(j+1);M(cyl(.9,1.1,.4),0x9b9588,p.x,1.55,p.z);M(cyl(.7,.75,.2,24),tc[t],p.x,1.82,p.z,W,{metalness:.3,roughness:.35});label(TY[t]+(j+1),V(p.x,2.5,p.z+1.3),6,1.1);
if("BHF".includes(t))gems.push(M(new T.OctahedronGeometry(.45),tc[t],p.x,4.4,p.z))});
const h=centers[G.m.length],hr=rad*.85;M(cyl(hr+1.5,hr+3,.8,48),0xf6e3ab,h.x,.4,h.z);M(cyl(hr,hr+1,.8,48),0x46a852,h.x,1,h.z);
M(box(4,2,2.6),0x8d5524,h.x,2.4,h.z);M(box(4,.4,2.6),0x8d5524,h.x,4.3,h.z-1.7).rotation.x=1.1;[-1.6,0,1.6].forEach(d=>M(box(.25,2.1,2.7),0xffc107,h.x+d,2.4,h.z));
for(let j=0;j<40;j++)M(cyl(.45,.45,.15,10),0xffd54f,h.x+Math.cos(j*2.4)*(j%7)*.28,3.45+(j%5)*.12,h.z+Math.sin(j*2.4)*(j%5)*.22);
[0xe53935,0x29b6f6,0x66bb6a].forEach((c,j)=>M(new T.OctahedronGeometry(.6),c,h.x-1.2+j*1.2,4.2,h.z));for(let j=0;j<7;j++)palm(h.x+Math.cos(j*.9+3)*hr*.8,h.z+Math.sin(j*.9+3)*hr*.8);label("Pulau Harta Karun",V(h.x,10,h.z),16,3);
const bb=new T.Box3().setFromPoints(centers);bb.getCenter(mid);span=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)+rad*3;
sun.target.position.copy(mid);sun.position.copy(mid).add(V(60,120,50));bake()}
function bake(){W.updateMatrixWorld(true);const by=new Map(),dead=[];W.traverse(o=>{if(o.isMesh&&!gems.includes(o)){const g=o.geometry.toNonIndexed().applyMatrix4(o.matrixWorld);if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(g);dead.push(o)}});dead.forEach(o=>o.parent.remove(o));
by.forEach((list,m)=>{const g=new T.BufferGeometry();["position","normal"].forEach(k=>{const a=new Float32Array(list.reduce((s,x)=>s+x.attributes[k].array.length,0));let i=0;list.forEach(x=>{a.set(x.attributes[k].array,i);i+=x.attributes[k].array.length});g.setAttribute(k,new T.BufferAttribute(a,3))});W.add(new T.Mesh(g,m))})}
// 0 penjelajah,1 putri,2 ilmuwan,3 hutan,4 laut,5 pendaki,6 arkeolog,7 penemu
function hero(color,t){const g=new T.Group(),P=(geo,c,x,y,z,o)=>M(geo,c,x,y,z,g,o),legs=[-.25,.25].map(x=>{const h=new T.Group();h.position.set(x,.8,0);g.add(h);M(box(.3,.8,.35),[0x39465c,0xf1c27d,0x333333,0x4e5b31,0x1d3557,0x5d4037,0x8d6e63,0x37474f][t],0,-.4,0,h);return h});
P(new T.TorusGeometry(.85,.12,6,24),color,0,.1,0).rotation.x=1.57;
P(cyl(.42,t==1?.85:.55,1),[0xc9a227,0xec407a,0xffffff,0x2e7d32,0x1e5aa8,0xef6c00,0xa1887f,0x6a4c93][t],0,1.3,0);P(ball(.48),0xf1c27d,0,2.25,0);[-.17,.17].forEach(x=>P(ball(.07),0x222222,x,2.3,.45));
const hat=(c,r,h,brim)=>{if(brim)P(cyl(brim,brim,.09),c,0,2.6,0);P(cyl(r*.85,r,h),c,0,2.6+h/2,0)},hair=c=>P(new T.SphereGeometry(.54,12,8,0,6.3,0,1.3),c,0,2.3,-.04);
if(t==0){hat(0xd7b56d,.45,.4,.75);P(box(.6,.7,.35),0x6b4423,0,1.4,-.55)}
if(t==1){hair(0x4e2a14);P(box(.8,.9,.2),0x4e2a14,0,1.95,-.42);[-.2,.2].forEach(x=>P(cone(.2,.35,6),0xff1744,x,2.85,0).rotation.z=x<0?-1.57:1.57)}
if(t==2){hair(0x222222);[-.18,.18].forEach(x=>P(new T.TorusGeometry(.14,.03,6,16),0x111111,x,2.3,.5));P(cyl(.12,.22,.4),0x00e676,.7,1.3,.2)}
if(t==3){hat(0x5d4037,.42,.45,.9);P(cyl(.06,.06,2),0x8a5a2b,.75,1.1,0);P(ball(.25),0x66bb6a,.75,2.1,0)}
if(t==4){hat(0xffffff,.5,.35);P(cyl(.52,.52,.12),0x0d2b5c,0,2.68,0);P(new T.TorusGeometry(.33,.11,8,18),0xe53935,0,1.35,.58)}
if(t==5){P(new T.SphereGeometry(.56,12,8,0,6.3,0,1.45),0xfdd835,0,2.35,0);P(box(.9,1.2,.5),0x2e7d32,0,1.6,-.65);P(cyl(.04,.04,2),0xbbbbbb,.75,1,.1)}
if(t==6){hat(0x6d4c2f,.4,.5,.7);P(cyl(.06,.06,1.4),0x8a5a2b,.72,1.2,.1);P(box(.35,.45,.08),0x9e9e9e,.72,.4,.1)}
if(t==7){hair(0xd84315);[-.2,.2].forEach(x=>P(cyl(.16,.16,.15),0x00bcd4,x,2.66,.38).rotation.x=1.2);P(box(.14,.9,.14),0xb0bec5,.7,1.3,.2);P(new T.TorusGeometry(.2,.08,6,12,4.7),0xb0bec5,.7,1.9,.2)}
g.userData.legs=legs;S.add(g);return g}
const ship=new T.Group();S.add(ship);
M(cyl(2.6,1.5,1.4,14),0x8a5328,0,.2,0,ship).scale.z=.55;M(cyl(.12,.12,5.5),0x5d3a1a,0,3.2,0,ship);
M(new T.CylinderGeometry(2.2,2.2,3.2,16,1,true,-.8,1.6),0xfff6e0,0,3.8,-1.8,ship,{side:T.DoubleSide});M(box(1.2,.5,.06),0xe53935,.65,5.7,0,ship);
let cages=[],heroes=[],hk="",anim=null,focus=V(0,0,0),wide=false,last=0;
const off=i=>V(i%2?.55:-.55,0,i>1?.5:-.3),beside=(n,i)=>spots[n-1].clone().add(off(i));
const dock=(a,b)=>centers[a].clone().add(centers[b].clone().sub(centers[a]).setY(0).normalize().multiplyScalar(rad*1.15+3)).setY(.6);
const walkTime=(a,b)=>Math.min(5000,Math.max(1200,a.distanceTo(b)*160));let nb,sfx=0,demo=false;
function noise(freq,dur,vol){if(!opt.on||!AC||!opt.vol)return;if(!nb){nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const o=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;o.buffer=nb;f.type="lowpass";f.frequency.value=freq;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol*opt.vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(f).connect(g).connect(AC.destination);o.start(t,Math.random());o.stop(t+dur)}
function go(dur,pts,riders,sail,done){sfx=0;anim={t:performance.now(),dur,path:new T.CatmullRomCurve3(pts,false,"catmullrom",.2),riders,sail,done}}
function voyage(a,b,riders,done){const side=b.clone().sub(a).cross(V(0,1,0)).normalize().multiplyScalar(9);go(Math.max(4000,a.distanceTo(b)*80),[a,a.clone().lerp(b,.5).add(side),b],riders,true,done)}
function loop(t){requestAnimationFrame(loop);const el=R.domElement;if(!el.isConnected){last=t;return}const dt=Math.min(.05,(t-last)/1000);last=t;const now=t/1000;
const w=el.parentNode.clientWidth,h=el.parentNode.clientHeight,pr=Math.min(1,1920/w);if(el.width!=Math.floor(w*pr)||el.height!=Math.floor(h*pr)){R.setPixelRatio(pr);R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix()}
let sailing=false;
if(anim){const a=anim,u=Math.min(1,Math.max(0,(t-a.t)/a.dur)),e=a.sail?u*u*(3-2*u):u,p=a.path.getPoint(e),d=a.path.getTangent(e),yaw=Math.atan2(d.x,d.z);sailing=a.sail;
if(now>sfx){if(a.sail){noise(550,1.4,1.2);if(!a.horn&&opt.on&&AC){a.horn=1;note(147,1.3,opt.vol*.5);note(110,1.3,opt.vol*.5)}sfx=now+.9}else{noise(1100,.13,1.6);sfx=now+.38}}
if(a.sail){p.y=.6+Math.sin(now*2.5)*.12;ship.position.copy(p);ship.rotation.set(Math.sin(now*2)*.03,yaw-Math.PI/2,0);a.riders.forEach((r,i)=>{r.position.copy(p).add(off(i).multiplyScalar(1.6));r.position.y+=.8;r.rotation.y=yaw})}
else a.riders.forEach(r=>{r.position.copy(p);r.position.y+=Math.abs(Math.sin(now*8.3))*.15;r.rotation.y=yaw;r.userData.legs.forEach((l,i)=>l.rotation.x=Math.sin(now*8.3+i*Math.PI)*.6)});
focus.copy(p);if(u==1){anim=null;a.riders.forEach(r=>r.userData.legs.forEach(l=>l.rotation.x=0));a.done()}}
const sp=wide?mid:focus;sea.position.set(sp.x,0,sp.z);wave.value=now;heroes.forEach((r,i)=>{if(r.userData.senang)r.position.y=1.4+Math.abs(Math.sin(now*6+i))*1.2});
gems.forEach((g,i)=>{g.rotation.y=now*1.5;g.position.y=4.4+Math.sin(now*2+i)*.25});
const look=wide?mid:focus,zoom=Math.max(1,1.2/C.aspect),cam=look.clone().add((wide?V(0,span*.85,span*.7):sailing?V(0,19,30):V(0,15,23)).multiplyScalar(zoom)),f=1-Math.exp(-dt*3);
if(demo){const an=now*.07,r=rad*3.4*zoom,c=centers[0];C.position.set(c.x+Math.cos(an)*r,rad*1.5*zoom,c.z+Math.sin(an)*r);C.lookAt(c);ship.position.set(c.x+Math.cos(-an*2)*(rad+9),.6,c.z+Math.sin(-an*2)*(rad+9));ship.rotation.y=an*2-Math.PI/2;R.render(S,C);return}
C.position.lerp(cam,f);aim.lerp(look,1-Math.exp(-dt*7));C.lookAt(aim);R.render(S,C)}
const aim=V(0,0,0),draw2d=draw,land_=window.land;
draw=function(){draw2d();demo=false;const bg=$("#bg");if(bg)bg.remove();build();const b=$("#board");b.innerHTML="";b.style.cssText="min-width:0;aspect-ratio:auto;height:65vh;min-height:300px;overflow:hidden;background:#8fd3ff";b.appendChild(R.domElement);
const v=document.createElement("button");v.textContent="🗺️ Peta / Dekat";v.onclick=()=>wide=!wide;$("#roll").after(v);anim=null;
const k=G.p.map(p=>p.w+p.c).join();if(k!=hk){heroes.forEach(h=>S.remove(h));heroes=G.p.map(p=>hero(p.w,CH.indexOf(p.c)));hk=k}
G.p.forEach((p,i)=>{heroes[i].position.copy(p.done?diHarta(i):beside(p.pos,i));heroes[i].rotation.y=0;heroes[i].userData.senang=p.done});
cages.forEach(c=>S.remove(c));cages=G.p.map((p,i)=>{const g=new T.Group();if(p.jail>0){g.position.copy(beside(p.pos,i));for(let j=0;j<8;j++)M(cyl(.07,.07,3.4,6),0x333333,Math.cos(j*.785),1.7,Math.sin(j*.785),g);M(cone(1.4,.7,8),0x333333,0,3.7,0,g)}S.add(g);return g});
const away=centers[1]?centers[0].clone().sub(centers[1]).setY(0).normalize():V(-1,0,0),d=centers[0].clone().addScaledVector(away,rad*1.15+3).setY(.6);ship.position.copy(d);ship.rotation.set(0,0,0);focus.copy(heroes[G.turn].position);
if(G.p.every(p=>p.pos==1&&!p.all&&!p.pt)&&G.turn==0){const btn=$("#roll");btn.disabled=true;const start=d.clone().addScaledVector(away,28);focus.copy(start);aim.copy(start);C.position.copy(start).add(V(0,19,30));
voyage(start,d,heroes,()=>go(walkTime(d,beside(1,0)),[d.clone(),beside(1,0)],heroes,false,()=>{G.p.forEach((p,i)=>heroes[i].position.copy(beside(1,i)));btn.disabled=false}))}};
step=function(n){const i=G.turn,p=G.p[i],me=[heroes[i]];if(n<=0)return setTimeout(()=>{if(document.body.className=="game")land_()},120);
const a=isle(p.pos),room=(a+1)*per()-p.pos;
if(room>0){const k=Math.min(n,room),pts=[heroes[i].position.clone()];for(let j=1;j<=k;j++)pts.push(beside(p.pos+j,i));p.pos+=k;go(800*k,pts,me,false,()=>step(n-k))}
else{const d1=dock(a,a+1),d2=dock(a+1,a);ship.position.copy(d1);go(walkTime(heroes[i].position,d1),[heroes[i].position.clone(),d1.clone()],me,false,()=>{voyage(d1,d2,me,()=>{p.pos++;go(walkTime(d2,beside(p.pos+1,i)),[d2.clone(),beside(p.pos,i)],me,false,()=>step(n-1))})})}};
const home2d=home;
home=function(){home2d();anim=null;const old=G;G={k:5,m:[3,4,2,5],seed:11,p:[]};build();G=old;cages.forEach(c=>S.remove(c));heroes.forEach(h=>S.remove(h));heroes=[];hk="";demo=true;
let bg=$("#bg");if(!bg){bg=document.createElement("div");bg.id="bg";document.body.appendChild(bg)}bg.appendChild(R.domElement);document.querySelectorAll("#app .sun,#app p[style]").forEach(e=>e.remove());const c=$("#app .card");c.style.cssText="margin-top:8vh;background:#fff8e6e6"};
geser=function(p,to,done){const i=G.p.indexOf(p),me=[heroes[i]];if(cages[i])cages[i].visible=false;
if(p.pos==to)return setTimeout(()=>{if(document.body.className=="game")done()},600);
const d=Math.sign(to-p.pos),a=isle(p.pos),room=Math.abs((d>0?(a+1)*per():a*per()+1)-p.pos);
if(room){const k=Math.min(Math.abs(to-p.pos),room),pts=[heroes[i].position.clone()];for(let j=1;j<=k;j++)pts.push(beside(p.pos+j*d,i));p.pos+=k*d;go(800*k,pts,me,false,()=>geser(p,to,done))}
else{const d1=dock(a,a+d),d2=dock(a+d,a);ship.position.copy(d1);go(walkTime(heroes[i].position,d1),[heroes[i].position.clone(),d1.clone()],me,false,()=>voyage(d1,d2,me,()=>{p.pos+=d;go(walkTime(d2,beside(p.pos,i)),[d2.clone(),beside(p.pos,i)],me,false,()=>geser(p,to,done))}))}};
keHarta=function(p,done){const i=G.p.indexOf(p),me=[heroes[i]],L=G.m.length,d1=dock(L-1,L),d2=dock(L,L-1);ship.position.copy(d1);if(cages[i])cages[i].visible=false;toast("⛵ Menuju Pulau Harta Karun!");
go(walkTime(heroes[i].position,d1),[heroes[i].position.clone(),d1.clone()],me,false,()=>voyage(d1,d2,me,()=>go(walkTime(d2,diHarta(i)),[d2.clone(),diHarta(i)],me,false,()=>{heroes[i].userData.senang=true;done()})))};
const diHarta=i=>centers[G.m.length].clone().add(V((i-1.5)*1.7,0,4));
requestAnimationFrame(loop);home();
})();
