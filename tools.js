/* MVA Tools — independent manual counter, no diary or cloud writes. */
(() => {
  "use strict";
  const key = "mva_tools_puff_counter";
  let scope = null, count = 0, dialog = null, opener = null, statusTimer = null;
  const t = key => window.MVA_LOCALES.t(key);
  function readGuest() {
    try {
      const value = Number(sessionStorage.getItem(key) || "0");
      return Number.isSafeInteger(value) && value >= 0 ? value : 0;
    } catch { return 0; }
  }
  count = readGuest();
  function persist() {
    if (scope !== null) return;
    try { sessionStorage.setItem(key, String(count)); } catch {}
  }
  function change(value) {
    count = value;
    persist();
    if (dialog) {
      dialog.querySelector("output").value = String(count);
      dialog.querySelector("[data-increment]").disabled = count === Number.MAX_SAFE_INTEGER;
      clearStatus();
    }
  }
  function clearStatus() {
    clearTimeout(statusTimer);
    if (dialog) dialog.querySelector("[data-status]").textContent = "";
  }
  function say(message) {
    clearStatus();
    if (!dialog?.open) return;
    dialog.querySelector("[data-status]").textContent = t(message);
    statusTimer = setTimeout(clearStatus, 3500);
  }
  function syncScope(nextScope) {
    if (scope === nextScope) return;
    scope = nextScope;
    // Do not keep a user's counter on logout, or expose a previous guest value on sign-in.
    try { sessionStorage.removeItem(key); } catch {}
    count = 0;
    if (dialog?.open) dialog.close();
    if (dialog) dialog.querySelector("output").value = "0";
  }
  function render(view) {
    view.innerHTML = '<div class="row"><div><h1 class="heading" data-i18n-key="nav.tools"></h1><p class="subheading" data-i18n-key="tools.subtitle"></p></div></div><div class="grid cards2 mva-tools-grid"><article class="card mva-tool-card"><div class="mva-tool-card-icon" aria-hidden="true">+1</div><div><h2 data-i18n-key="tools.counter"></h2><p class="subheading" data-i18n-key="tools.description"></p></div><button class="btn primary" type="button" data-open-counter data-i18n-key="tools.open"></button></article></div>';
    window.MVA_LOCALES.apply(view);
    const button = view.querySelector("[data-open-counter]");
    button.addEventListener("click", () => open(button));
  }
  function buildDialog() {
    dialog = document.createElement("dialog");
    dialog.className = "mva-puff-dialog";
    dialog.setAttribute("aria-labelledby", "mva-puff-title");
    dialog.innerHTML = '<div class="mva-puff-header"><h2 id="mva-puff-title" data-i18n-key="tools.counter"></h2><button class="mva-puff-close" type="button" data-close data-i18n-attr="aria-label:tools.close,title:tools.close">×</button></div><div class="mva-puff-body"><div class="mva-puff-display"><output aria-live="polite" data-i18n-attr="aria-label:tools.count">0</output><button type="button" class="mva-puff-copy" data-copy data-i18n-attr="aria-label:tools.copy,title:tools.copy"><span class="mva-copy-icon" aria-hidden="true"></span></button></div><div class="mva-puff-status" role="status" data-status></div><button class="mva-puff-increment" type="button" data-increment data-i18n-attr="aria-label:tools.increment">+1</button><button class="mva-puff-reset" type="button" data-reset data-i18n-attr="aria-label:tools.resetLabel,title:tools.resetLabel">↻</button><span class="mva-puff-reset-label" data-i18n-key="tools.reset"></span></div>';
    document.body.append(dialog);
    dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-increment]").addEventListener("click", () => { if (count < Number.MAX_SAFE_INTEGER) change(count + 1); });
    dialog.querySelector("[data-reset]").addEventListener("click", () => change(0));
    dialog.querySelector("[data-copy]").addEventListener("click", copy);
    dialog.addEventListener("close", () => { clearStatus(); if (opener?.isConnected) opener.focus(); opener = null; });
    enableDrag(dialog.querySelector(".mva-puff-header"));
  }
  function open(button) {
    if (!dialog) buildDialog();
    if (dialog.open) return;
    opener = button;
    dialog.style.transform = "";
    window.MVA_LOCALES.apply(dialog);
    dialog.querySelector("output").value = String(count);
    dialog.querySelector("[data-increment]").disabled = count === Number.MAX_SAFE_INTEGER;
    clearStatus();
    dialog.showModal();
    dialog.querySelector("[data-increment]").focus();
  }
  async function copy() {
    const value = String(count);
    try {
      if (!navigator.clipboard?.writeText) throw Error("Clipboard unavailable");
      await navigator.clipboard.writeText(value);
      if (String(count) === value) say("tools.copied");
      return;
    } catch {}
    if (!dialog?.open || String(count) !== value) return;
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.className = "mva-puff-copy-field";
    dialog.append(field);
    field.select();
    field.setSelectionRange(0, value.length);
    let ok = false;
    try { ok = document.execCommand("copy"); } catch {}
    field.remove();
    dialog.querySelector("[data-copy]").focus();
    say(ok ? "tools.copied" : "tools.copyError");
  }
  function enableDrag(header) {
    let drag;
    header.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("button")) return;
      const rect = dialog.getBoundingClientRect();
      const transform = getComputedStyle(dialog).transform;
      const matrix = transform === "none" ? new DOMMatrixReadOnly() : new DOMMatrixReadOnly(transform);
      drag = {x:event.clientX,y:event.clientY,left:rect.left,top:rect.top,width:rect.width,height:rect.height,tx:matrix.m41,ty:matrix.m42};
      header.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    header.addEventListener("pointermove", event => {
      if (!drag) return;
      const x = Math.max(0,Math.min(innerWidth-drag.width,drag.left+event.clientX-drag.x));
      const y = Math.max(0,Math.min(innerHeight-drag.height,drag.top+event.clientY-drag.y));
      dialog.style.transform = "translate("+(drag.tx+x-drag.left)+"px,"+(drag.ty+y-drag.top)+"px)";
    });
    for (const type of ["pointerup","pointercancel","lostpointercapture"]) header.addEventListener(type, () => { drag = null; });
    window.addEventListener("resize", () => { dialog.style.transform = ""; drag = null; });
  }
  window.MVATools = Object.freeze({render,syncScope,open});
})();
