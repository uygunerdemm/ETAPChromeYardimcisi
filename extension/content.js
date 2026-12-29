(() => {
  'use strict';
  const key = '__tahtadaMetinSecV1';
  if (globalThis[key]) { globalThis[key].toggle(); return; }
  const attribute = 'data-tahtada-metin-sec';
  const host = document.createElement('div');
  host.style.cssText = 'all:initial!important;position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483647!important;';
  document.documentElement.append(host);
  const shadow = host.attachShadow({mode: 'closed'});
  const css = document.createElement('style');
  css.textContent = `
    :host { color-scheme:light; }
    * { box-sizing:border-box; }
    .bar { position:fixed;bottom:18px;right:18px;max-width:calc(100vw - 36px);padding:8px;background:#fff;border:2px solid #1859a0;border-radius:12px;box-shadow:0 2px 12px #0004;pointer-events:auto;font:19px/1.4 sans-serif;color:#162436; }
    button { font:20px/1.3 sans-serif;min-height:52px;padding:10px 15px;margin:3px;border:2px solid #1859a0;border-radius:8px;color:#123c69;background:#fff;cursor:pointer;touch-action:manipulation; }
    .grip { background:#edf4ff;touch-action:none;cursor:move;user-select:none; }
    .status { display:block;max-width:460px;margin:4px 6px;overflow-wrap:anywhere; }
    .handle { position:fixed;width:52px;height:52px;padding:0;margin:0;background:#125eb3;color:white;border:3px solid white;border-radius:50%;box-shadow:0 1px 5px #555;touch-action:none;pointer-events:auto;font-size:18px; }
    [hidden] { display:none!important; }
  `;
  shadow.append(css);
  const bar = document.createElement('div'); bar.className = 'bar';
  const button = (text, fn, parent = bar) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = text;
    b.addEventListener('mousedown', e => e.preventDefault()); b.addEventListener('click', fn);
    parent.append(b); return b;
  };
  const grip = button('Beni taşı', () => {}); grip.className = 'grip';
  button('Vazgeç', () => setMode(false));
  const menu = document.createElement('div'); menu.hidden = true; bar.append(menu);
  button('Seçimi kopyala', copy, menu);
  const status = document.createElement('span'); status.className = 'status'; status.setAttribute('role', 'status'); bar.append(status);
  const first = button('Baş', () => {}, shadow), last = button('Son', () => {}, shadow);
  for (const [b, label] of [[first,'Seçim başlangıcını sürükle'],[last,'Seçim sonunu sürükle']]) {
    b.className = 'handle'; b.hidden = true; b.setAttribute('aria-label', label);
  }
  const infoButton = button("i", async () => {
    try {
      const result = await chrome.runtime.sendMessage({type: "chrome-metin-secimi-info"});
      if (!result?.ok) message("Bilgi sayfası açılamadı. Yeniden dene.");
    } catch {
      message("Bilgi sayfası açılamadı. Sayfayı yenileyip tekrar dene.");
    }
  });
  infoButton.title = "Bilgi";
  infoButton.setAttribute("aria-label", "Bilgi");
  infoButton.style.minWidth = "52px";
  infoButton.style.fontWeight = "bold";
  const infoRow = document.createElement("div");
  infoRow.style.cssText = "position:absolute!important;top:12px!important;right:12px!important;bottom:auto!important;left:auto!important;display:block!important;width:26px!important;height:26px!important;margin:0!important;padding:0!important;z-index:2!important;";
  infoButton.style.cssText = "position:static!important;display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;flex:0 0 26px!important;width:26px!important;min-width:26px!important;max-width:26px!important;height:26px!important;min-height:26px!important;max-height:26px!important;aspect-ratio:1!important;border-radius:7px!important;margin:0!important;padding:0!important;font-weight:bold!important;line-height:1!important;";
  infoRow.append(infoButton);
  bar.append(infoRow);
  bar.style.setProperty("padding-top", "54px", "important");
  shadow.append(bar);
  const infoFontSize = parseFloat(getComputedStyle(infoButton).fontSize);
  if (Number.isFinite(infoFontSize)) {
    infoButton.style.setProperty("font-size", (infoFontSize / 2) + "px", "important");
  }
  if (getComputedStyle(bar).position === "static") {
    bar.style.setProperty("position", "relative", "important");
  }
  const pageStyle = document.createElement('style');
  pageStyle.textContent = `html[${attribute}] body,html[${attribute}] body * {touch-action:none!important;} html[${attribute}] ::selection {background:#a9d3ff!important;color:#101b28!important;}`;
  document.documentElement.append(pageStyle);
  let enabled = false, a = null, b = null, saved = null, savedText = '', drag = null, panelDrag = null;
  const isUI = e => e.composedPath().includes(host);
  const editable = el => el instanceof Element && Boolean(el.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]'));
  function message(text) { status.textContent = text; }
  function allowed(node) {
    const el = node?.nodeType === Node.TEXT_NODE ? node.parentElement : node;
    return el instanceof Element && !host.contains(el) && !editable(el) && !el.closest('script,style,noscript,button,svg,canvas');
  }
  function pointAt(x,y) {
    x = Math.max(1, Math.min(innerWidth-2, x)); y = Math.max(1, Math.min(innerHeight-2, y));
    let node, offset;
    if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x,y); if (p) {node=p.offsetNode;offset=p.offset;} }
    if (!node && document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x,y); if(r){node=r.startContainer;offset=r.startOffset;} }
    if (node?.nodeType !== Node.TEXT_NODE || !allowed(node)) return null;
    return {node, offset};
  }
  function valid() { return a?.node.isConnected && b?.node.isConnected; }
  function selectedText() { return saved?.startContainer.isConnected && saved?.endContainer.isConnected ? savedText : ''; }
  function caretRect(p) {
    const r = document.createRange(); r.setStart(p.node,p.offset);r.collapse(true);
    let box = r.getBoundingClientRect();
    if (box.height) return {x:box.left,y:box.bottom};
    if (!p.node.length) return null;
    const end = p.offset === p.node.length;
    r.setStart(p.node,end?Math.max(0,p.offset-1):p.offset);
    r.setEnd(p.node,end?p.offset:Math.min(p.node.length,p.offset+1));
    box = r.getBoundingClientRect(); return box.height?{x:end?box.right:box.left,y:box.bottom}:null;
  }
  function placeHandles() {
    if (!enabled || !valid() || !selectedText()) { first.hidden=last.hidden=true; return; }
    for (const [handle,p] of [[first,a],[last,b]]) {
      const rect = caretRect(p);
      handle.hidden = !rect || rect.y<0 || rect.y>innerHeight-20;
      if (!handle.hidden) { handle.style.left=Math.max(0,Math.min(innerWidth-52,rect.x-26))+'px';handle.style.top=Math.min(innerHeight-52,rect.y)+'px'; }
    }
  }
  function show() {
    if (!valid()) { clearSelection(); return; }
    try {
      const selection = getSelection(); selection.setBaseAndExtent(a.node,a.offset,b.node,b.offset);
      saved = selection.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
      savedText = selection.toString();
      placeHandles();
      const text = selectedText(); menu.hidden = Boolean(drag) || !text;
      message(text ? `${text.length} karakter seçildi.` : 'Parmağını kaldırmadan metin üzerinde sürükle.');
    } catch { clearSelection(); message('Sayfa değişti. Metni yeniden seç.'); }
  }
  function clearSelection() { a=b=saved=null;savedText='';first.hidden=last.hidden=true;menu.hidden=true;getSelection()?.removeAllRanges(); }
  function stopDrag() {
    if (!drag) return;
    const active=drag;drag=null;
    if(active.el.hasPointerCapture(active.id)) active.el.releasePointerCapture(active.id);
  }
  function stopPanelDrag() {
    if (!panelDrag) return;
    const id=panelDrag.id;panelDrag=null;
    if(grip.hasPointerCapture(id))grip.releasePointerCapture(id);
  }
  function setMode(value) {
    stopDrag();stopPanelDrag();
    if(!value)clearSelection();
    enabled=value;host.hidden=!value;
    host.style.setProperty('display',value?'block':'none','important');
    document.documentElement.toggleAttribute(attribute,value);
    if(value){placeHandles();message('Metni sürükleyerek seç, Vazgeç düğmesi veya eklenti simgesiyle çık.');}
  }
  grip.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    e.preventDefault();e.stopImmediatePropagation();
    const rect=bar.getBoundingClientRect();
    panelDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:rect.left,top:rect.top};
    grip.setPointerCapture(e.pointerId);
  });
  function begin(e,kind,el) {
    if(!enabled || !e.isPrimary || e.button!==0) return;
    const point=kind==='new'?pointAt(e.clientX,e.clientY):null;
    if(kind==='new'&&!point)return;
    e.preventDefault();e.stopImmediatePropagation();menu.hidden=true;
    if(point)a=b=point;
    drag={id:e.pointerId,kind,el,dy:kind==='new'?0:e.clientY-el.getBoundingClientRect().top+2};
    el.setPointerCapture(e.pointerId);show();
  }
  document.addEventListener('pointerdown',e=>{
    if(!enabled||isUI(e)||editable(e.target))return;
    begin(e,'new',document.documentElement);
  },true);
  for(const [el,kind] of [[first,'start'],[last,'end']]) el.addEventListener('pointerdown',e=>begin(e,kind,el));
  document.addEventListener('pointermove',e=>{
    if(panelDrag&&panelDrag.id===e.pointerId){
      e.preventDefault();e.stopImmediatePropagation();
      const rect=bar.getBoundingClientRect();
      bar.style.right=bar.style.bottom='auto';
      bar.style.left=Math.max(0,Math.min(innerWidth-rect.width,panelDrag.left+e.clientX-panelDrag.x))+'px';
      bar.style.top=Math.max(0,Math.min(innerHeight-rect.height,panelDrag.top+e.clientY-panelDrag.y))+'px';
      return;
    }
    if(!drag||drag.id!==e.pointerId)return;
    e.preventDefault();e.stopImmediatePropagation();
    const p=pointAt(e.clientX,e.clientY-drag.dy);if(!p)return;
    if(drag.kind==='start')a=p;else b=p;show();
  },{capture:true,passive:false});
  const endDrag=e=>{if(panelDrag&&e.pointerId===panelDrag.id){e.preventDefault();e.stopImmediatePropagation();stopPanelDrag();return;}if(!drag||e.pointerId!==drag.id)return;e.preventDefault();e.stopImmediatePropagation();stopDrag();show();};
  document.addEventListener('pointerup',endDrag,true);
  document.addEventListener('pointercancel',endDrag,true);
  document.addEventListener('touchstart',e=>{if(enabled&&!editable(e.target)&&(!isUI(e)||e.composedPath().includes(first)||e.composedPath().includes(last)))e.preventDefault();},{capture:true,passive:false});
  document.addEventListener('contextmenu',e=>{
    if(!enabled||editable(e.target)||isUI(e))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(selectedText()){menu.hidden=false;message('Seçilen metni Kopyala ile panoya alabilir veya vazgeçebilirsin.');}
  },true);
  document.addEventListener('click',e=>{if(enabled&&!isUI(e)&&!editable(e.target)){e.preventDefault();e.stopImmediatePropagation();}},true);
  document.addEventListener('focusin',e=>{if(editable(e.target)){first.hidden=last.hidden=true;menu.hidden=true;}},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&enabled)setMode(false);},true);
  window.addEventListener('scroll',placeHandles,{capture:true,passive:true});
  window.addEventListener('resize',placeHandles);
  async function copy() {
    const text=selectedText();if(!text){message('Önce metin seç.');return;}
    try {
      if(navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const temp=document.createElement('textarea');temp.value=text;temp.style.cssText='position:fixed;left:-10000px;';shadow.append(temp);temp.select();
        let ok;try{ok=document.execCommand('copy');}finally{temp.remove();}
        if(!ok)throw new Error('Pano erişimi reddedildi');
      }
      setMode(false);
    } catch(error) {message('Kopyalanamadı: '+error.message);}
  }
  globalThis[key]={toggle:()=>setMode(!enabled)};
  setMode(true);
})();
