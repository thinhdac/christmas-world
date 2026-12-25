const C=CONFIG,T=THREE,$=id=>document.getElementById(id),R=(a,b)=>a+Math.random()*(b-a);
$('pic').style.backgroundImage=`url("${C.gatePhoto}"),url("assets/photos/gate.jpg"),linear-gradient(#27407a,#e89a8a)`;
const scene=new T.Scene(),cam=new T.PerspectiveCamera(55,innerWidth/innerHeight,.1,500),ren=new T.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(ren.domElement);
const size=()=>{ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};size();onresize=size;
const dusk=new T.Color('#e8928a'),night=new T.Color('#0d1b3d');scene.background=dusk.clone();scene.fog=new T.Fog(dusk,25,85);
scene.add(new T.HemisphereLight('#cdd8ff','#35603f',.8));const sun=new T.DirectionalLight('#ffd79a',.7);sun.position.set(5,10,6);scene.add(sun);
function M(g,c,x=0,y=0,z=0,p=scene,glow){const m=new T.Mesh(g,glow?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);p.add(m);return m}
const ball=r=>new T.SphereGeometry(r,10,8),box=(a,b,c)=>new T.BoxGeometry(a,b,c),cone=(r,h)=>new T.ConeGeometry(r,h,9);
const G=(x=0,z=0,p=scene)=>{const g=new T.Group();g.position.set(x,0,z);p.add(g);return g};
M(new T.PlaneGeometry(300,300),'#4d8a5b').rotation.x=-Math.PI/2;
for(let i=0;i<14;i++)M(ball(1),'#3f7a52',(i%2?1:-1)*R(28,45),-1,R(-100,10)).scale.set(R(10,16),R(3,7),R(10,16));
for(let z=5;z>-66;z-=1.6)M(new T.CircleGeometry(.8,8),'#d9bd8c',Math.sin(z/8),.02,z).rotation.x=-Math.PI/2;
const solids=[];function pine(x,z,s,p){const g=G(x,z,p);M(box(.3,1,.3),'#6b4630',0,.5,0,g);for(let i=0;i<3;i++){M(cone(1.4-i*.35,1.4),'#1f5c46',0,1.4+i*.8,0,g);M(cone(.5-i*.1,.45),'#f4f8ff',0,1.9+i*.8,0,g)}g.scale.setScalar(s);if(!p)solids.push([x,z,s*.5]);return g}
for(let i=0;i<80;i++)pine((i%2?1:-1)*R(9,24),R(-95,10),R(.7,1.5));
function dots(n,c,s,w,h,y=0,z=-40){const a=[];for(let i=0;i<n;i++)a.push(R(-w,w),y+R(0,h),z+R(-60,55));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:c,size:s,fog:false}));scene.add(p);return p}
dots(500,'#ffffff',.35,90,40,18);const flies=dots(220,'#ffe27a',.14,14,3,.4),snow=dots(1300,'#ffffff',.11,22,14);
function person(body,hair,skirt){const g=G();g.legs=[];g.arms=[];for(const s of[-1,1]){for(const[list,x,y,len,c]of[[g.legs,.17,.75,.75,'#33355c'],[g.arms,.45,1.45,.65,body]]){const p=G(s*x,0,g);p.position.y=y;M(box(.18,len,.2),c,0,-len/2,0,p);list.push(p)}}
M(skirt?cone(.55,1):box(.62,.8,.35),body,0,1.15,0,g);M(ball(.38),'#ffd9bd',0,1.95,0,g);M(ball(.42),hair,0,2.05,-.09,g);if(skirt)M(box(.6,.7,.2),hair,0,1.75,-.3,g);for(const x of[-.13,.13])M(ball(.045),'#222',x,1.98,.36,g);return g}
const girl=person('#e4677f','#4a2b20',true),guy=person('#3d7bc4','#241a16');
function walk(p,on,t){const a=on?Math.sin(t*9)*.6:0;p.legs[0].rotation.x=a;p.legs[1].rotation.x=-a;p.arms[0].rotation.x=-a;p.arms[1].rotation.x=a}
const loader=new T.TextureLoader(),photos=C.photos.map((d,i)=>{const s=i%2?1:-1,g=G(s*4.5,-14-i*11);const cv=document.createElement('canvas');cv.width=256;cv.height=192;const x=cv.getContext('2d');x.fillStyle='#27407a';x.fillRect(0,0,256,192);x.fillStyle='#fff';x.textAlign='center';x.fillText('Thêm ảnh: '+d.src,128,96);
M(box(3.2,2.5,.15),'#f2c14e',0,2.3,0,g);const m=M(new T.PlaneGeometry(2.9,2.2),'#fff',0,2.3,.1,g,true);m.material.map=new T.CanvasTexture(cv);loader.load(d.src,t=>{m.material.map=t;m.material.needsUpdate=true});g.rotation.y=-s*.45;m.userData.d=d;return m});
const village=G(0,-78);village.visible=false;const bulbs=[];

