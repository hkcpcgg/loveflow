/* ★ 현재 버전 ▶ lf/qrcard.js · v1 · 261220 · 총괄 · 대표 16:32 — 명함 QR 한 장(받는 짧은 주소 · 이름 그림 · 내려받기) · 발급 원장 · 포장대가 같이 씀 · 그리는 부품 = uriyagi card/qrcode.js */
(function(){
/* v1.5 · 261220 · 총괄 · 대표 16:32 「출고 줄마다 QR 보기 · 내려받기 · 받는 링크로 · 이름 적힌 그림 · 받으심 뒤엔 명함 주소」 — QR 부품은 uriyagi card/qrcode.js 그대로 */
function qrUrl(L,no){ var m=String(L||'').match(/[?&]c=(C-\d{4})&g=([a-f0-9]{32})/); if(m){ return 'https://uriyagi.kr/g/'+m[1].slice(2)+'/?'+m[2].slice(0,8); } return no?'https://uriyagi.kr/card/'+no+'/':''; }
function qrLib(cb){ if(window.qrcode){ cb(); return; } var sc=document.createElement('script'); sc.src='https://uriyagi.kr/card/qrcode.js'; sc.onload=function(){ cb(); }; sc.onerror=function(){ cb(); }; document.head.appendChild(sc); }
function qrShow(L,no,to,toast){ toast=toast||function(){}; var u=qrUrl(L,no); if(!u){ toast('주소가 없습니다 · 새로 고쳐 주세요'); return; } var gift=!!L;
  qrLib(function(){ if(!window.qrcode){ toast('QR을 그리지 못했습니다'); return; }
    var q=qrcode(0,'M'); q.addData(u); q.make(); var n=q.getModuleCount(), W=640, H=820, cs=Math.floor(480/n), qw=cs*n, ox=(W-qw)/2, oy=150, cv=document.createElement('canvas'); cv.width=W; cv.height=H; var x=cv.getContext('2d');
    x.fillStyle='#fff'; x.fillRect(0,0,W,H); x.fillStyle='#1E4A76'; x.fillRect(0,0,W,10); x.textAlign='center';
    x.fillStyle='#1E4A76'; x.font='800 34px sans-serif'; x.fillText(gift?(to||'')+' 님께 드리는 디지털 명함':(to||'')+' 님 디지털 명함',W/2,70,W-60);
    x.fillStyle='#5C636B'; x.font='500 22px sans-serif'; x.fillText(gift?'휴대폰 카메라로 비춰 받아 보세요':'휴대폰 카메라로 비춰 보세요',W/2,112,W-60);
    x.fillStyle='#000'; for(var r=0;r<n;r++){ for(var c=0;c<n;c++){ if(q.isDark(r,c)){ x.fillRect(ox+c*cs,oy+r*cs,cs,cs); } } }
    x.fillStyle='#2E3A46'; x.font='600 20px sans-serif'; x.fillText(u.replace(/^https:\/\//,''),W/2,oy+qw+50,W-60); x.fillStyle='#8A8F96'; x.font='500 18px sans-serif'; x.fillText('사랑흐름 · '+(no||''),W/2,H-30);
    var w=document.createElement('div'); w.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(20,28,40,.55);display:grid;place-items:center;padding:16px';
    var bx=document.createElement('div'); bx.style.cssText='background:#fff;border-radius:16px;padding:16px;max-width:360px;width:100%;text-align:center'; var im=new Image(); im.src=cv.toDataURL('image/png'); im.alt='QR'; im.style.cssText='width:100%;height:auto;border-radius:8px;border:1px solid #E6DDCF';
    var dl=document.createElement('button'); dl.type='button'; dl.className='pri'; dl.textContent='내려받기'; dl.style.cssText='display:block;width:100%;min-height:48px;margin-top:12px';
    dl.onclick=function(){ var a=document.createElement('a'); a.href=im.src; a.download='QR_'+(to||'명함')+'_'+(no||'')+'.png'; document.body.appendChild(a); a.click(); a.remove(); toast('QR 그림을 내려받았어요'); };
    var cl=document.createElement('button'); cl.type='button'; cl.textContent='닫기'; cl.style.cssText='display:block;width:100%;min-height:44px;margin-top:8px'; cl.onclick=function(){ w.remove(); }; w.onclick=function(e){ if(e.target===w){ w.remove(); } };
    bx.appendChild(im); bx.appendChild(dl); bx.appendChild(cl); w.appendChild(bx); document.body.appendChild(w); }); }

window.LFQrCard={ show: qrShow, url: qrUrl };
})();
