import {SnapshotStore} from './storage.mjs';
const BUILD_ID='984551b7675cf18b93653c18c644dda661a57cdeafa4eb339dae89d1b47edc5f';
const base='/sehatraasta/iphone/',mount=base+'app',origin=location.origin;
const frame=document.querySelector('#app'),message=document.querySelector('#message'),heading=document.querySelector('#heading'),retry=document.querySelector('#retry');
const words={
  en:{starting:'Opening SehatRaasta',setup:"Preparing offline use. Stay connected until this finishes.",install:'Add SehatRaasta to your Home Screen',installHelp:'In Safari, tap Share, then Add to Home Screen. Open the new icon before entering records.',failed:"Try opening again. If this continues, keep your backups and don’t clear website data.",conflict:"Close the other tab or window, then try again here.",saveFailed:"Keep your original. Reopen and check the last saved records before entering this again.",retry:'Try again',storage:"Back up to Files. Clearing website data can remove your records. This browser may also free up storage.",ready:'Ready for offline use',save:'Save to Files',share:'Share',close:'Close',export:"Save a copy",update:'An update is ready.',apply:'Update',later:'Later',finish:'Finish this form and save any files before updating.',
    checking:"Checking this browser’s storage…",
    opening:"Opening your records on this device…",
    loading:"Loading the app from this device…",
    storageTitle:"Can’t open local storage",
    storageFail:"Allow this browser to store data and check the space on your device. Don’t clear website data.",
    setupTitle:"Offline setup didn’t finish",
    assets:"Check your connection and try again. Keep website data and any backups.",
    conflictTitle:"SehatRaasta is open in another tab",
    saveTitle:"Save not confirmed",
    openTitle:"SehatRaasta couldn’t open",
    updatedTitle:"An update is ready",
    saveHint:"Choose where to save it. Keep this private file safe.",
    requested:"Check Files or Downloads to make sure the copy is there.",
    shareFail:"Sharing didn’t finish. You can still save the file.",
    reopen:"Reopen records"},
  ur:{starting:'سہت راستہ کھل رہا ہے',setup:"آف لائن استعمال کی تیاری ہو رہی ہے۔ مکمل ہونے تک انٹرنیٹ سے جڑے رہیں۔",install:'سہت راستہ کو ہوم اسکرین پر شامل کریں',installHelp:'Safari میں Share، پھر Add to Home Screen دبائیں۔ معلومات درج کرنے سے پہلے نیا آئیکن کھولیں۔',failed:"دوبارہ کھولیں۔ مسئلہ برقرار رہے تو بیک اپ سنبھالیں اور ویب سائٹ کا ڈیٹا نہ مٹائیں۔",conflict:"دوسری ونڈو یا ٹیب بند کریں اور یہاں دوبارہ کوشش کریں۔",saveFailed:"اصل فائل رکھیں۔ دوبارہ درج کرنے سے پہلے ایپ کھول کر پچھلا محفوظ ریکارڈ دیکھیں۔",retry:'دوبارہ کوشش کریں',storage:"فائلز میں بیک اپ رکھیں۔ ویب سائٹ کا ڈیٹا مٹانے سے ریکارڈ ضائع ہو سکتا ہے۔ براؤزر خود بھی جگہ خالی کر سکتا ہے۔",ready:'آف لائن استعمال کے لیے تیار',save:'Files میں محفوظ کریں',share:'شیئر کریں',close:'بند کریں',export:"نقل محفوظ کریں",update:'اپ ڈیٹ تیار ہے۔',apply:'اپ ڈیٹ کریں',later:'بعد میں',finish:'اپ ڈیٹ سے پہلے فارم مکمل کریں اور فائلیں محفوظ کریں۔',
    checking:"براؤزر کی اسٹوریج چیک ہو رہی ہے…",
    opening:"اس آلے پر آپ کا ریکارڈ کھل رہا ہے…",
    loading:"ایپ اس آلے سے لوڈ ہو رہی ہے…",
    storageTitle:"مقامی اسٹوریج نہیں کھل سکی",
    storageFail:"براؤزر کو ڈیٹا محفوظ کرنے دیں اور آلے میں خالی جگہ دیکھیں۔ ویب سائٹ کا ڈیٹا نہ مٹائیں۔",
    setupTitle:"آف لائن تیاری مکمل نہیں ہوئی",
    assets:"انٹرنیٹ چیک کر کے دوبارہ کوشش کریں۔ ویب سائٹ کا ڈیٹا اور بیک اپ محفوظ رکھیں۔",
    conflictTitle:"صحت راستہ دوسرے ٹیب میں کھلا ہے",
    saveTitle:"محفوظ ہونے کی تصدیق نہیں ہوئی",
    openTitle:"صحت راستہ نہیں کھلا",
    updatedTitle:"اپ ڈیٹ تیار ہے",
    saveHint:"فائل محفوظ کرنے کی جگہ چنیں۔ یہ نجی فائل سنبھال کر رکھیں۔",
    requested:"فائلز یا ڈاؤن لوڈز میں دیکھیں کہ نقل محفوظ ہو گئی ہے۔",
    shareFail:"شیئر نہیں ہو سکا۔ آپ فائل اب بھی محفوظ کر سکتے ہیں۔",
    reopen:"ریکارڈ دوبارہ کھولیں"},
  ps:{starting:'سهت راسته پرانیستل کېږي',setup:"د انټرنېټ پرته کارولو ته چمتو کېږي. تر بشپړېدو پورې انټرنېټ سره وصل پاتې شئ.",install:'سهت راسته په Home Screen کې اضافه کړئ',installHelp:'په Safari کې Share او بیا Add to Home Screen ووهئ. د معلوماتو له لیکلو مخکې نوی نښه پرانیزئ.',failed:"بیا یې پرانیزئ. که ستونزه پاتې وي، شاتړونه وساتئ او د وېبپاڼې معلومات مه پاکوئ.",conflict:"بل ټب یا کړکۍ وتړئ، بیا دلته هڅه وکړئ.",saveFailed:"اصلي فایل وساتئ. تر بیا لیکلو مخکې اپ پرانیزئ او وروستي خوندي ریکارډونه وګورئ.",retry:'بیا هڅه وکړئ',storage:"په فایلونو کې شاتړ وساتئ. د وېبپاڼې د معلوماتو پاکول ریکارډونه له منځه وړلی شي. براوزر هم ښايي ځای خالي کړي.",ready:'آف لاین کارولو ته چمتو',save:'په Files کې خوندي کړئ',share:'شریکول',close:'بندول',export:"کاپي خوندي کړئ",update:'اپډېټ چمتو دی.',apply:'اپډېټ',later:'وروسته',finish:'له اپډېټ مخکې فورمه بشپړه او فایلونه خوندي کړئ.',
    checking:"د براوزر زېرمه کتل کېږي…",
    opening:"په دې وسیله ستاسو ریکارډونه پرانیستل کېږي…",
    loading:"اپ له دې وسیلې څخه چالانېږي…",
    storageTitle:"ځايي زېرمه نه پرانیستل کېږي",
    storageFail:"براوزر ته د معلوماتو ساتلو اجازه ورکړئ او د وسیلې خالي ځای وګورئ. د وېبپاڼې معلومات مه پاکوئ.",
    setupTitle:"د آفلاين کارولو تیاری بشپړ نه شو",
    assets:"انټرنېټ وګورئ او بیا هڅه وکړئ. د وېبپاڼې معلومات او شاتړونه وساتئ.",
    conflictTitle:"صحت راسته په بل ټب کې پرانیستی دی",
    saveTitle:"خوندي کېدل تایید نه شول",
    openTitle:"صحت راسته پرانیستل نه شو",
    updatedTitle:"نوی اپډېټ چمتو دی",
    saveHint:"د خوندي کولو ځای وټاکئ. دا شخصي فایل خوندي وساتئ.",
    requested:"فایلونه یا ډاونلوډونه وګورئ چې کاپي هلته ده.",
    shareFail:"شریکول بشپړ نه شول. فایل لا هم خوندي کولی شئ.",
    reopen:"ریکارډونه بیا پرانیزئ"}
};
let lang='en';try{lang=localStorage.getItem('sr-language')||'en';}catch{}if(!words[lang])lang='en';
words.en.updated='This window needs to reopen after the update. Saved records are unchanged.';
words.ur.updated='اپ ڈیٹ کے بعد یہ ونڈو دوبارہ کھولیں۔ محفوظ ریکارڈ برقرار ہیں۔';
words.ps.updated='له اپ ډیټ وروسته دا کړکۍ بیا پرانیزئ. خوندي ریکارډونه پاتې دي.';
let worker,capability,registration,routeToken,seq=0,failed=false,opening=false,busy=0,updating=false,needsReload=false,current=origin+mount+'/?lang='+lang;
let controller=navigator.serviceWorker?.controller;
const waiting=new Map();let transport=Promise.resolve();
const text=key=>words[lang][key];
let deferredUpdate=null,frameId='';
function waitingUpdate(){
  const candidate=registration?.waiting;
  // A first install may briefly have a waiting worker but has no older active version.
  return candidate && candidate.state==='installed' && registration.active &&
    registration.active===navigator.serviceWorker.controller && registration.active!==candidate ? candidate : null;
}
const canUpdate=()=>!!waitingUpdate()&&!failed&&!opening&&!updating&&!!worker&&busy===0&&document.body.dataset.state==='ready';
function offer(){
  const candidate=waitingUpdate(),notice=document.querySelector('#update-notice');
  notice.hidden=!candidate || candidate===deferredUpdate || document.body.dataset.state!=='ready' || failed;
  document.querySelector('#update-message').textContent=text('update');
  document.querySelector('#apply-update').textContent=text('apply');
  document.querySelector('#apply-update').disabled=!canUpdate();
  document.querySelector('#defer-update').textContent=text('later');
}
document.querySelector('#defer-update').onclick=()=>{
  deferredUpdate=waitingUpdate();
  offer();
  frame.focus();
};
let lastStep='checking';
function state(name,key){
  lastStep=key;
  document.body.dataset.state=name;
  const titles={storageFail:'storageTitle',assets:'setupTitle',conflict:'conflictTitle',
                saveFailed:'saveTitle',updated:'updatedTitle'};
  heading.textContent=text(name==='install'?'install':name==='failed'?(titles[key]||'openTitle'):'starting');
  message.textContent=text(key);
  retry.hidden=name!=='failed';
  retry.textContent=text(key==='saveFailed'||key==='updated'?'reopen':'retry');
  document.querySelector('#storage-note').textContent=name==='install'||key==='storageFail'?'':text('storage');
  frame.hidden=name!=='ready';
  document.querySelector('#apply-update').disabled=!canUpdate();
  offer();
}
function language(code){lang=code;document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';try{localStorage.setItem('sr-language',lang);}catch{}document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.lang===lang)));}
language(lang);document.querySelectorAll('[data-lang]').forEach(button=>button.onclick=()=>{language(button.dataset.lang);state(document.body.dataset.state,lastStep);});
const scoped=url=>url.origin===origin && (url.pathname===mount || url.pathname.startsWith(mount+'/'));
function fail(code='startup'){
  failed=true;worker?.terminate();frame.hidden=true;
  for(const item of waiting.values()){clearTimeout(item.timeout);item.reject(new Error('Local runtime stopped'));}waiting.clear();
  const reason={SnapshotConflict:'conflict',request:'saveFailed',storage:'storageFail',
                 SnapshotWriteError:'storageFail',assets:'assets'};
  state('failed',reason[code]||'failed');
}
function call(type,extra={}){return new Promise((resolve,reject)=>{
  const id=++seq,timeout=setTimeout(()=>{waiting.delete(id);fail(type==='request'?'request':'startup');reject(new Error('Local runtime timed out'));},180000);
  waiting.set(id,{resolve,reject,timeout});worker.postMessage({type,id,capability,...extra});
});}
async function invoke(input){
  if(failed||!worker)throw new Error('Unavailable');
  const url=new URL(input.path+(input.query?'?'+input.query:''),origin);
  if(!scoped(url)||!['GET','HEAD','POST'].includes(input.method)||(input.body?.byteLength||0)>102*1024*1024)throw new Error('Invalid local request');
  const request={...input,headers:(input.headers||[]).filter(([key])=>!['origin','host','cookie'].includes(key.toLowerCase()))};
  if(input.method==='POST')request.headers.push(['Origin',origin]);
  busy++;document.querySelector('#apply-update').disabled=true;try{const result=await call('request',{request});return result.response;}finally{busy--;document.querySelector('#apply-update').disabled=!canUpdate();}
}
async function follow(input){let response,url=new URL(input.path+(input.query?'?'+input.query:''),origin);
  for(let count=0;count<8;count++){
    response=await invoke({...input,path:url.pathname,query:url.search.slice(1)});
    if(![301,302,303,307,308].includes(response.status))return{response,url:url.href};
    const target=response.headers.find(([key])=>key.toLowerCase()==='location');if(!target)throw new Error('Invalid local redirect');
    url=new URL(target[1],url);if(!scoped(url))throw new Error('Redirect outside local app');
    if([301,302,303].includes(response.status))input={method:'GET',headers:[],body:new Uint8Array()};
  }throw new Error('Redirect loop');
}
function rememberScroll(){
  if(history.state?.srUrl===current && frame.dataset.url===current){
    history.replaceState({...history.state,srTop:frame.contentWindow.scrollY},'');
  }
}
function render(result,replace=false){
  const contentType=result.response.headers.find(([key])=>key.toLowerCase()==='content-type')?.[1]||'';
  if(!contentType.includes('text/html')){exportFile(result.response);return;}
  if(!replace)rememberScroll();
  const top=replace && history.state?.srUrl===result.url ? history.state.srTop||0 : 0;
  current=result.url;const url=new URL(current);if(words[url.searchParams.get('lang')])language(url.searchParams.get('lang'));
  const html=new DOMParser().parseFromString(new TextDecoder().decode(result.response.body),'text/html');
  html.documentElement.dataset.srUrl=current;
  // A reply for the previous document must never resolve a new document's first request.
  frameId=crypto.randomUUID();
  html.documentElement.dataset.srFrame=frameId;
  const csp=result.response.headers.find(([key])=>key.toLowerCase()==='content-security-policy')?.[1];
  if(csp){const meta=html.createElement('meta');meta.httpEquiv='Content-Security-Policy';meta.content=csp.replace(/frame-ancestors [^;]+;?/,'');html.head.prepend(meta);}
  frame.onload=()=>{
    frame.dataset.url=current;
    state('ready','ready');
    if(top)frame.contentWindow.scrollTo(0,top);
  };
  frame.srcdoc='<!doctype html>'+html.documentElement.outerHTML;
  if(replace)history.replaceState({srUrl:current},'');else history.pushState({srUrl:current},'');
}
async function navigate(url,replace=false){const target=new URL(url,current);if(!scoped(target))throw new Error('Invalid navigation');render(await follow({method:'GET',path:target.pathname,query:target.search.slice(1),headers:[],body:new Uint8Array()}),replace);}
function exportFile(response){
  const headers=new Headers(response.headers),disposition=headers.get('content-disposition')||'';
  let name=/filename="?([^";]+)"?/.exec(disposition)?.[1]||'SehatRaasta-file';
  const encoded=/filename\*=UTF-8''([^;]+)/i.exec(disposition);if(encoded){try{name=decodeURIComponent(encoded[1]);}catch{}}
  name=name.replace(/[\\/\x00-\x1f]/g,'_');
  const file=new File([response.body],name,{type:headers.get('content-type')||'application/octet-stream'});
  const dialog=document.querySelector('#export'),save=document.querySelector('#save-file'),share=document.querySelector('#share-file');
  const blob=URL.createObjectURL(file);document.querySelector('#export-title').textContent=text('export');document.querySelector('#export-name').textContent=name;
  const detail=document.querySelector('#export-status');
  document.querySelector('#export-size').textContent=Math.ceil(file.size/1024)+' KiB';
  detail.textContent=text('saveHint');
  save.onclick=()=>{detail.textContent=text('requested');};
  save.href=blob;save.download=name;save.textContent=text('save');share.hidden=!navigator.canShare?.({files:[file]});share.textContent=text('share');
  share.onclick=async()=>{try{await navigator.share({files:[file]});}catch(error){if(error.name!=='AbortError')detail.textContent=text('shareFail');}};
  document.querySelector('#close-export').textContent=text('close');document.querySelector('#close-export').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    URL.revokeObjectURL(blob);
    save.removeAttribute('href');
    share.onclick=save.onclick=null;
    document.querySelector('#export-name').textContent='';
    document.querySelector('#export-size').textContent='';
    detail.textContent='';
    dialog.onclose=null;
  };
  dialog.showModal();
}
window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow||event.data?.frameId!==frameId||event.origin!==origin||!Number.isSafeInteger(event.data?.id))return;
  const data=event.data,source=event.source,reply=(result,error=false)=>source.postMessage({type:'sr-reply',frameId:data.frameId,id:data.id,result,error},origin);
  transport=transport.then(async()=>{
    try{
      if(data.frameId!==frameId)return;
      if(data.type==='sr-fetch'){reply(await invoke(data.request));return;}
      if(data.type==='sr-submit'){const result=await follow(data.request);reply({ok:true});setTimeout(()=>{if(data.frameId===frameId)render(result);},0);return;}
      if(data.type==='sr-navigate'){const target=new URL(data.url,current);if(!scoped(target))throw new Error('Out of scope');const result=await follow({method:'GET',path:target.pathname,query:target.search.slice(1),headers:[],body:new Uint8Array()});reply({ok:true});setTimeout(()=>{if(data.frameId===frameId)render(result);},0);return;}
      if(data.type==='sr-remember'){const url=new URL(data.url,current);if(!scoped(url))throw new Error('Out of scope');current=url.href;frame.dataset.url=current;history.replaceState({srUrl:current},'');reply({ok:true});return;}
      if(data.type==='sr-back'){reply({ok:true});history.back();return;}
      if(data.type==='sr-export'){exportFile(data.response);reply({ok:true});return;}
      reply(null,true);
    }catch{reply(null,true);if(!failed)fail();}
  });
});
window.addEventListener('popstate',event=>{if(event.state?.srUrl)navigate(event.state.srUrl,true).catch(()=>fail());});
async function setup(){
  try{
    if(!('serviceWorker'in navigator)||!crypto.subtle||!indexedDB)throw new Error('Storage unavailable');
    const probe=await SnapshotStore.open('sr-storage-probe');probe.database.close();
  }catch(error){fail('storage');throw error;}
  state('starting',navigator.serviceWorker.controller?'loading':'setup');
  registration=await navigator.serviceWorker.register(base+'service-worker.mjs',{scope:base,type:'module'});
  const watch=worker=>worker?.addEventListener('statechange',offer);
  registration.addEventListener('updatefound',()=>watch(registration.installing));
  watch(registration.installing);
  watch(registration.waiting);
  offer();
  if(!registration.active){
    const installing=registration.installing||registration.waiting;
    if(!installing)throw new Error('Setup unavailable');
    await new Promise((resolve,reject)=>{const check=()=>{if(installing.state==='activated')resolve();if(installing.state==='redundant')reject(new Error('Setup incomplete'));};installing.addEventListener('statechange',check);check();});
  }
  if(!navigator.serviceWorker.controller)await new Promise((resolve,reject)=>{
    const connected=()=>{clearTimeout(timer);resolve();};
    const timer=setTimeout(()=>{
      navigator.serviceWorker.removeEventListener('controllerchange',connected);
      reject(new Error('Setup incomplete'));
    },25000);
    navigator.serviceWorker.addEventListener('controllerchange',connected,{once:true});
  });
  const channel=new MessageChannel();routeToken=crypto.randomUUID();
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Setup unavailable')),10000);channel.port1.onmessage=()=>{clearTimeout(timer);channel.port1.close();resolve();};navigator.serviceWorker.controller.postMessage({type:'register-shell',token:routeToken},[channel.port2]);});
  try{await navigator.storage?.persist?.();}catch{}
}
navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type==='cache-version'&&event.source?.scriptURL===origin+base+'service-worker.mjs'&&event.ports[0]){
    event.ports[0].postMessage({version:BUILD_ID,retired:needsReload});return;
  }
  if(event.source!==navigator.serviceWorker.controller||event.data?.type!=='local-request'||event.data.token!==routeToken)return;
  const port=event.ports[0];if(!port)return;
  transport=transport.then(async()=>{try{port.postMessage({response:await invoke(event.data.request)});}catch{port.postMessage({failure:true});}finally{port.close();}});
});
async function start(){
  if(opening)return;opening=true;failed=false;worker?.terminate();state('starting','checking');
  try{
    try{await setup();}catch(error){if(!failed)fail('assets');return;}
    state('starting','loading');
    worker=new Worker(base+'runtime-worker.mjs',{type:'module'});capability=crypto.randomUUID();
    worker.onerror=()=>fail(opening?'assets':'request');worker.onmessage=({data})=>{
      if(data.capability!==capability)return;
      if(data.type==='opening-records' && opening && !failed){state('starting','opening');return;}
      if(data.type==='failure'||data.type==='storage-lost'){
        fail(data.stage==='request'?'request':data.code==='SnapshotConflict'?'SnapshotConflict':
             data.type==='storage-lost'?'request':data.step||data.code);
        return;
      }
      const item=waiting.get(data.id);if(!item)return;waiting.delete(data.id);clearTimeout(item.timeout);item.resolve(data);
    };
    await call('bootstrap',{mount,origin,owner:crypto.randomUUID(),progress:true});
    await navigate(origin+mount+'/?lang='+lang,true);
    offer();
  }catch{if(!failed)fail();}finally{opening=false;offer();}
}
retry.onclick=()=>needsReload?location.reload():start();
document.querySelector('#apply-update').onclick=async()=>{
  const candidate=waitingUpdate();
  if(!canUpdate()||!candidate)return;
  const inner=frame.contentWindow;
  if(inner?.srHasUnfinishedFiles?.() || inner?.srHasUnsavedForm?.() || inner?.document.querySelector('[aria-busy=true]')){
    document.querySelector('#update-message').textContent=text('finish');
    return;
  }
  updating=true;frame.inert=true;document.querySelector('#apply-update').disabled=true;
  try{
    const flush=frame.contentWindow?.srFlushUnfinished;if(flush&&!await flush())return;
    await transport;
    // A fenced durable request proves this is still the actual writer.
    const proof=await invoke({method:'GET',path:mount+'/',query:'',headers:[],body:new Uint8Array()});
    await transport;if(failed||busy||proof.status!==200)throw new Error('Update unavailable');
    if(candidate!==waitingUpdate()) {offer();return;}
    worker.terminate();worker=null;frame.hidden=true;
    candidate.postMessage({type:'activate-update'});
  }catch{if(!failed)fail();}
  finally{if(worker&&!failed){updating=false;frame.inert=false;}document.querySelector('#apply-update').disabled=!canUpdate();}
};
navigator.serviceWorker?.addEventListener('controllerchange',async()=>{
  const previous=controller;controller=navigator.serviceWorker.controller;offer();
  if(!previous||!controller||previous===controller)return;
  if(updating){location.reload();return;}
  // Other windows retire their old code without competing for the new writer.
  needsReload=true;frame.inert=true;document.querySelector('#apply-update').disabled=true;
  const flush=frame.contentWindow?.srFlushUnfinished;
  if(!failed&&worker){if(flush&&!await flush()){fail();return;}await transport;}
  worker?.terminate();worker=null;failed=true;state('failed','updated');
});
window.addEventListener('pagehide',()=>worker?.terminate());
const iPhone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const installed=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
if(iPhone&&!installed)state('install','installHelp');else start();
