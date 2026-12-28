(() => {
"use strict";
const THEME_OPTIONS=[
 {id:"classic",name:"Original",desc:"Klares, ruhiges Grün – jetzt harmonischer und kontrastreicher",swatches:["#f4f6f1","#ffffff","#315b4a"]},
 {id:"forest",name:"Forest & Nature",desc:"Tiefes Waldgrün, Salbei und frisches Blattgrün",swatches:["#eaf2e7","#f8fbf6","#286443"]},
 {id:"ocean",name:"Ocean Blue",desc:"Kühles Meeresblau mit hellem Aqua und Türkis",swatches:["#e7f3f5","#f8fcfd","#176477"]},
 {id:"sunset",name:"Sunset",desc:"Warmer Terrakotta-Akzent auf sanftem Sand",swatches:["#fbefe5","#fffaf5","#a94f37"]},
 {id:"midnight",name:"Midnight",desc:"Elegantes dunkles Navy mit eisblauem Fokus",swatches:["#172235","#26344b","#83bfff"]},
 {id:"sakura",name:"Sakura",desc:"Zartes Kirschblütenrosa mit Beerenton",swatches:["#f8edf2","#fff9fb","#a64f75"]},
 {id:"graphite",name:"Graphite",desc:"Reduziertes Graphit, Stahlgrau und klares Silber",swatches:["#e9edf1","#f8fafc","#46586d"]},
 {id:"lavender",name:"Lavender",desc:"Sanftes Flieder mit dunklem Violett",swatches:["#f0edfa","#fbfaff","#6654a3"]},
 {id:"desert",name:"Desert",desc:"Natürliches Sandbeige, Lehm und dunkles Ocker",swatches:["#f4eee2","#fffaf0","#8c6035"]},
 {id:"aurora",name:"Aurora",desc:"Nordlicht-inspiriertes Petrol mit Mint-Akzent",swatches:["#e8f3f0","#f8fcfa","#176b61"]}
];

const key="mva_theme",q=s=>document.querySelector(s),lang=()=>document.documentElement.lang==="en",t=(de,en)=>lang()?en:de;
const descriptions=["Calm, clear green with strong contrast","Deep forest green, sage and leaf green","Cool ocean blue with aqua and turquoise","Warm terracotta on soft sand","Dark navy with icy blue accents","Soft cherry blossom pink","Graphite, steel grey and silver","Soft lilac with deep violet","Sand, clay and ochre","Aurora-inspired teal and mint"];
function selected(){try{const id=localStorage.getItem(key);return THEME_OPTIONS.some(x=>x.id===id)?id:"classic"}catch{return "classic"}}
let active=selected();
function apply(){document.body.dataset.theme=active;const trigger=q("#theme-switch");if(trigger){trigger.setAttribute("aria-label",t("Design auswählen","Choose design"));trigger.title=t("Design auswählen","Choose design");trigger.querySelector(".theme-label").textContent=t("Design","Design")}document.querySelectorAll("[data-theme-choice]").forEach(b=>{const on=b.dataset.themeChoice===active;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on));b.querySelector(".theme-choice-status").textContent=on?t("Aktiv","Active"):t("Auswählen","Select")})}
function close(){q("#theme-picker")?.remove();q("#theme-switch")?.focus()}
function open(){
 q("#theme-picker")?.remove();
 const picker=document.createElement("div");picker.id="theme-picker";picker.className="theme-picker open";picker.dataset.userContent="";
 picker.innerHTML='<div class="theme-picker-backdrop" data-theme-close></div><section class="theme-picker-dialog" role="dialog" aria-modal="true" aria-labelledby="theme-picker-title"><div class="theme-picker-head"><div><h2 id="theme-picker-title">'+t("Design auswählen","Choose design")+'</h2><p>'+t("Wähle das Aussehen deiner persönlichen Vaping-Seite.","Choose the appearance of your personal vaping diary.")+'</p></div><button class="theme-picker-close" type="button" data-theme-close aria-label="'+t("Schließen","Close")+'">×</button></div><div class="theme-choice-grid">'+THEME_OPTIONS.map((x,j)=>'<button type="button" class="theme-choice" data-theme-choice="'+x.id+'" style="--choice-accent:'+x.swatches[2]+'" aria-pressed="false"><span class="theme-mini" style="--mini-bg:'+x.swatches[0]+';--mini-paper:'+x.swatches[1]+';--mini-accent:'+x.swatches[2]+'"><i></i><i></i><i></i></span><span class="theme-choice-copy"><b>'+x.name+'</b><small>'+(lang()?descriptions[j]:x.desc)+'</small></span><span class="theme-choice-status"></span></button>').join("")+'</div><p class="theme-picker-note">'+t("Deine Auswahl wird auf diesem Gerät gespeichert.","Your selection is saved on this device.")+'</p></section>';
 document.body.appendChild(picker);apply();picker.querySelector("[data-theme-choice].selected")?.focus();
}
document.addEventListener("click",e=>{if(e.target.closest("[data-theme-picker]")){open();return}if(e.target.closest("[data-theme-close]")){close();return}const button=e.target.closest("[data-theme-choice]");if(button){if(!THEME_OPTIONS.some(x=>x.id===button.dataset.themeChoice))return;active=button.dataset.themeChoice;try{localStorage.setItem(key,active)}catch{}apply()}});
document.addEventListener("keydown",e=>{const picker=q("#theme-picker");if(!picker)return;if(e.key==="Escape"){e.preventDefault();close()}if(e.key==="Tab"){const list=[...picker.querySelectorAll("button")],first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
new MutationObserver(()=>{apply();if(q("#theme-picker"))open()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
apply();
})();