for(let i=0;i<9;i++){const x=R(-4,4),z=R(3,4.5);M(box(.8,.7,.8),['#b3263a','#f2c14e','#3d7bc4'][i%3],x,.35,z,village);M(box(.15,.72,.82),'#fff',x,.36,z,village)}
const sm=G(-6,4,village);[[.9,.8],[.65,2],[.45,2.9]].forEach(([r,y])=>M(ball(r),'#f4f8ff',0,y,0,sm));M(cone(.1,.5),'#ff8a2a',0,2.9,.6,sm).rotation.x=1.57;M(box(.9,.2,.9),'#b3263a',0,2.5,0,sm);M(box(.6,.5,.6),'#222',0,3.45,0,sm);for(const x of[-.16,.16])M(ball(.06),'#222',x,3.05,.4,sm);
const santa=person('#c41f35','#ffffff');M(cone(.35,.7),'#c41f35',0,2.55,0,santa);M(ball(.3),'#fff',0,1.7,.28,santa);santa.visible=false;
const gift=G();M(box(.8,.7,.8),'#f2c14e',0,0,0,gift);M(box(.18,.74,.84),'#b3263a',0,0,0,gift);const glow=new T.PointLight('#ffd97a',2,7);gift.add(glow);gift.visible=false;
let AC,vol,muted=false,state,keys={},joy={x:0,y:0},queue=[],full='',timer,after,fw=[];
function note(f,d=1.2,v=.12,type='sine'){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(vol);o.start();o.stop(AC.currentTime+d)}
let bgm;function audio(){if(AC)return;AC=new AudioContext();vol=AC.createGain();vol.gain.value=.5;vol.connect(AC.destination);
bgm=MUSIC.el;setVol();MUSIC.play()}
const setVol=()=>{const v=muted?0:+$('vol').value;if(vol)vol.gain.value=v;if(bgm)bgm.volume=v};$('vol').oninput=setVol;$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'🔇':'🔊';setVol()};
function say(lines,done){queue=[...lines];after=done;next()}
function next(){const l=queue.shift();if(l===undefined){$('talk').classList.add('hide');const f=after;after=null;f&&f();return}full=C.guideName+': '+l;let n=C.guideName.length+2;$('talk').classList.remove('hide');clearInterval(timer);timer=setInterval(()=>{$('talk').textContent=full.slice(0,++n);if(n>=full.length)clearInterval(timer)},30)}
const advance=()=>{if($('talk').textContent.length<full.length){clearInterval(timer);$('talk').textContent=full}else next()};$('talk').onclick=advance;
function reset(){state={step:'hello',mid:false};girl.position.set(0,0,4);guy.position.set(1,0,-3);village.visible=santa.visible=gift.visible=false;$('end').classList.add('hide');fw.forEach(f=>scene.remove(f));fw=[]}reset();$('again').onclick=reset;
$('form').onsubmit=e=>{e.preventDefault();if($('pw').value!==C.password){$('err').textContent='Hình như chưa đúng rồi, thử lại nha ❤️';return}audio();$('pw').classList.add('ok');$('doors').className='shut';setTimeout(()=>{$('gate').classList.add('hide');$('hud').classList.remove('hide');$('joy').classList.remove('hide');$('doors').className=''},1600)};
const modal=()=>[...document.querySelectorAll('.modal,#gate')].some(e=>!e.classList.contains('hide'));
function openPhoto(d){$('big').src=d.src;$('big').alt='Chưa có ảnh: '+d.src;$('cap').textContent=d.caption;$('photo').classList.remove('hide');note(1046)}
document.querySelector('[data-close]').onclick=()=>$('photo').classList.add('hide');
function openGift(){state.step='letter';[523,659,784,1046].forEach((f,i)=>setTimeout(()=>note(f,1.5,.2),i*150));$('mail').classList.remove('hide');$('env').classList.remove('hide');$('paper').classList.add('hide');$('done').classList.add('hide')}
$('env').onclick=()=>{$('env').classList.add('hide');const p=$('paper');p.textContent='';p.classList.remove('hide');$('done').classList.remove('hide');let n=0;const id=setInterval(()=>{p.textContent=C.letter.slice(0,++n);if(n>=C.letter.length)clearInterval(id)},35)};
$('done').onclick=()=>{$('mail').classList.add('hide');gift.visible=false;state.step='end';$('end').classList.remove('hide')};
const ray=new T.Raycaster();ren.domElement.onclick=e=>{if(dragged>12)return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const h=ray.intersectObjects([...photos,...(gift.visible?gift.children:[])])[0];if(!h||modal())return;h.object.userData.d?openPhoto(h.object.userData.d):openGift()};
const near=()=>photos.find(p=>p.parent.position.distanceTo(girl.position)<4.5);
onkeydown=e=>{keys[e.code]=true;if(e.code==='Space'&&!$('talk').classList.contains('hide')){e.preventDefault();advance()}if(e.code==='Escape')$('photo').classList.add('hide');if(e.code==='KeyE'&&!modal()){if(gift.visible)openGift();else if(near())openPhoto(near().userData.d)}};onkeyup=e=>keys[e.code]=false;onblur=()=>keys={};
const J=$('joy');J.onpointerdown=J.onpointermove=e=>{if(!e.buttons)return;J.setPointerCapture(e.pointerId);const r=J.getBoundingClientRect();joy={x:(e.clientX-r.x-55)/55,y:(e.clientY-r.y-55)/55}};J.onpointerup=J.onpointercancel=()=>joy={x:0,y:0};
function arrive(){state.step='wait';say(C.talk.arrive,()=>{$('fade').style.opacity=1;[784,988,1175].forEach((f,i)=>setTimeout(()=>note(f,2,.15),i*400));setTimeout(()=>{village.visible=true;girl.position.set(0,0,-64);guy.position.set(3,0,-67);santa.position.set(-4,0,-84);santa.visible=true;state.step='santa';$('fade').style.opacity=0},1800)})}
function firework(){const g=new T.BufferGeometry(),a=new Float32Array(240),v=[];const c=[R(-15,15),R(10,18),R(-100,-85)];for(let i=0;i<80;i++){a.set(c,i*3);v.push(new T.Vector3(R(-1,1),R(-1,1),R(-1,1)).normalize().multiplyScalar(R(3,6)))}g.setAttribute('position',new T.BufferAttribute(a,3));const p=new T.Points(g,new T.PointsMaterial({color:new T.Color().setHSL(Math.random(),1,.7),size:.35,fog:false,transparent:true}));p.userData={v,life:2};scene.add(p);fw.push(p);note(R(90,140),.6,.25,'square')}
const clock=new T.Clock();let t=0,boom=0;
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);t+=dt;const inside=$('gate').classList.contains('hide');
control(dt);
const d=guy.position.distanceTo(girl.position);let going=false;
if(inside&&state.step==='hello'&&d<8){state.step='talking';say(C.talk.hello,()=>state.step='lead')}
if(state.step==='lead'){if(d<7&&guy.position.z>-62){going=true;guy.position.z-=3.5*dt;guy.position.x=Math.sin(guy.position.z/8)}if(!state.mid&&guy.position.z<-30){state.mid=true;say(C.talk.mid)}if(guy.position.z<=-62&&d<6)arrive()}
walk(guy,going,t);guy.rotation.y=going?Math.PI:Math.atan2(girl.position.x-guy.position.x,girl.position.z-guy.position.z);if(state.step==='talking'){guy.arms[1].rotation.z=2.5+Math.sin(t*8)*.3}else guy.arms[1].rotation.z=0;
if(state.step==='santa'){const goal=girl.position.clone().add(new T.Vector3(0,0,-2)),v=goal.sub(santa.position),m=v.length()>.2;if(m){santa.rotation.y=Math.atan2(v.x,v.z);santa.position.add(v.setLength(Math.min(2.8*dt,v.length())))}walk(santa,m,t);if(!m){state.step='give';santa.rotation.y=0;santa.arms.forEach(a=>a.rotation.x=-1.3);gift.visible=true;gift.position.set(santa.position.x,1.3,santa.position.z+.9);say(C.talk.santa,()=>{$('talk').textContent='Chạm vào hộp quà (hoặc nhấn E) nhé 🎁';$('talk').classList.remove('hide');full=$('talk').textContent})}}
if(state.step==='letter')$('talk').classList.add('hide');
if(gift.visible){gift.rotation.y=Math.sin(t*2)*.3;gift.scale.setScalar(1+Math.sin(t*4)*.07)}
if(state.step==='end'){boom-=dt;if(boom<0){firework();boom=.7}}
fw=fw.filter(p=>{const u=p.userData,a=p.geometry.attributes.position;u.life-=dt;u.v.forEach((v,i)=>a.setXYZ(i,a.getX(i)+v.x*dt,a.getY(i)+v.y*dt-dt,a.getZ(i)+v.z*dt));a.needsUpdate=true;p.material.opacity=u.life/2;if(u.life<0)scene.remove(p);return u.life>0});
bulbs.forEach((b,i)=>b.visible=Math.sin(t*3+i)>-.5);
const s=snow.geometry.attributes.position;for(let i=0;i<s.count;i++){let y=s.getY(i)-dt*(village.visible?2:1);s.setY(i,y<0?14:y)}s.needsUpdate=true;snow.visible=girl.position.z<-35;
flies.position.set(Math.sin(t*.5),Math.sin(t)*.3,Math.cos(t*.4));
const k=T.MathUtils.clamp(-girl.position.z/60,0,1);scene.background.copy(dusk).lerp(night,k);scene.fog.color.copy(scene.background);
update(dt,t);ren.render(scene,cam)}
