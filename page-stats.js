/* Aggregate page views; no user identifiers, storage, cookies or event logs. */
(() => {
  "use strict";
  const roots = {"/vaping-adventure/":"production","/vaping-adventure-preview-live/":"preview"};
  const root = location.pathname.replace(/(?:index|info)\.html$/, "");
  const environment = location.origin === "https://adventurevapor.github.io" ? roots[root] : null;
  const pages = [
    ["home","Übersicht","Overview","Accueil"],["diary","Vaping-Tagebuch","Vaping diary","Journal"],
    ["learn","Education","Education","Formation"],["community","Nachrichten","Messages","Messages"],
    ["forum","Forum","Forum","Forum"],["privateReports","Erfahrungsberichte","Experience reports","Témoignages"],
    ["strains","Sorten & Liquids","Strains & liquids","Variétés et liquides"],["devices","Geräte","Devices","Appareils"],
    ["quests","Quests & Ziele","Quests & goals","Quêtes et objectifs"],["gallery","Fotogalerie","Photo gallery","Galerie"],
    ["plantCatalog","Pflanzen & Kräuter","Plants & herbs","Plantes et herbes"],["guestbook","Gästebuch","Guestbook","Livre d’or"],
    ["settings","Einstellungen","Settings","Paramètres"],["backup","Speicher & Backup","Storage & backup","Stockage et sauvegarde"],
    ["links","Links","Links","Liens"],["contact","Kontakt","Contact","Contact"],
    ["more","Mehr","More","Plus"],["about","Info-Seite","Info page","Page d’information"]
  ];
  const lang = () => ({de:1,en:2,fr:3}[document.documentElement.lang.split("-")[0]] || 1);
  const title = () => ["","Statistik – Seitenaufrufe","Statistics – Page views","Statistiques – Pages vues"][lang()];
  const enabled = () => !!environment && window.MVA_CLOUD?.url === "https://ujdygsdljidczyfkudox.supabase.co" && !!window.MVA_CLOUD.apiKey;
  const permitted = session => enabled() && session?.messageOperator === true && session.communityConfirmed === true && !!session.token;
  let previous = null;
  function record(page){
    if(previous === page)return;
    previous=page;
    if(!enabled() || !pages.some(row=>row[0]===page))return;
    const c=window.MVA_CLOUD;
    // The request is anonymous even when the viewer is logged in.
    fetch(c.url+"/rest/v1/rpc/mva_record_page_view",{
      method:"POST",headers:{apikey:c.apiKey,"Content-Type":"application/json"},
      body:JSON.stringify({p_environment:environment,p_page:page}),credentials:"omit",
      cache:"no-store",referrerPolicy:"no-referrer",keepalive:true
    }).catch(()=>{});
  }
  function nav(session,activePage) {
    const sidebar=document.querySelector(".sidebar");
    if(!sidebar)return;
    document.getElementById("mva-operator-stats-nav")?.remove();
    if(!permitted(session))return;
    const box=document.createElement("div");box.id="mva-operator-stats-nav";
    const label=document.createElement("div");label.className="nav-label space";
    label.textContent=["","BETREIBER","OPERATOR","GESTION"][lang()];
    const button=document.createElement("button");button.type="button";button.className="nav";
    button.dataset.page="operatorStats";button.classList.toggle("active",activePage==="operatorStats");button.textContent="▥ "+title();
    box.append(label,button);sidebar.append(box);
  }
  async function mount(view,session,request,current) {
    view.replaceChildren();
    const card=document.createElement("section");card.className="card mva-stats-card";
    view.append(card);
    const heading=document.createElement("h1");heading.textContent=title();card.append(heading);
    const status=document.createElement("p");status.setAttribute("role","status");card.append(status);
    const n=lang(), words={
      1:["Nur für Betreiber. Zugriff verweigert.","Lade Seitenaufrufe …","Statistik konnte nicht geladen werden.","Icon","Name","Seitenaufrufe","Aktualisieren","Produktion","Preview","Seit Aktivierung; Aufrufe, keine eindeutigen Besucher."],
      2:["Operator access required.","Loading page views…","Statistics could not be loaded.","Icon","Name","Page views","Refresh","Production","Preview","Since activation; views, not unique visitors."],
      3:["Accès gestionnaire requis.","Chargement…","Statistiques indisponibles.","Icône","Nom","Pages vues","Actualiser","Production","Preview","Depuis l’activation ; vues, pas visiteurs uniques."]
    }[n];
    if(!permitted(session)){status.textContent=words[0];return}
    const controls=document.createElement("div");controls.className="mva-stats-controls";
    const select=document.createElement("select");select.setAttribute("aria-label",n===1?"Umgebung":"Environment");
    for(const [key,label] of [["production",words[7]],["preview",words[8]]]){const opt=document.createElement("option");opt.value=key;opt.textContent=label;select.append(opt)}
    select.value=environment;
    const refresh=document.createElement("button");refresh.type="button";refresh.className="btn";refresh.textContent=words[6];
    controls.append(select,refresh);card.insertBefore(controls,status);
    const description=document.createElement("p");description.textContent=words[9];card.append(description);
    const table=document.createElement("table");table.className="mva-stats-table";table.hidden=true;
    const tr=table.createTHead().insertRow();for(const label of words.slice(3,6)){const cell=document.createElement("th");cell.scope="col";cell.textContent=label;tr.append(cell)}
    const body=table.createTBody();card.append(table);
    let version=0;
    async function load(){
      const generation=++version;table.hidden=true;body.replaceChildren();status.textContent=words[1];
      try{
        const result=await request(select.value);
        if(generation!==version||!current()||!card.isConnected)return;
        if(!Array.isArray(result))throw Error("Invalid statistics");
        const values=new Map(result.filter(r=>typeof r.page_key==="string"&&typeof r.total==="string"&&/^\d+$/.test(r.total)).map(r=>[r.page_key,r.total]));
        for(const row of pages){
          const line=body.insertRow(), icon=line.insertCell(), name=line.insertCell(), total=line.insertCell();
          const pict=document.createElement("span");pict.className="mva-stats-icon";pict.dataset.navIcon=row[0];pict.setAttribute("aria-hidden","true");if(row[0]==="more")pict.textContent="⋯";icon.append(pict);
          name.textContent=row[n];total.textContent=new Intl.NumberFormat(n===1?"de":n===2?"en":"fr").format(BigInt(values.get(row[0])||"0"));
        }
        status.textContent="";table.hidden=false;
      }catch{if(generation===version&&current()&&card.isConnected)status.textContent=words[2]}
    }
    refresh.onclick=load;select.onchange=load;await load();
  }
  window.MVAPageStats=Object.freeze({record,nav,mount,permitted,title});
  if(location.pathname.endsWith("/info.html"))record("about");
})();
