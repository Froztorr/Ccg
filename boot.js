const table=document.querySelector('canvas'),boot=document.querySelector('#boot'),
 bar=boot.querySelector('progress'),message=boot.querySelector('p'),retry=boot.querySelector('button');
let timer;
function stalled(reason){
 clearTimeout(timer);
 message.textContent=reason;
 retry.hidden=false;
}
function step(text){
 clearTimeout(timer);
 retry.hidden=true;
 message.textContent=text;
 timer=setTimeout(()=>stalled('การโหลดใช้เวลานานกว่าปกติ ตรวจสอบเครือข่ายแล้วลองอีกครั้ง'),45000);
}
retry.onclick=()=>location.reload();
window.addEventListener('error',e=>{
 if(boot.isConnected)stalled('เปิดเกมไม่สำเร็จ · '+(e.message||'ตรวจสอบการเชื่อมต่อ'));
});
table.addEventListener('webglcontextlost',()=>{
 document.body.append(boot);
 stalled('อุปกรณ์หยุดแสดงผลกราฟิก ลองปิดแท็บอื่นแล้วเปิดเกมใหม่');
});
async function launch(){
 step('กำลังโหลดตัวเกม…');
 if(!window.worldArt||typeof createUnityInstance!=='function')throw Error('โหลดไฟล์เริ่มเกมไม่ครบ');
 await createUnityInstance(table,{
  dataUrl:'Build/Web.data?v=a6e6affe6570',
  frameworkUrl:'Build/Web.framework.js?v=a6e6affe6570',
  codeUrl:'Build/Web.wasm?v=a6e6affe6570',
  streamingAssetsUrl:'StreamingAssets',companyName:'CardDemo',productName:'Starter Duel',productVersion:'1.0',
  devicePixelRatio:Math.min(devicePixelRatio,navigator.maxTouchPoints?1.15:1.5),
  cacheControl:()=> 'no-store'
 },p=>{
  bar.value=p;
  step(p<.9?'กำลังโหลดตัวเกม '+Math.floor(p*100)+'%':'กำลังเปิดระบบกราฟิก…');
 });
 clearTimeout(timer);boot.remove();table.focus();
}
launch().catch(e=>stalled('เริ่มเกมไม่สำเร็จ · '+String(e).slice(0,160)));
