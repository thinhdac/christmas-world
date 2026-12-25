(()=>{
const H=window.HGT;
// Cây thông tự nhiên: instancing + LOD
const trees=scene.children.filter(o=>o.visible&&o.children.length===7).map((o,i)=>{o.visible=false;return{x:o.position.x,y:o.position.y,z:o.position.z,s:o.scale.x,v:i%2}});
// Gom vật thể lặp theo dải để ẩn khi ở xa
const chunks=[],M4=new T.Matrix4(),col=new T.Color();
scene.children.filter(m=>m.isInstancedMesh&&m.visible&&m.count>40).forEach(m=>{const band={};for(let i=0;i<m.count;i++){m.getMatrixAt(i,M4);(band[Math.floor(M4.elements[14]/16)]||=[]).push(i)}
for(const[k,ids]of Object.entries(band)){const c=new T.InstancedMesh(m.geometry,m.material,ids.length);ids.forEach((id,j)=>{m.getMatrixAt(id,M4);c.setMatrixAt(j,M4);if(m.instanceColor){m.getColorAt(id,col);c.setColorAt(j,col)}});c.castShadow=m.castShadow;c.userData.z=k*16+8;scene.add(c);chunks.push(c)}scene.remove(m)});
function pine(){const P=[],C=[],greens=['#20603f','#164731','#2b6e47','#386f3c'].map(x=>new T.Color(x)),bark=new T.Color('#4d3424'),snow=new T.Color('#cfdfea'),tri=(a,b,c,k)=>{P.push(...a,...b,...c);for(let i=0;i<3;i++)C.push(k.r,k.g,k.b)};
for(let i=0;i<8;i++){const a=i*.785,b=a+.785;tri([Math.cos(a)*.18,0,Math.sin(a)*.18],[0,2.4,0],[Math.cos(b)*.18,0,Math.sin(b)*.18],bark)}
for(let k=0;k<8;k++){const y=.7+k*.4,r=1.45*(1-k/9)+.15,n=22,pt=[];for(let i=0;i<n;i++){const a=i/n*6.283+k+R(-.1,.1),q=r*(i%2?R(.55,.72):R(.9,1.12));pt.push([Math.cos(a)*q,y+R(-.14,.05),Math.sin(a)*q])}
for(let i=0;i<n;i++){const p=pt[i],c=i%2===0&&Math.random()<.09?snow:greens[Math.random()*4|0];tri([0,y+.72,0],pt[(i+1)%n],p,c);tri([p[0]*.6,y+.2,p[2]*.6],p,[p[0]*1.18-p[2]*.14,p[1]-.13,p[2]*1.18+p[0]*.14],c)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
const leafM=new T.MeshLambertMaterial({vertexColors:true,side:2,emissive:'#04140b'});
leafM.onBeforeCompile=s=>{s.uniforms.sway=U.t;s.vertexShader='uniform float sway;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(sway*1.3+instanceMatrix[3].x+position.y)*position.y*position.y*.006;')};
const lods=[new T.InstancedMesh(pine(),leafM,trees.length),new T.InstancedMesh(pine(),leafM,trees.length),new T.InstancedMesh(new T.ConeGeometry(1.25,3.4,7).translate(0,2.1,0),new T.MeshLambertMaterial({color:'#215a3d'}),trees.length)];
lods.forEach((m,i)=>{m.castShadow=i<2;scene.add(m)});
function lod(){const n=[0,0,0];for(const it of trees){const d=Math.hypot(it.x-cam.position.x,it.z-cam.position.z);if(d>82)continue;const k=d<30?it.v:2;ob.position.set(it.x,it.y,it.z);ob.scale.setScalar(it.s);ob.rotation.set(0,it.x,0);ob.updateMatrix();lods[k].setMatrixAt(n[k]++,ob.matrix)}
lods.forEach((m,k)=>{m.count=n[k];m.instanceMatrix.needsUpdate=true});for(const c of chunks)c.visible=Math.abs(c.userData.z-P.z+10)<38}
// Cây Noel: gộp cành thành 2 InstancedMesh
const snowOf=br.find(b=>b.children.length>1).children[1],leaf=br[0].children[0],gi=new T.InstancedMesh(leaf.geometry,leaf.material,br.length),si=new T.InstancedMesh(snowOf.geometry,snowOf.material,br.length),has=br.map(b=>b.children.length>1);br.forEach(b=>b.clear());tree.add(gi,si);
// Tia nắng xuyên tán
const rayM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:2,side:2,uniforms:{t:U.t,o:{value:.2}},vertexShader:'varying vec2 v;varying float s;void main(){v=uv;s=instanceMatrix[3].x;gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,o;varying vec2 v;varying float s;void main(){float a=pow(sin(v.x*3.1416),2.)*smoothstep(0.,.4,v.y)*(1.-smoothstep(.6,1.,v.y))*(.65+.35*sin(t*.6+s*3.+v.x*9.));gl_FragColor=vec4(1.,.82,.55,a*o);}'});
const shafts=trees.filter(i=>Math.abs(i.x)<15&&i.z>-58&&i.z<0).slice(0,16),rays=new T.InstancedMesh(new T.PlaneGeometry(1.8,9),rayM,shafts.length);
shafts.forEach((i,j)=>{ob.position.set(i.x+1.2,H(i.x,i.z)+3.6,i.z+.8);ob.scale.setScalar(1);ob.rotation.set(0,0,-.5);ob.updateMatrix();rays.setMatrixAt(j,ob.matrix)});scene.add(rays);
// Bướm bay và đậu trên hoa
const F=window.FLOWERS,pick=p=>{let best=F[Math.random()*F.length|0],bd=1e9;for(let i=0;i<30;i++){const f=F[Math.random()*F.length|0],d=Math.abs(Math.hypot(f[0]-p.x,f[2]-p.z)-3);if(d<bd){bd=d;best=f}}return best};
const B=bf.map((b,i)=>{const at=V(Math.sin((-2-i*4.5)/8)+(i%2?3:-3),1,-2-i*4.5);return{b,pos:at,f:pick(at),rest:0}}),goal=V(0,0,0);
function flutter(dt,t){B.forEach((o,i)=>{const{b,pos,f}=o,scared=Math.hypot(pos.x-P.x,pos.z-P.z)<2.2;goal.set(f[0],f[1]-H(f[0],f[2])+.08,f[2]);let flap;
if(o.rest>0){o.rest-=dt;flap=.85+Math.sin(t*1.7+i)*.55;if(scared||o.rest<=0){o.rest=0;o.f=pick(pos)}}
else{const d=goal.distanceTo(pos),step=Math.min(d,dt*(scared?3.6:1.5));if(d>.02){b.rotation.y=Math.atan2(goal.x-pos.x,goal.z-pos.z);pos.lerp(goal,step/d)}if(d>.6||scared)pos.y+=Math.sin(t*8+i)*dt*.9+(scared?dt*2:0);flap=.2+Math.sin(t*15+i)*.9;if(d<.1){if(scared)o.f=pick(pos);else o.rest=R(2,6)}}
b.position.copy(pos);b.visible=Math.abs(pos.z-P.z)<32;b.userData.w.forEach((w,k)=>w.rotation.z=(k?1:-1)*flap)})}
// Cỏ: dày ở gần, rất nhẹ ở xa, gió theo đợt
const cn={value:new T.Vector2()},[fine,broad,tall]=GRASS;
const fix=s=>s.replace('uniform vec3 tr[10];','uniform vec3 tr[10];uniform float hf,hole;uniform vec2 cn;').replace('vec2 w=mod(off.xy-c+20.,40.)-20.+c;','vec2 w=mod(off.xy*(hf/20.)-c+hf,2.*hf)-hf+c;').replace('(1.-smoothstep(16.,20.,max(abs(w.x-c.x),abs(w.y-c.y))))','(1.-smoothstep(hf-4.,hf,max(abs(w.x-c.x),abs(w.y-c.y))))*mix(1.,smoothstep(11.,15.,max(abs(w.x-cn.x),abs(w.y-cn.y))),hole)').replace('p.xz+=vec2(1.,.4)*(sin(t*(1.5+d2)+nz(w*.15)*6.)*.11+sin(t*4.3+v*6.)*.025+gust*.45)*k;','float wv=sin(dot(w,vec2(.42,.17))-t*2.3+nz(w*.11)*4.);float bd=.07*sin(t*(1.5+d2)+nz(w*.15)*6.)+.02*sin(t*5.+v*9.)+gust*.38+max(wv,0.)*.15;p.xz+=vec2(.93,.37)*bd*k;p.y-=bd*bd*k*.6;');
const set=(m,hf,hole,n,c)=>{const s=m.material;s.vertexShader=fix(s.vertexShader);Object.assign(s.uniforms,{hf:{value:hf},hole:{value:hole},cn});if(c)s.uniforms.c=c;s.needsUpdate=true;m.userData.n=n};
const fg=new T.InstancedBufferGeometry(),off=new Float32Array(36000);fg.setAttribute('position',new T.Float32BufferAttribute([-.1,0,0,.1,0,0,.12,1,.1, .08,0,-.15,.08,0,.05,-.1,.85,-.05, -.15,0,.1,0,0,.16,.02,.9,.3],3));for(let i=0;i<36000;i+=4)off.set([R(0,40),R(0,40),R(.3,.62),R(0,6.3)],i);fg.setAttribute('off',new T.InstancedBufferAttribute(off,4));
const fm=fine.material.clone();fm.uniforms={...fine.material.uniforms};const far=new T.Mesh(fg,fm);far.frustumCulled=false;scene.add(far);
set(far,24,1,9000);set(fine,15,0,13000,cn);set(broad,18,0,3500);set(tall,22,0,2600);GRASS.push(far);$('q').onchange();
$('q').addEventListener('change',e=>{if(e.isTrusted)window.MANUAL=1});
let acc=1,fpsEl,fr=0,ft=performance.now();if(location.search.includes('fps')){document.body.insertAdjacentHTML('beforeend','<div style="position:fixed;left:8px;top:8px;z-index:20;background:#000a;padding:4px 8px" id="fps"></div>');fpsEl=$('fps')}
const up=update;update=(dt,t)=>{up(dt,t);cn.value.set(P.x-Math.sin(yaw)*4,P.z-Math.cos(yaw)*4);
if((acc+=dt)>.3){acc=0;lod()}flutter(dt,t);
rays.visible=!village.visible;rayM.uniforms.o.value=.24*(1-.8*Math.min(1,Math.max(0,-P.z/60)));
if(village.visible){let n=0;br.forEach((b,i)=>{b.updateMatrix();gi.setMatrixAt(i,b.matrix);if(has[i])si.setMatrixAt(n++,b.matrix)});si.count=n;gi.instanceMatrix.needsUpdate=si.instanceMatrix.needsUpdate=true}
if(fpsEl&&++fr&&performance.now()-ft>1000){fpsEl.textContent=Math.round(fr*1000/(performance.now()-ft))+' FPS';fr=0;ft=performance.now()}};
})();
