// Only the desktop web server uses this path. Android and the offline shell
// retain their own native save confirmation and sharing flows.
(() => {
  'use strict';
  if(window.SRAndroid || window.SRBrowser || !window.fetch || !window.URL.createObjectURL)return;
  const labels=document.querySelector('script[data-receipt]').dataset;
  document.querySelectorAll('form[data-download]').forEach(form=>{
    const note=document.createElement('section');
    note.hidden=true;note.className='download-note';note.tabIndex=-1;
    const message=document.createElement('p');
    message.setAttribute('role','status');
    const review=document.createElement('a');
    review.className='text-action';review.href=location.href;review.textContent=labels.review;
    const again=document.createElement('a');
    again.hidden=true;again.className='text-action';again.textContent=labels.retry;
    note.append(message,again,review);form.insertAdjacentElement('afterend',note);
    function dispose(){
      if(again.hasAttribute('href'))URL.revokeObjectURL(again.href);
      again.removeAttribute('href');again.hidden=true;
    }
    window.addEventListener('pagehide',dispose);
    form.addEventListener('submit',async e=>{
      if(e.submitter && e.submitter.value==='language')return;
      e.preventDefault();
      if(form.getAttribute('aria-busy')==='true')return;
      const body=new FormData(form);
      if(e.submitter && e.submitter.name)body.set(e.submitter.name,e.submitter.value);
      const submit=form.querySelector('button:not([value=language])');
      submit.disabled=true;
      form.setAttribute('aria-busy','true');
      message.textContent=labels.working;review.hidden=true;note.hidden=false;
      try{
        const response=await fetch(form.action,{method:'POST',credentials:'same-origin',body,cache:'no-store'});
        const disposition=response.headers.get('Content-Disposition')||'';
        const match=/^attachment;\s*filename="?([a-z0-9._-]+)"?$/i.exec(disposition);
        if(!response.ok || !match){
          message.textContent=response.status===409?labels.stale:labels.failed;
          note.classList.add('failed');
          return;
        }
        const file=await response.blob();
        if(!file.size)throw Error();
        again.download=match[1];again.href=URL.createObjectURL(file);again.hidden=false;
        again.click();
        message.textContent=labels.started;
        const details=document.createElement('bdi');details.dir='ltr';
        details.textContent=match[1]+' · '+Math.ceil(file.size/1024)+' KiB';
        message.appendChild(details);
        setTimeout(dispose,120000);
      }catch{
        dispose();message.textContent=labels.failed;note.classList.add('failed');
      }finally{
        form.removeAttribute('aria-busy');
        form.querySelectorAll('[name=confirm]').forEach(input=>{input.checked=false;input.disabled=true;});
        // This consent nonce may have been consumed. A new export needs a new review.
        form.hidden=true;review.hidden=false;
        note.focus({preventScroll:true});note.scrollIntoView({block:'nearest'});
      }
    });
  });
})();
