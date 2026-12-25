(()=>{
const g=girl,torso=new T.Group();[...g.children].forEach(c=>{if(!g.legs.includes(c))torso.add(c)});g.add(torso);
const L=c=>new T.MeshLambertMaterial({color:c}),tight=L('#4a3340'),boot=L('#7a4429'),cream=L('#fff1e2'),knit=L('#b4233f'),skin=L('#ffd9c2');
const add=(geo,m,y,z,p)=>{const o=new T.Mesh(geo,m);o.position.set(0,y,z);o.castShadow=true;p.add(o);return o},C=(a,b,h)=>new T.CylinderGeometry(a,b,h,12),S=r=>new T.SphereGeometry(r,14,10),joint=(p,y)=>{const j=new T.Group();j.position.y=y;p.add(j);return j};
const legs=g.legs.map(hip=>{hip.children.forEach(c=>c.visible=false);add(C(.092,.068,.4),tight,-.19,0,hip);const knee=joint(hip,-.38);add(S(.067),tight,0,0,knee);add(C(.068,.06,.2),tight,-.09,0,knee);add(C(.082,.078,.2),boot,-.24,0,knee);add(C(.096,.096,.05),cream,-.14,0,knee);const foot=add(S(.09),boot,-.32,.045,knee);foot.scale.set(1,.7,1.55);return{hip,knee,foot}});
const arms=g.arms.map(p=>{p.children.forEach(c=>c.visible=false);add(S(.085),knit,-.01,0,p);add(C(.078,.064,.28),knit,-.14,0,p);const el=joint(p,-.27);add(S(.064),knit,0,0,el);add(C(.064,.055,.23),knit,-.115,0,el);add(C(.07,.07,.045),cream,-.23,0,el);add(S(.062),skin,-.3,0,el).scale.set(.85,1.35,.65);return{p,el}});
g.userData.feet=legs.map(l=>l.foot);
let ph=0,w=0,land=0,air=false;const A=.38,B=.32,cl=(a)=>Math.min(1,Math.max(0,a));
const up=update;update=(dt,t)=>{up(dt,t);if(g.userData.mx)return;
const v=Math.hypot(vel.x,vel.z),run=cl((v-2)/2.5),duty=.62-.3*run,D=Math.min(.56,.2+v*.13);
if(v>.05)ph=(ph+v*duty/D*dt)%1;w+=(cl(v/.8)-w)*Math.min(1,dt*14);
if(air&&!P.y)land=1;air=P.y>.02;land=Math.max(0,land-dt*5);
const crouch=Math.max(prep?.13:0,Math.sin(land*Math.PI)*.14),hipY=.75-w*.09-crouch+w*Math.abs(Math.sin(ph*6.283))*.022;
legs.forEach((l,i)=>{const p=(ph+i*.5)%1;let z,y=0;if(p<duty)z=D*(.5-p/duty);else{const q=(p-duty)/(1-duty);z=-D*.5+D*(.5-.5*Math.cos(q*Math.PI));y=Math.sin(q*Math.PI)*(.09+.18*run)}
z*=w;y*=w;if(air){z=i?.09:-.08;y=i?.2:.1}
const dy=hipY-.063-y,d=Math.min(A+B-.001,Math.hypot(z,dy)),a=Math.acos((A*A+d*d-B*B)/(2*A*d)),b=Math.acos((A*A+B*B-d*d)/(2*A*B));
l.hip.position.y=hipY;l.hip.rotation.x=-(Math.atan2(z,dy)+a);l.knee.rotation.x=Math.PI-b});
torso.position.y=hipY-.75;torso.rotation.y=Math.sin(ph*6.283)*.07*w;torso.rotation.z=Math.sin(ph*6.283)*.025*w+Math.sin(t*.9)*.012*(1-w);
arms.forEach((a,i)=>{const s=i?1:-1,swing=Math.cos((ph+i*.5)*6.283)*w*(.35+.45*run);a.p.rotation.x=air?-.55:prep?.5:swing+Math.sin(t*1.6)*.025*(1-w);a.p.rotation.z=s*(.25+(air?.35:0));a.el.rotation.x=-(.14+w*(.2+.8*run))});
g.scale.y=1};
})();
