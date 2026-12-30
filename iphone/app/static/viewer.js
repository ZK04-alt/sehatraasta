// Keep access scoped to the original opened by the person. No remote PDF embed or thumbnail prefetch.
(() => {
  'use strict';
  const host = document.querySelector('[data-reader]');
  if (!host) return;
  const get = selector => host.querySelector(selector);
  const surface = get('[data-page-view]'), status = get('[data-reader-status]');
  const download = get('[data-original]'), prev = get('[data-prev]'), next = get('[data-next]');
  const loader = new URL('vendor/pdfjs/', document.currentScript.src).href;
  let page = 1, pages = 1, scale = 1, pdf, task, paint, fallback, timer, generation = 0;

  function reset() {
    generation++;
    clearTimeout(timer);
    if (paint) paint.cancel();
    if (task) task.destroy().catch(() => {});
    paint = task = pdf = fallback = null;
    surface.textContent = '';
    surface.hidden = get('[data-page-tools]').hidden = get('[data-zoom-tools]').hidden = true;
  }
  function fail(valid) {
    reset();
    download.hidden = !valid;
    status.hidden = false;
    status.setAttribute('role', 'alert');
    status.textContent = valid ? host.dataset.display : host.dataset.bad;
    get('[data-retry]').hidden = false;
  }
  function zoom(value) {
    scale = Math.max(1, Math.min(value, 4));
    const node = surface.firstElementChild;
    if (node) {
      const ratio = (node.naturalWidth || node.width) / (node.naturalHeight || node.height);
      const top = surface.getBoundingClientRect().top + window.scrollY;
      const controls = get('[data-zoom-tools]').offsetHeight + get('[data-page-tools]').offsetHeight
        + get('.form-actions').offsetHeight;
      const height = Math.max(210,Math.min(innerHeight*.67,innerHeight-top-controls-32));
      const width = Math.max(1,surface.clientWidth-20);
      surface.style.maxHeight = (height+20)+'px';
      node.style.width = Math.floor(Math.min(width,ratio*height) * scale)+'px';
    }
    get('[data-out]').disabled = scale === 1;
    get('[data-in]').disabled = scale === 4;
    if (scale === 1) surface.scrollTop = surface.scrollLeft = 0;
  }
  function present(node) {
    clearTimeout(timer);
    surface.textContent = '';
    surface.appendChild(node);
    surface.hidden = false;
    status.textContent = '';
    status.hidden = true;
    get('[data-page-tools]').hidden = pages < 2;
    get('[data-zoom-tools]').hidden = false;
    get('[data-position]').textContent = page + ' / ' + pages;
    prev.disabled = page === 1;
    next.disabled = page === pages;
    zoom(1);
  }
  async function decoded(src) {
    const img = new Image();
    img.alt = host.dataset.name;
    await new Promise((resolve,reject) => {img.onload = resolve; img.onerror = reject; img.src = src;});
    return img;
  }
  async function draw(number) {
    const stamp = generation;
    page = number;
    surface.textContent = '';
    prev.disabled = next.disabled = true;
    status.hidden = false;
    status.textContent = host.dataset.loading;
    clearTimeout(timer);
    timer = setTimeout(() => fail(true), 30000);
    try {
      if (fallback) {
        const image = await decoded(fallback[number - 1]);
        if (stamp === generation) present(image);
        return;
      }
      const sheet = await pdf.getPage(number);
      if (stamp !== generation) return;
      const base = sheet.getViewport({scale: 1});
      const viewport = sheet.getViewport({scale: 1600 / Math.max(base.width, base.height)});
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute('role','img');
      canvas.setAttribute('aria-label', host.dataset.name + ' · ' + number);
      paint = sheet.render({canvasContext: canvas.getContext('2d'), viewport});
      await paint.promise;
      if (stamp !== generation) return;
      paint = null;
      sheet.cleanup();
      present(canvas);
    } catch (error) {
      if (stamp === generation) fail(true);
    }
  }
  async function load() {
    reset();
    const stamp = generation;
    let verified = false;
    download.hidden = get('[data-retry]').hidden = true;
    status.hidden = false;
    status.setAttribute('role','status');
    status.textContent = host.dataset.loading;
    timer = setTimeout(() => fail(verified),30000);
    try {
      const response = await fetch(host.dataset.url, {cache:'no-store',credentials:'same-origin'});
      const type = (response.headers.get('Content-Type') || '').split(';')[0];
      if (!response.ok || type !== host.dataset.type || !['application/pdf','image/jpeg','image/png'].includes(type)) throw new Error();
      const bytes = await response.arrayBuffer();
      if (stamp !== generation) return;
      if (!bytes.byteLength || bytes.byteLength > 5242880) throw new Error();
      verified = true;
      download.hidden = false;
      if (type !== 'application/pdf') {
        const source = await new Promise((resolve,reject) => {
          const reader = new FileReader();
          reader.onerror = reject;
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(new Blob([bytes],{type}));
        });
        const image = await decoded(source);
        if (stamp === generation) present(image);
        return;
      }
      try {
        const lib = await import(loader+'pdf.min.mjs');
        if (stamp !== generation) return;
        lib.GlobalWorkerOptions.workerSrc = loader+'pdf.worker.min.mjs';
        task = lib.getDocument({data:new Uint8Array(bytes), isEvalSupported:false, useWasm:false,
          maxImageSize:16000000, isImageDecoderSupported:false, cMapPacked:true,
          cMapUrl:loader+'cmaps/', standardFontDataUrl:loader+'standard_fonts/', wasmUrl:loader+'wasm/'});
        const loaded = await task.promise;
        if (stamp !== generation) return;
        pdf = loaded;
        pages = pdf.numPages;
      } catch (err) {
        if (!window.SRAndroid || stamp !== generation) throw err;
        const response = await fetch(host.dataset.native,{cache:'no-store'});
        if (!response.ok) throw err;
        const rendered = await response.json();
        if (stamp !== generation) return;
        if (!Array.isArray(rendered.pages) || !rendered.pages.length || rendered.pages.length > 60) throw err;
        fallback = rendered.pages;
        pages = fallback.length;
      }
      await draw(1);
    } catch (error) {
      if (stamp === generation) fail(verified);
    }
  }
  prev.onclick = () => draw(page - 1);
  next.onclick = () => draw(page + 1);
  get('[data-in]').onclick = () => zoom(scale + .5);
  get('[data-out]').onclick = () => zoom(scale - .5);
  get('[data-fit]').onclick = () => zoom(1);
  get('[data-retry]').onclick = load;
  window.addEventListener('resize', () => zoom(scale));
  if(document.fonts)document.fonts.ready.then(()=>zoom(scale));
  window.addEventListener('pagehide', reset);
  window.addEventListener('pageshow', event => { if (event.persisted) load(); });
  load();
})();
