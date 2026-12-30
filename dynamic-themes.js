/* Device-local theme rotation; independent of diary and cloud storage. */
(() => {
"use strict";
const KEY="mva_dynamic_theme_v1", THEME="mva_theme", modes=["fixed","random","periodic"], speeds=["login","day","week","month"];
const defaults=()=>({mode:"fixed",scope:"all",selected:[],speed:"login",lastPeriod:null});
const enumValue=(value,allowed,fallback)=>allowed.includes(value)?value:fallback;
function normalize(raw,ids){
 const r=raw&&typeof raw==="object"?raw:{};
 const selected=Array.isArray(r.selected)?[...new Set(r.selected.filter(x=>ids.includes(x)))]:[];
 return {mode:enumValue(r.mode,modes,"fixed"),scope:r.scope==="selected"&&selected.length?"selected":"all",selected,speed:enumValue(r.speed,speeds,"login"),lastPeriod:Number.isSafeInteger(r.lastPeriod)?r.lastPeriod:null};
}
function period(speed,date=new Date()){
 const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 return speed==="day"?day:speed==="week"?Math.floor((day+3)/7):speed==="month"?date.getFullYear()*12+date.getMonth():null;
}
function nextTheme(config,ids,current,steps=1,rng=Math.random,reset=false){
 const pool=config.scope==="selected"?config.selected:ids;
 if(!pool.length||config.mode==="fixed")return ids.includes(current)?current:ids[0];
 if(config.mode==="random"){
  const choices=pool.length>1?pool.filter(id=>id!==current):pool;
  return choices[Math.min(choices.length-1,Math.floor(rng()*choices.length))];
 }
 const currentIndex=pool.indexOf(current);
 return pool[reset||currentIndex<0?0:(currentIndex+Math.max(1,steps))%pool.length];
}
const copy={
 de:{title:"Dynamische Design-Modi",mode:"Design-Modus",fixed:"Festes Design",random:"Random Design Mode (zufällig)",periodic:"Periodic Design Change (Reihenfolge)",scope:"Theme-Auswahl",all:"Alle Themes",selected:"Nur ausgewählte Themes",speed:"Design wechseln",login:"Bei jeder Anmeldung",day:"Jeden Tag",week:"Jede Woche",month:"Jeden Monat",available:"Alle verfügbaren Themes",chosen:"Ausgewählte Themes",theme:"Theme",add:"Zur Auswahl hinzufügen",remove:"Aus Auswahl entfernen",up:"Nach oben",down:"Nach unten",save:"Übernehmen",active:"Aktives Design",empty:"Keine Themes ausgewählt",required:"Wähle mindestens ein Theme aus.",local:"Die Einstellungen gelten auf diesem Gerät. Bei festem Design wähle wie gewohnt eines der Designs. Die Auswahl wird erst mit Übernehmen gespeichert.",order:"Der periodische Wechsel nutzt die Reihenfolge der ausgewählten Themes von oben nach unten. Die Reihe wiederholt sich.",saved:"Gespeichert",select:"Auswählen",loginNote:"Der Wechsel bei Anmeldung erfolgt erst nach einer erfolgreichen Cloud-Anmeldung."},
 en:{title:"Dynamic design modes",mode:"Design mode",fixed:"Fixed design",random:"Random design mode",periodic:"Periodic design change (in order)",scope:"Theme selection",all:"All themes",selected:"Selected themes only",speed:"Change design",login:"Every sign-in",day:"Every day",week:"Every week",month:"Every month",available:"All available themes",chosen:"Selected themes",theme:"Theme",add:"Add to selection",remove:"Remove from selection",up:"Move up",down:"Move down",save:"Apply",active:"Active design",empty:"No themes selected",required:"Select at least one theme.",local:"Settings apply to this device. Choose a fixed design as usual. Changes are saved when you select Apply.",order:"Periodic mode follows the selected themes from top to bottom and repeats.",saved:"Saved",select:"Select",loginNote:"Sign-in changes occur only after a successful cloud sign-in."},
 fr:{title:"Modes de thème dynamiques",mode:"Mode de thème",fixed:"Thème fixe",random:"Thème aléatoire",periodic:"Changement périodique (dans l’ordre)",scope:"Sélection de thèmes",all:"Tous les thèmes",selected:"Thèmes sélectionnés uniquement",speed:"Changer le thème",login:"À chaque connexion",day:"Chaque jour",week:"Chaque semaine",month:"Chaque mois",available:"Tous les thèmes disponibles",chosen:"Thèmes sélectionnés",theme:"Thème",add:"Ajouter à la sélection",remove:"Retirer de la sélection",up:"Monter",down:"Descendre",save:"Appliquer",active:"Thème actif",empty:"Aucun thème sélectionné",required:"Sélectionnez au moins un thème.",local:"Les réglages s’appliquent à cet appareil. Choisissez un thème fixe comme d’habitude. Les changements sont enregistrés avec Appliquer.",order:"Le mode périodique suit les thèmes sélectionnés de haut en bas puis recommence.",saved:"Enregistré",select:"Sélectionner",loginNote:"Le changement à la connexion intervient après une connexion cloud réussie."}
};
function create(options,onTheme,remote){
 const ids=options.map(t=>t.id),themeName=id=>options.find(t=>t.id===id)?.name||id;
 let activeSession=null,timer=null,row=null,loaded=false,busy=false,pendingLogin=false,lastPoll=0,epoch=0,cloudError=false;
 const revision=()=>row?.revision??0;
 function guestRead(){try{return normalize(JSON.parse(localStorage.getItem(KEY)||"null"),ids)}catch{return defaults()}}
 function read(){return activeSession?normalize(row?.config,ids):guestRead()}
 function write(c){localStorage.setItem(KEY,JSON.stringify(c))}
 function current(){const t=activeSession?(row?.theme||ids[0]):localStorage.getItem(THEME);return ids.includes(t)?t:ids[0]}
 function setTheme(id){if(ids.includes(id)&&current()!==id){localStorage.setItem(THEME,id);onTheme();return true}return false}
 function status(){document.querySelectorAll("[data-dynamic-active]").forEach(node=>{node.textContent=themeName(current())})}
 function validateRow(value){if(value===null)return null;if(!value||!ids.includes(value.theme)||!Number.isSafeInteger(value.revision)||value.revision<1)throw Error("Invalid theme profile");return {config:normalize(value.config,ids),theme:value.theme,revision:value.revision}}
 function accept(value){const before=current();row=validateRow(value);loaded=true;cloudError=false;if(current()!==before)onTheme();status()}
 function advance(config,theme,kind,now){
  const c={...config},p=period(c.speed,now);let change=false,steps=1,dirty=false;
  if(c.mode==="fixed")return {config:c,theme,dirty:false};
  if(c.speed==="login"){change=kind==="login"}
  else if(c.lastPeriod===null||p<c.lastPeriod){c.lastPeriod=p;dirty=true}
  else if(p>c.lastPeriod){steps=p-c.lastPeriod;c.lastPeriod=p;dirty=true;change=true}
  return {config:c,theme:change?nextTheme(c,ids,theme,steps):theme,dirty:dirty||change};
 }
 async function refreshCloud(force=false,now=new Date()){
  if(!activeSession||busy||(!force&&Date.now()-lastPoll<60000))return;
  const session=activeSession,g=epoch,wasLoaded=loaded;
  const alive=()=>g===epoch&&activeSession===session;
  busy=true;lastPoll=Date.now();
  try{
   const fresh=await remote.read(session);if(!alive())return;
   accept(fresh);
   // After loading, only the successful login event advances a login-based mode.
   const kind=pendingLogin?"login":"clock";pendingLogin=false;
   if(row){
    let delta=advance(read(),current(),kind,now);
    if(delta.dirty){
     try{const saved=await remote.save(session,delta.config,delta.theme,revision());if(alive())accept(saved)}
     catch(e){
      if(!alive())return;
      // Retry one definite version conflict using the latest account state.
      if(e.code!=="theme_conflict")throw e;
      const latest=await remote.read(session);if(!alive())return;accept(latest);
      if(row){delta=advance(read(),current(),kind,now);if(delta.dirty){const saved=await remote.save(session,delta.config,delta.theme,revision());if(alive())accept(saved)}}
     }
    }
   }
  }catch(e){if(alive()){cloudError=true;console.warn("Theme profile could not synchronize",e?.message||"")}}
  finally{if(alive()){busy=false;if(!wasLoaded||!loaded)refresh();status()}}
 }
 function tick(kind="clock",now=new Date()){
  if(activeSession){if(!document.hidden)void refreshCloud(false,now);return false}
  const delta=advance(read(),current(),kind,now);
  if(delta.dirty){write(delta.config);setTheme(delta.theme);status()}return delta.dirty;
 }
 function syncSession(session){
  if(session===activeSession)return;
  ++epoch;activeSession=session;row=null;loaded=false;busy=false;cloudError=false;lastPoll=0;pendingLogin=!!session;
  onTheme();refresh();
  if(session)void refreshCloud(true);
  else tick();
 }
 async function persist(c,theme,expected){
  if(!activeSession){write(c);localStorage.setItem(THEME,theme);onTheme();status();return}
  if(!loaded||busy)throw Error("Cloud-Profil wird geladen. Bitte erneut versuchen.");
  if(expected!==revision())throw Error("Design wurde auf einem anderen Gerät aktualisiert. Bitte Auswahl erneut öffnen.");
  const session=activeSession,g=epoch;busy=true;
  try{
   const value=await remote.save(session,c,theme,expected);
   if(g!==epoch||session!==activeSession)throw Error("Cloud-Konto gewechselt.");
   accept(value);lastPoll=Date.now();
  }catch(e){if(g===epoch&&e.code==="theme_conflict"){const latest=await remote.read(session);if(g===epoch){accept(latest);refresh()}}throw e}
  finally{if(g===epoch)busy=false}
 }
 async function configure(draft,expected=revision()){
  const old=read(), c=normalize(draft,ids);
  const changed=old.mode!==c.mode||old.scope!==c.scope||old.speed!==c.speed||JSON.stringify(old.selected)!==JSON.stringify(c.selected);
  c.lastPeriod=changed?period(c.speed):old.lastPeriod;
  let theme=current();
  if(changed&&c.mode!=="fixed"){const pool=c.scope==="selected"?c.selected:ids;
   const reset=c.mode==="periodic"&&(old.mode!==c.mode||old.scope!==c.scope||JSON.stringify(old.selected)!==JSON.stringify(c.selected));
   if(reset||old.mode!==c.mode||!pool.includes(theme))theme=nextTheme(c,ids,theme,1,Math.random,reset);
  }
  await persist(c,theme,expected);
 }
 async function fixed(id){
  if(!ids.includes(id))return;
  const c=read();c.mode="fixed";c.lastPeriod=null;await persist(c,id,revision());refresh();
 }
 function mount(host,lang){
  if(!host)return;
  host.dataset.dynamicThemeHost=lang||"de";
  const l=copy[lang]||copy.de;
  let draft=read(),baseRevision=revision(),left=new Set(),right=new Set();
  const cloudWords=({de:{profile:"Im Cloud-Profil gespeichert – auf anderen Geräten verfügbar.",guest:"Gastmodus: nur auf diesem Gerät.",loading:"Cloud-Design wird geladen …",error:"Cloud-Design konnte nicht geladen werden.",retry:"Erneut laden",saving:"Speichere im Cloud-Profil …",failed:"Speicherung nicht bestätigt. Bitte erneut versuchen.",saved:"Im Cloud-Profil gespeichert."},en:{profile:"Saved in your cloud profile and available on other devices.",guest:"Guest mode: this device only.",loading:"Loading cloud theme…",error:"Could not load cloud theme.",retry:"Reload",saving:"Saving cloud profile…",failed:"Save not confirmed. Please try again.",saved:"Saved to cloud profile."},fr:{profile:"Enregistré dans votre profil cloud, disponible sur d’autres appareils.",guest:"Mode invité : sur cet appareil.",loading:"Chargement du thème cloud…",error:"Impossible de charger le thème cloud.",retry:"Recharger",saving:"Enregistrement du profil cloud…",failed:"Enregistrement non confirmé. Réessayez.",saved:"Enregistré dans votre profil cloud."}}[lang]||{profile:"Im Cloud-Profil gespeichert",guest:"Gastmodus: nur auf diesem Gerät",loading:"Cloud-Design wird geladen …",error:"Cloud-Design konnte nicht geladen werden.",retry:"Erneut laden",saving:"Speichere …",failed:"Speicherung nicht bestätigt.",saved:"Im Cloud-Profil gespeichert."});
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
  const btn=(txt,label,fn)=>{const b=el("button","dt-button",txt);b.type="button";b.setAttribute("aria-label",label);b.onclick=fn;return b};
  function render(note=""){
   host.replaceChildren();const h=el("h3","dt-title",l.title);host.append(h);
   if(activeSession&&!loaded){host.append(el("p","dt-hint",cloudError?cloudWords.error:cloudWords.loading));if(cloudError)host.append(btn(cloudWords.retry,cloudWords.retry,()=>{void refreshCloud(true)}));return}
   const fields=el("div","dt-fields");
   function select(key,label,values,callback){const wrapper=el("label","dt-field");wrapper.append(el("span","",label));const control=el("select","dt-select");
    for(const value of values){const option=el("option","",l[value]);option.value=value;control.append(option)}control.value=draft[key];control.onchange=()=>{draft[key]=control.value;callback?.();render()};wrapper.append(control);fields.append(wrapper)}
   select("mode",l.mode,modes);
   if(draft.mode!=="fixed"){select("scope",l.scope,["all","selected"]);select("speed",l.speed,speeds)}
   host.append(fields);
   if(draft.mode!=="fixed"&&draft.scope==="selected"){
    const layout=el("div","dt-transfer");
    function table(title,rows,marked){
     const wrap=el("div","dt-list");wrap.append(el("h4","",title));
     const table=el("table","dt-table");table.setAttribute("aria-label",title);
     const head=table.createTHead().insertRow();for(const name of ["",l.theme]){const th=el("th","",name);th.scope="col";head.append(th)}
     const body=table.createTBody();
     for(const id of rows){const row=body.insertRow(),cell=row.insertCell(),label=el("label","dt-checkbox");const input=el("input");input.type="checkbox";input.checked=marked.has(id);input.setAttribute("aria-label",l.select+" "+themeName(id));input.onchange=()=>{input.checked?marked.add(id):marked.delete(id);updateButtons()};label.append(input);cell.append(label);const name=row.insertCell();const opt=options.find(t=>t.id===id);const swatch=el("span","dt-swatch");swatch.style.background=opt.swatches[2];swatch.setAttribute("aria-hidden","true");name.append(swatch,document.createTextNode(themeName(id)))}
     if(!rows.length){const cell=body.insertRow().insertCell();cell.colSpan=2;cell.textContent=l.empty}
     wrap.append(table);return wrap
    }
    const available=ids.filter(id=>!draft.selected.includes(id));const actions=el("div","dt-transfer-actions");
    const add=btn("→",l.add,()=>{draft.selected.push(...available.filter(id=>left.has(id)));left.clear();render()});
    const remove=btn("←",l.remove,()=>{draft.selected=draft.selected.filter(id=>!right.has(id));right.clear();render()});
    const up=btn("↑",l.up,()=>{for(let i=1;i<draft.selected.length;i++)if(right.has(draft.selected[i])&&!right.has(draft.selected[i-1]))[draft.selected[i-1],draft.selected[i]]=[draft.selected[i],draft.selected[i-1]];render()});
    const down=btn("↓",l.down,()=>{for(let i=draft.selected.length-2;i>=0;i--)if(right.has(draft.selected[i])&&!right.has(draft.selected[i+1]))[draft.selected[i+1],draft.selected[i]]=[draft.selected[i],draft.selected[i+1]];render()});
    function updateButtons(){add.disabled=!available.some(id=>left.has(id));remove.disabled=!right.size;up.disabled=!draft.selected.some((id,i)=>i>0&&right.has(id)&&!right.has(draft.selected[i-1]));down.disabled=!draft.selected.some((id,i)=>i<draft.selected.length-1&&right.has(id)&&!right.has(draft.selected[i+1]))}
    actions.append(add,remove);const selected=table(l.chosen,draft.selected,right);const order=el("div","dt-order");order.append(up,down);selected.append(order);
    layout.append(table(l.available,available,left),actions,selected);host.append(layout);updateButtons();
   }
   if(draft.mode==="periodic")host.append(el("p","dt-hint",l.order));
   if(draft.mode!=="fixed"&&draft.speed==="login")host.append(el("p","dt-hint",l.loginNote));
   const footer=el("div","dt-footer"),active=el("span","dt-active",l.active+": ");const value=el("strong","",themeName(current()));value.dataset.dynamicActive="";active.append(value);
   const save=btn(l.save,l.save,async()=>{if(draft.mode!=="fixed"&&draft.scope==="selected"&&!draft.selected.length){render(l.required);return}save.disabled=true;const message=el("p","dt-message",cloudWords.saving);message.setAttribute("role","status");host.append(message);try{await configure(draft,baseRevision);if(!host.isConnected)return;refresh(host);draft=read();baseRevision=revision();render(activeSession?cloudWords.saved:l.saved)}catch(error){if(host.isConnected){message.textContent=cloudWords.failed+" "+(error?.message||"");save.disabled=false}}});
   save.classList.add("dt-save");footer.append(save,active);host.append(footer,el("p","dt-hint",activeSession?cloudWords.profile:cloudWords.guest));
   if(note){const msg=el("p","dt-message",note);msg.setAttribute("role","status");host.append(msg)}
  }
  render();
 }
 function refresh(except){document.querySelectorAll("[data-dynamic-theme-host]").forEach(h=>{if(h!==except)mount(h,h.dataset.dynamicThemeHost)})}
 function start(){
  tick();if(timer===null)timer=setInterval(()=>tick(),30000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});
  window.addEventListener("storage",e=>{if(!activeSession&&(e.key===KEY||e.key===THEME)){onTheme();status();refresh()}});
 }
 return Object.freeze({start,syncSession,fixed,mount,read,tick,status,refresh,configure,current});
}
window.MVADynamicThemes=Object.freeze({create,normalize,period,nextTheme});
})();
