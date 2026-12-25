(()=>{
const ss=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const H=(x,z)=>(Math.sin(x*.19)*Math.cos(z*.15)*1.4+Math.sin(x*.11+z*.12)+Math.sin(z*.31)*.3)*ss(16,28,Math.hypot(x,z+78))*ss(7,13,Math.hypot(x+13,z+40));
const GL='float hgt(vec2 p){return (sin(p.x*.19)*cos(p.y*.15)*1.4+sin(p.x*.11+p.y*.12)+sin(p.y*.31)*.3)*smoothstep(16.,28.,distance(p,vec2(0.,-78.)))*smoothstep(7.,13.,distance(p,vec2(-13.,-40.)));}';
window.HGT=H;window.GLH=GL;
// địa hình đồi, đường mòn
const tg=new T.PlaneGeometry(200,200,200,200);tg.rotateX(-Math.PI/2);tg.translate(0,0,-40);
const pa=tg.attributes.position,col=[],[c1,c2,dirt]=['#3f7d4e','#5b9554','#bf9d6e'].map(c=>new T.Color(c));
for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),c=z<8&&z>-66&&Math.abs(x-Math.sin(z/8))<1?dirt:Math.sin(x*.7)*Math.cos(z*.5)>0?c1:c2;pa.setY(i,H(x,z));col.push(c.r,c.g,c.b)}
tg.setAttribute('color',new T.Float32BufferAttribute(col,3));tg.computeVertexNormals();
scene.children.forEach(o=>{if(o.isMesh&&(o.position.y===.02||o.position.y===0&&o.geometry.type==='PlaneGeometry'))o.visible=false});
const land=new T.Mesh(tg,new T.MeshLambertMaterial({vertexColors:true}));land.receiveShadow=true;scene.add(land);
const gm=grass.material;gm.vertexShader=gm.vertexShader.replace('void main(){',GL+'void main(){').replace('p.xz+=w;','p.xz+=w;p.y+=hgt(w);');gm.needsUpdate=true;
const pines=scene.children.filter(o=>o.visible&&o.children.length===7);
[...pines,...photos.map(p=>p.parent)].forEach(o=>o.position.y+=H(o.position.x,o.position.z));
for(let i=0;i<600;i++){fl.getMatrixAt(i,ob.matrix);const e=ob.matrix.elements;e[13]+=H(e[12],e[14]);fl.setMatrixAt(i,ob.matrix)}fl.instanceMatrix.needsUpdate=true;
const tall=[...pines.map(o=>[o.position.x,o.position.z,o.scale.x*1.3]),[0,-78,4.6]];
const rk=new T.InstancedMesh(new T.DodecahedronGeometry(.5),new T.MeshStandardMaterial({color:'#8d93a0',roughness:.95,flatShading:true}),70);
for(let i=0;i<70;i++){const z=R(-56,6),x=Math.sin(z/8)+(i%2?1:-1)*R(1.8,14),s=R(.3,1.4);ob.position.set(x,H(x,z)+s*.15,z);ob.scale.set(s,s*.65,s);ob.rotation.set(R(0,3),R(0,3),0);ob.updateMatrix();rk.setMatrixAt(i,ob.matrix);if(s>.8&&Math.hypot(x+13,z+40)>8)solids.push([x,z,s*.45])}
rk.castShadow=rk.receiveShadow=true;scene.add(rk);
// sương sát đất, ánh sáng môi trường
const fm=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.t},vertexShader:GL+'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;w.y+=hgt(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:'uniform float t;varying vec3 w;void main(){float n=sin(w.x*.23+t*.25)*sin(w.z*.19-t*.18)+.5*sin((w.x+w.z)*.11+t*.12);gl_FragColor=vec4(.76,.8,.95,max(0.,n)*.1);}'});
const fg=new T.PlaneGeometry(70,70,70,70);fg.rotateX(-Math.PI/2);
const fogs=[.35,.8].map(y=>{const f=new T.Mesh(fg,fm);f.position.y=y;f.frustumCulled=false;scene.add(f);return f});
// hậu kỳ: bloom, AO, DOF, tone mapping, chỉnh màu
const R0=ren.render.bind(ren),qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
const SM=(uniforms,fragmentShader)=>new T.ShaderMaterial({uniforms,fragmentShader,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'});
const blur=SM({m:{value:null},d:{value:new T.Vector2()},k:{value:0}},'uniform sampler2D m;uniform vec2 d;uniform float k;varying vec2 v;void main(){vec3 s=vec3(0.);float n=0.;for(int i=-4;i<=4;i++){float g=exp(-float(i*i)/8.);s+=max(texture2D(m,v+d*float(i)).rgb-k,0.)*g;n+=g;}gl_FragColor=vec4(s/n,1.);}');
const fin=SM({a:{value:null},dp:{value:null},bl:{value:null},sf:{value:null},px:{value:new T.Vector2()},dof:{value:0},foc:{value:10}},`uniform sampler2D a,dp,bl,sf;uniform vec2 px;uniform float dof,foc;varying vec2 v;
float Z(vec2 u){return 50./(500.-texture2D(dp,u).x*499.9);}
void main(){vec3 c=texture2D(a,v).rgb;float z=Z(v),o=0.;
for(int i=0;i<8;i++){float g=float(i)*2.4;float dz=z-Z(v+vec2(cos(g),sin(g))*px*(3.+float(i)*2.)*clamp(12./z,.4,2.));o+=step(.1,dz)*(1.-smoothstep(.4,1.5,dz));}
c*=1.-o*.05*(1.-smoothstep(20.,50.,z));
c=mix(c,texture2D(sf,v).rgb,dof*clamp(abs(z-foc)/foc*1.8,0.,1.));
c+=texture2D(bl,v).rgb*.9;c*=.82;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
c*=vec3(1.03,1.,1.05)*(1.-.35*pow(length(v-.5),2.));gl_FragColor=vec4(c,1.);}`);
const sz=new T.Vector2(),tgt=V(0,6,-78);let W=0,Hh=0,A,B1,B2,S1,S2;
const RT=(w,h)=>new T.WebGLRenderTarget(w,h);
function targets(){ren.getDrawingBufferSize(sz);if(sz.x===W&&sz.y===Hh)return;W=sz.x;Hh=sz.y;[A,B1,B2,S1,S2].forEach(r=>r&&r.dispose());A=RT(W,Hh);A.depthTexture=new T.DepthTexture(W,Hh);B1=RT(W>>2,Hh>>2);B2=RT(W>>2,Hh>>2);S1=RT(W>>1,Hh>>1);S2=RT(W>>1,Hh>>1)}
const pass=(m,to)=>{quad.material=m;ren.setRenderTarget(to);R0(qs,qc)};
const bp=(src,to,x,y,k)=>{const u=blur.uniforms;u.m.value=src.texture;u.d.value.set(x,y);u.k.value=k;pass(blur,to)};
const dyn=[girl,guy,santa,gift,...ff,...bf,...dust];let pk=1,py=0,fr=0,t0=Date.now();
ren.render=(s,c)=>{if(c!==cam){if(Math.hypot(P.x+13,P.z+40)>28)return;const q=+$('q').value;if(q<2&&(window.RF=(window.RF||0)+1)%(q?2:4))return;const l=window.GRASS||[];l.forEach(m=>m.visible=false);R0(s,c);l.forEach(m=>m.visible=true);return}const hp=H(P.x,P.z),cx=c.position.x,cy=c.position.y,cz=c.position.z,q=+$('q').value;
for(const o of dyn){o.userData.h=H(o.position.x,o.position.z);o.position.y+=o.userData.h}sun.position.y+=hp;sun.target.position.y+=hp;
let k=1;if(cu<0&&state.step!=='orbit'){const bx=cx-P.x,bz=cz-P.z,l2=bx*bx+bz*bz||1;for(const[x,z,r]of tall){const dx=P.x-x,dz=P.z-z,b=dx*bx+dz*bz,d=b*b-l2*(dx*dx+dz*dz-r*r);if(d>0){const t=(-b-Math.sqrt(d))/l2;if(t>0&&t<k)k=t}}}
pk+=(Math.max(.3,k)-pk)*.15;if(cu<0&&state.step!=='orbit'){c.position.x=P.x+(cx-P.x)*pk;c.position.z=P.z+(cz-P.z)*pk}
c.position.y+=Math.max(hp,H(c.position.x,c.position.z)-2);
const turn=girl.rotation.y-py;py=girl.rotation.y;girl.rotation.z+=(Math.max(-.2,Math.min(.2,-Math.sin(turn)*3))-girl.rotation.z)*.12;
for(const f of fogs){f.position.x=Math.round(P.x);f.position.z=Math.round(P.z)-12}
if(q<1||!T.WebGLRenderTarget)R0(s,c);else{targets();ren.setRenderTarget(A);R0(s,c);bp(A,B1,5/W,0,.9);bp(B1,B2,0,5/Hh,0);
const u=fin.uniforms;u.dof.value+=((cu>=0||state.step==='opening'?1:0)-u.dof.value)*.08;if(u.dof.value>.02){bp(A,S1,3/W,0,0);bp(S1,S2,0,3/Hh,0)}
u.foc.value=c.position.distanceTo(cu>=0?tgt:gift.position);u.a.value=A.texture;u.dp.value=A.depthTexture;u.bl.value=B2.texture;u.sf.value=S2.texture;u.px.value.set(1/W,1/Hh);pass(fin,null)}
c.position.set(cx,cy,cz);for(const o of dyn)o.position.y-=o.userData.h;sun.position.y-=hp;sun.target.position.y-=hp;
ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=!(fr&1);fr++;const el=Date.now()-t0;if(el>5000){if(el<6000&&fr<150&&!window.MANUAL&&q>(matchMedia('(pointer:coarse)').matches?0:1)&&$('gate').classList.contains('hide')){$('q').value=q-1;$('q').onchange()}fr=0;t0=Date.now()}};
})();
