// MỘT hệ điều khiển chung: bàn phím + joystick
const INPUT=(()=>{
const CODE={KeyW:'up',ArrowUp:'up',KeyS:'down',ArrowDown:'down',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'},held=new Map(),debugOn=location.search.includes('fps');let warned=false;
// Unikey (Telex) nuốt phím thật, gửi ký tự tiếng Việt với code rỗng
function fromChar(k){k=(k||'').toLowerCase();if(k.length!==1)return;const c={w:'up',a:'left',s:'down',d:'right','đ':'right'}[k];if(c)return c;const n=k.normalize('NFD');if(n.length<2)return;if(n.includes('\u0301'))return'down';if(/[\u031b\u0306]/.test(n))return'up';if(n[0]==='a'&&n.includes('\u0302'))return'left'}
function debug(e){if(!debugOn)return;let d=document.getElementById('kdbg');if(!d){d=document.createElement('div');d.id='kdbg';d.style.cssText='position:fixed;left:8px;top:40px;z-index:20;background:#000a;padding:4px 8px';document.body.append(d)}d.textContent=`phím: code=${e.code||'(trống)'} key=${e.key}`}
addEventListener('keydown',e=>{const el=e.target;if(el.matches?.('textarea,input:not([type=range])'))return e.stopImmediatePropagation();
debug(e);if(e.ctrlKey||e.metaKey||e.altKey)return;
let d=CODE[e.code],ime=false;if(!d&&(!e.code||e.keyCode===229||e.keyCode===231)){d=fromChar(e.key);ime=!!d}
if(!d)return;e.preventDefault();if(el.matches?.('select,input[type=range]'))el.blur();
held.set(ime?'ime_'+d:e.code,{d,until:ime?performance.now()+700:Infinity});
if(ime&&!warned){warned=true;toast('Bộ gõ tiếng Việt đang bật. Bấm Alt+Z (hoặc Ctrl+Shift) chuyển sang E để đi mượt hơn.')}},true);
addEventListener('keyup',e=>{held.delete(e.code);if(CODE[e.code])held.delete('ime_'+CODE[e.code]);if(e.key==='Meta'||e.key==='Control')window.STOP?.()},true);
const stop=()=>window.STOP?.();addEventListener('blur',stop);document.addEventListener('visibilitychange',()=>document.hidden&&stop());
function axis(j){const now=performance.now(),on={};for(const[k,v]of held){if(v.until<now)held.delete(k);else on[v.d]=1}return{x:(on.right||0)-(on.left||0)+j.x,z:(on.down||0)-(on.up||0)+j.y}}
// Joystick phản chiếu trạng thái chung: núm dịch theo, mũi tên sáng
addEventListener('load',()=>{const J=document.getElementById('joy');
document.head.insertAdjacentHTML('beforeend','<style>#joy b{position:absolute;font:12px sans-serif;color:#fff8;pointer-events:none;transform:translate(-50%,-50%)}#joy b.lit{color:#ffd97a;font-size:17px;text-shadow:0 0 8px #ffd97a}#joy.on{box-shadow:0 0 28px #ffd97a}</style>');
J.insertAdjacentHTML('beforeend',[['up','▲',50,9],['down','▼',50,91],['left','◀',9,50],['right','▶',91,50]].map(([d,c,x,y])=>`<b data-d="${d}" style="left:${x}%;top:${y}%">${c}</b>`).join(''));
const K=J.querySelector('i'),A=[...J.querySelectorAll('b')];
(function paint(){requestAnimationFrame(paint);const{x,z}=modal()?{x:0,z:0}:axis(joy),l=Math.max(1,Math.hypot(x,z)),on={up:z<-.3,down:z>.3,left:x<-.3,right:x>.3};
K.style.transform=x||z?`translate(${x/l*40}px,${z/l*40}px)`:'';J.classList.toggle('on',!!(x||z));for(const b of A)b.classList.toggle('lit',on[b.dataset.d])})()});
return{axis,clear:()=>held.clear()}})();
