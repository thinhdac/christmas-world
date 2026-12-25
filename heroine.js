(()=>{
const g=girl;g.children.forEach(c=>{if(!g.legs.includes(c)&&!g.arms.includes(c))c.visible=false});[...g.legs,...g.arms].forEach(p=>p.children.forEach(c=>c.visible=false));
const L=(c,e='#000000')=>new T.MeshLambertMaterial({color:c,emissive:e,side:2}),skin=L('#ffd9c2','#2e160c'),knit=L('#b4233f','#1c0208'),cream=L('#fff1e2','#1a1510'),tight=L('#4a3340'),boot=L('#7a4429'),dark=L('#2a1712'),white=L('#ffffff','#555555');
const add=(geo,m,x,y,z,p=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o},S=(r,a=20,b=16)=>new T.SphereGeometry(r,a,b),C=(a,b,h)=>new T.CylinderGeometry(a,b,h,16),ring=(r,t,y,m,p=g,z=.8)=>{const o=add(new T.TorusGeometry(r,t,8,32),m,0,y,0,p);o.rotation.x=1.5708;o.scale.y=z;return o};
// váy len liền thân
const pts=[[.47,.66],[.45,.74],[.38,.86],[.29,1.0],[.215,1.14],[.205,1.2],[.235,1.32],[.265,1.42],[.245,1.5],[.17,1.56],[.085,1.6]].map(([r,y])=>new T.Vector2(r,y));
const dress=add(new T.LatheGeometry(pts,40),knit,0,0,0);dress.scale.z=.8;const rest=dress.geometry.attributes.position.array.slice();
const hem=ring(.47,.035,.67,cream);ring(.213,.028,1.17,boot);for(const y of[1.26,1.36,1.46])add(S(.022,8,8),cream,0,y,.213+(y-1.26)*.1);
add(C(.068,.075,.16),skin,0,1.64,0);ring(.11,.055,1.59,cream,g,.95);add(box(.11,.34,.04),cream,.09,1.42,.22).rotation.z=.12;
// tay, chân
g.arms.forEach((p,i)=>{const s=i?1:-1;p.position.x=s*.265;p.position.y=1.47;p.rotation.z=s*.17;add(S(.085),knit,0,-.01,0,p);add(C(.078,.056,.5),knit,0,-.25,0,p);const c=add(new T.TorusGeometry(.056,.022,8,18),cream,0,-.5,0,p);c.rotation.x=1.57;add(S(.062),skin,0,-.57,0,p).scale.set(.85,1.35,.65);add(S(.025,8,8),skin,-s*.045,-.55,.02,p)});
g.legs.forEach((p,i)=>{p.position.x=(i?1:-1)*.125;add(C(.092,.062,.52),tight,0,-.26,0,p);add(C(.082,.078,.24),boot,0,-.6,0,p);add(S(.092),boot,0,-.69,.05,p).scale.set(1,.75,1.55);const c=add(new T.TorusGeometry(.082,.03,8,18),cream,0,-.48,0,p);c.rotation.x=1.57});
// khuôn mặt
const head=new T.Group();head.position.y=1.93;g.add(head);add(S(.28,32,24),skin,0,0,0,head).scale.set(1,1.08,.95);
const eyes=[-1,1].map(s=>{const e=new T.Group();e.position.set(s*.098,-.005,.248);head.add(e);add(S(.055),white,0,0,0,e).scale.set(1,1.1,.45);add(S(.036),L('#6b3a1f'),0,-.004,.018,e).scale.z=.5;add(S(.018,10,8),dark,0,-.004,.035,e).scale.z=.4;add(S(.01,8,8),white,-.012,.016,.042,e);add(box(.115,.014,.02),dark,0,.062,.018,e).rotation.z=-s*.08;const b=add(box(.09,.012,.012),L('#5a3420'),s*.1,.108,.258,head);b.rotation.z=-s*.1;const k=add(new T.CircleGeometry(.04,16),new T.MeshBasicMaterial({color:'#ff8f9a',transparent:true,opacity:.4}),s*.148,-.078,.232,head);k.rotation.y=s*.55;return e});g.userData.eyes=eyes;
add(S(.022,10,8),skin,0,-.058,.268,head);add(new T.TorusGeometry(.04,.009,8,16,Math.PI),L('#c4545f','#300'),0,-.105,.254,head).rotation.z=Math.PI;
// tóc nhiều lọn
const hair=new T.Group();head.add(hair);const buckets=[[],[],[]];
function strand(pt,r){const c=new T.CatmullRomCurve3(pt.map(p=>new T.Vector3(...p))),N=14,geo=new T.TubeGeometry(c,N,r,5),a=geo.attributes.position,v=new T.Vector3();for(let i=0;i<=N;i++){const m=c.getPointAt(i/N),k=1-Math.pow(i/N,3)*.85;for(let j=0;j<=5;j++){const n=i*6+j;v.fromBufferAttribute(a,n).sub(m).multiplyScalar(k).add(m);a.setXYZ(n,v.x,v.y,v.z)}}buckets[Math.random()*3|0].push(geo)}
for(let i=0;i<130;i++){const a=.95+(i%65)/64*4.38+R(-.05,.05),s=Math.sin(a),c=Math.cos(a),o=i<65?1:.91,e=i<65?R(-.43,-.34):R(-.3,-.18);strand([[s*.04,.315,c*.04-.02],[s*.23*o,.24*o,c*.22*o-.02],[s*.335*o,0,c*.3*o-.02],[s*.345*o,e*.65,c*.31*o-.02],[s*R(.25,.31),e,c*.25-.02]],R(.022,.036))}
for(let i=0;i<34;i++){const x=-.23+i/33*.46;strand([[.07+x*.1,.318,-.02],[x*.75+.03,.29,.18],[x,.2,.268],[x*1.12-.015,R(.11,.15)-Math.abs(x)*.25,.285-x*x*.5]],R(.014,.023))}
for(const s of[-1,1])for(let i=0;i<7;i++)strand([[s*.06,.31,.03],[s*R(.21,.25),.19,.19],[s*R(.29,.31),-.04,.17],[s*R(.25,.31),R(-.36,-.24),R(.14,.2)]],R(.012,.022));
for(let i=0;i<30;i++){const a=R(1,5.3),s=Math.sin(a),c=Math.cos(a);strand([[s*.2,.27,c*.2],[s*.37,.08,c*.33],[s*R(.36,.44),R(-.35,-.05),c*R(.32,.4)]],.004)}
['#3b1f14','#512c1b','#73462a'].forEach((col,i)=>{const P=[],Nn=[],I=[];for(const q of buckets[i]){const o=P.length/3;P.push(...q.attributes.position.array);Nn.push(...q.attributes.normal.array);for(const x of q.index.array)I.push(x+o)}const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(P,3));m.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));m.setIndex(I);add(m,new T.MeshPhongMaterial({color:col,specular:'#6b4a35',shininess:28,emissive:'#120804'}),0,0,0,hair)});
add(new T.SphereGeometry(.294,32,20,0,6.2832,0,1.45),L('#452417','#120804'),0,.012,-.018,hair).rotation.x=-.42;
for(const s of[-1,1])add(S(.05),L('#2f7d46'),.29,.13+s*.04,.12,head).scale.set(.45,1,1.5);for(const[y,z]of[[.13,.12],[.16,.1],[.11,.09]])add(S(.024,8,8),L('#e0222f','#400'),.315,y,z,head);
let was=0,land=0;const up=update;update=(dt,t)=>{up(dt,t);const v=Math.hypot(vel.x,vel.z);
if(was>.05&&!P.y)land=1;was=P.y;land=Math.max(0,land-dt*4);
hair.rotation.x=Math.min(.13,v*.018)+Math.sin(t*1.9)*.012;hair.rotation.z=Math.sin(t*1.4)*.018+Math.sin(t*9)*v*.004;
const a=dress.geometry.attributes.position;for(let i=0;i<a.array.length;i+=3){const f=Math.max(0,1.15-rest[i+1])*2;a.array[i]=rest[i]*(1+f*v*.014)+Math.sin(t*9)*f*v*.007+Math.sin(t*1.7)*f*.008;a.array[i+2]=rest[i+2]*(1+f*v*.014)-f*v*.016}a.needsUpdate=true;hem.position.z=-v*.015;hem.scale.set(1+v*.014,.8*(1+v*.014),1)};
})();
