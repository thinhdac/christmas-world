const S=(u,a,b)=>Math.min(1,Math.max(0,(u-a)/(b-a))),io=x=>.5-Math.cos(Math.PI*x)/2,oc=x=>1-(1-x)**3,V=(x,y,z)=>new T.Vector3(x,y,z),P=girl.position,tmp=V(0,0,0),look=V(0,1.6,0),vel=V(0,0,0),hid=i=>$(i).classList.contains('hide'),show=(i,on)=>$(i).classList.toggle('hide',!on);
let yaw=0,pitch=.35,dragged=0,vy=0,phase=0,sprint=false,cu=-1,idle=0,ttr=0,ti=0,di=0;
document.head.insertAdjacentHTML('beforeend',`<style>#joy{width:130px;height:130px;touch-action:none;backdrop-filter:blur(5px)}#joy i{position:absolute;left:33px;top:33px;width:60px;height:60px;border-radius:50%;background:#fff6}#joy:active{box-shadow:0 0 28px #ffd97a}#pad{position:fixed;right:16px;bottom:24px;z-index:3;display:flex;gap:10px}#pad button{width:60px;height:60px;padding:0;border-radius:50%;background:#fff2;backdrop-filter:blur(6px);font-size:26px;touch-action:none}#pad button:active,#pad .on{transform:scale(.9);box-shadow:0 0 24px #ffd97a}#skip{position:fixed;right:16px;bottom:16px;z-index:4;background:#0006}</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="pad" class="hide"><button data-k="run" aria-label="Chạy nhanh">⚡</button><button data-k="jump" aria-label="Nhảy">▲</button><button data-k="use" aria-label="Tương tác">✋</button></div><button id="skip" class="hide" aria-label="Bỏ qua">⏭</button>');
$('hud').insertAdjacentHTML('afterbegin','<select id="q" aria-label="Chất lượng"><option value="0">Thấp</option><option value="1">Vừa</option><option value="2">Cao</option></select><button id="lock" aria-label="Khoá chuột">🖱</button>');
J.innerHTML='<i></i>';let jid=null;
const jm=e=>{if(e.pointerId!==jid)return;const r=J.getBoundingClientRect(),x=(e.clientX-r.x-65)/45,y=(e.clientY-r.y-65)/45,l=Math.max(1,Math.hypot(x,y));joy={x:x/l,y:y/l};J.firstChild.style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
J.onpointerdown=e=>{jid=e.pointerId;J.setPointerCapture(jid);jm(e)};J.onpointermove=jm;J.onpointerup=J.onpointercancel=()=>{jid=null;joy={x:0,y:0};J.firstChild.style.transform=''};
const cv=ren.domElement;let lx,ly,cid=null;
cv.addEventListener('pointerdown',e=>{cid=e.pointerId;lx=e.clientX;ly=e.clientY;dragged=0});
addEventListener('pointerup',e=>{if(e.pointerId===cid)cid=null});
addEventListener('pointermove',e=>{const k=document.pointerLockElement===cv;if(!k&&e.pointerId!==cid)return;const dx=k?e.movementX:e.clientX-lx,dy=k?e.movementY:e.clientY-ly;lx=e.clientX;ly=e.clientY;dragged+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.005;pitch=T.MathUtils.clamp(pitch+dy*.003,.1,.9)});
$('lock').onclick=()=>document.pointerLockElement?document.exitPointerLock():cv.requestPointerLock();
let prep=0;const jump=()=>{if(P.y<=0&&cu<0&&!prep&&!modal())prep=.001};
window.STOP=()=>{INPUT.clear();keys={};joy={x:0,y:0};jid=null;J.firstChild.style.transform='';vel.set(0,0,0)};
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&hid('talk'))jump();if(e.code==='Escape'&&cu>=0)cu=11},true);
document.querySelectorAll('#pad button').forEach(b=>b.onpointerdown=()=>{const k=b.dataset.k;if(k==='run')b.classList.toggle('on',sprint=!sprint);else if(k==='jump')jump();else if(!hid('talk'))advance();else{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}));keys.KeyE=false}});

photos.forEach(p=>solids.push([p.parent.position.x,p.parent.position.z,1]));solids.push([0,-78,4],[-6,-74,.9]);
girl.rotation.order='YXZ';
function control(dt){let{x,z}=INPUT.axis(joy),l=Math.hypot(x,z);
if(l<.15||modal()||state.step==='wait')x=z=l=0;
const k=(keys.ShiftLeft||keys.ShiftRight||sprint?8:4.6)/Math.max(1,l),c=Math.cos(yaw),s=Math.sin(yaw);
vel.lerp(tmp.set((x*c+z*s)*k,0,(z*c-x*s)*k),1-Math.exp(-dt*(l?9:24)));
P.x+=vel.x*dt;P.z+=vel.z*dt;if(prep&&(prep+=dt)>.09){vy=6.5;prep=0}vy-=18*dt;P.y=Math.max(0,P.y+vy*dt);if(!P.y)vy=Math.max(0,vy);
for(const[a,b,r]of solids){const dx=P.x-a,dz=P.z-b,d=Math.hypot(dx,dz),m=r+.35;if(d<m&&d>0){P.x=a+dx/d*m;P.z=b+dz/d*m}}
P.x=T.MathUtils.clamp(P.x,-16,16);P.z=T.MathUtils.clamp(P.z,village.visible?-72:-66,8);
const v=Math.hypot(vel.x,vel.z);if(v>.3){const a=Math.atan2(vel.x,vel.z)-girl.rotation.y;girl.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*10)}
phase+=v*dt*.25;walk(girl,v>.3,phase);girl.rotation.x=v*.012;
anim(girl,P.y>0?'jump':v>6?'sprint|run':v>3?'run':v>.3?'walk':'idle')}

const mixers=[];
function anim(p,n){const m=p.userData.mx;if(!m)return;const f=r=>m.clips.find(c=>new RegExp(r,'i').test(c.name)),c=f(n)||f('idle')||m.clips[0];if(!c||c===m.cur)return;const a=m.mix.clipAction(c).reset().play();if(m.cur)a.crossFadeFrom(m.mix.clipAction(m.cur),.25);m.cur=c}
for(const[k,p]of[['girl',girl],['boy',guy],['santa',santa]]){const url=C.models[k];if(url&&T.GLTFLoader)new T.GLTFLoader().load(url,g=>{const o=g.scene,b=new T.Box3().setFromObject(o);o.scale.setScalar(2.4/(b.max.y-b.min.y));p.children.forEach(c=>c.visible=false);p.add(o);o.traverse(n=>{n.castShadow=true;n.frustumCulled=false});const mix=new T.AnimationMixer(o);p.userData.mx={mix,clips:g.animations};mixers.push(mix)},undefined,()=>{})}

ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20});scene.add(sun.target);
scene.traverse(o=>{if(o.isMesh){const g=/Plane|Circle/.test(o.geometry.type);o.castShadow=!g;o.receiveShadow=g}});

const pos=[],ix=[];for(let b=0;b<5;b++){const a=R(0,6.3),ox=R(-.22,.22),oz=R(-.22,.22),h=R(.6,1.2),n=pos.length/3;for(let i=0;i<4;i++){const y=i/3,w=.045*(1-y*.85);for(const s of[-1,1])pos.push(ox+Math.cos(a)*w*s,y*h,oz+Math.sin(a)*w*s)}for(let i=0;i<3;i++){const j=n+i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}}
const gg=new T.InstancedBufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setIndex(ix);
const off=new Float32Array(72000);for(let i=0;i<72000;i+=4)off.set([R(0,40),R(0,40),R(.35,.75)*(Math.random()<.08?1.7:1),R(0,6.3)],i);gg.setAttribute('off',new T.InstancedBufferAttribute(off,4));
const trail=[...Array(10)].map(()=>V(999,999,0)),U={t:{value:0},c:{value:new T.Vector2()},tr:{value:trail},snow:{value:0},fogc:{value:scene.background},light:{value:1}};
const grass=new T.Mesh(gg,new T.ShaderMaterial({uniforms:U,side:2,vertexShader:`attribute vec4 off;uniform float t,snow;uniform vec2 c;uniform vec3 tr[10];varying float h,tint,gust,dist;
void main(){vec2 w=mod(off.xy-c+20.,40.)-20.+c;
float s=off.z*(1.-smoothstep(16.,20.,max(abs(w.x-c.x),abs(w.y-c.y))))*smoothstep(.7,1.6,abs(w.x-sin(w.y/8.)))*(.7+.3*sin(w.x*.45)*cos(w.y*.37));
s*=mix(1.,smoothstep(11.,14.,distance(w,vec2(0.,-78.))),snow);
vec3 p=position;float a=cos(off.w),b=sin(off.w);p.xz=mat2(a,b,-b,a)*p.xz;p*=s;float k=position.y*position.y*s;
gust=pow(.5+.5*sin(w.x*.25+w.y*.18-t*1.6),3.);
p.xz+=vec2(1.,.4)*(sin(t*2.2+w.x*.8+w.y*.6)*.09+gust*.45)*k;
float push=0.;vec2 dir=vec2(0.);for(int i=0;i<10;i++){vec2 d=w-tr[i].xy;float f=max(0.,1.-length(d)/1.4)*tr[i].z;if(f>push){push=f;dir=normalize(d+.001);}}
p.xz+=dir*push*k*.9;p.y-=min(push,1.)*k*.55;p.xz+=w;
h=position.y;tint=fract(sin(dot(off.xy,vec2(12.9,78.2)))*437.5);vec4 m=viewMatrix*vec4(p,1.);dist=-m.z;gl_Position=projectionMatrix*m;}`,
fragmentShader:`uniform vec3 fogc;uniform float light;varying float h,tint,gust,dist;void main(){vec3 col=mix(vec3(.06,.22,.14),mix(vec3(.3,.58,.27),vec3(.62,.76,.34),tint),h)+vec3(.5,.4,.2)*h*h*h*gust*.6;gl_FragColor=vec4(mix(col*light,fogc,smoothstep(25.,85.,dist)),1.);}`}));grass.frustumCulled=false;scene.add(grass);

const fl=new T.InstancedMesh(ball(.07),new T.MeshBasicMaterial(),600),ob=new T.Object3D();for(let i=0;i<600;i++){const z=R(-65,8);ob.position.set(Math.sin(z/8)+(i%2?1:-1)*R(1.3,14),R(.35,.65),z);ob.updateMatrix();fl.setMatrixAt(i,ob.matrix);fl.setColorAt(i,new T.Color(['#ffffff','#ffe066','#ff9ac1','#c59bff'][i%4]))}scene.add(fl);
const gc=document.createElement('canvas');gc.width=gc.height=64;const gx=gc.getContext('2d'),gr=gx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff');gr.addColorStop(.25,'#fffa');gr.addColorStop(1,'#fff0');gx.fillStyle=gr;gx.fillRect(0,0,64,64);const tex=new T.CanvasTexture(gc);
const spr=(c,s,p=scene)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,color:c,blending:T.AdditiveBlending,depthWrite:false}));m.scale.setScalar(s);p.add(m);return m};
flies.visible=false;
const ff=[...Array(90)].map((_,i)=>{const s=spr(i%3?'#ffe27a':'#c8ff7a',.35);s.userData={h:V(R(-12,12),R(.5,3),R(-66,6)),a:R(0,9)};return s});
const dust=[...Array(24)].map(()=>{const s=spr('#fff2b0',.2);s.visible=false;return s});
const bf=[...Array(12)].map((_,i)=>{const g=G(),r=R(.13,.21),w=[-1,1].map(s=>{const p=G(0,0,g),m=M(new T.CircleGeometry(r,10),['#ff9ac1','#8fd3ff','#ffd166','#c59bff'][i%4],s*r,0,0,p,true);m.rotation.x=-1.57;m.material.side=2;return p});g.userData={w,h:V(R(-8,8),0,-6-i*4.6),a:R(0,9),up:0};return g});

const tree=G(0,0,village),mat=c=>new T.MeshStandardMaterial({color:c,roughness:.85,side:2});
function needles(n,y,w){const a=[],col=[],cs=['#155232','#0b351f','#1f6a3b','#2b5a2a'].map(c=>new T.Color(c));for(let i=0;i<n;i++){const k=i%8,x=Math.random();let px=x,pz=0;if(k){const b=k/8.5,l=(1-b)*.38+.07;px=b+x*l*.7;pz=(k%2?1:-1)*x*l}const h=y+R(-.035,.035)-px*px*.04,c=cs[Math.random()*4|0];a.push(px-.03,h,pz,px+.03,h,pz,px+R(.03,.1),h+R(-.08,.07),pz+R(-w,w));for(let j=0;j<3;j++)col.push(c.r,c.g,c.b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
const ng=needles(440,0,.085),sg=needles(60,.06,.05),green=new T.MeshLambertMaterial({vertexColors:true,side:2,emissive:'#020a05'}),white=new T.MeshLambertMaterial({color:'#dbe8f6',side:2}),br=[];
const trunk=M(new T.CylinderGeometry(.12,.55,9.2,8).translate(0,4.6,0),'#4a2f1e',0,0,0,tree);
for(let k=0;k<14;k++)for(let j=0,n=13-(k>>1);j<n;j++){const b=G(0,0,tree);b.position.y=1.2+k*.66+R(-.15,.15);b.rotation.set(0,j/n*6.283+k*.5,0,'YZX');b.add(new T.Mesh(ng,green));if(br.length%3===0)b.add(new T.Mesh(sg,white));b.userData={k,len:4.6*(1-k/15)+.3,a:R(0,9)};br.push(b)}
const surf=(h,a,f)=>{const r=(4.6*(1-h*13/15)+.3)*f;return V(Math.cos(a)*r,1.2+h*8.6-r*.15,Math.sin(a)*r)};
const lights=[...Array(110)].map((_,i)=>{const s=spr(i%4?'#ffcf6b':'#fff3d0',.5,tree);s.position.copy(surf(i/110,i*2.4,.95));return s});
const baubles=[...Array(45)].map((_,i)=>{const h=R(0,.95),m=new T.Mesh(ball(.2),new T.MeshStandardMaterial({color:['#c8202f','#f2c14e','#dfe8f5'][i%3],metalness:.3,roughness:.25,emissive:'#221000'}));m.position.copy(surf(h,i*1.9,.92));m.userData={x:m.position.x,h};tree.add(m);return m});
const rib=M(new T.TubeGeometry(new T.CatmullRomCurve3([...Array(80)].map((_,i)=>surf(i/79,i*.42,1.1))),400,.06,5),'#ffd97a',0,0,0,tree,true);Object.assign(rib.material,{transparent:true,opacity:.8,blending:T.AdditiveBlending});
const sh=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.38:.9;sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
const star=M(new T.ExtrudeGeometry(sh,{depth:.15,bevelEnabled:false}),'#ffd54a',0,11,0,tree,true),halo=spr('#ffd97a',3,tree),sparks=[...Array(10)].map((_,i)=>spr('#ffd97a',1.1-i*.1,tree)),meteor=spr('#ffffff',.7,village);
const ring=M(new T.RingGeometry(.9,1,48),'#ffd97a',0,.08,0,tree,true);ring.rotation.x=-1.57;ring.material.transparent=true;
Object.assign(M(new T.CircleGeometry(13,48),'#a9bbd6',0,.04,0,village),{receiveShadow:true}).rotation.x=-1.57;
const warm=new T.PointLight('#ffb84d',0,25);warm.position.set(0,4,4);tree.add(warm);
const au=new T.Mesh(new T.PlaneGeometry(90,28),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:2,uniforms:{t:U.t,o:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,o;varying vec2 v;void main(){float w=v.y-.45-.15*sin(v.x*9.+t*.3)-.05*sin(v.x*23.-t*.5);float a=exp(-w*w*40.)*(.6+.4*sin(v.x*60.+sin(v.x*17.+t)))*sin(v.x*3.14159);gl_FragColor=vec4(mix(vec3(.2,1.,.6),vec3(.6,.4,1.),v.y),a*o*.55);}'}));au.position.set(0,16,-30);village.add(au);

function pose(u,t){
sparks.forEach((s,i)=>{s.position.set(0,12*(1-io(S(u-i*.05,.2,2.1)))+.2,0);s.visible=u<2.6});
const r=S(u,2,3.6);ring.scale.setScalar(.2+oc(r)*8);ring.material.opacity=1-r;ring.visible=r>0&&r<1;
trunk.visible=u>2.2;trunk.scale.y=Math.max(.001,oc(S(u,2.2,5.2)));
br.forEach(b=>{const{k,len,a}=b.userData,e=oc(S(u,2.4+k*.18+a*.03,3.4+k*.18+a*.03));b.visible=e>0;b.scale.set(len*e,len*e*.6,len*e);b.rotation.z=.5*(1-e)-.2+Math.sin(t*1.4+a)*.025});
rib.geometry.setDrawRange(0,Math.floor(io(S(u,5.8,8.4))*400)*30);
lights.forEach((l,i)=>{const e=oc(S(u,6+i/55,6.8+i/55));l.visible=e>0;l.scale.setScalar(.25*e*(.8+.25*Math.sin(t*(1.5+i%3)+i%5)))});
baubles.forEach((b,i)=>{const{x,h}=b.userData,e=oc(S(u,6.4+h*1.4,7.2+h*1.4));b.visible=e>0;b.scale.setScalar(.01+e);b.position.x=x+Math.sin(t*1.8+i)*.03});
star.visible=halo.visible=u>8.6;star.position.y=20-9.4*io(S(u,8.6,10.2));halo.position.set(0,star.position.y,.3);halo.scale.setScalar(2.5+Math.sin(S(u,10.2,11)*Math.PI)*5);
au.material.uniforms.o.value=io(S(u,8.8,11));warm.intensity=.35*io(S(u,5.8,10));
meteor.visible=u>=11&&t%7<1;meteor.position.set(-30+t%7*40,26-t%7*8,-25)}

arrive=()=>{state.step='wait';say(C.talk.arrive,()=>{$('fade').style.opacity=1;[784,988,1175].forEach((f,i)=>setTimeout(()=>note(f,2,.15),i*400));setTimeout(()=>{village.visible=true;P.set(0,0,-64);guy.position.set(3,0,-67);vel.set(0,0,0);cu=0;girl.visible=guy.visible=false;['hud','joy','talk'].forEach(i=>show(i,false));show('skip',true);$('fade').style.opacity=0},1800)})};
$('skip').onclick=()=>cu=11;
function finish(){cu=-1;yaw=0;idle=8;state.step='orbit';girl.visible=guy.visible=true;show('hud',true);show('joy',true);show('skip',false)}

function update(dt,t){U.t.value=t;mixers.forEach(m=>m.update(dt));
anim(guy,state.step==='lead'?'walk':state.step==='talking'?'wave':hid('talk')?'idle':'talk');anim(santa,state.step==='santa'?'walk':'idle');santa.position.y=0;
show('pad',!hid('joy'));
const v=Math.hypot(vel.x,vel.z);ttr+=dt;trail.forEach(p=>p.z=Math.max(0,p.z-dt*.6));
if(v>.3&&!P.y&&ttr>.12){ttr=0;trail[ti++%10].set(P.x,P.z,Math.min(1.3,v/5));if(v>6){const s=dust[di++%24];s.visible=true;s.position.set(P.x+R(-.4,.4),.2,P.z+R(-.4,.4));s.material.opacity=1}}
dust.forEach(s=>{if(s.visible){s.position.y+=dt;s.material.opacity-=dt*1.5;s.visible=s.material.opacity>0}});
U.c.value.set(P.x-Math.sin(yaw)*10,P.z-Math.cos(yaw)*10);U.snow.value=+village.visible;U.light.value=1-.55*S(-P.z,0,60);
ff.forEach((s,i)=>{const{h,a}=s.userData,o=i<10?P:h;tmp.set(o.x+Math.sin(t*.7+a)*1.8,(i<10?1.4:h.y)+Math.sin(t*1.3+a*2)*.4,o.z+Math.cos(t*.53+a*3)*1.8);const dx=tmp.x-P.x,dz=tmp.z-P.z,d=Math.hypot(dx,dz)||1;if(d<1.6){tmp.x+=dx/d*(1.6-d);tmp.z+=dz/d*(1.6-d)}s.position.lerp(tmp,Math.min(1,dt*3));s.material.opacity=.3+.7*Math.max(0,Math.sin(t*2+a*4))});
bf.forEach(g=>{const d=g.userData,a=t*.5+d.a;d.up+=((g.position.distanceTo(P)<3?2:0)-d.up)*Math.min(1,dt*1.5);g.position.set(d.h.x+Math.sin(a)*2+Math.sin(a*2.3)*.6+d.up*Math.sin(d.a),1+Math.sin(a*3)*.3+d.up,d.h.z+Math.cos(a*.8)*2-d.up);g.rotation.y=a+1.57;d.w.forEach((w,k)=>w.rotation.z=(k?1:-1)*(.2+Math.sin(t*(13+d.up*6)+d.a)*.9))});
if(cu>=0){const o=cu;cu+=dt;const u=Math.min(cu,11),e=io(u/11),a=-.7*(1-e),r=17+4*e;[[2,523],[5.8,784],[10.2,1046]].forEach(([at,f])=>{if(o<at&&u>=at)note(f,2.5,.15)});pose(u,t);cam.position.set(Math.sin(a)*r,1.5+7*e,-78+Math.cos(a)*r);cam.lookAt(0,3+3*e,-78);if(cu>=11)finish();return}
if(village.visible)pose(11,t);
if(state.step==='orbit'){idle-=dt;yaw+=dt*.026;cam.position.set(Math.sin(yaw)*21,8.5,-78+Math.cos(yaw)*21);cam.lookAt(0,6,-78);look.set(0,6,-78);if(idle<=0||v>1){state.step='santa';santa.position.set(9,0,-80);santa.visible=true;yaw=0}return}
const far=village.visible,r=far?13:8,y=far?3.5:1.6;
cam.position.lerp(tmp.set(P.x+Math.sin(yaw)*r,y+pitch*(far?10:8),P.z+Math.cos(yaw)*r),1-Math.exp(-dt*7));
look.lerp(tmp.set(P.x-Math.sin(yaw)*3,y,P.z-Math.cos(yaw)*3),1-Math.exp(-dt*10));cam.lookAt(look);
sun.position.set(P.x+5,10,P.z+6);sun.target.position.copy(P)}

$('q').onchange=()=>{const q=+$('q').value;gg.instanceCount=[5000,10000,18000][q];sun.castShadow=q>0;ren.setPixelRatio(Math.min(devicePixelRatio,[1,1.5,2][q]));size()};$('q').value=matchMedia('(pointer:coarse)').matches?0:2;$('q').onchange();
$('again').onclick=()=>{reset();yaw=0;vel.set(0,0,0);girl.rotation.set(0,Math.PI,0)};
$('hud').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')e.target.blur()});
loop();
