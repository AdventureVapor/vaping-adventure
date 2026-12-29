/* MVA independent plant reference. Original summaries; source-specific factual values only. */
(function(){
'use strict';
const rows=[
  {
    "key": "sage",
    "botanical": "Salvia officinalis",
    "temp": 190,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/salviae-officinalis-folium",
    "name": [
      "Echter Salbei",
      "Common sage",
      "Sauge officinale"
    ],
    "part": [
      "Blätter",
      "Leaves",
      "Feuilles"
    ],
    "use": [
      "Traditionelle Arzneimittel: leichte Verdauungsbeschwerden, starkes Schwitzen sowie Entzündungen in Mund/Rachen. Präparate zur Einnahme, Mundspülung oder äußeren Anwendung, je nach Indikation.",
      "Traditional medicines: mild digestive complaints, excessive sweating and mouth/throat inflammation. Oral, mouth-rinse or external preparations depending on the indication.",
      "Médicaments traditionnels : troubles digestifs légers, transpiration excessive et inflammation de la bouche/gorge. Préparations orales, bains de bouche ou usage externe selon l'indication."
    ],
    "risk": [
      "Thujon-Gehalt und mögliche Überempfindlichkeit sind zu beachten. Keine Daten zur Sicherheit dieser Anwendung im Trockenvaporizer.",
      "Thujone content and possible hypersensitivity merit attention. Dry-vaporizer safety data are lacking.",
      "La teneur en thuyone et une éventuelle hypersensibilité sont à considérer. Sécurité en vaporisateur à sec non établie."
    ]
  },
  {
    "key": "eucalyptus",
    "botanical": "Eucalyptus globulus",
    "temp": 130,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/eucalypti-folium",
    "name": [
      "Eukalyptus",
      "Eucalyptus",
      "Eucalyptus"
    ],
    "part": [
      "Blätter",
      "Leaves",
      "Feuilles"
    ],
    "use": [
      "Traditionelle Arzneimittel aus Eukalyptusblättern bei erkältungsbedingtem Husten; die EMA beschreibt u. a. Tee und Aufguss zur Dampfinhalation.",
      "Traditional medicinal eucalyptus leaf preparations for cold-related cough; the EMA describes tea and steam from an infusion, among other forms.",
      "Préparations médicinales traditionnelles de feuilles pour la toux du rhume ; l'EMA décrit notamment la tisane et l'inhalation de vapeur d'une infusion."
    ],
    "risk": [
      "Überempfindlichkeit möglich. Bei Atemnot ärztlich abklären. Eine Dampfinhalation mit Wasser ist nicht das gleiche wie trockenes Verdampfen.",
      "Hypersensitivity is possible. Seek medical care for breathing difficulty. Inhaling steam from water differs from dry vaporization.",
      "Hypersensibilité possible. Consulter en cas de difficulté respiratoire. L'inhalation de vapeur d'eau diffère de la vaporisation à sec."
    ]
  },
  {
    "key": "hops",
    "botanical": "Humulus lupulus",
    "temp": 154,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/lupuli-flos",
    "name": [
      "Hopfen",
      "Hops",
      "Houblon"
    ],
    "part": [
      "Zapfen",
      "Cones",
      "Cônes"
    ],
    "use": [
      "Traditionelle orale Hopfenpräparate bei leichter psychischer Anspannung und zur Schlafunterstützung.",
      "Traditional oral hop preparations for mild mental tension and sleep support.",
      "Préparations orales traditionnelles de houblon pour la tension psychique légère et le sommeil."
    ],
    "risk": [
      "Sicherheit und Wechselwirkungen beim trockenen Verdampfen sind nicht geklärt.",
      "Dry-vaporizer safety and interactions are not established.",
      "La sécurité et les interactions en vaporisateur à sec ne sont pas établies."
    ]
  },
  {
    "key": "chamomile",
    "botanical": "Matricaria recutita (syn. Matricaria chamomilla)",
    "temp": 190,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/matricariae-flos",
    "name": [
      "Kamille",
      "Chamomile",
      "Camomille matricaire"
    ],
    "part": [
      "Blüten",
      "Flowers",
      "Fleurs"
    ],
    "use": [
      "Traditionelle Kamillenpräparate bei leichten Magen-Darm-Beschwerden und Erkältungssymptomen; je nach Arzneimittel u. a. Tee oder Wasserdampf.",
      "Traditional chamomile preparations for mild gastrointestinal complaints and cold symptoms; forms include tea or steam, depending on the medicine.",
      "Préparations traditionnelles contre les troubles digestifs légers et les symptômes du rhume ; notamment tisane ou vapeur d'eau selon le médicament."
    ],
    "risk": [
      "Bei Korbblütler-Allergie besteht ein Risiko; allergische Reaktionen können schwer sein.",
      "Asteraceae allergy is a concern; allergic reactions can be severe.",
      "Attention aux allergies aux Astéracées ; les réactions peuvent être graves."
    ]
  },
  {
    "key": "lavender",
    "botanical": "Lavandula angustifolia",
    "temp": 130,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/lavandulae-flos",
    "name": [
      "Lavendel",
      "Lavender",
      "Lavande vraie"
    ],
    "part": [
      "Blüten",
      "Flowers",
      "Fleurs"
    ],
    "use": [
      "Traditionelle Lavendelblütenpräparate zur Einnahme bei leichter Anspannung, Erschöpfung und zur Unterstützung des Schlafs.",
      "Traditional oral lavender flower preparations for mild tension, exhaustion and sleep support.",
      "Préparations orales traditionnelles des fleurs pour une tension légère, l'épuisement et le sommeil."
    ],
    "risk": [
      "Überempfindlichkeit möglich; keine belegte Sicherheit der trockenen Inhalation.",
      "Hypersensitivity is possible; dry-inhalation safety is not established.",
      "Hypersensibilité possible ; sécurité de l'inhalation à sec non établie."
    ]
  },
  {
    "key": "thyme",
    "botanical": "Thymus vulgaris",
    "temp": 190,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/thymi-herba",
    "name": [
      "Thymian",
      "Thyme",
      "Thym"
    ],
    "part": [
      "Kraut",
      "Herb",
      "Herbe"
    ],
    "use": [
      "Traditionelle orale Thymianpräparate bei erkältungsbedingtem Husten mit Auswurf.",
      "Traditional oral thyme preparations for productive cough associated with a cold.",
      "Préparations orales traditionnelles de thym pour la toux grasse lors d'un rhume."
    ],
    "risk": [
      "Allergien gegen Lippenblütler und Magenbeschwerden sind bei Arzneipräparaten zu beachten.",
      "Lamiaceae allergy and possible stomach complaints are noted for medicinal preparations.",
      "Les allergies aux Lamiacées et les troubles gastriques sont à considérer pour les préparations médicinales."
    ]
  },
  {
    "key": "melissa",
    "botanical": "Melissa officinalis",
    "temp": 142,
    "source": "https://www.ema.europa.eu/en/medicines/herbal/melissae-folium",
    "name": [
      "Zitronenmelisse",
      "Lemon balm",
      "Mélisse"
    ],
    "part": [
      "Blätter",
      "Leaves",
      "Feuilles"
    ],
    "use": [
      "Traditionelle orale Melissenpräparate bei leichter Anspannung, Schlafproblemen und leichten Verdauungsbeschwerden.",
      "Traditional oral lemon balm preparations for mild tension, sleep difficulties and mild digestive complaints.",
      "Préparations orales traditionnelles de mélisse pour la tension légère, le sommeil et les troubles digestifs légers."
    ],
    "risk": [
      "Die Daten zu Neben- und Wechselwirkungen beim trockenen Verdampfen reichen nicht zur Bewertung aus.",
      "Data on adverse effects and interactions of dry vaporization are insufficient for assessment.",
      "Données insuffisantes pour évaluer les effets indésirables et les interactions en vaporisateur à sec."
    ]
  }
];
const texts={
  "de": {
    "ey": "PFLANZENWISSEN",
    "title": "Pflanzen & Kräuter",
    "desc": "Eigene, quellenbasierte MVA-Pflanzendatenbank",
    "notice": "Temperaturangaben sind dokumentierte technische Einstellungen für den VOLCANO HYBRID zur Aromafreisetzung, keine allgemeine Temperaturempfehlung. Sie gelten nicht automatisch für andere Geräte. Beachte die jeweilige Bedienungsanleitung; der Hersteller setzt auf entsprechend geprüfte Pflanzenmaterialien.",
    "medical": "Die EMA beschreibt bestimmte pflanzliche Arzneimittel und deren traditionelle Anwendungen, nicht die therapeutische Wirksamkeit trockenen Verdampfens. Die Sicherheit, Wirkung und Wechselwirkungen beim Verdampfen sind damit nicht nachgewiesen. Bei Erkrankungen oder Medikamenteneinnahme ärztlich oder pharmazeutisch beraten lassen.",
    "count": "7 recherchierte Einträge · Stand 29.12.2026",
    "search": "Pflanze, botanischen Namen oder Angabe suchen …",
    "headers": [
      "Pflanze",
      "Botanischer Name",
      "Pflanzenteil",
      "Herstellerwert (°C)",
      "Traditionelle Anwendung – Arzneimittel",
      "Risiken und Wissensgrenzen",
      "Quellen"
    ],
    "none": "Keine passenden Einträge gefunden.",
    "manufacturer": "Herstellerquelle (VOLCANO HYBRID, Kapitel 4)",
    "ema": "EMA-Monografie",
    "evidence": "Erkenntnisstand: traditionelle Verwendung bestimmter Präparate; keine bestätigte medizinische Anwendung im Trockenvaporizer.",
    "more": "Weitere Pflanzen werden erst nach Recherche ergänzt."
  },
  "en": {
    "ey": "PLANT KNOWLEDGE",
    "title": "Plants & herbs",
    "desc": "MVA's own source-based plant reference",
    "notice": "Temperatures are documented technical settings for aroma release in the VOLCANO HYBRID, not general temperature recommendations. They do not automatically apply to other devices. Consult the device manual; the manufacturer specifies quality-tested plant materials.",
    "medical": "The EMA describes specific herbal medicines and their traditional uses, not the therapeutic effectiveness of dry vaporization. This does not establish safety, efficacy or interactions of dry vaporization. Consult a clinician or pharmacist about illnesses or medication.",
    "count": "7 researched entries · 29 Dec 2026",
    "search": "Search plant name, botanical name or information …",
    "headers": [
      "Plant",
      "Botanical name",
      "Plant part",
      "Manufacturer value (°C)",
      "Traditional uses – medicines",
      "Risks and limits of evidence",
      "Sources"
    ],
    "none": "No matching entries.",
    "manufacturer": "Manufacturer source (VOLCANO HYBRID, chapter 4)",
    "ema": "EMA monograph",
    "evidence": "Evidence: traditional use of specific preparations; no confirmed medical application by dry vaporization.",
    "more": "Other plants will be added after research."
  },
  "fr": {
    "ey": "CONNAISSANCE DES PLANTES",
    "title": "Plantes et herbes",
    "desc": "Base de référence MVA fondée sur des sources",
    "notice": "Les températures sont des réglages techniques documentés pour libérer les arômes avec le VOLCANO HYBRID, et non des recommandations générales. Elles ne s'appliquent pas automatiquement à d'autres appareils. Consulter la notice ; le fabricant exige des matières végétales contrôlées.",
    "medical": "L'EMA décrit des médicaments à base de plantes et leurs usages traditionnels, non l'efficacité thérapeutique de la vaporisation à sec. Cela ne démontre ni sa sécurité, ni son efficacité, ni ses interactions. Consulter un médecin ou un pharmacien en cas de maladie ou de prise de médicaments.",
    "count": "7 entrées étudiées · 29/12/2026",
    "search": "Chercher une plante, un nom botanique ou une information…",
    "headers": [
      "Plante",
      "Nom botanique",
      "Partie utilisée",
      "Valeur fabricant (°C)",
      "Usage traditionnel – médicaments",
      "Risques et limites des connaissances",
      "Sources"
    ],
    "none": "Aucune entrée correspondante.",
    "manufacturer": "Source fabricant (VOLCANO HYBRID, chapitre 4)",
    "ema": "Monographie EMA",
    "evidence": "Données : usage traditionnel de préparations spécifiques ; aucun usage médical confirmé en vaporisation à sec.",
    "more": "D'autres plantes seront ajoutées après recherche."
  }
};
const manufacturer='https://www.storz-bickel.com/en/amfile/file/download/file/40/product/574/#page=17';
window.MVA_PLANT_REFERENCE={render(view,{header,esc,language}){
 const lang=['de','en','fr'].includes(language)?language:'de', index=['de','en','fr'].indexOf(lang), c=texts[lang];
 const ordered=[...rows].sort((a,b)=>a.name[index].localeCompare(b.name[index],lang,{sensitivity:'base'}));
 const link=(url,caption)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(caption)+'</a>';
 view.innerHTML=header(c.ey,c.title,c.desc,'')+
 '<div class="card plant-reference-notice"><p><strong>'+esc(c.notice)+'</strong></p><p>'+esc(c.medical)+'</p><p>'+esc(c.evidence)+'</p><p>'+link(manufacturer,c.manufacturer)+'</p></div>'+
 '<div class="row mobile-stack plant-tools"><div><h3>'+esc(c.title)+'</h3><p class="subheading">'+esc(c.count)+'</p></div><input class="field" id="plant-search" type="search" placeholder="'+esc(c.search)+'" aria-label="'+esc(c.search)+'"></div>'+
 '<div class="plant-table-wrap plant-reference-wrap" tabindex="0" role="region" aria-label="'+esc(c.title)+'"><table class="plant-table plant-reference-table"><thead><tr>'+c.headers.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody id="plant-table-body">'+ordered.map(r=>'<tr><td><strong>'+esc(r.name[index])+'</strong></td><td><i>'+esc(r.botanical)+'</i></td><td>'+esc(r.part[index])+'</td><td class="plant-temp">'+r.temp+' °C</td><td>'+esc(r.use[index])+'</td><td>'+esc(r.risk[index])+'</td><td>'+link(r.source,c.ema)+'</td></tr>').join('')+'</tbody></table><div class="plant-no-results" id="plant-no-results" hidden>'+esc(c.none)+'</div></div><p class="subheading" style="margin-top:14px">'+esc(c.more)+'</p>';
 const input=view.querySelector('#plant-search'),body=view.querySelector('#plant-table-body'),empty=view.querySelector('#plant-no-results');
 input.addEventListener('input',()=>{const q=input.value.trim().toLocaleLowerCase(lang);let count=0;for(const row of body.rows){const show=row.textContent.toLocaleLowerCase(lang).includes(q);row.hidden=!show;if(show)count++;}empty.hidden=count!==0;});
}};
})();
