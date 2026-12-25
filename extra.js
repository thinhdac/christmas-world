(()=>{
// Màn hình mở đầu
const F=$('form'),go=F.onsubmit;let busy=false;
const dots=()=>$('dots').innerHTML=[...Array(C.password.length)].map((_,i)=>`<b class="${i<$('pw').value.length?'on':''}"></b>`).join('');
function submit(){if($('pw').value!==C.password){busy=true;$('err').textContent='Hình như chưa đúng rồi, thử lại nha ❤️';$('dots').classList.add('shake');setTimeout(()=>{$('dots').classList.remove('shake');$('pw').value='';dots();busy=false},1000);return}busy=true;audio();F.classList.add('gold');setTimeout(()=>go({preventDefault(){}}),900)}
const press=k=>{if(busy)return;let v=$('pw').value;v=k==='C'?'':k==='⌫'?v.slice(0,-1):(v+k).slice(0,C.password.length);$('pw').value=v;$('err').textContent='';dots();if(v.length===C.password.length)submit()};
F.onsubmit=e=>{e.preventDefault();submit()};dots();$('hint').textContent=C.hint;
$('kp').innerHTML=[...'123456789C0⌫'].map(k=>`<button type="button">${k}</button>`).join('');
$('kp').onclick=e=>{if(e.target.tagName==='BUTTON')press(e.target.textContent)};
$('sky').innerHTML=[...Array(70)].map(()=>`<i style="left:${R(0,100)}%;opacity:${R(.3,1)};animation-duration:${R(7,18)}s;animation-delay:-${R(0,18)}s"></i>`).join('');
addEventListener('keydown',e=>{if($('gate').classList.contains('hide'))return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫');else if(e.key?.toLowerCase()==='c')press('C')});

// Nhân vật: khăn, mũi, miệng, giày, phụ kiện
for(const[p,sc]of[[girl,'#f4f0e6'],[guy,'#b3263a']]){p.userData.eyes=p.children.slice(-2);M(new T.TorusGeometry(.23,.1,8,18),sc,0,1.58,0,p).rotation.x=1.57;M(box(.16,.5,.08),sc,.14,1.32,.3,p);M(ball(.045),'#f0b797',0,1.89,.38,p);M(box(.13,.03,.02),'#a4424a',0,1.8,.355,p);p.legs.forEach(l=>M(box(.22,.14,.32),'#4a2b20',0,-.7,.05,l))}
M(ball(.11),'#ff6f91',.3,2.3,.12,girl);M(cone(.34,.55),'#c41f35',0,2.6,-.05,guy);M(ball(.09),'#fff',0,2.9,-.05,guy);

// Làng: nhà gỗ, tuần lộc, xe trượt, hộp điều ước
for(const[x,z]of[[-15,-6],[15,-6],[13,-15]]){const h=G(x,z,village);M(box(4,2.6,3.4),'#8a5a34',0,1.3,0,h);M(new T.ConeGeometry(3.4,2,4),'#eef6ff',0,3.6,0,h).rotation.y=.785;M(box(.9,.9,.1),'#ffd97a',0,1.4,1.75,h,true)}
const deer=G(-9,7,village),head=G(0,.8,deer),fur='#8a5a34';head.position.y=1.7;M(box(.7,.7,1.4),fur,0,1.1,0,deer);for(const x of[-.25,.25])for(const z of[-.5,.5])M(box(.16,.8,.16),fur,x,.4,z,deer);M(ball(.35),fur,0,0,0,head);M(ball(.1),'#d22',0,-.05,.36,head);for(const s of[-1,1]){M(box(.07,.7,.07),'#d9c29a',s*.22,.5,0,head).rotation.z=-s*.4;M(box(.06,.35,.06),'#d9c29a',s*.45,.6,0,head).rotation.z=-s*1.2;M(ball(.05),'#111',s*.14,.08,.31,head)}M(ball(.12),'#f2c14e',0,1.2,.75,deer);
const sled=G(-11,6,village);M(box(1.6,.8,2),'#b3263a',0,.75,0,sled);for(const x of[-.7,.7])M(box(.12,.12,2.6),'#f2c14e',x,.12,0,sled);
const wb=G(5,7,village),WP=V(5,0,-71),rising=[];M(box(1,.8,.7),'#3d5bb8',0,.4,0,wb);M(box(1.1,.15,.8),'#f2c14e',0,.85,0,wb);spr('#ffe9a8',.8,wb).position.y=1.4;
document.body.insertAdjacentHTML('beforeend','<div id="tip" class="hide">✋ Nhấn E để tương tác</div><div id="wish" class="full modal hide"><h2>Điều ước năm mới ✨</h2><input id="wt" maxlength="120" aria-label="Điều ước của em"><button id="ws">Gửi lên trời</button><button id="wc">Đóng</button></div>');
$('wc').onclick=()=>$('wish').classList.add('hide');
$('ws').onclick=()=>{if(!$('wt').value.trim())return;$('wt').value='';$('wc').onclick();const s=spr('#fff2b0',1.4);s.position.copy(WP);rising.push(s);note(1318,2,.2)};
addEventListener('keydown',e=>{if(e.code==='KeyE'&&!modal()&&!gift.visible&&village.visible&&girl.position.distanceTo(WP)<2.5)$('wish').classList.remove('hide')});

// Hồ, cầu gỗ, mây, trái tim
const LX=-13,LZ=-40,water=new T.Mesh(new T.CircleGeometry(6,48),new T.ShaderMaterial({uniforms:{t:U.t},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t;varying vec2 v;void main(){float d=distance(v,vec2(.5));float w=sin(d*70.-t*2.)*sin(v.x*38.+t)+sin(v.y*45.-t*1.3);gl_FragColor=vec4(vec3(.1,.23,.42)+vec3(.5,.35,.3)*smoothstep(.9,1.8,w),1.);}'}));water.rotation.x=-1.57;water.position.set(LX,.1,LZ);scene.add(water);
for(let i=-13;i<=13;i++)M(box(.45,.15,1.8),'#8a5a34',LX+i*.5,.15,LZ);for(const z of[-.9,.9])M(box(13,.1,.1),'#6b4630',LX,.8,LZ+z);
scene.children.filter(o=>o.children.length===7&&Math.hypot(o.position.x-LX,o.position.z-LZ)<8).forEach(o=>o.visible=false);
for(let i=solids.length;i--;)if(Math.hypot(solids[i][0]-LX,solids[i][1]-LZ)<8)solids.splice(i,1);
solids.push([-9,-71,1],[-11,-72,1.2],[5,-71,.7]);
grass.material.vertexShader=grass.material.vertexShader.replace('vec3 p=position;','s*=smoothstep(5.8,6.8,distance(w,vec2(-13.,-40.)));vec3 p=position;');grass.material.needsUpdate=true;
const clouds=[...Array(12)].map(()=>{const s=spr('#ffd9d0',R(12,22));s.material.opacity=.14;s.material.fog=false;s.scale.y*=.35;s.position.set(R(-60,60),R(18,30),R(-110,-60));return s});
const hp=[];for(let i=0;i<160;i++){const a=i/160*6.283;hp.push(4.8*Math.sin(a)**3,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*.3+13,-95)}
const hg=new T.BufferGeometry();hg.setAttribute('position',new T.Float32BufferAttribute(hp,3));const love=new T.Points(hg,new T.PointsMaterial({color:'#ff7a9a',size:.5,fog:false}));scene.add(love);

// Hộp quà mở nắp, camera zoom ảnh và quà
const lid=M(box(.92,.18,.92),'#b3263a',0,.42,0,gift);let open=0,focus=null,shown=false,fz=0,st=0,sw=0,posed=false;
const og=openGift;openGift=()=>{if(state.step!=='give')return;state.step='opening';$('talk').classList.add('hide');note(880,2,.2);setTimeout(og,1800)};
const op=openPhoto;openPhoto=d=>{if(focus)return;const g=photos.find(m=>m.userData.d===d).parent.position;focus=V(g.x,2.3,g.z);setTimeout(()=>{op(d);shown=true;$('big').onerror=()=>{$('big').onerror=null;$('big').src=d.src.replace('images','photos')}},800)};
photos.forEach(m=>{const s=m.userData.d.src;loader.load(s,()=>{},undefined,()=>loader.load(s.replace('images','photos'),x=>{m.material.map=x;m.material.needsUpdate=true}))});
addEventListener('wheel',e=>{cam.fov=T.MathUtils.clamp(cam.fov+e.deltaY*.02,35,70);cam.updateProjectionMatrix()});

const up=update;update=(dt,t)=>{up(dt,t);
if(state.step==='hello'){open=0;sw=0;posed=false;focus=null;shown=false}
for(const p of[girl,guy]){p.userData.eyes.forEach(e=>e.scale.y=t%3.7<.12?.1:1);p.scale.y=1+Math.sin(t*2)*.008}
head.rotation.x=Math.sin(t*1.3)*.25;love.visible=state.step==='end';
clouds.forEach(s=>s.position.x=(s.position.x+dt+70)%140-70);rising.forEach(s=>{if(s.position.y<22){s.position.y+=dt*4;s.position.z-=dt*3}});
const dx=P.x-LX,dz=P.z-LZ,d=Math.hypot(dx,dz);if(d<6&&Math.abs(dz)>.7){if(Math.abs(dz)<1.3)P.z=LZ+Math.sign(dz)*.7;else{P.x=LX+dx/d*6;P.z=LZ+dz/d*6}}
if(state.step==='santa'&&(sw+=dt)<10)for(const[a,b,r]of solids){const x=santa.position.x-a,z=santa.position.z-b,l=Math.hypot(x,z);if(l&&l<r-.2){santa.position.x=a+x/l*(r-.2);santa.position.z=b+z/l*(r-.2)}}
if(state.step==='opening'||state.step==='letter'){open=Math.min(1,open+dt*.8);const s=dust[di++%24];s.visible=true;s.material.opacity=1;s.position.set(gift.position.x+R(-.3,.3),gift.position.y+R(.4,1.4),gift.position.z+R(-.3,.3))}
lid.position.y=.42+open*.7;lid.rotation.x=-open*1.3;glow.intensity=2+open*5;
if(state.step==='end'&&!posed){posed=true;P.set(-1,0,-72);guy.position.set(1,0,-72);girl.rotation.set(0,0,0);vel.set(0,0,0)}
const v=Math.hypot(vel.x,vel.z);st+=dt;if(v>1&&!P.y&&st>2/v+.1){st=0;note(R(70,100),.07,.14,'triangle')}
if(shown&&$('photo').classList.contains('hide')){focus=null;shown=false}
const aim=state.step==='opening'?[gift.position,0,1.2,3]:focus?[focus,-focus.x*.3,.1,4]:null;fz+=((aim?1:0)-fz)*Math.min(1,dt*4);
if(aim){const[a,x,y,z]=aim;cam.position.lerp(tmp.set(a.x+x,a.y+y,a.z+z),fz);cam.lookAt(a)}
$('tip').classList.toggle('hide',modal()||!(near()||state.step==='give'||village.visible&&girl.position.distanceTo(WP)<2.5))};
})();
