/* Home entry. No participant information, no credentials, no API tokens. */
(() => {
  'use strict';
  if (document.getElementById('bim-mnt-launch')) return;
  const launch=document.createElement('button');
  launch.id='bim-mnt-launch'; launch.type='button'; launch.setAttribute('aria-label','마니또 비밀 우체국 열기');
  launch.innerHTML='<b aria-hidden="true">福</b><span>마니또</span>';
  const dialog=document.createElement('dialog');
  dialog.id='bim-mnt-dialog';dialog.setAttribute('aria-labelledby','bim-mnt-heading');
  dialog.innerHTML=`
    <div class="bmnt-top"><span>上海 · SECRET POST</span><button type="button" class="bmnt-close" aria-label="닫기">×</button></div>
    <div class="bmnt-content">
      <h2 id="bim-mnt-heading">상하이 비밀 우체국</h2>
      <p>마니또에게 작은 선물과 마음을 전해요.</p>
      <div class="bmnt-emblem" aria-hidden="true"><b>福</b></div>
      <div class="bmnt-list">
        <button type="button" class="bmnt-action" data-mnt-action="draw"><span>나의 마니또 확인</span><i aria-hidden="true">›</i></button>
        <button type="button" class="bmnt-action" data-mnt-action="write"><span>몰래 편지 쓰기</span><i aria-hidden="true">›</i></button>
        <button type="button" class="bmnt-action" data-mnt-action="inbox"><span>받은 편지함</span><i aria-hidden="true">›</i></button>
        <button type="button" class="bmnt-action" data-mnt-action="gift" aria-expanded="false" aria-controls="bmnt-gift"><span>선물 교환 안내</span><i aria-hidden="true">›</i></button>
      </div>
      <div id="bmnt-gift" class="bmnt-gift" hidden><strong>마지막 단체 일정</strong><p>마니또에게 작은 선물을 전달하고, 선물을 고른 이유와 새해 소망을 나눠요. 비밀 편지는 익명으로 주고받아요.</p></div>
      <p class="bmnt-info">마니또 확인과 편지는 MY TRIP 로그인 후 이용할 수 있어요.</p>
      <p class="bmnt-error" role="status" hidden></p>
    </div>`;
  document.body.append(launch,dialog);
  const error=dialog.querySelector('.bmnt-error');
  function open(){
    error.hidden=true;
    if (!dialog.open) dialog.showModal();
  }
  launch.addEventListener('click',open);
  dialog.querySelector('.bmnt-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>launch.focus());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  function portalLink(action) {
    // Use existing configuration; never duplicate the deployment URL.
    let base='';
    if(typeof participantPortalUrl==='function')base=participantPortalUrl();
    else if(typeof APP_CONFIG!=='undefined')base=APP_CONFIG.participantPortalUrl;
    const url=new URL(base);
    if(url.protocol!=='https:'||url.hostname!=='script.google.com'||!/^\/(?:a\/macros\/[^/]+|macros)\/s\/[^/]+\/exec\/?$/.test(url.pathname))throw new Error('portal_invalid');
    url.searchParams.set('view','manitto');
    url.searchParams.set('action',action);
    return url.href;
  }
  dialog.querySelectorAll('[data-mnt-action]').forEach(button=>button.addEventListener('click',()=>{
    const action=button.dataset.mntAction;
    if(action==='gift'){
      const gift=dialog.querySelector('#bmnt-gift');
      gift.hidden=!gift.hidden;
      button.setAttribute('aria-expanded',String(!gift.hidden));
      return;
    }
    try {
      const dest=portalLink(action);
      window.location.assign(dest);
    } catch(e) {
      error.textContent='MY TRIP 연결을 확인하고 있어요. 잠시 후 다시 시도해 주세요.';
      error.hidden=false;
    }
  }));
  if(window.location.hash==='#manitto')open();
})();
