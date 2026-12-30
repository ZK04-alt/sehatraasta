/* Keep the actual form, its CSRF fields and the platform's file chooser intact. */
(() => {
  'use strict';
  const qs = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const emit = (element,type='change') => element.dispatchEvent(new Event(type,{bubbles:true}));
  // Sticky controls are an enhancement. Keep the entire page scrollable when
  // resized text, a small screen or keyboard focus would leave too little room.
  const docks=all('.form-actions,.sidebar,.docked');
  function fitActions(){
    const height=(window.visualViewport || window).height || innerHeight;
    const enlarged=parseFloat(getComputedStyle(document.documentElement).fontSize)>21;
    document.body.classList.toggle('room-for-text',enlarged);
    const limits=docks.map(node=>node.offsetHeight>height*.28);
    docks.forEach((node,i)=>node.classList.toggle('flow-only',limits[i]));
  }
  if(window.ResizeObserver){
    const measure=new ResizeObserver(fitActions);
    docks.forEach(node=>measure.observe(node));
  }
  window.addEventListener('resize',fitActions);
  if(window.visualViewport)visualViewport.addEventListener('resize',fitActions);
  fitActions();
  document.addEventListener('focusin',e=>{
    if(!document.body.classList.contains('keyboard-navigation'))return;
    closePopup(e.target);
    requestAnimationFrame(()=>{
      if(e.target!==document.activeElement || e.target.closest('.sidebar,.pop'))return;
      const rect=e.target.getBoundingClientRect();
      const nav=qs('.sidebar');
      const end=nav && nav.offsetHeight && getComputedStyle(nav).position==='sticky'
        ? Math.min(innerHeight,nav.getBoundingClientRect().top) : innerHeight;
      if(rect.top<5 || rect.bottom>end-5){
        // Centre in the visible area above navigation, including at 200% text.
        window.scrollBy(0,Math.round(rect.top+(rect.height-end)/2));
      }
    });
  });
  const dismiss = window.srDismissOverlay;
  function closePopup(except,returnFocus=false) {
    let closed = false;
    all('.pop[open],.app-menu[open]').forEach(pop => {
      if (except && pop.contains(except)) return;
      pop.open = false;
      if (returnFocus) pop.querySelector('summary').focus();
      closed = true;
    });
    return closed;
  }
  window.srDismissOverlay = () => closePopup(null,true) || !!(dismiss && dismiss());
  document.addEventListener('click', e => closePopup(e.target));
  document.addEventListener('keydown',e => {
    if (e.key==='Escape') closePopup(null,true);
  });
  window.srHasUnfinishedFiles=()=>all('input[type=file]').some(input=>input.files.length);
  let editPending=false;
  document.addEventListener('input',event=>{
    const form=event.target.form;
    if(form && form.method==='post' && !form.hasAttribute('data-autosave-url'))editPending=true;
  });
  window.srHasUnsavedForm=()=>editPending;
  const langSwitch = qs('.language-switch');
  if (langSwitch) {
    const select = langSwitch.querySelector('select');
    const change = langSwitch.querySelector('button');
    if (select && change) {
      all('.language-nav a').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        if (link.lang === document.documentElement.lang) {
          closePopup(null,true);
          return;
        }
        if (all('input[type=file]').some(file => file.files.length) &&
            !window.confirm(qs('.language').dataset.warning)) return;
        select.value = link.lang;
        change.click();
      }));
      langSwitch.hidden = true;
    }
  }
  function canLeaveFile(){
    const form=qs('[data-leave]');
    return !form || !window.srHasUnfinishedFiles() || window.confirm(form.dataset.leave);
  }
  all('.entry-form[data-leave] .form-actions a').forEach(link=>link.addEventListener('click',event=>{
    if(!event.defaultPrevented && !canLeaveFile())event.preventDefault();
  }));
  const back = qs('[data-back]');
  if (back) back.addEventListener('click',event=>{
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    if(!canLeaveFile()){event.preventDefault();return;}
    // A language or validation POST has the same URL as the previous form.
    // Its explicit return link preserves the current language and record.
    if(back.hasAttribute('data-form-return'))return;
    const isLocal = document.referrer && new URL(document.referrer).origin === location.origin;
    if (window.srBack || (isLocal && history.length>1)) {
      event.preventDefault();
      if (!window.srDismissOverlay()) {
        if (window.srBack) window.srBack();
        else history.back();
      }
    }
  });
  all('#errors a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
    let target=document.getElementById(a.hash.slice(1));
    if (!target) return;
    let parent=target.parentElement;
    while(parent) {if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}
    if(target.closest('[data-select-person]')) target=qs('[data-owner]') || qs('[data-new-person]');
    if(target)requestAnimationFrame(()=>target.focus());
  }));
  all('input[type=file][data-choose]').forEach(input=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'file-select';
    const label = document.createElement('span');
    const change = document.createElement('span');
    button.append(label, change);
    const caption = input.labels && input.labels[0];
    if(caption){
      caption.id=caption.id || input.id+'-label';
      label.id=input.id+'-choice';
      change.id=input.id+'-change';
      button.setAttribute('aria-labelledby',[caption.id,label.id,change.id].join(' '));
    }
    function update() {
      const file = input.files[0];
      label.textContent = '';
      if (file) {
        const name = document.createElement('strong');
        name.dir='auto';
        name.textContent = file.name;
        const info = document.createElement('small');
        info.textContent = input.dataset.chosen + ' · ' + Math.ceil(file.size/1024) + '\u00a0KiB';
        label.append(name,info);
      } else label.textContent=input.dataset.choose;
      change.textContent = file ? input.dataset.change : '';
    }
    button.addEventListener('click',()=>input.click());
    input.addEventListener('change',update);
    input.addEventListener('focus',()=>button.focus());
    for(const a of ['aria-invalid','aria-describedby']){
      if(input.hasAttribute(a)) button.setAttribute(a,input.getAttribute(a));
    }
    const key=input.form.querySelector('.required-key') || qs('.page-heading .required-key');
    if(input.required && key){
      key.id=key.id || input.id+'-required';
      button.setAttribute('aria-describedby',[key.id,input.getAttribute('aria-describedby')].filter(Boolean).join(' '));
    }
    input.classList.add('native-file');
    input.tabIndex=-1;
    input.insertAdjacentElement('afterend',button);
    update();
    window.addEventListener('pageshow',update);
  });

  const capture=qs('#capture-form');
  if(capture){
    qs('[data-detail-link]').addEventListener('click',event=>{
      if(!canLeaveFile())event.preventDefault();
    });
    const mode=qs('#mode'),select=qs('#patient_id'),name=qs('#name');
    const people=qs('[data-people]'),picked=qs('[data-picked]'),filter=qs('#filter-people');
    const owners=all('[data-owner]');
    const key=qs('.page-heading .required-key');
    if(key){
      key.id=key.id || 'owner-required';
      const describe=[key.id, people.getAttribute('aria-describedby')].filter(Boolean).join(' ');
      people.setAttribute('aria-describedby',describe);
    }
    const visits=qs('#visit_id'), filing=qs('[data-filing]'), dest=qs('[data-destination]');
    const options=Array.from(visits.options).slice(1), details=qs('[data-new-details]');
    const clinic=qs('#source_facility'), kind=qs('#medical_date_kind'), date=qs('#medical_date_value');
    function destination(){
      const filed=!!visits.value;
      dest.hidden=!filed;
      dest.querySelector('strong').textContent=filed ? visits.options[visits.selectedIndex].textContent : '';
      details.hidden=filed;
      details.querySelectorAll('input,select').forEach(field=>field.disabled=filed);
      syncVisitDate();
    }
    // Remove other people's options from the native picker, including on iOS.
    function scope(owner){
      const current=visits.value;
      while(visits.options.length>1) visits.remove(1);
      options.forEach(o=>{if(o.dataset.for===owner)visits.appendChild(o);});
      visits.value=current;
      if(visits.selectedIndex<0)visits.selectedIndex=0;
      visits.disabled=filing.hidden=visits.options.length<2;
      destination();
    }
    visits.addEventListener('change',()=>{
      if(visits.value && (clinic.value || kind.value!=='unknown' || date.value)){
        if(window.confirm(visits.dataset.discard)){
          clinic.value=date.value='';kind.value='unknown';showChoice(kind);
        }else visits.value='';
      }
      destination();
    });
    const update = () => {
      const chosen=owners.find(b=>b.dataset.owner===select.value);
      people.hidden=!!chosen;
      picked.hidden=!chosen;
      if(chosen){
        const copy=picked.querySelector('span');
        copy.textContent='';
        copy.appendChild(chosen.querySelector('span').cloneNode(true));
      }
      const existing=mode.value==='existing';
      qs('[data-patient-mode="new"]').querySelectorAll('input,select').forEach(field=>field.disabled=existing);
      select.disabled=!existing;
      qs('.capture-area legend .required-mark').hidden=!existing;
      scope(existing && chosen ? select.value : '');
      const detailed=qs('[data-detail-link]');
      const target = new URL(detailed.href);
      if(existing && chosen) target.searchParams.set('patient_id',select.value);
      else target.searchParams.delete('patient_id');
      detailed.href=target.href;
    };
    if(filter){
      filter.addEventListener('input',()=>{
        const term=filter.value.trim().toLowerCase();
        owners.forEach(b=>b.hidden=!b.innerText.toLowerCase().includes(term) && !b.textContent.toLowerCase().includes(term));
        qs('[data-empty-people]').hidden=owners.some(b=>!b.hidden);
      });
    }
    owners.forEach(b=>b.addEventListener('click',()=>{
      select.value=b.dataset.owner;emit(select);
      picked.querySelector('button').focus({preventScroll:true});
    }));
    all('[data-change-person]').forEach(b=>b.addEventListener('click',()=>{
      select.value='';mode.value='existing';emit(mode);
      if(filter){filter.value='';emit(filter,'input');}
      (filter || owners[0] || qs('[data-new-person]')).focus();
    }));
    qs('[data-new-person]').addEventListener('click',()=>{
      select.value='';mode.value='new';emit(mode);name.focus();
    });
    mode.addEventListener('change',update);
    select.addEventListener('change',update);
    qs('[data-identity-fallback]').hidden = true;
    qs('[data-select-person]').hidden=true;
    update();
    all('#errors a[href="#patient_id"], #errors a[href="#mode"]').forEach(link=>{
      link.href='#choose-owner';
      link.onclick=event=>{event.preventDefault();(filter||owners[0]||qs('[data-new-person]')).focus();};
    });
    capture.addEventListener('keydown',event=>{
      if(event.key==='Enter' && event.target.matches('input[type=text],input[type=number],input[type=search]')){
        event.preventDefault();
        if(event.target!==filter) capture.querySelector('[value=save]').click();
      }
    });
    window.addEventListener('pageshow',update);
  }

  const intakeMode=qs('#intake-form #mode');
  if(intakeMode && !intakeMode.hasAttribute('aria-invalid')){
    const buttons=qs('[data-mode-buttons]');
    if(buttons){
      const mark=()=>all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===intakeMode.value)));
      all('[data-mode]').forEach(b=>b.onclick=()=>{
        if(intakeMode.value!==b.dataset.mode){ intakeMode.value=b.dataset.mode;emit(intakeMode); }
      });
      intakeMode.addEventListener('change',mark);
      buttons.hidden=false;
      window.addEventListener('pageshow',mark);
      mark();
    }
    if(buttons || intakeMode.value==='new')intakeMode.hidden=true;
  }
  // Show entered groups even after collapsing them. Ignore blank repeat rows.
  all('#intake-form [data-repeat]').forEach(section=>{
    const badge=section.querySelector('[data-count]');
    const tally=()=>{
      let n=0;
      section.querySelectorAll('[data-rows] > [data-row]').forEach(row=>{
        const started=Array.from(row.querySelectorAll('input:not([type=hidden]),select,textarea'))
          .some(field=>!field.closest('[data-custom][hidden]') && field.value.trim()!=='');
        setGroupRequirements(row,started);
        if(started)n++;
      });
      badge.textContent=String(n);badge.hidden=!n;
    };
    window.addEventListener('pageshow',tally);
    section.addEventListener('input',tally);
    section.addEventListener('change',tally);
    section.addEventListener('click',e=>{
      if(e.target.closest('[data-remove-row],[data-add-row]'))requestAnimationFrame(tally);
    });
    tally();
  });
  const created=qs('.saved-time input[name=creation_time]');
  if(created)created.addEventListener('input',()=>qs('.saved-time summary bdi').textContent=created.value.replace('T',' '));
  all('.intake-nav a').forEach(link=>link.addEventListener('click',()=>{
    link.closest('details').open=false;
    const target=document.getElementById(link.hash.slice(1));
    if(target)requestAnimationFrame(()=>{target.focus();target.scrollIntoView({block:'start'});});
  }));
  const move=qs('[data-move]');
  if(move){
    const targets=all('[name=target]'), filter=qs('#move-filter'), refresh=qs('[data-reselect]');
    let usingArrows=false;
    move.addEventListener('keydown',e=>{usingArrows=e.key.startsWith('Arrow');});
    move.addEventListener('pointerdown',()=>{usingArrows=false;});
    const show=()=>{
      const selected=targets.find(r=>r.checked);
      const search=filter ? filter.value.trim().toLowerCase() : '';
      targets.forEach(r=>r.parentElement.hidden=selected && !usingArrows ? r!==selected : !r.parentElement.textContent.toLowerCase().includes(search));
      refresh.hidden=!selected;
      if(filter)filter.parentElement.hidden=!!selected;
      qs('[data-move-check]').hidden=!selected;
      all('[data-move-check] input').forEach(box=>box.disabled=!selected);
      qs('[data-no-targets]').hidden=targets.some(r=>!r.parentElement.hidden);
      qs('[data-move] .form-actions button').disabled=!selected;
    };
    move.querySelector('.destinations').addEventListener('focusout',e=>{
      if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)){usingArrows=false;show();}
    });
    if(filter)filter.addEventListener('input',show);
    targets.forEach(r=>r.addEventListener('change',()=>{
      all('[data-move-check] input').forEach(box=>box.checked=false);
      show();
    }));
    refresh.onclick=()=>{
      const was=targets.find(r=>r.checked);
      targets.forEach(r=>r.checked=false);
      if(filter)filter.value='';
      show();
      (filter||was||targets[0]).focus();
    };
    show();
  }
  const report=qs('[data-report-selection]');
  if(report){
    const groups=all('.report-visit-choice'),labels=report.dataset;
    const summary=qs('[data-summary]'),preview=qs('[data-preview]');
    const tools=qs('[data-selection-tools]'),filter=qs('#filter-visits');
    const bulk=qs('[data-check-shown]'),review=qs('[data-review]');
    const records=groups.map(group=>({
      group, visit:group.querySelector('[name=visit]'), papers:Array.from(group.querySelectorAll('[name=document]')),
      text:group.textContent.toLowerCase()
    }));
    let reviewing=false;
    const render=()=>{
      const term=filter ? filter.value.trim().toLowerCase() : '';
      let parent=false, visits=0, papers=0, shown=0, checked=0;
      records.forEach(record=>{
        const amount=record.papers.filter(file=>file.checked).length;
        const selected=record.visit.checked;
        if(!selected && amount)parent=true;
        if(selected)visits++;
        papers+=amount;
        record.group.hidden=reviewing ? !selected && !amount : !record.text.includes(term);
        record.group.classList.toggle('selected',selected);
        if(!record.group.hidden){shown++;if(selected)checked++;}
      });
      const issue=visits>20 ? labels.maxVisits : papers>30 ? labels.maxFiles : parent ? labels.parent : !visits ? labels.required : '';
      const exact=[visits+' '+(visits===1?labels.singular:labels.plural),papers+' '+(papers===1?labels.singleFile:labels.files),
        qs('[name=costs]').checked ? labels.cost : labels.without].join(' · ');
      const excess=Math.max(visits-20,papers-30);
      summary.textContent=issue ? issue+(excess>0 ? ' '+labels.drop+' · '+excess : '') : exact;
      summary.classList.toggle('field-error',!!issue && !!(visits || papers));
      preview.disabled=!!issue;
      if(tools){
        qs('[data-nothing]').hidden=shown>0;
        bulk.hidden=reviewing||!shown;
        bulk.textContent=(shown===checked?bulk.dataset.clear:bulk.dataset.action)+' ('+shown+')';
        filter.parentElement.hidden=reviewing;
        review.textContent=reviewing?review.dataset.show:review.dataset.review;
        review.disabled=!reviewing && !visits && !papers;
        review.setAttribute('aria-pressed',String(reviewing));
      }
    };
    if(tools){
      tools.hidden=false;
      filter.addEventListener('input',render);
      review.onclick=()=>{reviewing=!reviewing;filter.value='';render()};
      bulk.onclick=()=>{
        const visible=records.filter(record=>!record.group.hidden);
        const select=visible.some(record=>!record.visit.checked);
        // Never select or silently clear a paper or costs with a visit shortcut.
        visible.forEach(record=>record.visit.checked=select);
        render();
      };
    }
    report.addEventListener('change',render);
    window.addEventListener('pageshow',render);
    render();
  }
})();
