(()=>{
const load=u=>new Promise((ok,no)=>{const L=/\.(glb|gltf)$/i.test(u)?T.GLTFLoader:T.FBXLoader;if(!L)return no();new L().load(u,r=>ok({o:r.scene||r,clips:r.animations}),undefined,no)});
for(const[k,p]of[['girl',girl],['guy',guy],['santa',santa]]){const c=CONFIG.characters?.[k];if(!c)continue;
load(c.dir+c.file).then(async({o,clips})=>{const named=[];
for(const[n,v]of Object.entries(c.anims)){let a;if(/\.(fbx|glb|gltf)$/i.test(v)){try{a=(await load(c.dir+v)).clips[0]}catch{}}else a=clips.find(x=>x.name===v);
if(!a){console.warn(`${k}: thiếu animation ${n}`);continue}
a=a.clone();a.name=n;for(const tr of a.tracks)if(/hips\.position$/i.test(tr.name)){const d=tr.values;for(let i=3;i<d.length;i+=3){d[i]=d[0];d[i+2]=d[2]}}named.push(a)}
if(!named.some(a=>a.name==='idle'))return console.warn(k+': cần animation idle, giữ nhân vật tạm');
let b=new T.Box3().setFromObject(o);o.scale.multiplyScalar(c.height/(b.max.y-b.min.y));b=new T.Box3().setFromObject(o);o.position.y-=b.min.y;
p.children.forEach(x=>x.visible=false);p.add(o);o.traverse(x=>{if(x.isMesh){x.castShadow=true;x.frustumCulled=false}});
const mix=new T.AnimationMixer(o);p.userData.mx={mix,clips:named};mixers.push(mix)}).catch(()=>console.warn(`${k}: chưa có ${c.dir+c.file}, dùng nhân vật tạm`))}
const a0=anim,last=new Map();
anim=(p,n)=>{const m=p.userData.mx;if(!m)return;const d=p.rotation.y-(last.get(p)??p.rotation.y);last.set(p,p.rotation.y);
if(n==='idle'&&Math.abs(Math.sin(d))>.02&&m.clips.some(c=>c.name==='turn'))n='turn';
m.mix.timeScale=p===girl&&/walk|run/.test(n)?Math.max(.6,Math.hypot(vel.x,vel.z)/(n==='walk'?2.2:5)):1;a0(p,n)};
})();
