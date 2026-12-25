// Thông báo + nhạc nền: đúng một Audio, chỉ phát từ file
const toast=m=>{const d=document.createElement('div');d.setAttribute('role','status');d.textContent=m;d.style.cssText='position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:30;width:max-content;max-width:92%;background:#7a1626;color:#fff;padding:8px 16px;border-radius:14px';document.body.append(d);setTimeout(()=>d.remove(),10000)};
const MUSIC=(()=>{const src=CONFIG.music||'assets/music.mp3',el=new Audio(src),msg=`Không phát được nhạc: ${src}. Hãy kiểm tra file MP3 có đúng chỗ này không.`;let wanted=false;
el.loop=true;el.preload='auto';el.addEventListener('error',()=>toast(msg));
const go=()=>el.play().catch(e=>{if(e.name!=='NotAllowedError')toast(msg)});
addEventListener('pointerdown',()=>{if(wanted&&el.paused&&!el.error)go()});
return{el,play(){wanted=true;el.error?toast(msg):go()}}})();
