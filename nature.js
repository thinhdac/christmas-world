(()=>{
const H=window.HGT,GL=window.GLH,LX=-13,LZ=-40,lr=a=>6+.9*Math.sin(3*a)+.5*Math.sin(5*a+1)+.25*Math.sin(9*a+2);
const LR='float lakeR(vec2 p){float a=atan(p.y+40.,p.x+13.001);return 6.+.9*sin(3.*a)+.5*sin(5.*a+1.)+.25*sin(9.*a+2.);}';
const offPath=(x,z)=>Math.abs(x-Math.sin(z/8))>1.3,inLake=(x,z,m=0)=>Math.hypot(x-LX,z-LZ)<lr(Math.atan2(z-LZ,x-LX))+m;
const spot=()=>{let x,z;do{z=R(-58,8);x=R(-15,15)}while(!offPath(x,z)||inLake(x,z,1));return[x,z]};
// đồng cỏ 3 lớp
grass.visible=false;
const vs=`attribute vec4 off;uniform float t,snow,patchy;uniform vec2 c;uniform vec3 tr[10];varying float h,dist,gust;varying vec3 base;
${GL}${LR}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*437.5);}
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 w=mod(off.xy-c+20.,40.)-20.+c;float d1=nz(w*.22),d2=nz(w*.09+7.),v=hs(off.xy);
float s=off.z*(1.-smoothstep(16.,20.,max(abs(w.x-c.x),abs(w.y-c.y))))*smoothstep(.6,1.5,abs(w.x-sin(w.y/8.)))*(.65+.7*d1);
s*=mix(1.,smoothstep(.55,.75,d1*.6+d2*.5),patchy)*smoothstep(0.,.8,distance(w,vec2(-13.,-40.))-lakeR(w))*mix(1.,smoothstep(11.,14.,distance(w,vec2(0.,-78.))),snow);
vec3 p=position;float a=cos(off.w),b=sin(off.w);p.xz=mat2(a,b,-b,a)*p.xz;p*=s;float k=position.y*position.y*s;
gust=pow(.5+.5*sin(w.x*.25+w.y*.18-t*1.6+nz(w*.05)*3.),3.);
p.xz+=vec2(1.,.4)*(sin(t*(1.5+d2)+nz(w*.15)*6.)*.11+sin(t*4.3+v*6.)*.025+gust*.45)*k;
float push=0.;vec2 dir=vec2(0.);for(int i=0;i<10;i++){vec2 d=w-tr[i].xy;float f=max(0.,1.-length(d)/1.4)*tr[i].z;if(f>push){push=f;dir=normalize(d+.001);}}
p.xz+=dir*push*k*.9;p.y-=min(push,1.)*k*.55;p.xz+=w;p.y+=hgt(w);h=position.y;
base=mix(vec3(.24,.5,.19),vec3(.09,.32,.17),smoothstep(.35,.65,d1));base=mix(base,vec3(.5,.64,.23),smoothstep(.55,.8,d2));base=mix(base,vec3(.37,.43,.19),smoothstep(.6,.8,nz(w*.13+31.)));base=mix(base,vec3(.66,.57,.3),step(.93,v));base*=.85+.3*v;
vec4 m=viewMatrix*vec4(p,1.);dist=-m.z;gl_Position=projectionMatrix*m;}`;
const fs=`uniform vec3 fogc;uniform float light;varying float h,dist,gust;varying vec3 base;void main(){vec3 col=base*mix(.4,1.3,clamp(h,0.,1.))+vec3(.3,.34,.1)*h*h*h*(.35+gust*.9);gl_FragColor=vec4(mix(col*light,fogc,smoothstep(28.,85.,dist)),1.);}`;
function layer(n,count,width,spread,bend,h0,h1,patchy){const pos=[],ix=[];for(let b=0;b<n;b++){const a=R(0,6.3),ox=R(-spread,spread),oz=R(-spread,spread),h=R(.6,1.15),d=R(.08,bend),v=pos.length/3;for(let i=0;i<4;i++){const y=i/3,w=width*(1-y*y*.92);for(const s of[-1,1])pos.push(ox+Math.cos(a)*w*s+Math.sin(a)*d*y*y,y*h,oz-Math.sin(a)*w*s+Math.cos(a)*d*y*y)}for(let i=0;i<3;i++){const j=v+i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}}
const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);const off=new Float32Array(count*4);for(let i=0;i<count;i++)off.set([R(0,40),R(0,40),R(h0,h1),R(0,6.3)],i*4);g.setAttribute('off',new T.InstancedBufferAttribute(off,4));
const m=new T.Mesh(g,new T.ShaderMaterial({side:2,vertexShader:vs,fragmentShader:fs,uniforms:{t:U.t,c:U.c,tr:U.tr,snow:U.snow,fogc:U.fogc,light:U.light,patchy:{value:patchy}}}));m.frustumCulled=false;m.userData.n=count;scene.add(m);return m}
window.GRASS=[layer(6,24000,.032,.22,.35,.3,.6,0),layer(5,5000,.085,.16,.45,.28,.55,0),layer(8,3500,.022,.14,.55,.7,1.2,1)];
const q0=$('q').onchange;$('q').onchange=()=>{q0();const f=[.3,.6,1][+$('q').value];GRASS.forEach(m=>m.geometry.instanceCount=m.userData.n*f|0)};$('q').onchange();
// thực vật
const o=new T.Object3D(),L=c=>new T.MeshLambertMaterial({color:c,side:2});
function inst(geo,m,list){const im=new T.InstancedMesh(geo,m,list.length);list.forEach(([x,y,z,s,col,rx=0,rz=0],i)=>{o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(rx,R(0,6),rz);o.updateMatrix();im.setMatrixAt(i,o.matrix);if(col)im.setColorAt(i,new T.Color(col))});scene.add(im);return im}
const tris=a=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g};
const petals=[];for(let i=0;i<8;i++){const a=i*.785;petals.push(0,0,0,Math.cos(a-.25)*.13,.025,Math.sin(a-.25)*.13,Math.cos(a+.25)*.13,.025,Math.sin(a+.25)*.13)}
const F=[],C2=[],S2=[];fl.visible=false;
for(let i=0;i<120;i++){const[cx,cz]=i<20?(()=>{const a=R(0,6.3),r=lr(a)+R(.6,1.8);return[LX+Math.cos(a)*r,LZ+Math.sin(a)*r]})():spot(),col=['#ffffff','#ffd93b','#b388ff','#ffffff','#ff9ec7'][i%5],size=i%5===4?.6:1;
for(let j=R(5,15)|0;j--;){const x=cx+R(-1,1),z=cz+R(-1,1),y=H(x,z)+R(.38,.72);if(!offPath(x,z)||inLake(x,z,.3))continue;F.push([x,y,z,R(.7,1.15)*size,col,R(-.2,.2),R(-.2,.2)]);C2.push([x,y+.025,z,size]);S2.push([x,y-.25,z,1])}}
inst(tris(petals),new T.MeshBasicMaterial({side:2,color:'#dddddd'}),F);window.FLOWERS=F;inst(ball(.04),new T.MeshBasicMaterial({color:'#e8a21a'}),C2);inst(box(.018,.5,.018),L('#3f7a34'),S2);
const leaf=[];for(let i=0;i<260;i++){const a=R(0,6.3),b=R(0,1.5),r=R(.55,1),x=Math.cos(a)*Math.cos(b)*r,y=Math.sin(b)*r*.8,z=Math.sin(a)*Math.cos(b)*r;leaf.push(x,y,z,x+R(-.2,.2),y+R(.05,.2),z,x,y+R(-.05,.1),z+R(-.2,.2))}
const bush=[];for(let i=0;i<70;i++){const[x,z]=spot();bush.push([x,H(x,z),z,R(.35,.85),['#2f6e3a','#3f8243','#557f2f'][i%3]])}
for(let i=0;i<22;i++){const a=R(0,6.3),r=lr(a)+R(.8,1.6),x=LX+Math.cos(a)*r,z=LZ+Math.sin(a)*r;if(Math.abs(z-LZ)>1.6)bush.push([x,H(x,z),z,R(.3,.6),'#3c7a48'])}
inst(tris(leaf),L('#ffffff'),bush);
const caps=[],stems=[];for(let i=0;i<16;i++){const[x,z]=spot();for(let j=0;j<4;j++){const a=x+R(-.4,.4),c=z+R(-.4,.4),s=R(.6,1.4);stems.push([a,H(a,c)+.18*s,c,s]);caps.push([a,H(a,c)+.34*s,c,s])}}
inst(new T.SphereGeometry(.16,10,6,0,6.3,0,1.57),L('#d8333a'),caps);inst(new T.CylinderGeometry(.04,.055,.34,7),L('#f4e6cf'),stems);
for(let i=0;i<26;i++){const[x,z]=spot();if(Math.abs(x)>5)pine(x,z,R(.3,.75)).position.y=H(x,z)}
const pines=scene.children.filter(c=>c.visible&&c.children.length===7);
// hồ: bờ đất, đá rêu, lau sậy, gỗ, nước phản chiếu
scene.children.forEach(c=>{if(c.isMesh&&Math.abs(c.position.z-LZ)<1.2&&Math.abs(c.position.x-LX)<7.2&&/Box|Circle/.test(c.geometry.type))c.visible=false});
const bp=[],bc=[],bi=[],bands=[[-.15,'#3f3326'],[.35,'#8a7250'],[.8,'#9c8a5c'],[1.5,'#4f8044']];
for(let i=0;i<=96;i++){const a=i/96*6.2832;bands.forEach(([d,col],j)=>{const r=lr(a)+d+(j?R(-.12,.12):0),x=LX+Math.cos(a)*r,z=LZ+Math.sin(a)*r,c=new T.Color(col);bp.push(x,H(x,z)+[.06,.14,.1,.02][j],z);bc.push(c.r,c.g,c.b);if(i<96&&j<3){const k=i*4+j;bi.push(k,k+4,k+1,k+1,k+4,k+5)}})}
const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));bg.setAttribute('color',new T.Float32BufferAttribute(bc,3));bg.setIndex(bi);bg.computeVertexNormals();
const bank=new T.Mesh(bg,new T.MeshLambertMaterial({vertexColors:true,side:2}));bank.receiveShadow=true;scene.add(bank);
const rim=(min,max)=>{let a,x,z;do{a=R(0,6.283);const r=lr(a)+R(min,max);x=LX+Math.cos(a)*r;z=LZ+Math.sin(a)*r}while(Math.abs(z-LZ)<1.4);return[x,z]};
const stones=[];for(let i=0;i<190;i++){const[x,z]=rim(-.15,.75),s=i%14?R(.25,.85):R(1.2,2);stones.push([x,H(x,z)+.08,z,s,i%3?['#8b8f98','#a39c92','#767d86'][i%9%3]:'#66804a',R(0,3),R(-.3,.3)])}
inst(new T.DodecahedronGeometry(.3),L('#ffffff'),stones).castShadow=true;
const reed=[],tip=[];for(let i=0;i<24;i++){const[x,z]=rim(-.7,.1);for(let j=0;j<9;j++){const a=x+R(-.35,.35),c=z+R(-.35,.35),s=R(.6,1.25);reed.push([a,.55*s,c,s,null,R(-.12,.12),R(-.12,.12)]);if(j%3===0)tip.push([a,1.12*s,c,s])}}
inst(new T.CylinderGeometry(.012,.028,1.15,5),L('#7c9a45'),reed);inst(new T.CylinderGeometry(.05,.05,.26,7),L('#6b4226'),tip);
for(let i=0;i<5;i++){const[x,z]=rim(-.2,.3),m=new T.Mesh(new T.CylinderGeometry(.07,.16,R(1.6,2.6),7),L('#5a3d27'));m.position.set(x,.18,z);m.rotation.set(1.45,0,Math.atan2(LX-x,LZ-z));scene.add(m)}
const sh=new T.Shape();for(let i=0;i<=96;i++){const a=i/96*6.2832,r=lr(a);sh[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}
let water;if(T.Reflector){water=new T.Reflector(new T.ShapeGeometry(sh),{textureWidth:512,textureHeight:512,clipBias:.003,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0}},
vertexShader:'uniform mat4 textureMatrix;varying vec4 r;varying vec3 w;void main(){r=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
fragmentShader:`uniform sampler2D tDiffuse;uniform float t;varying vec4 r;varying vec3 w;${LR}
void main(){vec2 p=w.xz;vec2 n=vec2(sin(p.x*2.3+t*1.1)+sin((p.x+p.y)*4.1-t*1.7),sin(p.y*2.7-t*.9)+sin((p.x-p.y)*3.6+t*1.3))*.5;float ring=0.;
for(int i=0;i<3;i++){float f=float(i),q=t*.3+f*.37,k=fract(q),id=floor(q)+f*7.;vec2 c=vec2(-13.,-40.)+vec2(fract(sin(id*12.7)*43.7)-.5,fract(sin(id*91.3)*17.3)-.5)*8.;float d=distance(p,c)-k*1.8;ring+=sin(d*24.)*exp(-d*d*28.)*(1.-k);}
n+=ring*2.;vec4 uv=r;uv.xy+=n*.013*uv.w;vec3 refl=texture2DProj(tDiffuse,uv).rgb;
float fres=.3+.65*pow(1.-max(dot(normalize(cameraPosition-w),normalize(vec3(n.x*.07,1.,n.y*.07))),0.),3.);
float deep=smoothstep(0.,2.6,lakeR(p)-distance(p,vec2(-13.,-40.)));
vec3 col=mix(mix(vec3(.22,.42,.36),vec3(.03,.12,.22),deep),refl,fres)+ring*.3+vec3(.5,.45,.35)*pow(max(n.x*n.y,0.),3.)*.5;
gl_FragColor=vec4(col,mix(.6,1.,deep));}`}});water.material.transparent=true;water.rotation.x=-Math.PI/2;water.position.set(LX,.1,LZ);scene.add(water)}
// cầu gỗ
const cv=document.createElement('canvas');cv.width=cv.height=64;const cx=cv.getContext('2d');cx.fillStyle='#8a5c36';cx.fillRect(0,0,64,64);for(let i=0;i<46;i++){cx.fillStyle=i%2?'#6a4124':'#a9774a';cx.fillRect(R(0,64),0,R(.5,2.2),64)}
const wood=new T.MeshLambertMaterial({map:new T.CanvasTexture(cv)}),moss=L('#5d7d3e');
const put=(geo,m,x,y,z)=>{const e=new T.Mesh(geo,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;scene.add(e);return e};
for(let i=-15;i<=15;i++){const x=LX+i*.48;put(box(.43,.12,1.85),wood,x,.2+R(0,.025),LZ);if(i%4===0)put(box(R(.15,.35),.015,R(.2,.5)),moss,x,.28,LZ+(i%8?.6:-.6))}
for(const s of[-1,1]){for(let i=-15;i<=15;i+=5){put(new T.CylinderGeometry(.075,.09,1.35,8),wood,LX+i*.48,.45,LZ+s*.95);put(ball(.11),wood,LX+i*.48,1.15,LZ+s*.95)}for(const y of[.68,1.02])put(box(14.6,.08,.09),wood,LX,y,LZ+s*.95)}
// chim
const birds=[...Array(7)].map((_,i)=>{const g=new T.Group(),w=[-1,1].map(s=>{const m=new T.Mesh(tris([0,0,.18,0,0,-.18,s*.8,0,-.1]),new T.MeshBasicMaterial({color:'#232c4a',side:2}));g.add(m);return m});g.userData={w,a:i*.35,r:18+i*1.3};scene.add(g);return g});
// trang trí thêm cho cây Noel
const src=br[0].children[0];
for(let k=0;k<15;k++)for(let j=0;j<5;j++){const b=new T.Group();b.add(new T.Mesh(src.geometry,src.material));b.position.y=1.5+k*.62;b.rotation.set(0,j*1.257+k*.9,0,'YZX');b.userData={k:Math.min(k,13),len:(4.6*(1-k/16)+.3)*.62,a:R(0,9)};tree.add(b);br.push(b)}
const red=new T.MeshLambertMaterial({color:'#d0182f',emissive:'#4a000c'});
for(let i=0;i<18;i++){const h=R(.06,.85),a=i*2.7+1,g=new T.Group();for(const s of[-1,1]){const m=new T.Mesh(cone(.17,.34),red);m.rotation.z=s*1.57;m.position.x=s*.17;const tail=new T.Mesh(box(.09,.4,.03),red);tail.position.set(s*.09,-.22,0);tail.rotation.z=s*.35;g.add(m,tail)}g.add(new T.Mesh(ball(.09),red));g.position.copy(surf(h,a,1.04));g.rotation.y=1.571-a;g.userData={x:g.position.x,h};tree.add(g);baubles.push(g)}
const up=update;update=(dt,t)=>{up(dt,t);if(water)water.material.uniforms.t.value=t;

birds.forEach(g=>{const{w,a,r}=g.userData,q=t*.12+a;g.position.set(Math.cos(q)*r,13+Math.sin(q*3)*1.5,-45+Math.sin(q)*r);g.rotation.y=-q;w.forEach((m,k)=>m.rotation.z=(k?1:-1)*Math.sin(t*6+a*9)*.55)})};
})();
