import { useState } from "react";

/* ══════════════════════════════════════════════════════════════
   ARGEX OPS — v6 FINAL  |  Argex Kleigebouw Burcht
   Preventie & Operationeel Platform  |  argex-platform.be
   ══════════════════════════════════════════════════════════════ */

// ─── FONTS ──────────────────────────────────────────────────
const GS = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    html,body,#root{height:100%;}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-track{background:#08090f;}
    ::-webkit-scrollbar-thumb{background:#1e2235;border-radius:3px;}
    ::-webkit-scrollbar-thumb:hover{background:#2d3250;}
    button{cursor:pointer;font-family:inherit;}
    input,textarea,select{font-family:inherit;}
  `}</style>
);

// ─── TOKENS ─────────────────────────────────────────────────
const C = {
  bg:     '#08090f',
  panel:  '#0d0f1a',
  card:   '#12141f',
  cardH:  '#171926',
  bdr:    '#1c1f30',
  bdrL:   '#242840',
  acc:    '#f59e0b',
  accBg:  'rgba(245,158,11,.13)',
  blue:   '#60a5fa',
  bluBg:  'rgba(96,165,250,.13)',
  grn:    '#34d399',
  grnBg:  'rgba(52,211,153,.13)',
  red:    '#f87171',
  redBg:  'rgba(248,113,113,.13)',
  yel:    '#fbbf24',
  yelBg:  'rgba(251,191,36,.13)',
  pur:    '#c084fc',
  purBg:  'rgba(192,132,252,.13)',
  txt:    '#dde3ee',
  dim:    '#6b7a99',
  mut:    '#1e2235',
  F:      "'IBM Plex Sans', system-ui, sans-serif",
  M:      "'IBM Plex Mono', monospace",
};

// ─── ROLLEN ─────────────────────────────────────────────────
const ROLES = [
  { id:'prod',      label:'Productie Verantwoordelijke', icon:'👷', type:'desktop', color:C.acc  },
  { id:'ploeg',     label:'Leidinggevende / Ploegbaas',  icon:'🔧', type:'desktop', color:C.blue },
  { id:'onderhoud', label:'Onderhoud',                   icon:'⚙️', type:'desktop', color:C.pur  },
  { id:'preventie', label:'Preventie',                   icon:'🦺', type:'desktop', color:C.grn  },
  { id:'werk',      label:'Werknemer',                   icon:'👤', type:'mobile',  color:C.blue },
  { id:'nieuw',     label:'Nieuwe Werknemer',             icon:'🆕', type:'mobile',  color:C.grn  },
  { id:'ext',       label:'Externe / Onderaannemer',      icon:'🏗️', type:'mobile',  color:C.yel  },
];

const NAV = {
  prod:      ['dashboard','ploegverslagen','actielijst','veiligheid','dagresultaten','taken','inspecties','startcontroles','planning','opleidingen','toolbox','onboarding','externen','documenten','noodplan'],
  ploeg:     ['dashboard','ploegverslagen','actielijst','veiligheid','dagresultaten','taken','inspecties','startcontroles','planning','opleidingen','toolbox','onboarding','externen','documenten','noodplan'],
  onderhoud: ['dashboard','actielijst','startcontroles','taken','planning','toolbox','documenten','noodplan'],
  preventie: ['dashboard','veiligheid','inspecties','opleidingen','toolbox','onboarding','externen','documenten','noodplan'],
};

const NL = {
  dashboard:      { label:'Dashboard',         icon:'⬛' },
  ploegverslagen: { label:'Ploegverslagen',    icon:'📋' },
  actielijst:     { label:'Actielijst',        icon:'✅' },
  veiligheid:     { label:'Veiligheid',        icon:'⚠️' },
  dagresultaten:  { label:'Dagresultaten',     icon:'📊' },
  taken:          { label:'Taken',             icon:'☑️' },
  inspecties:     { label:'Inspecties',        icon:'🔍' },
  startcontroles: { label:'Startcontroles',    icon:'▶️' },
  planning:       { label:'Planning',          icon:'📅' },
  opleidingen:    { label:'Opleidingen',       icon:'🎓' },
  toolbox:        { label:'Toolbox',           icon:'🧰' },
  onboarding:     { label:'Onboarding',        icon:'🆕' },
  externen:       { label:'Externen',          icon:'🏗️' },
  documenten:     { label:'Documenten',        icon:'📁' },
  noodplan:       { label:'Noodplan',          icon:'🚨' },
};

// ─── ECHTE DATA — ARGEX KLEIGEBOUW BURCHT ────────────────────
const D = {
  ploegverslagen: [
    { id:1, datum:'23/03/2026', ploeg:'Ochtenddienst 06-14', baas:'Bouzambou Abid', afd:'Productie', tags:['onderhoud'], status:'Nieuw',
      tekst:'Smering ovens: manueel bijsmeren tot donderdag (interventie Lionoil gepland). Tandaandrijving DO & BO mee opvolgen en indien nodig smeren. Temp TO voldoende hoog houden (840°C) om werking oven te verzekeren. PB5 actief — mengeling 3 stof / 1 korrels — 17,5% — 6 hertz. Normale productie + bijtrekken pos 3 (10%) wegens uitzeving TBF. Stofpreventie toepassen gezien droog weer.' },
    { id:2, datum:'22/03/2026', ploeg:'Avonddienst 14-22', baas:'Felix Johnny', afd:'Productie', tags:['productie'], status:'Verwerkt',
      tekst:'Verdere steenwol verwerken tot alles op is. Maandagochtend ombouwen naar DANO en TBF zeven. Maximaal op 8/16R werken wegens veel bestellingen. Temp TO op 840°C gehouden. Levering kalk vrijdagavond (18u) en maandagochtend (4u). Huurwiellader niet stationair laten draaien — betaling per draaiuur. Stockeren brokken voortaan tegen box wwa koek langs kant KVB.' },
    { id:3, datum:'21/03/2026', ploeg:'Nachtdienst 22-06', baas:'Boeckling David', afd:'Productie', tags:['onderhoud'], status:'Verwerkt',
      tekst:'Persluchtprobleem opgelost (reden: Luscher). Pomp bekken blijft in stop wegens vervuild water. Brokkendepot dient als stofopslag — tunnelwerken vereisen vrije ruimte pos 1. Brokken op kade tegen box wwa, Sterhoek neemt wekelijks weg richting groeve. Bicar verder verwerken. Zodra silo leegkomt noteer in ploegverslag en start kalkinstallatie op.' },
    { id:4, datum:'20/03/2026', ploeg:'Ochtenddienst 06-14', baas:'Bouzambou Abid', afd:'Productie', tags:['veiligheid'], status:'Verwerkt',
      tekst:'Verder steenwol verwerken (proef steenwol — mengeling 1 steenwol / 2 stof / 1 korrels aan 7 hertz). Staalname uitgevoerd voor labo. Puur WWA koek inzetten aan 16% om 2u ifv staalnames. Na seintje labo terugzetten naar vorige mengeling. Donderdag 26 maart staalname OMS Duink — voldoende laten liggen. Nu het droger is stofpreventie toepassen.' },
    { id:5, datum:'19/03/2026', ploeg:'Avonddienst 14-22', baas:'Felix Johnny', afd:'Productie', tags:['productie'], status:'Verwerkt',
      tekst:'Steenwol verder verwerken. Komende late/nacht 1 staal voor lab als dens in bandbreedte zit. Maandagochtend om 6u komt boot voor UK laden. Voeren al over naar kade. Levering kalk vrijdagavond 18u en maandagochtend 4u. Biowater opgewerkt — terugzetten vorige oxide mengeling en instelling. Donderdag 26 maart staalname OMS Duink.' },
  ],
  actielijst: [
    { id:1, omschr:'Smering ovens manueel bijhouden tot interventie Lionoil',  machine:'Oven T1/T2/T4',  prio:'Hoog',   aan:'De Grave Jurgen',  dl:'26/03', status:'In behandeling', bron:'Ploegverslag' },
    { id:2, omschr:'Tandaandrijving DO & BO controleren en smeren',            machine:'Oven DO/BO',     prio:'Hoog',   aan:'Vermeulen Franky', dl:'25/03', status:'Nieuw',          bron:'Ploegverslag' },
    { id:3, omschr:'Pomp bekken reinigen — vervuild water',                    machine:'Pomp bekken',    prio:'Normaal',aan:'De Cock Wesley',   dl:'28/03', status:'In behandeling', bron:'Ploegverslag' },
    { id:4, omschr:'Ombouwen KVB — TBF zeven maandagochtend',                 machine:'KVB / Zeef',     prio:'Normaal',aan:'Bouzambou Abid',   dl:'24/03', status:'Nieuw',          bron:'Ploegverslag' },
    { id:5, omschr:'Staalname OMS Duink donderdag 26 maart',                  machine:'PB5 / DANO',     prio:'Normaal',aan:'Vervynckt Nele',   dl:'26/03', status:'Openstaand',     bron:'Dagresultaten' },
    { id:6, omschr:'Onderhoud KVB woensdag',                                  machine:'KVB',            prio:'Laag',   aan:'Desmedt Kristof',  dl:'25/03', status:'Afgerond',       bron:'Preventief' },
  ],
  veiligheid: [
    { id:1, datum:'19/03/2026', type:'Bijna-incident', ernst:'Normaal', loc:'Productie — oven area', descr:'Bij staalname voor labo werden veiligheidsregels niet volledig nageleefd — PBM niet correct gedragen bij hoge temperaturen nabij oven (840°C). Situatie gemeld en gecorrigeerd. Toolbox PBM gebruik gepland als opvolging.', status:'In onderzoek', melder:'Bouzambou Abid' },
    { id:2, datum:'17/03/2026', type:'EHBO',           ernst:'Laag',   loc:'Zeefgebouw — band B61',  descr:'Lichte snijwonde bij aanpassen zeefpositie. EHBO toegepast door Tondeleir Kovan (EHBO hulpverlener productie). Wonde gereinigd en verbonden. Werknemer kon shift verderzetten. Preventie verwittigd.', status:'Opgelost', melder:'Tondeleir Kovan' },
    { id:3, datum:'05/03/2026', type:'Gevaarlijke situatie', ernst:'Hoog', loc:'Kade — huurwiellader', descr:'Huurwiellader werd langdurig stationair gelaten door chauffeur — betaling per draaiuur + verhoogd risico CO-emissie in semi-gesloten ruimte. Chauffeurs opnieuw geïnformeerd. Ploegbazen gevraagd dit actief op te volgen en te communiceren.', status:'Afgesloten', melder:'Felix Johnny' },
    { id:4, datum:'25/02/2026', type:'Bijna-incident', ernst:'Normaal', loc:'Elektrofilter kamer 1', descr:'Filterstof weggenomen tijdens Bicar injectie zonder isolatie van stroom. Procedure niet gevolgd. ALLE filterstof tijdens Bicar injectie moet opzij blijven tot donderdag voor staalname labo. Procedure aangescherpt en gecommuniceerd aan alle ploegen.', status:'Afgesloten', melder:'Anoniem' },
  ],
  externen: [
    { naam:'Technicus Lionoil',  bedrijf:'Lionoil',         type:'Onderhoudsfirma',    in:'08:00', out:null,    vca:true,  status:'Op site',     contact:'Verbraecken Bert' },
    { naam:'Inspecteur Vinçotte',bedrijf:'Vinçotte',        type:'Keuringsinstelling', in:'09:30', out:null,    vca:true,  status:'Op site',     contact:'Van Kersschaver Steven' },
    { naam:'Chauffeur Biemans',  bedrijf:'Biemans Transport',type:'Transport',          in:'06:30', out:'08:45', vca:false, status:'Uitgecheckt', contact:'Bouzambou Abid' },
  ],
  opleidingen: [
    { naam:'Boeckling David',      opl:'Vorkheftruck',        cat:'Technisch',  verval:'16/01/2029', status:'Geldig',        verp:true  },
    { naam:'Charai Abdel-hak',     opl:'Vorkheftruck',        cat:'Technisch',  verval:'17/01/2029', status:'Geldig',        verp:true  },
    { naam:'Felix Johnny',         opl:'Vorkheftruck',        cat:'Technisch',  verval:'16/01/2029', status:'Geldig',        verp:true  },
    { naam:'Bouzambou Abid',       opl:'EHBO',                cat:'EHBO',       verval:'24/04/2024', status:'Verlopen',      verp:true  },
    { naam:'Tondeleir Kovan',      opl:'BA4 Elektriciteit',   cat:'Technisch',  verval:'03/01/2029', status:'Geldig',        verp:false },
    { naam:'Diba Hamid',           opl:'BA5 Elektriciteit',   cat:'Technisch',  verval:'06/01/2031', status:'Geldig',        verp:false },
    { naam:'Pagnon Sonny',         opl:'VCA Basis',           cat:'Veiligheid', verval:'18/10/2022', status:'Verlopen',      verp:true  },
    { naam:'De Keersmaeker Jean-P',opl:'Rijbewijs vrachtwagen',cat:'Rijbewijs', verval:'11/09/2028', status:'Geldig',        verp:true  },
    { naam:'Hermans Nicholas',     opl:'Vorkheftruck',        cat:'Technisch',  verval:'09/01/2029', status:'Geldig',        verp:true  },
    { naam:'Vercauteren Kenny',    opl:'EHBO',                cat:'EHBO',       verval:'27/10/2024', status:'Verlopen',      verp:true  },
  ],
  keuringen: [
    { middel:'HS-installatie',                type:'Jaarlijkse keuring',   keurder:'Vinçotte',    verval:'05/05/2026', status:'Geldig'        },
    { middel:'LS thermo grafisch onderzoek',  type:'Jaarlijkse keuring',   keurder:'Intern',      verval:'11/03/2026', status:'Verlopen'      },
    { middel:'Hijstoebehoren & heftoestellen',type:'3-maandelijkse keuring',keurder:'Vinçotte',   verval:'01/10/2025', status:'Verlopen'      },
    { middel:'Laagspanning installatie',      type:'5-jaarlijkse keuring', keurder:'Vinçotte',    verval:'12/04/2027', status:'Geldig'        },
    { middel:'Laadinrichting elektrisch',     type:'5-jaarlijkse keuring', keurder:'Vinçotte',    verval:'27/03/2026', status:'Bijna verlopen'},
    { middel:'Persoonlijke valbeveiliging',   type:'Jaarlijkse keuring',   keurder:'Vinçotte',    verval:'17/04/2026', status:'Bijna verlopen'},
    { middel:'Materiaal brandbestrijding',    type:'Jaarlijkse keuring',   keurder:'Somati-fie',  verval:'04/05/2026', status:'Geldig'        },
    { middel:'Branddetectie & alarminstallatie',type:'Jaarlijkse keuring', keurder:'Intern',      verval:'28/03/2026', status:'Bijna verlopen'},
    { middel:'Persluchthouders',              type:'5-jaarlijkse keuring', keurder:'Vinçotte',    verval:'01/09/2028', status:'Geldig'        },
    { middel:'Autohefbrug',                   type:'Jaarlijkse keuring',   keurder:'Vinçotte',    verval:'14/04/2026', status:'Bijna verlopen'},
  ],
  planning: [
    { naam:'Charai Abdel-hak',     shifts:['06-14','06-14','06-14','06-14','06-14','Vrij','Vrij']     },
    { naam:'Felix Johnny',         shifts:['14-22','14-22','14-22','14-22','14-22','Vrij','Vrij']     },
    { naam:'Boeckling David',      shifts:['22-06','22-06','22-06','22-06','22-06','Vrij','Vrij']     },
    { naam:'Tondeleir Kovan',      shifts:['06-14','06-14','06-14','Verlof','Verlof','Vrij','Vrij']   },
    { naam:'Rajjib Billal',        shifts:['14-22','14-22','Ziek','Ziek','14-22','Vrij','Vrij']       },
    { naam:'Van Roeyen Pascal',    shifts:['22-06','22-06','22-06','22-06','Vrij','Vrij','22-06']     },
    { naam:'Hermans Nicholas',     shifts:['06-14','06-14','06-14','06-14','Vrij','Vrij','Vrij']      },
    { naam:'Pagnon Sonny',         shifts:['14-22','14-22','14-22','Verlof','14-22','Vrij','Vrij']    },
    { naam:'Capon Kayne',          shifts:['22-06','22-06','22-06','22-06','22-06','Vrij','Vrij']     },
    { naam:'Vercauteren Kenny',    shifts:['06-14','06-14','Vrij','06-14','06-14','Vrij','Vrij']      },
  ],
  taken: [
    { id:1, titel:'Ombouwen KVB naar TBF zeven',          afd:'Productie', prio:'Hoog',   aan:'Bouzambou Abid',  status:'Openstaand', foto:false },
    { id:2, titel:'Smering ovens DO & BO controleren',    afd:'Onderhoud', prio:'Hoog',   aan:'Vermeulen Franky',status:'In uitvoering',foto:true },
    { id:3, titel:'Staalname OMS Duink donderdag 26/3',   afd:'Labo',      prio:'Normaal',aan:'Vervynckt Nele',  status:'Openstaand', foto:false },
    { id:4, titel:'Nooduitgangen en verzamelpunt controleren',afd:'Preventie',prio:'Normaal',aan:'Verbraecken Bert',status:'Afgerond', foto:true  },
    { id:5, titel:'Electrofilter kamer 1+2 inspectie',    afd:'Onderhoud', prio:'Laag',   aan:'De Cock Wesley',  status:'Openstaand', foto:true  },
    { id:6, titel:'Startcontrole oven T1 ochtenddienst',  afd:'Productie', prio:'Hoog',   aan:'Charai Abdel-hak',status:'Afgerond',   foto:false },
    { id:7, titel:'Stofpreventie maatregelen activeren',  afd:'Preventie', prio:'Normaal',aan:'Verbraecken Bert', status:'In uitvoering',foto:false},
  ],
  inspecties: [
    { naam:'Werkplaatsinspectie Productiehal',    datum:'20/03/2026', door:'Verbraecken Bert',   score:84, nok:3, status:'In opvolging' },
    { naam:'Maandelijkse check Zeefgebouw',       datum:'13/03/2026', door:'Van Laeken Johan',   score:91, nok:2, status:'Afgesloten'  },
    { naam:'Kade & opslagruimtes inspectie',      datum:'05/03/2026', door:'Verbraecken Bert',   score:77, nok:6, status:'Opgelost'    },
    { naam:'Electrofilter & stofinstallatie',     datum:'24/02/2026', door:'Verbraecken Bert',   score:88, nok:2, status:'Afgesloten'  },
  ],
  startcontroles: [
    { machine:'Oven T1',        datum:'23/03/2026', shift:'Ochtenddienst 06-14', op:'Charai Abdel-hak', status:'OK'  },
    { machine:'Oven T2',        datum:'23/03/2026', shift:'Ochtenddienst 06-14', op:'Charai Abdel-hak', status:'OK'  },
    { machine:'PB5',            datum:'23/03/2026', shift:'Ochtenddienst 06-14', op:'Bouzambou Abid',   status:'OK'  },
    { machine:'Haspelmessen H1',datum:'23/03/2026', shift:'Ochtenddienst 06-14', op:'Tondeleir Kovan',  status:'NOK' },
    { machine:'Oven T4',        datum:'22/03/2026', shift:'Avonddienst 14-22',   op:'Felix Johnny',     status:'OK'  },
    { machine:'Ziften',         datum:'22/03/2026', shift:'Avonddienst 14-22',   op:'Vercauteren Kenny',status:'OK'  },
    { machine:'Band B61',       datum:'21/03/2026', shift:'Nachtdienst 22-06',   op:'Boeckling David',  status:'OK'  },
  ],
  toolboxen: [
    { id:1, titel:'PBM — correct gebruik bij ovens en hoge temperaturen', datum:'14/03/2026', door:'Verbraecken Bert', deelnemers:16, status:'Afgerond' },
    { id:2, titel:'Noodprocedures en evacuatieplan Argex Burcht',         datum:'28/02/2026', door:'Verbraecken Bert', deelnemers:21, status:'Afgerond' },
    { id:3, titel:'Bicar injectie — veilige werking en staalname protocol',datum:'15/03/2026',door:'Verbraecken Bert', deelnemers:14, status:'Afgerond' },
    { id:4, titel:'Werken op hoogte — valbeveiliging en steigers',        datum:'01/04/2026', door:'Verbraecken Bert', deelnemers:null,status:'Gepland' },
  ],
  onboarding: [
    { naam:'Flores Campos Alejandro', functie:'Operator allround',    start:'02/03/2026', voortgang:75, status:'In uitvoering',    begeleider:'Bouzambou Abid'  },
    { naam:'Claeys Robbe',            functie:'Operator allround',    start:'09/03/2026', voortgang:45, status:'In uitvoering',    begeleider:'Felix Johnny'    },
    { naam:'Malakzai Ziaullah',       functie:'Zifter',              start:'17/02/2026', voortgang:100,status:'Wacht goedkeuring',begeleider:'Charai Abdel-hak'},
  ],
  ehbo: [
    { naam:'Charai Abdel-hak',    locatie:'Productie',              gsm:'' },
    { naam:'Bouzambou Abid',      locatie:'Productie',              gsm:'' },
    { naam:'Verbraecken Bert',    locatie:'Hoofdbureau',            gsm:'+32 491 86 66 77' },
    { naam:'Tondeleir Kovan',     locatie:'Productie',              gsm:'' },
    { naam:'Felix Johnny',        locatie:'Productie',              gsm:'' },
    { naam:'Vermeulen Franky',    locatie:'Atelier / Onderhoud',    gsm:'' },
    { naam:'De Grave Jurgen',     locatie:'Atelier / Onderhoud',    gsm:'' },
    { naam:'De Keersmaeker Guido',locatie:'Zeefgebouw',             gsm:'' },
    { naam:'Vercauteren Kenny',   locatie:'Productie',              gsm:'' },
    { naam:'Smet Lucien',         locatie:'Zeefgebouw',             gsm:'' },
    { naam:'De Wilde Mario',      locatie:'Zeefgebouw',             gsm:'' },
    { naam:'Brodelet Nickolay',   locatie:'Zeefgebouw',             gsm:'' },
    { naam:'Vervynckt Nele',      locatie:'Labo',                   gsm:'+32 498 93 78 59' },
    { naam:'Paternoster Stef',    locatie:'Opzak / Oud magazijn',   gsm:'' },
    { naam:'Rotthier Gert',       locatie:'Hoofdbureau',            gsm:'+32 492 76 43 49' },
  ],
  noodcontacten: [
    { naam:'Johny Bultheel',    functie:'Plant Manager & Co-CEO',           gsm:'+32 475 69 01 43', teams:'+32 3 250 15 04' },
    { naam:'Cindy De Koster',   functie:'Manager Preventie Kwaliteit Milieu',gsm:'+32 478 88 12 69', teams:'+32 3 614 38 17' },
    { naam:'Bert Verbraecken',  functie:'Preventieadviseur',                gsm:'+32 491 86 66 77', teams:'+32 3 614 37 04' },
    { naam:'Kurt Vernimmen',    functie:'Managing Director H2O Group',      gsm:'+32 475 68 98 51', teams:'+32 3 250 15 01' },
    { naam:'Bouzambou Abid',    functie:'Fieldcoach Productie',             gsm:'+32 468 31 35 55', teams:'+32 3 614 37 02' },
    { naam:'Ploegbaas',         functie:'Ploegbaas productie (na kantooruren)',gsm:'+32 473 77 99 86',teams:'' },
    { naam:'Van Kersschaver Steven',functie:'Verantwoordelijke Elektrisch onderhoud',gsm:'',teams:'+32 3 614 37 31' },
    { naam:'Werner Bolsens',    functie:'Maintenance Manager',              gsm:'+32 474 69 38 87', teams:'+32 3 250 15 03' },
  ],
  documenten: [
    { cat:'Noodplan',      naam:'F-NP-001 Checklist ontvangst melding',              datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-002 Aanwezigheidscontrole verzamelplaats',     datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-004 Lijst interne telefoonnummers Argex',      datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-005 Lijst externe telefoonnummers',            datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-007 Checklijst Crisis Management Team',        datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-008 Richtlijnen melding calamiteiten',         datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-010 Evacuatieverantwoordelijken per zone',     datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-011 EHBO-hulpverleners per site',              datum:'jan 2026', type:'PDF' },
    { cat:'Noodplan',      naam:'F-NP-012 Crisis Management Team & vervangers',      datum:'jan 2026', type:'PDF' },
    { cat:'Procedures',    naam:'SOP-001 Startcontrole Ovens T1/T2/T4',             datum:'feb 2026', type:'PDF' },
    { cat:'Procedures',    naam:'SOP-002 Bicar injectie protocol & staalname',       datum:'feb 2026', type:'PDF' },
    { cat:'Procedures',    naam:'SOP-003 Zeefgebouw & TBF zeven procedures',        datum:'jan 2026', type:'PDF' },
    { cat:'Procedures',    naam:'SOP-004 Kade — laden/lossen procedure',            datum:'mrt 2026', type:'PDF' },
    { cat:'MSDS',          naam:'MSDS Kleikorrel (Leca/Argex)',                     datum:'dec 2025', type:'PDF' },
    { cat:'MSDS',          naam:'MSDS Bicar (Natriumwaterstofcarbonaat)',            datum:'jan 2026', type:'PDF' },
    { cat:'MSDS',          naam:'MSDS Houtstof (Biomassa)',                          datum:'dec 2025', type:'PDF' },
    { cat:'Risicoanalyses',naam:'RA Werken op hoogte — Argex Burcht 2025',          datum:'nov 2025', type:'PDF' },
    { cat:'Risicoanalyses',naam:'RA Draaiende onderdelen — Ovens & banden',         datum:'okt 2025', type:'PDF' },
    { cat:'Risicoanalyses',naam:'RA Stofexplosie — Zeefgebouw & Electrofilter',     datum:'sep 2025', type:'PDF' },
    { cat:'Handleidingen', naam:'Handleiding Zeefinstallatie — Banden B41/B61-63',  datum:'jun 2025', type:'PDF' },
    { cat:'Handleidingen', naam:'Handleiding PB5 — Productieband 5',               datum:'mrt 2025', type:'PDF' },
  ],
};

// ─── BADGE HELPERS ────────────────────────────────────────────
function Bdg({ c, bg, children }) {
  return <span style={{ display:'inline-flex', alignItems:'center', padding:'2px 8px', borderRadius:4, fontSize:11, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', color:c, background:bg, whiteSpace:'nowrap', fontFamily:C.F }}>{children}</span>;
}

function prioBdg(p) {
  const m = { Hoog:[C.red,C.redBg], Normaal:[C.yel,C.yelBg], Laag:[C.grn,C.grnBg] };
  const [c,bg] = m[p]||[C.dim,C.mut]; return <Bdg c={c} bg={bg}>{p}</Bdg>;
}
function statBdg(s) {
  const m = { 'Nieuw':[C.blue,C.bluBg], 'In behandeling':[C.yel,C.yelBg], 'Afgerond':[C.grn,C.grnBg], 'Verwerkt':[C.grn,C.grnBg], 'In onderzoek':[C.yel,C.yelBg], 'Opgelost':[C.grn,C.grnBg], 'Afgesloten':[C.dim,C.mut+'44'], 'Geldig':[C.grn,C.grnBg], 'Bijna verlopen':[C.yel,C.yelBg], 'Verlopen':[C.red,C.redBg], 'Op site':[C.acc,C.accBg], 'Uitgecheckt':[C.dim,C.mut+'44'], 'OK':[C.grn,C.grnBg], 'NOK':[C.red,C.redBg], 'In uitvoering':[C.blue,C.bluBg], 'Openstaand':[C.acc,C.accBg], 'Gepland':[C.blue,C.bluBg], 'In opvolging':[C.yel,C.yelBg], 'Wacht goedkeuring':[C.acc,C.accBg] };
  const [c,bg] = m[s]||[C.dim,C.mut+'44']; return <Bdg c={c} bg={bg}>{s}</Bdg>;
}
function typeBdg(t) {
  const m = { 'EHBO':[C.red,C.redBg], 'Bijna-incident':[C.yel,C.yelBg], 'Gevaarlijke situatie':[C.acc,C.accBg], 'Arbeidsongeval':[C.red,C.redBg] };
  const [c,bg] = m[t]||[C.dim,C.mut]; return <Bdg c={c} bg={bg}>{t}</Bdg>;
}
function ernstBdg(e) {
  const m = { Hoog:[C.red,C.redBg], Normaal:[C.yel,C.yelBg], Laag:[C.grn,C.grnBg] };
  const [c,bg] = m[e]||[C.dim,C.mut]; return <Bdg c={c} bg={bg}>{e}</Bdg>;
}
function tagChip(tag) {
  const m = { 'onderhoud':[C.pur,C.purBg], 'veiligheid':[C.red,C.redBg], 'EHBO':[C.red,C.redBg], 'productie':[C.blue,C.bluBg], 'labo':[C.grn,C.grnBg] };
  const [c,bg] = m[tag]||[C.dim,C.mut]; return <Bdg key={tag} c={c} bg={bg}>{tag}</Bdg>;
}

// ─── UI PRIMITIVES ───────────────────────────────────────────
function Card({ children, style }) {
  return <div style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:10, padding:20, ...style }}>{children}</div>;
}

function Btn({ children, onClick, primary, sm, danger, ghost }) {
  const base = { display:'inline-flex', alignItems:'center', gap:6, padding: sm?'5px 12px':'8px 16px', borderRadius:6, border:'none', fontSize:sm?11:13, fontWeight:600, fontFamily:C.F, letterSpacing:'.01em', transition:'opacity .15s', lineHeight:1.4 };
  if (primary) return <button onClick={onClick} style={{...base, background:C.acc, color:'#000'}}>{children}</button>;
  if (danger)  return <button onClick={onClick} style={{...base, background:C.redBg, color:C.red, border:`1px solid ${C.red}33`}}>{children}</button>;
  if (ghost)   return <button onClick={onClick} style={{...base, background:'transparent', color:C.dim, border:`1px solid ${C.bdr}`}}>{children}</button>;
  return <button onClick={onClick} style={{...base, background:C.mut, color:C.dim, border:`1px solid ${C.bdrL}`}}>{children}</button>;
}

function HDR({ title, sub, action }) {
  return (
    <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:24 }}>
      <div>
        <h2 style={{ fontSize:22, fontWeight:700, color:C.txt, letterSpacing:'-.02em' }}>{title}</h2>
        {sub && <p style={{ fontSize:13, color:C.dim, marginTop:4 }}>{sub}</p>}
      </div>
      {action && <div style={{ display:'flex', gap:8, alignItems:'center' }}>{action}</div>}
    </div>
  );
}

function Tbl({ cols, rows }) {
  return (
    <div style={{ overflowX:'auto', borderRadius:8, border:`1px solid ${C.bdr}` }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:C.F }}>
        <thead>
          <tr style={{ background:C.panel }}>
            {cols.map((c,i) => <th key={i} style={{ padding:'10px 16px', textAlign:'left', fontSize:11, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', color:C.dim, borderBottom:`1px solid ${C.bdr}`, whiteSpace:'nowrap' }}>{c}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r,ri) => (
            <tr key={ri} style={{ borderBottom:`1px solid ${C.bdr}33`, transition:'background .1s' }} onMouseEnter={e=>e.currentTarget.style.background=C.cardH} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
              {r.map((cell,ci) => <td key={ci} style={{ padding:'12px 16px', fontSize:13, color:C.txt }}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Tabs({ items, active, onChange }) {
  return (
    <div style={{ display:'flex', gap:2, background:C.panel, borderRadius:8, padding:4, marginBottom:20, border:`1px solid ${C.bdr}`, width:'fit-content' }}>
      {items.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{ padding:'7px 16px', borderRadius:6, border:'none', fontSize:13, fontWeight:600, fontFamily:C.F, background:active===t.id ? C.card : 'transparent', color:active===t.id ? C.txt : C.dim, transition:'all .15s', cursor:'pointer' }}>{t.label}</button>
      ))}
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [hover, setHover] = useState(null);
  return (
    <div style={{ minHeight:'100vh', background:C.bg, display:'flex', alignItems:'center', justifyContent:'center', padding:24, fontFamily:C.F }}>
      <GS />
      <div style={{ width:'100%', maxWidth:720 }}>
        {/* Logo */}
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:14, marginBottom:16 }}>
            <div style={{ width:52, height:52, background:C.accBg, border:`2px solid ${C.acc}`, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:26 }}>🏭</div>
            <div style={{ textAlign:'left' }}>
              <div style={{ fontSize:28, fontWeight:800, color:C.txt, letterSpacing:'-.03em' }}>ARGEX OPS</div>
              <div style={{ fontSize:13, color:C.dim, fontFamily:C.M }}>Kleigebouw Burcht — argex-platform.be</div>
            </div>
          </div>
          <p style={{ fontSize:14, color:C.dim }}>Kies je rol om in te loggen</p>
        </div>

        {/* Role grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, marginBottom:24 }}>
          {ROLES.filter(r=>r.type==='desktop').map(r => (
            <button key={r.id} onClick={() => onLogin(r.id)} onMouseEnter={()=>setHover(r.id)} onMouseLeave={()=>setHover(null)}
              style={{ background:hover===r.id ? C.cardH : C.card, border:`1px solid ${hover===r.id ? r.color+'66' : C.bdr}`, borderRadius:10, padding:'18px 20px', cursor:'pointer', display:'flex', alignItems:'center', gap:14, transition:'all .2s', textAlign:'left', fontFamily:C.F }}>
              <div style={{ width:42, height:42, borderRadius:10, background:r.color+'18', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:C.txt }}>{r.label}</div>
                <div style={{ fontSize:12, color:C.dim, marginTop:2 }}>Desktop toegang</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
          {ROLES.filter(r=>r.type==='mobile').map(r => (
            <button key={r.id} onClick={() => onLogin(r.id)} onMouseEnter={()=>setHover(r.id)} onMouseLeave={()=>setHover(null)}
              style={{ background:hover===r.id ? C.cardH : C.card, border:`1px solid ${hover===r.id ? r.color+'66' : C.bdr}`, borderRadius:10, padding:'16px 14px', cursor:'pointer', display:'flex', alignItems:'center', gap:10, transition:'all .2s', textAlign:'left', fontFamily:C.F }}>
              <div style={{ width:36, height:36, borderRadius:8, background:r.color+'18', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>{r.icon}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:600, color:C.txt }}>{r.label}</div>
                <div style={{ fontSize:11, color:C.dim, marginTop:1 }}>📱 Mobiel</div>
              </div>
            </button>
          ))}
        </div>

        <p style={{ textAlign:'center', marginTop:32, fontSize:12, color:C.dim+'88', fontFamily:C.M }}>DEMO versie — login via Microsoft SSO in productie</p>
      </div>
    </div>
  );
}

// ─── DESKTOP APP ─────────────────────────────────────────────
function Desktop({ role, onLogout }) {
  const r = ROLES.find(x=>x.id===role);
  const navItems = NAV[role] || [];
  const [mod, setMod] = useState('dashboard');
  const active = navItems.includes(mod) ? mod : navItems[0];

  const MODS = { dashboard:ModDashboard, ploegverslagen:ModPloeg, actielijst:ModActie, veiligheid:ModVeil, dagresultaten:ModDag, taken:ModTaken, inspecties:ModInsp, startcontroles:ModStart, planning:ModPlan, opleidingen:ModOpl, toolbox:ModToolbox, onboarding:ModOnboard, externen:ModExt, documenten:ModDocs, noodplan:ModNoodplan };
  const Comp = MODS[active] || ModDashboard;

  return (
    <div style={{ display:'flex', height:'100vh', background:C.bg, fontFamily:C.F, overflow:'hidden' }}>
      <GS />
      {/* Sidebar */}
      <aside style={{ width:220, background:C.panel, borderRight:`1px solid ${C.bdr}`, display:'flex', flexDirection:'column', flexShrink:0, overflow:'hidden' }}>
        {/* Logo */}
        <div style={{ padding:'20px 16px 16px', borderBottom:`1px solid ${C.bdr}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ fontSize:22 }}>🏭</div>
            <div>
              <div style={{ fontSize:14, fontWeight:800, color:C.txt, letterSpacing:'-.02em' }}>ARGEX OPS</div>
              <div style={{ fontSize:10, color:C.dim, fontFamily:C.M }}>v6-final</div>
            </div>
          </div>
        </div>

        {/* User */}
        <div style={{ padding:'14px 16px', borderBottom:`1px solid ${C.bdr}` }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:8, background:r.color+'22', border:`1px solid ${r.color}44`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }}>{r.icon}</div>
            <div>
              <div style={{ fontSize:12, fontWeight:600, color:C.txt }}>{r.label.split(' ').slice(0,2).join(' ')}</div>
              <div style={{ fontSize:10, color:r.color, fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em' }}>Bert Verbraecken</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex:1, overflowY:'auto', padding:'8px 0' }}>
          {navItems.map(id => {
            const n = NL[id];
            const isAct = active===id;
            return (
              <button key={id} onClick={()=>setMod(id)} style={{ display:'flex', alignItems:'center', gap:10, width:'100%', padding:'9px 16px', border:'none', background:isAct ? C.accBg : 'transparent', borderLeft:`3px solid ${isAct ? C.acc : 'transparent'}`, cursor:'pointer', textAlign:'left', fontFamily:C.F, transition:'all .1s' }}>
                <span style={{ fontSize:14 }}>{n.icon}</span>
                <span style={{ fontSize:13, fontWeight: isAct?600:400, color: isAct?C.acc:C.dim }}>{n.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding:'12px 16px', borderTop:`1px solid ${C.bdr}` }}>
          <button onClick={onLogout} style={{ width:'100%', padding:'8px', border:`1px solid ${C.bdr}`, borderRadius:6, background:'transparent', color:C.dim, fontSize:12, fontFamily:C.F, cursor:'pointer', display:'flex', alignItems:'center', gap:8 }}>↩ Uitloggen</button>
        </div>
      </aside>

      {/* Content */}
      <main style={{ flex:1, overflowY:'auto', padding:32 }}>
        <Comp role={role} />
      </main>
    </div>
  );
}

// ─── MODULE: DASHBOARD ─────────────────────────────────────
function ModDashboard({ role }) {
  const cards = [
    { label:'Openstaande acties',    value:'4',  delta:'+1 deze week',     color:C.acc, bg:C.accBg },
    { label:'Veiligheidsmeldingen',  value:'2',  delta:'actief open',      color:C.red, bg:C.redBg },
    { label:'Verlopende keuringen',  value:'5',  delta:'binnen 60 dagen',  color:C.yel, bg:C.yelBg },
    { label:'Externen op site',      value:'2',  delta:'actief ingecheckt',color:C.blue,bg:C.bluBg },
  ];
  const alerts = [
    { txt:'🔴 Keuring LS thermo grafisch verlopen — 11/03/2026',   c:C.red },
    { txt:'🔴 Keuring Hijstoebehoren verlopen — 01/10/2025',        c:C.red },
    { txt:'🎓 EHBO Bouzambou Abid verlopen — 24/04/2024',           c:C.red },
    { txt:'⚙️ Haspelmessen H1 — NOK bij startcontrole 23/03/2026', c:C.yel },
    { txt:'🔔 Branddetectie keuring bijna verlopen — 28/03/2026',   c:C.yel },
  ];
  const recente = [
    { tijd:'07:48', txt:'Ploegverslag Ochtenddienst ingediend door Bouzambou Abid',  ico:'📋' },
    { tijd:'07:30', txt:'Startcontrole Oven T1 — OK — Charai Abdel-hak',             ico:'▶️' },
    { tijd:'06:45', txt:'Actie #1 "Smering ovens" gestart door Vermeulen Franky',    ico:'✅' },
    { tijd:'09:30', txt:'Inspecteur Vinçotte ingecheckt — Keuringsinstelling',        ico:'🏗️'},
  ];

  return (
    <div>
      <HDR title="Dashboard" sub={`Vandaag — 23 maart 2026  |  Argex Kleigebouw Burcht`} />

      {/* Stat cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16, marginBottom:24 }}>
        {cards.map((c,i) => (
          <div key={i} style={{ background:c.bg, border:`1px solid ${c.color}33`, borderRadius:10, padding:20 }}>
            <div style={{ fontSize:32, fontWeight:800, color:c.color, fontFamily:C.M, lineHeight:1 }}>{c.value}</div>
            <div style={{ fontSize:13, color:C.txt, marginTop:6, fontWeight:600 }}>{c.label}</div>
            <div style={{ fontSize:11, color:c.color+'aa', marginTop:2 }}>{c.delta}</div>
          </div>
        ))}
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:20 }}>
        {/* Alerts */}
        <Card>
          <h3 style={{ fontSize:14, fontWeight:700, color:C.txt, marginBottom:14 }}>🔔 Openstaande meldingen</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
            {alerts.map((a,i) => (
              <div key={i} style={{ padding:'10px 14px', borderRadius:7, background:C.panel, border:`1px solid ${a.c}22`, fontSize:13, color:a.c }}>
                {a.txt}
              </div>
            ))}
          </div>
        </Card>

        {/* Recent activity */}
        <Card>
          <h3 style={{ fontSize:14, fontWeight:700, color:C.txt, marginBottom:14 }}>🕐 Recente activiteit</h3>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {recente.map((r,i) => (
              <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                <span style={{ fontSize:16 }}>{r.ico}</span>
                <div>
                  <div style={{ fontSize:12, color:C.dim, fontFamily:C.M }}>{r.tijd}</div>
                  <div style={{ fontSize:13, color:C.txt }}>{r.txt}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── MODULE: PLOEGVERSLAGEN ──────────────────────────────────
function ModPloeg() {
  const [view, setView] = useState('list');
  const [sel, setSel] = useState(null);

  if (view === 'detail' && sel) {
    const v = D.ploegverslagen.find(x=>x.id===sel);
    return (
      <div>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24 }}>
          <Btn onClick={()=>setView('list')} ghost>← Terug</Btn>
          <h2 style={{ fontSize:20, fontWeight:700, color:C.txt }}>Ploegverslag — {v.ploeg} {v.datum}</h2>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1.5fr 1fr', gap:20 }}>
          <Card>
            <div style={{ fontSize:14, fontWeight:700, color:C.txt, marginBottom:12 }}>Verslag</div>
            <p style={{ fontSize:14, color:C.dim, lineHeight:1.7 }}>{v.tekst}</p>
          </Card>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <Card style={{ padding:16 }}>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {[['Ploegbaas',v.baas],['Afdeling',v.afd],['Datum',v.datum],['Shift',v.ploeg]].map(([k,val])=>(
                  <div key={k} style={{ display:'flex', justifyContent:'space-between', fontSize:13 }}>
                    <span style={{ color:C.dim }}>{k}</span><span style={{ color:C.txt, fontWeight:500 }}>{val}</span>
                  </div>
                ))}
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:13 }}>
                  <span style={{ color:C.dim }}>Status</span>{statBdg(v.status)}
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:13 }}>
                  <span style={{ color:C.dim }}>Tags</span>
                  <div style={{ display:'flex', gap:4 }}>{v.tags.map(t=>tagChip(t))}</div>
                </div>
              </div>
            </Card>
            {v.tags.includes('onderhoud') && (
              <div style={{ background:C.purBg, border:`1px solid ${C.pur}33`, borderRadius:8, padding:14, fontSize:13, color:C.pur }}>
                ⚙️ Auto-doorstroom actief → Actielijst Onderhoud + mail verstuurd
              </div>
            )}
            {(v.tags.includes('veiligheid')||v.tags.includes('EHBO')) && (
              <div style={{ background:C.redBg, border:`1px solid ${C.red}33`, borderRadius:8, padding:14, fontSize:13, color:C.red }}>
                ⚠️ Auto-doorstroom actief → Veiligheidsmelding aangemaakt
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <HDR title="Ploegverslagen" sub="Alle shifts — automatische doorstroom naar actielijst & preventie" action={<Btn primary>+ Nieuw verslag</Btn>} />
      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {D.ploegverslagen.map(v => (
          <div key={v.id} onClick={()=>{setSel(v.id);setView('detail');}} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:10, padding:18, cursor:'pointer', transition:'all .15s', display:'flex', alignItems:'flex-start', gap:16 }}
            onMouseEnter={e=>{ e.currentTarget.style.background=C.cardH; e.currentTarget.style.borderColor=C.acc+'44'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background=C.card; e.currentTarget.style.borderColor=C.bdr; }}>
            <div style={{ width:46, height:46, borderRadius:10, background:C.panel, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <span style={{ fontSize:11, color:C.dim, fontFamily:C.M }}>{v.datum.split('/').slice(0,2).join('/')}</span>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                <span style={{ fontSize:14, fontWeight:600, color:C.txt }}>{v.ploeg} — {v.afd}</span>
                {statBdg(v.status)}
              </div>
              <div style={{ fontSize:12, color:C.dim, marginBottom:6 }}>Ploegbaas: {v.baas}</div>
              <div style={{ fontSize:13, color:C.dim, marginBottom:8 }}>{v.tekst.slice(0,100)}…</div>
              <div style={{ display:'flex', gap:4 }}>{v.tags.map(t=>tagChip(t))}</div>
            </div>
            <span style={{ color:C.dim, fontSize:18 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: ACTIELIJST ──────────────────────────────────────
function ModActie() {
  const [filter, setFilter] = useState('Alle');
  const filters = ['Alle','Nieuw','In behandeling','Afgerond'];
  const filtered = filter === 'Alle' ? D.actielijst : D.actielijst.filter(a=>a.status===filter);

  return (
    <div>
      <HDR title="Actielijst Onderhoud" sub="Opvolging van alle onderhoudstaken en gevonden problemen" action={<Btn primary>+ Nieuwe actie</Btn>} />
      <div style={{ display:'flex', gap:8, marginBottom:20 }}>
        {filters.map(f => <Btn key={f} sm onClick={()=>setFilter(f)} primary={filter===f}>{f}</Btn>)}
      </div>
      <Tbl
        cols={['#','Omschrijving','Machine','Prioriteit','Toegewezen','Deadline','Status','Bron']}
        rows={filtered.map(a => [
          <span style={{ color:C.dim, fontFamily:C.M, fontSize:12 }}>#{a.id}</span>,
          <span style={{ color:C.txt, fontWeight:500 }}>{a.omschr}</span>,
          <span style={{ color:C.dim }}>{a.machine}</span>,
          prioBdg(a.prio),
          <span style={{ color:C.txt }}>{a.aan}</span>,
          <span style={{ color:C.dim, fontFamily:C.M, fontSize:12 }}>{a.dl}</span>,
          statBdg(a.status),
          <span style={{ color:C.dim, fontSize:12 }}>{a.bron}</span>,
        ])}
      />
    </div>
  );
}

// ─── NOODPLAN DATA ───────────────────────────────────────────
const EHBO = [
  { naam:'Charai Abdel-hak',    afd:'Productie',         gsm:'' },
  { naam:'Bouzambou Abid',      afd:'Productie',         gsm:'+32 468 31 35 55' },
  { naam:'Verbraecken Bert',    afd:'Hoofdbureau',       gsm:'+32 491 86 66 77' },
  { naam:'Audin Dominique',     afd:'Productie',         gsm:'' },
  { naam:'Vernimmen Dries',     afd:'Hoofdbureau',       gsm:'' },
  { naam:'Vermeulen Franky',    afd:'Atelier/Onderhoud', gsm:'' },
  { naam:'Rotthier Gert',       afd:'Hoofdbureau',       gsm:'' },
  { naam:'De Keersmaeker Guido',afd:'Zeefgebouw',        gsm:'' },
  { naam:'Hooftman Irmgart',    afd:'Hoofdbureau',       gsm:'' },
  { naam:'De Keersmaeker Jean-Pierre',afd:'Productie',   gsm:'' },
  { naam:'De Grave Jurgen',     afd:'Atelier/Onderhoud', gsm:'' },
  { naam:'Vercauteren Kenny',   afd:'Productie',         gsm:'' },
  { naam:'Tondeleir Kovan',     afd:'Productie',         gsm:'' },
  { naam:'Smet Lucien',         afd:'Zeefgebouw',        gsm:'' },
  { naam:'De Wilde Mario',      afd:'Zeefgebouw',        gsm:'' },
  { naam:'Vervynckt Nele',      afd:'Labo',              gsm:'+32 498 93 78 59' },
  { naam:'Brodelet Nickolay',   afd:'Zeefgebouw',        gsm:'' },
  { naam:'Paternoster Stef',    afd:'Opzak/Oud magazijn',gsm:'' },
];

const EVACUATIE = [
  { zone:'Loods 1',       hoofd:'Werner Bolsens',   gsmH:'+32 474 69 38 87', reserve:'—',                   gsmR:'' },
  { zone:'Productie',     hoofd:'Bouzambou Abid',   gsmH:'+32 468 31 35 55', reserve:'Ploegbaas (na ktu)',   gsmR:'+32 473 77 99 86' },
  { zone:'Zeefgebouw',    hoofd:'Pauwel Vergauwen', gsmH:'+32 473 63 30 06', reserve:'Guido De Keersmaecker',gsmR:'+32 473 63 30 06' },
  { zone:'Labo',          hoofd:'Nele Vervynckt',   gsmH:'+32 498 93 78 59', reserve:'?',                   gsmR:'' },
  { zone:'Groeve',        hoofd:'Mario De Jonghe',  gsmH:'+32 492 76 18 88', reserve:'Filip Van Landeghem',  gsmR:'' },
  { zone:'Oude Werkhuis', hoofd:'Tom Marcelis',     gsmH:'+32 498 90 19 84', reserve:'Stef Paternoster',     gsmR:'' },
];

const CMT = [
  { functie:'Managing Director H2O Group',  naam:'Kurt Vernimmen',  gsm:'+32 475 68 98 51', vervanger:'—',               gsmV:'' },
  { functie:'Plant Manager',                naam:'Johny Bultheel',  gsm:'+32 475 69 01 43', vervanger:'—',               gsmV:'' },
  { functie:'Operations Manager',           naam:'Abid Bouzambou',  gsm:'+32 361 43 702',   vervanger:'—',               gsmV:'' },
  { functie:'Manager Preventie/Kwaliteit',  naam:'Cindy De Koster', gsm:'+32 478 88 12 69', vervanger:'Bert Verbraecken',gsmV:'+32 491 86 66 77' },
  { functie:'Directeur Strategie',          naam:'Georgy Eggermont',gsm:'+32 475 79 39 56', vervanger:'—',               gsmV:'' },
];

const NOODNUMMERS_INT = [
  { label:'Intern noodnummer',            nr:'03/250.15.15',   note:'Receptie — altijd bereikbaar' },
  { label:'Meldkamer productie',          nr:'0497/51.50.95',  note:'Voor productiegebieden' },
  { label:'Ploegbaas (buiten ktu)',       nr:'0473/77.99.86',  note:'Buiten kantooruren' },
  { label:'Johny Bultheel (Plant Mgr)',   nr:'+32 475 690 143',note:'Teams: +32 32501504' },
  { label:'Cindy De Koster (Preventie)',  nr:'+32 478 881 269',note:'Teams: +32 36143817' },
  { label:'Bert Verbraecken (Preventie)', nr:'+32 491 866 677',note:'Teams: +32 36143704' },
  { label:'Werner Bolsens (Onderhoud)',   nr:'+32 474 693 887',note:'Maintenance Manager' },
  { label:'Steven Van Kersschaver',       nr:'+32 361 437 31', note:'Elektrisch onderhoud' },
];

const NOODNUMMERS_EXT = [
  { cat:'Algemeen',           label:'Hulpdiensten (brandweer/ambulance)',nr:'112 / 100' },
  { cat:'Algemeen',           label:'Politie',                           nr:'101' },
  { cat:'Algemeen',           label:'Anti-gifcentrum',                   nr:'070/245.245' },
  { cat:'Algemeen',           label:'Brandwondencentrum',                nr:'09/332.34.90' },
  { cat:'Brandweer',          label:'Brandweer Zone Waasland',           nr:'03 777 71 72' },
  { cat:'Ziekenhuis',         label:'GZA Sint-Augustinus',               nr:'03 443 30 11' },
  { cat:'Ziekenhuis',         label:'GZA Sint-Vincentius',               nr:'03 285 20 00' },
  { cat:'Ziekenhuis',         label:'AZ Nikolaas',                       nr:'03 760 60 60' },
  { cat:'Preventie',          label:'IDEWE (ext. preventiedienst)',       nr:'03 218 83 83' },
  { cat:'Milieu',             label:'Milieu-inspectie Antwerpen',         nr:'03/224.64.25' },
  { cat:'Nutsbedrijven',      label:'Eneco België (elektriciteit)',       nr:'078 156 262' },
  { cat:'Nutsbedrijven',      label:'Essent Belgium (gas)',               nr:'078 15 79 79' },
];

// ─── MODULE: VEILIGHEID ──────────────────────────────────────
function ModVeil() {
  const [tab, setTab] = useState('meldingen');
  return (
    <div>
      <HDR title="Veiligheid & Preventie" sub="Meldingen, EHBO, bijna-incidenten en opvolging" action={<><Btn ghost sm>📄 Word-rapport</Btn><Btn primary>+ Nieuwe melding</Btn></>} />
      <Tabs items={[{id:'meldingen',label:'Meldingen'},{id:'keuringen',label:'Keuringen'},{id:'ehbo',label:'EHBO & Evacuatie'},{id:'noodplan',label:'CMT'},{id:'nummers',label:'Telefoonnummers'}]} active={tab} onChange={setTab} />

      {tab === 'meldingen' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {D.veiligheid.map(v => (
            <Card key={v.id} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8, flexWrap:'wrap' }}>
                  {typeBdg(v.type)}{ernstBdg(v.ernst)}{statBdg(v.status)}
                  <span style={{ fontSize:12, color:C.dim, marginLeft:'auto', fontFamily:C.M }}>{v.datum}</span>
                </div>
                <div style={{ fontSize:13, fontWeight:600, color:C.txt, marginBottom:4 }}>{v.loc}</div>
                <p style={{ fontSize:13, color:C.dim, lineHeight:1.6 }}>{v.descr}</p>
                <div style={{ marginTop:8, fontSize:12, color:C.dim }}>Gemeld door: <span style={{ color:C.txt }}>{v.melder}</span></div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'keuringen' && (
        <Tbl
          cols={['Arbeidsmiddel','Type keuring','Keurder','Vervaldatum','Status']}
          rows={D.keuringen.map(k=>[
            <span style={{color:C.txt,fontWeight:500}}>{k.middel}</span>,
            k.type,
            <span style={{color:C.dim}}>{k.keurder}</span>,
            <span style={{color:C.dim,fontFamily:C.M,fontSize:12}}>{k.verval}</span>,
            statBdg(k.status),
          ])}
        />
      )}

      {tab === 'ehbo' && (
        <div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,marginBottom:24}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:C.acc,marginBottom:12,textTransform:'uppercase',letterSpacing:'.06em'}}>EHBO-Hulpverleners — {EHBO.length} personen</div>
              <div style={{display:'flex',flexDirection:'column',gap:6}}>
                {EHBO.map((e,i)=>(
                  <div key={i} style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div>
                      <div style={{fontSize:13,fontWeight:600,color:C.txt}}>{e.naam}</div>
                      <div style={{fontSize:11,color:C.dim}}>{e.afd}</div>
                    </div>
                    {e.gsm ? <span style={{fontSize:11,fontFamily:C.M,color:C.grn}}>{e.gsm}</span> : <span style={{fontSize:11,color:C.mut}}>—</span>}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:C.blue,marginBottom:12,textTransform:'uppercase',letterSpacing:'.06em'}}>Evacuatieverantwoordelijken — Argex</div>
              <div style={{display:'flex',flexDirection:'column',gap:8}}>
                {EVACUATIE.map((e,i)=>(
                  <Card key={i}>
                    <div style={{fontSize:12,fontWeight:700,color:C.yel,marginBottom:6}}>{e.zone}</div>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:3}}>
                      <span style={{fontSize:12,color:C.txt}}>{e.hoofd}</span>
                      <span style={{fontSize:11,fontFamily:C.M,color:C.grn}}>{e.gsmH}</span>
                    </div>
                    {e.reserve !== '—' && (
                      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                        <span style={{fontSize:11,color:C.dim}}>Reserve: {e.reserve}</span>
                        <span style={{fontSize:11,fontFamily:C.M,color:C.dim}}>{e.gsmR}</span>
                      </div>
                    )}
                  </Card>
                ))}
                <Card style={{background:C.redBg,border:`1px solid ${C.red}44`}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.red,marginBottom:4}}>🚒 Opwachten brandweer</div>
                  <div style={{fontSize:13,color:C.txt,fontWeight:600}}>Nicolas Snoeck</div>
                  <div style={{fontSize:11,fontFamily:C.M,color:C.grn}}>+32 486 02 02 33</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'noodplan' && (
        <div>
          <Card style={{background:C.redBg,border:`1px solid ${C.red}44`,marginBottom:20}}>
            <div style={{fontSize:13,fontWeight:700,color:C.red,marginBottom:4}}>🚨 Crisis Management Team — Argex</div>
            <p style={{fontSize:12,color:C.dim,lineHeight:1.5}}>Samenstelling kan variëren afhankelijk van locatie incident, getroffen bedrijfsonderdeel en beschikbaarheid. Crisislokaal: Riverside.</p>
          </Card>
          <Tbl
            cols={['Functie','Naam','GSM','Vervanger','GSM Vervanger']}
            rows={CMT.map(c=>[
              <span style={{color:C.dim,fontSize:12}}>{c.functie}</span>,
              <span style={{color:C.txt,fontWeight:600}}>{c.naam}</span>,
              <span style={{color:C.grn,fontFamily:C.M,fontSize:12}}>{c.gsm}</span>,
              <span style={{color:c.vervanger!=='—'?C.txt:C.mut}}>{c.vervanger}</span>,
              <span style={{color:C.dim,fontFamily:C.M,fontSize:12}}>{c.gsmV}</span>,
            ])}
          />
          <div style={{marginTop:20}}>
            <div style={{fontSize:13,fontWeight:700,color:C.acc,marginBottom:12}}>📋 CMT Checklists (F-NP-007)</div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
              {[
                {rol:'Voorzitter (MD)',taken:['Leiding over CMT','Evacuatie buurtbedrijven','Communicatie overheidsdiensten','Persverklaring opstellen']},
                {rol:'Plant Manager',taken:['Coördinatie interventieleider','Beslissingen doorgeven','Situatie opvolgen whiteboard']},
                {rol:'HR Manager',taken:['Medewerkersgegevens beschikbaar','Opvolging verzamelplaats','Familie slachtoffers verwittigen','Ziekenhuisinformatie bijhouden']},
              ].map((b,i)=>(
                <Card key={i}>
                  <div style={{fontSize:12,fontWeight:700,color:C.acc,marginBottom:8}}>{b.rol}</div>
                  {b.taken.map((t,j)=>(
                    <div key={j} style={{display:'flex',gap:8,marginBottom:5}}>
                      <span style={{color:C.mut,fontSize:14}}>☐</span>
                      <span style={{fontSize:12,color:C.dim,lineHeight:1.5}}>{t}</span>
                    </div>
                  ))}
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'nummers' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.acc,marginBottom:12,textTransform:'uppercase',letterSpacing:'.06em'}}>Interne nummers Argex</div>
            {NOODNUMMERS_INT.map((n,i)=>(
              <div key={i} style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,padding:'10px 14px',marginBottom:6,display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.txt}}>{n.label}</div>
                  <div style={{fontSize:11,color:C.dim,marginTop:2}}>{n.note}</div>
                </div>
                <span style={{fontSize:13,fontFamily:C.M,color:C.acc,whiteSpace:'nowrap',fontWeight:600}}>{n.nr}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{fontSize:13,fontWeight:700,color:C.red,marginBottom:12,textTransform:'uppercase',letterSpacing:'.06em'}}>Externe nummers</div>
            {NOODNUMMERS_EXT.map((n,i)=>(
              <div key={i} style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,padding:'10px 14px',marginBottom:6,display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
                <div>
                  <span style={{fontSize:10,color:C.dim,background:C.mut,padding:'2px 6px',borderRadius:4,marginRight:6}}>{n.cat}</span>
                  <div style={{fontSize:12,fontWeight:600,color:C.txt,marginTop:4}}>{n.label}</div>
                </div>
                <span style={{fontSize:13,fontFamily:C.M,color:n.cat==='Algemeen'?C.red:C.blue,whiteSpace:'nowrap',fontWeight:600}}>{n.nr}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MODULE: DAGRESULTATEN ───────────────────────────────────
function ModDag() {
  const dagen = [
    { datum:'23/03', pct:85, chef:'Bouzambou Abid',    noot:'Normaal productie + bijtrekken pos 3 (10%) wegens uitzeving TBF. Smering ovens manueel. Stofpreventie actief.' },
    { datum:'22/03', pct:87, chef:'Felix Johnny',       noot:'Steenwol verder verwerkt tot alles op. Maandagochtend ombouwen naar DANO + TBF zeven. Maximaal 8/16R.' },
    { datum:'21/03', pct:89, chef:'Boeckling David',    noot:'Persluchtprobleem opgelost (reden: Luscher). Pomp bekken in stop — vervuild water. Bicar verder verwerkt.' },
    { datum:'20/03', pct:84, chef:'Bouzambou Abid',     noot:'Proef steenwol — mengeling 1 steenwol / 2 stof / 1 korrels aan 7 hertz. Staalname voor labo uitgevoerd.' },
    { datum:'19/03', pct:91, chef:'Felix Johnny',       noot:'Steenwol verwerkt. Boot laden kade morgenochtend 6u (UK). Biowater opgewerkt — terug naar vorige mengeling.' },
    { datum:'18/03', pct:88, chef:'Boeckling David',    noot:'Proef steenwol + normaal productie. Levering steenwol opzij gelegd. Smering ovens manueel bijgehouden.' },
  ];
  return (
    <div>
      <HDR title="Dagresultaten" sub="Productie-overzicht per dag — ingevoerd door productiechef" action={<Btn primary>+ Dagresultaat invoeren</Btn>} />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:16 }}>
        {dagen.map((d,i) => (
          <Card key={i}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
              <div>
                <div style={{ fontSize:13, color:C.dim, fontFamily:C.M }}>{d.datum}</div>
                <div style={{ fontSize:12, color:C.dim, marginTop:2 }}>{d.chef}</div>
              </div>
              <div style={{ fontSize:38, fontWeight:800, color: d.pct>=90?C.grn:d.pct>=80?C.yel:C.red, fontFamily:C.M, lineHeight:1 }}>{d.pct}%</div>
            </div>
            <div style={{ height:6, background:C.mut, borderRadius:3, marginBottom:12 }}>
              <div style={{ width:`${d.pct}%`, height:'100%', background: d.pct>=90?C.grn:d.pct>=80?C.yel:C.red, borderRadius:3, transition:'width .4s' }} />
            </div>
            <p style={{ fontSize:13, color:C.dim, lineHeight:1.5 }}>{d.noot}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: TAKEN ───────────────────────────────────────────
function ModTaken() {
  const [tab, setTab] = useState('alle');
  const filtered = tab === 'alle' ? D.taken : D.taken.filter(t=>t.status===tab);
  return (
    <div>
      <HDR title="Taken" sub="Week 13 — 23 t/m 29 maart 2026" action={<><Btn ghost sm>📤 Export</Btn><Btn primary>+ Nieuwe taak</Btn></>} />
      <Tabs items={[{id:'alle',label:'Alle taken'},{id:'Openstaand',label:'Openstaand'},{id:'In uitvoering',label:'In uitvoering'},{id:'Afgerond',label:'Afgerond'}]} active={tab} onChange={setTab} />
      <Tbl
        cols={['Taak','Afdeling','Prioriteit','Toegewezen aan','Foto','Status']}
        rows={filtered.map(t=>[
          <span style={{color:C.txt,fontWeight:500}}>{t.titel}</span>,
          <span style={{color:C.dim}}>{t.afd}</span>,
          prioBdg(t.prio),
          <span style={{color:C.txt}}>{t.aan}</span>,
          t.foto ? <span style={{color:C.grn,fontSize:16}}>📷</span> : <span style={{color:C.mut}}>—</span>,
          statBdg(t.status),
        ])}
      />
    </div>
  );
}

// ─── MODULE: INSPECTIES ──────────────────────────────────────
function ModInsp() {
  return (
    <div>
      <HDR title="Werkplaatsinspecties" sub="Checklists, scores en NOK-punten per inspectie" action={<Btn primary>+ Nieuwe inspectie</Btn>} />
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {D.inspecties.map((ins,i) => (
          <Card key={i} style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ width:70, height:70, borderRadius:12, background: ins.score>=90?C.grnBg:ins.score>=75?C.yelBg:C.redBg, border:`2px solid ${ins.score>=90?C.grn:ins.score>=75?C.yel:C.red}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <div style={{ fontSize:22, fontWeight:800, color:ins.score>=90?C.grn:ins.score>=75?C.yel:C.red, fontFamily:C.M }}>{ins.score}</div>
              <div style={{ fontSize:9, color:C.dim }}>/ 100</div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                <span style={{ fontSize:15, fontWeight:700, color:C.txt }}>{ins.naam}</span>
                {statBdg(ins.status)}
              </div>
              <div style={{ fontSize:12, color:C.dim }}>{ins.datum} — {ins.door}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:22, fontWeight:700, color:C.red }}>{ins.nok}</div>
              <div style={{ fontSize:11, color:C.dim }}>NOK punten</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: STARTCONTROLES ──────────────────────────────────
function ModStart() {
  return (
    <div>
      <HDR title="Startcontroles" sub="Per machine, per shift — historiek en status" action={<Btn primary>+ Nieuwe controle</Btn>} />
      <Tbl
        cols={['Machine','Datum','Shift','Operator','Status']}
        rows={D.startcontroles.map(s=>[
          <span style={{color:C.txt,fontWeight:500}}>{s.machine}</span>,
          <span style={{color:C.dim,fontFamily:C.M,fontSize:12}}>{s.datum}</span>,
          <span style={{color:C.dim}}>{s.shift}</span>,
          <span style={{color:C.txt}}>{s.op}</span>,
          statBdg(s.status),
        ])}
      />
    </div>
  );
}

// ─── MODULE: PLANNING ────────────────────────────────────────
function ModPlan() {
  const dagen = ['Ma 23','Di 24','Wo 25','Do 26','Vr 27','Za 28','Zo 29'];
  const shiftClr = { '06-14':C.accBg, '14-22':C.bluBg, '22-06':C.purBg, 'Vrij':C.mut+'44', 'Verlof':C.grnBg, 'Ziek':C.redBg };
  const shiftTxt = { '06-14':C.acc, '14-22':C.blue, '22-06':C.pur, 'Vrij':C.dim, 'Verlof':C.grn, 'Ziek':C.red };

  return (
    <div>
      <HDR title="Planning & Aanwezigheid" sub="Week 13 — 23 t/m 29 maart 2026" action={<><Btn ghost sm>Vorige week</Btn><Btn ghost sm>Volgende week</Btn><Btn primary>+ Shift toevoegen</Btn></>} />
      <div style={{ overflowX:'auto', borderRadius:8, border:`1px solid ${C.bdr}` }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:C.F }}>
          <thead>
            <tr style={{ background:C.panel }}>
              <th style={{ padding:'12px 16px', textAlign:'left', fontSize:12, color:C.dim, fontWeight:700, width:150, borderBottom:`1px solid ${C.bdr}` }}>Werknemer</th>
              {dagen.map(d => <th key={d} style={{ padding:'12px 10px', textAlign:'center', fontSize:11, color:C.dim, fontWeight:700, letterSpacing:'.05em', borderBottom:`1px solid ${C.bdr}` }}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {D.planning.map((p,pi) => (
              <tr key={pi} style={{ borderBottom:`1px solid ${C.bdr}33` }}>
                <td style={{ padding:'10px 16px', fontSize:13, color:C.txt, fontWeight:500 }}>{p.naam}</td>
                {p.shifts.map((s,si) => (
                  <td key={si} style={{ padding:'8px', textAlign:'center' }}>
                    <div style={{ background:shiftClr[s]||C.mut+'44', color:shiftTxt[s]||C.dim, fontSize:11, fontWeight:700, padding:'4px 6px', borderRadius:5, fontFamily:C.M }}>{s}</div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MODULE: OPLEIDINGEN ─────────────────────────────────────
function ModOpl() {
  const [tab, setTab] = useState('opleidingen');
  return (
    <div>
      <HDR title="Opleidingen & Keuringen" sub="Vervaldatums, matrix en automatische herinneringen" action={<Btn primary>+ Opleiding toevoegen</Btn>} />
      <Tabs items={[{id:'opleidingen',label:'Opleidingen werknemers'},{id:'matrix',label:'Overzichtsmatrix'}]} active={tab} onChange={setTab} />

      {tab === 'opleidingen' && (
        <Tbl
          cols={['Werknemer','Opleiding','Categorie','Vervaldatum','Verplicht','Status']}
          rows={D.opleidingen.map(o=>[
            <span style={{color:C.txt,fontWeight:500}}>{o.naam}</span>,
            <span style={{color:C.txt}}>{o.opl}</span>,
            <Bdg c={C.pur} bg={C.purBg}>{o.cat}</Bdg>,
            <span style={{color:C.dim,fontFamily:C.M,fontSize:12}}>{o.verval}</span>,
            o.verp ? <span style={{color:C.grn}}>✓ Ja</span> : <span style={{color:C.dim}}>Nee</span>,
            statBdg(o.status),
          ])}
        />
      )}

      {tab === 'matrix' && (
        <div style={{ overflowX:'auto', borderRadius:8, border:`1px solid ${C.bdr}` }}>
          <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:C.F }}>
            <thead>
              <tr style={{ background:C.panel }}>
                <th style={{ padding:'10px 16px', textAlign:'left', fontSize:11, color:C.dim, fontWeight:700, borderBottom:`1px solid ${C.bdr}` }}>Werknemer</th>
                {['VCA','Heftruck','EHBO','Elektriciteit','Werken op hoogte'].map(h=><th key={h} style={{ padding:'10px 12px', textAlign:'center', fontSize:11, color:C.dim, fontWeight:700, borderBottom:`1px solid ${C.bdr}`, letterSpacing:'.04em' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {[['Marc Pieters','✓','✓','✓','—','✓'],['Kevin De Smedt','✓','—','—','—','—'],['Tom Willems','✓','✓','—','—','✓'],['Ahmed Bouazza','✓','—','✗','—','—'],['Luc Janssen','✓','✓','✓','✓','✓'],['Sven Claes','✓','—','—','—','—']].map((r,ri)=>(
                <tr key={ri} style={{ borderBottom:`1px solid ${C.bdr}33` }}>
                  <td style={{ padding:'10px 16px', fontSize:13, color:C.txt, fontWeight:500 }}>{r[0]}</td>
                  {r.slice(1).map((v,vi)=>(
                    <td key={vi} style={{ padding:'10px 12px', textAlign:'center', fontSize:16, color:v==='✓'?C.grn:v==='✗'?C.red:C.mut }}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ─── MODULE: TOOLBOX ─────────────────────────────────────────
function ModToolbox() {
  const [tab, setTab] = useState('toolbox');
  const elearnings = [
    { titel:'Veilig werken met chemische producten', cat:'Veiligheid',  verplicht:true,  duur:'25 min' },
    { titel:'PBM — Juiste keuze en gebruik',         cat:'Veiligheid',  verplicht:true,  duur:'15 min' },
    { titel:'Heftruck veiligheid',                   cat:'Technisch',   verplicht:false, duur:'30 min' },
    { titel:'Ergonomie en tilhoudingen',             cat:'Gezondheid',  verplicht:false, duur:'20 min' },
  ];
  return (
    <div>
      <HDR title="Toolbox & E-learning" sub="Maandelijkse toolboxen en e-learning bibliotheek" action={<Btn primary>+ Toolbox plannen</Btn>} />
      <Tabs items={[{id:'toolbox',label:'Toolboxen'},{id:'elearning',label:'E-learnings'}]} active={tab} onChange={setTab} />

      {tab === 'toolbox' && (
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          {D.toolboxen.map((t,i) => (
            <Card key={i} style={{ display:'flex', alignItems:'center', gap:20 }}>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
                  <span style={{ fontSize:15, fontWeight:700, color:C.txt }}>🧰 {t.titel}</span>
                  {statBdg(t.status)}
                </div>
                <div style={{ fontSize:12, color:C.dim }}>{t.datum} — {t.door}</div>
                {t.deelnemers && <div style={{ fontSize:12, color:C.grn, marginTop:4 }}>✓ {t.deelnemers} deelnemers</div>}
              </div>
              <Btn ghost sm>Details</Btn>
            </Card>
          ))}
        </div>
      )}

      {tab === 'elearning' && (
        <Tbl
          cols={['E-learning','Categorie','Verplicht','Duur']}
          rows={elearnings.map(e=>[
            <span style={{color:C.txt,fontWeight:500}}>🎓 {e.titel}</span>,
            <Bdg c={C.pur} bg={C.purBg}>{e.cat}</Bdg>,
            e.verplicht ? <span style={{color:C.grn}}>✓ Ja</span> : <span style={{color:C.dim}}>Nee</span>,
            <span style={{color:C.dim,fontFamily:C.M,fontSize:12}}>{e.duur}</span>,
          ])}
        />
      )}
    </div>
  );
}

// ─── MODULE: ONBOARDING ──────────────────────────────────────
function ModOnboard() {
  return (
    <div>
      <HDR title="Onboarding Nieuwe Werknemers" sub="Stap-voor-stap voortgang en digitale goedkeuring" action={<Btn primary>+ Nieuwe onboarding</Btn>} />
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {D.onboarding.map((o,i) => (
          <Card key={i}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
              <div>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <span style={{ fontSize:15, fontWeight:700, color:C.txt }}>{o.naam}</span>
                  {statBdg(o.status)}
                </div>
                <div style={{ fontSize:12, color:C.dim, marginTop:2 }}>{o.functie} — gestart {o.start} — begeleider: {o.begeleider}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontSize:24, fontWeight:800, color: o.voortgang===100?C.grn:C.acc, fontFamily:C.M }}>{o.voortgang}%</div>
              </div>
            </div>
            <div style={{ height:8, background:C.mut, borderRadius:4 }}>
              <div style={{ width:`${o.voortgang}%`, height:'100%', background: o.voortgang===100?C.grn:C.acc, borderRadius:4, transition:'width .5s' }} />
            </div>
            {o.status === 'Wacht goedkeuring' && (
              <div style={{ marginTop:14, display:'flex', gap:8 }}>
                <Btn primary sm>✓ Goedkeuren</Btn>
                <Btn ghost sm>Details bekijken</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: EXTERNEN ────────────────────────────────────────
function ModExt() {
  return (
    <div>
      <HDR title="Externen & Onderaannemers" sub="Wie is er vandaag op site — VCA-status en inchecken" action={<><Btn ghost sm>📋 Historiek</Btn><Btn primary>+ Externe inchecken</Btn></>} />
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {D.externen.map((e,i) => (
          <Card key={i} style={{ display:'flex', alignItems:'center', gap:20 }}>
            <div style={{ width:46, height:46, background:e.status==='Op site'?C.accBg:C.mut+'44', border:`2px solid ${e.status==='Op site'?C.acc:C.bdr}`, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, flexShrink:0 }}>{e.status==='Op site'?'🟢':'⚪'}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                <span style={{ fontSize:15, fontWeight:700, color:C.txt }}>{e.naam}</span>
                <span style={{ fontSize:12, color:C.dim }}>{e.bedrijf}</span>
                {statBdg(e.status)}
              </div>
              <div style={{ display:'flex', gap:16, fontSize:12, color:C.dim }}>
                <span>Type: {e.type}</span>
                <span>In: <span style={{fontFamily:C.M,color:C.txt}}>{e.in}</span></span>
                {e.out && <span>Uit: <span style={{fontFamily:C.M,color:C.txt}}>{e.out}</span></span>}
                <span>Contact: {e.contact}</span>
              </div>
            </div>
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <Bdg c={e.vca?C.grn:C.red} bg={e.vca?C.grnBg:C.redBg}>VCA {e.vca?'✓':'✗'}</Bdg>
              {e.status==='Op site' && <Btn sm danger>Uitchecken</Btn>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── MODULE: DOCUMENTEN ──────────────────────────────────────
function ModDocs() {
  const [search, setSearch] = useState('');
  const cats = [...new Set(D.documenten.map(d=>d.cat))];
  const filtered = D.documenten.filter(d => d.naam.toLowerCase().includes(search.toLowerCase()) || d.cat.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <HDR title="Documenten & Procedures" sub="Noodplan, handleidingen, MSDS en risicoanalyses" />
      <input
        value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="🔍  Zoek document..."
        style={{ width:'100%', padding:'10px 16px', background:C.card, border:`1px solid ${C.bdr}`, borderRadius:8, color:C.txt, fontSize:14, fontFamily:C.F, marginBottom:20, outline:'none' }}
      />
      {(search ? [null] : cats).map((cat,ci) => {
        const docs = cat ? D.documenten.filter(d=>d.cat===cat) : filtered;
        if (!docs.length) return null;
        return (
          <div key={ci} style={{ marginBottom:20 }}>
            {cat && <div style={{ fontSize:12, fontWeight:700, color:C.dim, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:10 }}>📁 {cat}</div>}
            <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
              {docs.map((d,di) => (
                <div key={di} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:8, padding:'12px 16px', display:'flex', alignItems:'center', gap:14, cursor:'pointer', transition:'background .1s' }}
                  onMouseEnter={e=>e.currentTarget.style.background=C.cardH} onMouseLeave={e=>e.currentTarget.style.background=C.card}>
                  <span style={{ fontSize:18 }}>📄</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, color:C.txt, fontWeight:500 }}>{d.naam}</div>
                    <div style={{ fontSize:11, color:C.dim, marginTop:2 }}>{d.datum}</div>
                  </div>
                  <Bdg c={C.red} bg={C.redBg}>{d.type}</Bdg>
                  <Btn ghost sm>↓ Download</Btn>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── MODULE: NOODPLAN ────────────────────────────────────────
const MELD_STAPPEN = [
  { nr:'1', actie:'Bel intern noodnummer', detail:'03/250.15.15', type:'URGENT', kleur:'#ef4444', bg:'rgba(239,68,68,.15)' },
  { nr:'2', actie:'Gebruik brandmeldknop', detail:'Altijd nadien melding aan receptie', type:'ALTIJD', kleur:'#60a5fa', bg:'rgba(96,165,250,.15)' },
  { nr:'3', actie:'Bel meldkamer productie', detail:'0497/51.50.95', type:'PRODUCTIE', kleur:'#34d399', bg:'rgba(52,211,153,.15)' },
  { nr:'4', actie:'Meld persoonlijk aan receptie', detail:'Indien telefonisch niet mogelijk', type:'BACKUP', kleur:'#94a3b8', bg:'rgba(148,163,184,.1)' },
  { nr:'5', actie:'Buiten kantooruren: verwittig ploegbaas', detail:'0473/77.99.86', type:'NACHT', kleur:'#c084fc', bg:'rgba(192,132,252,.15)' },
  { nr:'6', actie:'Ernstige situaties: bel 112 rechtstreeks', detail:'Brandweer / Ambulance', type:'URGENT', kleur:'#ef4444', bg:'rgba(239,68,68,.15)' },
];

const FORMULIEREN_NP = [
  { code:'F-NP-001', titel:'Checklist ontvangst melding',                 gebruiker:'Receptie',               omschr:'Te gebruiken bij noodmelding — melder, incident, acties.' },
  { code:'F-NP-002', titel:'Aanwezigheidscontrole verzamelplaats',         gebruiker:'Verantw. teller',         omschr:'Bij evacuatie — telling aanwezigen vs. verwacht.' },
  { code:'F-NP-003', titel:'Registratie binnenkomende oproepen',           gebruiker:'Receptie / Centrale',     omschr:'Logboek alle oproepen tijdens noodsituatie.' },
  { code:'F-NP-004', titel:'Lijst interne telefoonnummers Argex',          gebruiker:'CMT / Iedereen',          omschr:'Interne contactpersonen op hiërarchische volgorde.' },
  { code:'F-NP-005', titel:'Lijst externe telefoonnummers',                gebruiker:'CMT',                     omschr:'Hulpdiensten, ziekenhuizen, overheid, nutsbedrijven.' },
  { code:'F-NP-006', titel:'Faciliteiten Crisis Management Team',          gebruiker:'CMT / Crisislokaal',      omschr:'Checklist voorzieningen crisislokaal Riverside.' },
  { code:'F-NP-007', titel:'Checklijst taken Crisis Management Team',      gebruiker:'CMT-leden',               omschr:'Taakverdeling per functie tijdens noodsituatie.' },
  { code:'F-NP-008', titel:'Richtlijnen melding van calamiteiten',         gebruiker:'Alle medewerkers',        omschr:'Hoe en waar een calamiteit melden.' },
  { code:'F-NP-009', titel:'Richtlijnen voor persmededelingen',            gebruiker:'MD / Woordvoerder',       omschr:'Procedure communicatie met pers tijdens noodsituatie.' },
  { code:'F-NP-010', titel:'Verantwoordelijken evacuatie & brandweer',     gebruiker:'Evacuatieverantw.',       omschr:'Per site: Argex, HYE, H2O Kantoor, Sterhoek.' },
  { code:'F-NP-011', titel:'EHBO-Hulpverleners per site',                  gebruiker:'Alle medewerkers',        omschr:'Overzicht EHBO-hulpverleners per afdeling bij Argex.' },
  { code:'F-NP-012', titel:'Leden Crisis Management Team & vervangers',    gebruiker:'CMT',                     omschr:'CMT per site (Argex, HYE, Sterhoek, Bremcon).' },
];

const NOODNUMMERS_EXT_FULL = [
  { cat:'🚨 Algemeen',      label:'Hulpdiensten (brandweer/ambulance)',    nr:'100 of 112',      urgent:true  },
  { cat:'🚨 Algemeen',      label:'Politie',                               nr:'101',             urgent:true  },
  { cat:'🚨 Algemeen',      label:'Rode Kruis',                            nr:'105',             urgent:true  },
  { cat:'🚨 Algemeen',      label:'Anti-gifcentrum',                       nr:'070/245.245',     urgent:true  },
  { cat:'🚨 Algemeen',      label:'Brandwondencentrum',                    nr:'09/332.34.90',    urgent:true  },
  { cat:'🚒 Brandweer',     label:'Brandweer Zone Waasland',               nr:'03 777 71 72',    urgent:false },
  { cat:'🏭 Buurtbedrijven',label:'WAF',                                   nr:'03 744 09 08',    urgent:false },
  { cat:'🏭 Buurtbedrijven',label:'Roegiers',                              nr:'03 744 07 44',    urgent:false },
  { cat:'🏛️ Overheid',      label:'Civiele Bescherming (Fed. BZ)',          nr:'03/653.24.22',    urgent:false },
  { cat:'🏛️ Overheid',      label:'Controlatom (Ioniserende Straling)',     nr:'02/674.51.20',    urgent:false },
  { cat:'🏛️ Overheid',      label:'FANC (Nucleaire Controle)',              nr:'02/289.21.11',    urgent:false },
  { cat:'🏛️ Overheid',      label:'Milieu-inspectie Antwerpen',             nr:'03/224.64.25',    urgent:false },
  { cat:'🏛️ Overheid',      label:'Milieu-inspectie Oost-Vlaanderen',       nr:'09/276.22.00',    urgent:false },
  { cat:'🏛️ Overheid',      label:'Toezicht Welzijn op het Werk – Oost-Vl.',nr:'09/268.63.30',   urgent:false },
  { cat:'🏛️ Overheid',      label:'Gouverneur Provincie Oost-Vlaanderen',   nr:'09/267.80.00',   urgent:false },
  { cat:'⚡ Nutsbedrijven', label:'Eneco België (Elektriciteit)',            nr:'078 156 262',    urgent:false },
  { cat:'⚡ Nutsbedrijven', label:'Essent Belgium (Gas)',                    nr:'078 15 79 79',   urgent:false },
  { cat:'⚡ Nutsbedrijven', label:'VMW (Watervoorziening)',                  nr:'09/240.91.11',   urgent:false },
  { cat:'⚡ Nutsbedrijven', label:'Ontmijningsdienst Defensie',              nr:'051/70.80.80',   urgent:false },
  { cat:'🦺 Preventie',     label:'IDEWE – Externe Dienst Preventie',       nr:'03 218 83 83',   urgent:false },
  { cat:'🏥 Ziekenhuizen',  label:'GZA Sint-Augustinus',                    nr:'03 443 30 11',   urgent:false },
  { cat:'🏥 Ziekenhuizen',  label:'GZA Sint-Vincentius',                    nr:'03 285 20 00',   urgent:false },
  { cat:'🏥 Ziekenhuizen',  label:'AZ Nikolaas',                            nr:'03 760 60 60',   urgent:false },
];

function ModNoodplan() {
  const [tab, setTab] = useState('melden');
  const [extCateg, setExtCateg] = useState('🚨 Algemeen');
  const [ehboQ, setEhboQ] = useState('');

  const catsList = [...new Set(NOODNUMMERS_EXT_FULL.map(n => n.cat))];
  const filteredEhbo = EHBO.filter(e =>
    e.naam.toLowerCase().includes(ehboQ.toLowerCase()) ||
    e.afd.toLowerCase().includes(ehboQ.toLowerCase())
  );
  const afdKleur = { 'Productie':C.acc, 'Hoofdbureau':C.blue, 'Zeefgebouw':C.pur, 'Labo':C.grn, 'Atelier/Onderhoud':C.yel, 'Opzak/Oud magazijn':C.dim };

  const TABS_NP = [
    {id:'melden', label:'🚨 Incident melden'},
    {id:'cmt',    label:'👥 CMT'},
    {id:'evac',   label:'🏃 Evacuatie'},
    {id:'ehbo',   label:'🏥 EHBO'},
    {id:'nummers',label:'📞 Telefoonnummers'},
    {id:'forms',  label:'📋 Formulieren F-NP'},
  ];

  return (
    <div>
      {/* Page header met rode emergency balk */}
      <div style={{background:C.redBg,border:`1px solid ${C.red}44`,borderRadius:10,padding:'12px 18px',marginBottom:20,display:'flex',alignItems:'center',gap:24,flexWrap:'wrap'}}>
        <div style={{fontFamily:C.M,fontSize:11,fontWeight:700,color:C.red,letterSpacing:2,textTransform:'uppercase'}}>🚨 Noodnummers</div>
        {[['Intern',  '03/250.15.15'],['Meldkamer productie','0497/51.50.95'],['Buiten ktu','0473/77.99.86'],['Hulpdiensten','112']].map(([l,n])=>(
          <div key={l} style={{display:'flex',gap:8,alignItems:'center'}}>
            <span style={{fontSize:11,color:'#94a3b8'}}>{l}:</span>
            <span style={{fontFamily:C.M,fontSize:14,fontWeight:700,color:'#fff'}}>{n}</span>
          </div>
        ))}
      </div>

      <HDR title="Noodplan & Veiligheid" sub="Meldprocedure, CMT, evacuatie, EHBO en nooddocumenten — F-NP-001 t/m F-NP-012" />

      {/* Sub-tabs */}
      <div style={{display:'flex',gap:4,overflowX:'auto',paddingBottom:2,marginBottom:20,borderBottom:`1px solid ${C.bdr}`}}>
        {TABS_NP.map(t => (
          <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:'8px 14px',borderRadius:'6px 6px 0 0',border:'none',fontSize:12,fontWeight:600,fontFamily:C.F,cursor:'pointer',background:tab===t.id?C.card:'transparent',color:tab===t.id?C.acc:C.dim,borderBottom:tab===t.id?`2px solid ${C.acc}`:'2px solid transparent',whiteSpace:'nowrap',transition:'all .15s'}}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── TAB: MELDEN ── */}
      {tab === 'melden' && (
        <div style={{display:'grid',gridTemplateColumns:'1.3fr 1fr',gap:20}}>
          <Card>
            <div style={{fontSize:14,fontWeight:700,color:C.txt,marginBottom:4}}>Hoe een calamiteit melden — F-NP-008</div>
            <div style={{fontSize:12,color:C.dim,marginBottom:16}}>Gebruik methodes in volgorde van voorkeur en situatie</div>
            {MELD_STAPPEN.map(s => (
              <div key={s.nr} style={{display:'flex',gap:14,alignItems:'flex-start',padding:'12px 0',borderBottom:`1px solid ${C.bdr}33`}}>
                <div style={{width:26,height:26,borderRadius:13,background:C.mut,border:`1px solid ${C.bdrL}`,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:C.M,fontSize:12,fontWeight:700,color:C.acc,flexShrink:0,marginTop:2}}>{s.nr}</div>
                <div style={{flex:1}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:4,flexWrap:'wrap'}}>
                    <span style={{fontSize:13,fontWeight:600,color:C.txt}}>{s.actie}</span>
                    <span style={{fontSize:10,fontWeight:700,padding:'2px 7px',borderRadius:4,background:s.bg,color:s.kleur,border:`1px solid ${s.kleur}44`,letterSpacing:.5}}>{s.type}</span>
                  </div>
                  <div style={{fontFamily:C.M,fontSize:13,color:s.urgent?C.red:C.acc,fontWeight:600}}>{s.detail}</div>
                </div>
              </div>
            ))}
          </Card>
          <div style={{display:'flex',flexDirection:'column',gap:12}}>
            <Card>
              <div style={{fontSize:13,fontWeight:700,color:C.txt,marginBottom:10}}>✅ Welke info doorgeven?</div>
              {['Je naam','Locatie van het incident (exact)','Type incident (brand, lek, ongeval…)','Aantal slachtoffers en hun toestand','Beste toegangsroute voor hulpdiensten'].map((item,i)=>(
                <div key={i} style={{display:'flex',gap:8,marginBottom:7,alignItems:'flex-start'}}>
                  <span style={{color:C.grn,fontWeight:700,flexShrink:0}}>◆</span>
                  <span style={{fontSize:13,color:C.dim,lineHeight:1.5}}>{item}</span>
                </div>
              ))}
            </Card>
            <Card>
              <div style={{fontSize:13,fontWeight:700,color:C.txt,marginBottom:10}}>⚠️ Wat doen na de melding?</div>
              {['Blijf ter plaatse indien veilig, voor verdere info','Start ENKEL eerste interventie als opgeleid + veilig','Breng jezelf en anderen NIET in gevaar'].map((item,i)=>(
                <div key={i} style={{display:'flex',gap:8,marginBottom:7}}>
                  <span style={{color:C.acc,flexShrink:0}}>→</span>
                  <span style={{fontSize:13,color:C.dim,lineHeight:1.5}}>{item}</span>
                </div>
              ))}
            </Card>
            <div style={{background:C.redBg,border:`1px solid ${C.red}44`,borderRadius:10,padding:'14px 16px'}}>
              <div style={{fontFamily:C.M,fontSize:10,fontWeight:700,color:C.red,letterSpacing:1,textTransform:'uppercase',marginBottom:8}}>🚨 Wat is een calamiteit?</div>
              <div style={{fontSize:13,color:C.yel,lineHeight:1.6}}>Brand · Ontploffing · Ernstig arbeidsongeval · Chemisch lek · Terreurdreiging · Reanimatie</div>
              <div style={{fontSize:12,color:C.dim,marginTop:8,fontStyle:'italic'}}>Een onverwachte ernstige gebeurtenis met potentieel gevaar voor personen, milieu of installaties.</div>
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: CMT ── */}
      {tab === 'cmt' && (
        <div>
          <div style={{background:`${C.blue}18`,border:`1px solid ${C.blue}33`,borderRadius:8,padding:'10px 14px',marginBottom:20,fontSize:12,color:C.dim}}>
            ℹ️ Samenstelling CMT kan variëren afhankelijk van de locatie, getroffen onderdeel en beschikbaarheid. Crisislokaal: <strong style={{color:C.txt}}>Riverside</strong>.
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))',gap:12,marginBottom:24}}>
            {CMT.map((lid,i)=>{
              const icons = ['🏛️','🏭','⚙️','🦺','📊'];
              return (
                <Card key={i} style={{display:'flex',gap:14,alignItems:'flex-start'}}>
                  <div style={{width:40,height:40,borderRadius:8,background:C.panel,border:`1px solid ${C.bdrL}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0}}>{icons[i]}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:10,color:C.dim,textTransform:'uppercase',letterSpacing:.5,marginBottom:3}}>{lid.functie}</div>
                    <div style={{fontSize:14,fontWeight:700,color:C.txt,marginBottom:5}}>{lid.naam}</div>
                    <div style={{fontFamily:C.M,fontSize:13,color:C.acc,fontWeight:600}}>{lid.gsm}</div>
                    {lid.vervanger !== '—' && (
                      <div style={{marginTop:8,paddingTop:8,borderTop:`1px solid ${C.bdr}`,fontSize:12,color:C.dim}}>
                        Vervanger: <span style={{color:C.txt}}>{lid.vervanger}</span>
                        <span style={{fontFamily:C.M,color:C.dim,marginLeft:8,fontSize:11}}>{lid.gsmV}</span>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Taakverdeling */}
          <div style={{fontSize:12,fontWeight:700,color:C.dim,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:12}}>Taakverdeling CMT — F-NP-007</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:12}}>
            {[
              {rol:'🏛️ Voorzitter (MD)',taken:['Leiding nemen over CMT','Beslissen over evacuatie buurtbedrijven','Communicatie met overheidsdiensten','Persverklaring opstellen','Beslissen over toelaten media op terrein']},
              {rol:'🏭 Operations / Plant Manager',taken:['Coördinatie met interventieleider','Beslissingen doorgeven aan interventie','Situatie opvolgen op whiteboard']},
              {rol:'📊 Finance & Control Manager',taken:['Verwittigen belanghebbende partijen','Raadplegen lijsten externe nummers']},
              {rol:'🦺 IDPBW Manager (Preventie)',taken:['Advies over welzijn en milieu','Contact omgevingsambtenaren/inspectie','Bijstand aan noodplanleider']},
              {rol:'👥 HR Manager',taken:['Medewerkersgegevens beschikbaar stellen','Opvolging aanwezigheid verzamelplaats','Familie slachtoffers verwittigen','Opvang personeel en familie regelen','Receptie bemand houden','Ziekenhuisinformatie bijhouden']},
            ].map((g,i)=>(
              <Card key={i}>
                <div style={{fontSize:12,fontWeight:700,color:C.acc,marginBottom:10}}>{g.rol}</div>
                {g.taken.map((t,j)=>(
                  <div key={j} style={{display:'flex',gap:8,marginBottom:6}}>
                    <span style={{width:16,height:16,border:`1px solid ${C.bdrL}`,borderRadius:3,flexShrink:0,marginTop:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,color:C.dim}}>☐</span>
                    <span style={{fontSize:12,color:C.dim,lineHeight:1.5}}>{t}</span>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ── TAB: EVACUATIE ── */}
      {tab === 'evac' && (
        <div>
          <div style={{fontSize:12,fontWeight:700,color:C.dim,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:14}}>Evacuatieverantwoordelijken — Argex Kleigebouw Burcht</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:12,marginBottom:24}}>
            {EVACUATIE.map((z,i)=>{
              const kleur = [C.blue,C.acc,C.pur,C.grn,C.red,C.yel][i];
              return (
                <Card key={i} style={{borderLeft:`3px solid ${kleur}`}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
                    <div style={{width:8,height:8,borderRadius:4,background:kleur}}/>
                    <span style={{fontWeight:700,fontSize:13,color:C.txt}}>{z.zone}</span>
                  </div>
                  <div style={{fontSize:10,color:C.dim,textTransform:'uppercase',letterSpacing:.5,marginBottom:3}}>Hoofdverantwoordelijke</div>
                  <div style={{fontSize:13,fontWeight:600,color:C.txt,marginBottom:3}}>{z.hoofd}</div>
                  <div style={{fontFamily:C.M,fontSize:13,color:C.acc,fontWeight:600,marginBottom:z.reserve!=='—'?12:0}}>{z.gsmH}</div>
                  {z.reserve !== '—' && (
                    <div style={{paddingTop:10,borderTop:`1px solid ${C.bdr}`}}>
                      <div style={{fontSize:10,color:C.dim,textTransform:'uppercase',letterSpacing:.5,marginBottom:3}}>Reserve</div>
                      <div style={{fontSize:12,color:'#94a3b8'}}>{z.reserve}</div>
                      <div style={{fontFamily:C.M,fontSize:12,color:C.dim}}>{z.gsmR}</div>
                    </div>
                  )}
                </Card>
              );
            })}
            <Card style={{borderLeft:`3px solid ${C.red}`,background:C.redBg}}>
              <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}>
                <div style={{width:8,height:8,borderRadius:4,background:C.red}}/>
                <span style={{fontWeight:700,fontSize:13,color:C.txt}}>🚒 Opwachten Brandweer</span>
              </div>
              <div style={{fontSize:10,color:C.dim,textTransform:'uppercase',letterSpacing:.5,marginBottom:3}}>Hoofdverantwoordelijke</div>
              <div style={{fontSize:13,fontWeight:600,color:C.txt,marginBottom:3}}>Nicolas Snoeck</div>
              <div style={{fontFamily:C.M,fontSize:13,color:C.acc,fontWeight:600,marginBottom:12}}>+32 486 02 02 33</div>
              <div style={{paddingTop:10,borderTop:`1px solid ${C.red}33`}}>
                <div style={{fontSize:10,color:C.dim,textTransform:'uppercase',letterSpacing:.5,marginBottom:3}}>Reserve</div>
                <div style={{fontSize:12,color:'#94a3b8'}}>Belinda Vanderhallen</div>
                <div style={{fontFamily:C.M,fontSize:12,color:C.dim}}>+32 497 58 38 21</div>
              </div>
            </Card>
          </div>

          {/* Aanwezigheidscontrole */}
          <div style={{fontSize:12,fontWeight:700,color:C.dim,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:12}}>Aanwezigheidscontrole bij evacuatie — F-NP-002</div>
          <Card>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:16}}>
              {[{l:'Registratielijst ontvangen?',type:'radio'},{l:'Verwachte aanwezigen',type:'input'},{l:'Effectief aanwezig',type:'input'},{l:'Aantal vermisten',type:'input'},{l:'Tijdstip doorgeven aan Plant Mgr',type:'input'}].map((f,i)=>(
                <div key={i}>
                  <div style={{fontSize:10,color:C.dim,fontFamily:C.M,textTransform:'uppercase',letterSpacing:1,marginBottom:4}}>{f.l}</div>
                  {f.type==='radio'
                    ? <div style={{display:'flex',gap:12,marginTop:4}}>{['Ja','Nee'].map(v=><label key={v} style={{display:'flex',alignItems:'center',gap:5,fontSize:13,color:C.dim,cursor:'pointer'}}><input type="radio" name={`radio${i}`}/>{v}</label>)}</div>
                    : <input style={{width:'100%',padding:'7px 10px',background:C.panel,border:`1px solid ${C.bdr}`,borderRadius:6,color:C.txt,fontSize:13,fontFamily:C.F,outline:'none',marginTop:4}} placeholder="—"/>
                  }
                </div>
              ))}
            </div>
            <div style={{marginTop:14,padding:'10px 12px',background:C.panel,borderRadius:6,fontSize:12,color:C.dim}}>
              ℹ️ Ingevuld formulier bewaren als bijlage bij incidentrapport (F-NP-002)
            </div>
          </Card>
        </div>
      )}

      {/* ── TAB: EHBO ── */}
      {tab === 'ehbo' && (
        <div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <div style={{fontSize:12,fontWeight:700,color:C.dim,letterSpacing:'.06em',textTransform:'uppercase'}}>EHBO Hulpverleners — Argex ({EHBO.length} personen)</div>
            <input value={ehboQ} onChange={e=>setEhboQ(e.target.value)} placeholder="Zoek naam of afdeling..." style={{padding:'7px 12px',background:C.card,border:`1px solid ${C.bdr}`,borderRadius:6,color:C.txt,fontSize:12,fontFamily:C.F,outline:'none',width:220}}/>
          </div>
          <Tbl
            cols={['#','Naam','Afdeling','GSM']}
            rows={filteredEhbo.map((e,i)=>{
              const kleur = afdKleur[e.afd] || C.dim;
              return [
                <span style={{color:C.dim,fontFamily:C.M,fontSize:11}}>{String(i+1).padStart(2,'0')}</span>,
                <span style={{fontWeight:600,color:C.txt}}>{e.naam}</span>,
                <span style={{display:'inline-flex',padding:'2px 8px',borderRadius:4,fontSize:11,fontWeight:600,background:kleur+'18',color:kleur,border:`1px solid ${kleur}33`}}>{e.afd}</span>,
                e.gsm ? <span style={{fontFamily:C.M,fontSize:12,color:C.grn}}>{e.gsm}</span> : <span style={{color:C.mut}}>—</span>,
              ];
            })}
          />
          <div style={{marginTop:16,display:'flex',gap:8,flexWrap:'wrap'}}>
            {Object.entries(EHBO.reduce((a,e)=>({...a,[e.afd]:(a[e.afd]||0)+1}),{})).sort((a,b)=>b[1]-a[1]).map(([afd,n])=>{
              const k = afdKleur[afd]||C.dim;
              return <div key={afd} style={{background:k+'18',border:`1px solid ${k}33`,borderRadius:6,padding:'6px 12px',display:'flex',gap:8,alignItems:'center'}}>
                <span style={{fontSize:13,color:k,fontWeight:700}}>{n}</span>
                <span style={{fontSize:12,color:C.dim}}>{afd}</span>
              </div>;
            })}
          </div>
        </div>
      )}

      {/* ── TAB: NUMMERS ── */}
      {tab === 'nummers' && (
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
          {/* Intern */}
          <div>
            <div style={{fontSize:12,fontWeight:700,color:C.acc,textTransform:'uppercase',letterSpacing:'.06em',marginBottom:12}}>Interne contactpersonen — F-NP-004</div>
            <div style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,overflow:'hidden'}}>
              {NOODNUMMERS_INT.map((n,i)=>(
                <div key={i} style={{padding:'11px 14px',borderBottom:i<NOODNUMMERS_INT.length-1?`1px solid ${C.bdr}33`:'',display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12}}>
                  <div>
                    <div style={{fontSize:12,fontWeight:600,color:C.txt}}>{n.label}</div>
                    <div style={{fontSize:11,color:C.dim,marginTop:2}}>{n.note}</div>
                  </div>
                  <span style={{fontFamily:C.M,fontSize:13,color:C.acc,fontWeight:600,whiteSpace:'nowrap'}}>{n.nr}</span>
                </div>
              ))}
            </div>
            <div style={{marginTop:8,fontSize:11,color:C.dim+'88',padding:'0 4px'}}>Indien eerste contactpersoon niet bereikbaar → volgende op de lijst contacteren</div>
          </div>

          {/* Extern */}
          <div>
            <div style={{fontSize:12,fontWeight:700,color:C.red,textTransform:'uppercase',letterSpacing:'.06em',marginBottom:12}}>Externe nummers — F-NP-005</div>
            <div style={{display:'flex',gap:5,flexWrap:'wrap',marginBottom:10}}>
              {catsList.map(c=>(
                <button key={c} onClick={()=>setExtCateg(c)} style={{padding:'3px 10px',borderRadius:4,fontSize:11,fontWeight:600,cursor:'pointer',border:`1px solid ${extCateg===c?C.acc:C.bdr}`,background:extCateg===c?C.accBg:C.card,color:extCateg===c?C.acc:C.dim,fontFamily:C.F}}>
                  {c}
                </button>
              ))}
            </div>
            <div style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,overflow:'hidden'}}>
              {NOODNUMMERS_EXT_FULL.filter(n=>n.cat===extCateg).map((n,i,arr)=>(
                <div key={i} style={{padding:'11px 14px',borderBottom:i<arr.length-1?`1px solid ${C.bdr}33`:'',display:'flex',justifyContent:'space-between',gap:12,background:n.urgent?C.redBg:'transparent'}}>
                  <div style={{display:'flex',alignItems:'center',gap:8}}>
                    {n.urgent && <div style={{width:6,height:6,borderRadius:3,background:C.red,flexShrink:0}}/>}
                    <span style={{fontSize:12,fontWeight:n.urgent?600:400,color:n.urgent?C.yel:C.txt}}>{n.label}</span>
                  </div>
                  <span style={{fontFamily:C.M,fontSize:13,color:n.urgent?C.red:C.acc,fontWeight:700,whiteSpace:'nowrap'}}>{n.nr}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: FORMULIEREN ── */}
      {tab === 'forms' && (
        <div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:10,marginBottom:24}}>
            {FORMULIEREN_NP.map((f,i)=>(
              <div key={i} style={{background:C.card,border:`1px solid ${C.bdr}`,borderRadius:8,padding:'14px 16px',cursor:'pointer',transition:'border-color .15s'}}
                onMouseEnter={e=>e.currentTarget.style.borderColor=C.acc+'44'}
                onMouseLeave={e=>e.currentTarget.style.borderColor=C.bdr}>
                <div style={{fontFamily:C.M,fontSize:10,fontWeight:700,color:C.acc,letterSpacing:1,marginBottom:6,textTransform:'uppercase'}}>{f.code}</div>
                <div style={{fontSize:13,fontWeight:600,color:C.txt,marginBottom:6,lineHeight:1.4}}>{f.titel}</div>
                <div style={{fontSize:12,color:C.dim,lineHeight:1.5,marginBottom:8}}>{f.omschr}</div>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <span style={{fontSize:10,color:C.dim,fontFamily:C.M}}>👤 {f.gebruiker}</span>
                  <span style={{fontSize:11,color:C.grn,fontFamily:C.M,fontWeight:600}}>● Beschikbaar</span>
                </div>
              </div>
            ))}
          </div>

          {/* Crisislokaal faciliteiten */}
          <div style={{fontSize:12,fontWeight:700,color:C.dim,letterSpacing:'.06em',textTransform:'uppercase',marginBottom:12}}>Faciliteiten Crisislokaal Riverside — F-NP-006</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:12}}>
            {[
              {cat:'⚙️ Algemene voorzieningen',items:['Vergadertafel met voldoende zitplaatsen','Whiteboard met stiften en wisser','Laptop of PC met netwerkverbinding','Telefoon met externe lijn','Printer en papier beschikbaar']},
              {cat:'📡 Communicatiemiddelen',items:['Walkie-talkies opgeladen en klaar','Lijst interne noodnummers (F-NP-004)','Lijst externe noodnummers (F-NP-005)','Perscontactlijst','Nood-GSM (indien beschikbaar)']},
              {cat:'📋 Documentatie',items:['Noodplan (digitale en papieren versie)','Siteplan en interventieplan brandweer','Logboek / Notitieboek voor verslaggeving','Formulieren F-NP-001 t.e.m. F-NP-050','Pennen, markers, papier']},
              {cat:'🔌 Praktische voorzieningen',items:['Drinkwater / koffie / thee','EHBO-kist in de nabijheid','Voldoende verlichting en verluchting','Stopcontacten en verlengkabels']},
            ].map((g,i)=>(
              <Card key={i}>
                <div style={{fontSize:12,fontWeight:700,color:C.txt,marginBottom:10}}>{g.cat}</div>
                {g.items.map((item,j)=>(
                  <div key={j} style={{display:'flex',gap:8,marginBottom:6}}>
                    <span style={{width:15,height:15,border:`1px solid ${C.bdrL}`,borderRadius:3,flexShrink:0,marginTop:1}}/>
                    <span style={{fontSize:12,color:C.dim,lineHeight:1.5}}>{item}</span>
                  </div>
                ))}
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MOBIELE APPS
// ═══════════════════════════════════════════════════════════════
function MobileWrap({ children, onLogout }) {
  return (
    <div style={{ minHeight:'100vh', background:C.bg, display:'flex', justifyContent:'center', alignItems:'flex-start', padding:'20px 0', fontFamily:C.F }}>
      <GS />
      <div style={{ width:390, background:C.panel, borderRadius:24, border:`1px solid ${C.bdrL}`, overflow:'hidden', boxShadow:'0 40px 80px rgba(0,0,0,.6)', minHeight:740, display:'flex', flexDirection:'column', position:'relative' }}>
        {children}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'8px 0 4px', background:C.panel, borderTop:`1px solid ${C.bdr}`, textAlign:'center' }}>
          <button onClick={onLogout} style={{ fontSize:12, color:C.dim, background:'transparent', border:'none', cursor:'pointer' }}>↩ Uitloggen</button>
        </div>
      </div>
    </div>
  );
}

// ─── MOBIEL: WERKNEMER ───────────────────────────────────────
function MobWerknemer({ onLogout }) {
  const [screen, setScreen] = useState('home');
  const tabs = [{id:'home',icon:'🏠',l:'Home'},{id:'taken',icon:'☑️',l:'Taken'},{id:'start',icon:'▶️',l:'Controle'},{id:'melding',icon:'⚠️',l:'Melding'},{id:'docs',icon:'📁',l:'Docs'}];

  return (
    <MobileWrap onLogout={onLogout}>
      {/* Status bar */}
      <div style={{ padding:'14px 20px 0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:12, color:C.dim, fontFamily:C.M }}>09:47</span>
        <span style={{ fontSize:12, color:C.dim }}>Argex OPS</span>
      </div>

      {/* Content */}
      <div style={{ flex:1, overflowY:'auto', padding:'16px 20px 70px' }}>
        {screen === 'home' && (
          <div>
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:18, fontWeight:700, color:C.txt }}>Goedemorgen, Kevin 👋</div>
              <div style={{ fontSize:13, color:C.dim, marginTop:2 }}>Avonddienst — 14:00 tot 22:00</div>
            </div>
            <Card style={{ background:C.accBg, border:`1px solid ${C.acc}44`, marginBottom:14 }}>
              <div style={{ fontSize:12, color:C.acc, fontWeight:600, marginBottom:4 }}>JOUW SHIFT VANDAAG</div>
              <div style={{ fontSize:15, fontWeight:700, color:C.txt }}>14-22  |  Zeefgebouw</div>
              <div style={{ fontSize:12, color:C.dim, marginTop:4 }}>Ploegbaas: Marc Pieters</div>
            </Card>
            <Card style={{ marginBottom:14 }}>
              <div style={{ fontSize:13, fontWeight:600, color:C.txt, marginBottom:10 }}>Openstaande taken</div>
              {D.taken.filter(t=>t.aan.includes('Kevin')||t.aan.includes('Marc')).slice(0,3).map((t,i)=>(
                <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 0', borderBottom:i<2?`1px solid ${C.bdr}`:'' }}>
                  <div style={{ width:8, height:8, borderRadius:4, background:t.status==='Afgerond'?C.grn:C.acc, flexShrink:0 }} />
                  <span style={{ fontSize:13, color:t.status==='Afgerond'?C.dim:C.txt, flex:1, textDecoration:t.status==='Afgerond'?'line-through':'' }}>{t.titel}</span>
                  {statBdg(t.status)}
                </div>
              ))}
            </Card>
            <Card>
              <div style={{ fontSize:13, fontWeight:600, color:C.txt, marginBottom:10 }}>Snelkoppelingen</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {[{ico:'▶️',l:'Startcontrole'},{ ico:'⚠️',l:'Melding'},{ ico:'📋',l:'Ploegverslag'},{ ico:'🎓',l:'Opleiding'}].map((b,i)=>(
                  <button key={i} style={{ padding:'14px 10px', background:C.panel, border:`1px solid ${C.bdr}`, borderRadius:10, cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
                    <span style={{ fontSize:22 }}>{b.ico}</span>
                    <span style={{ fontSize:12, color:C.dim, fontFamily:C.F }}>{b.l}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}

        {screen === 'taken' && (
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:C.txt, marginBottom:16 }}>Mijn taken</div>
            {D.taken.map((t,i)=>(
              <div key={i} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:10, padding:14, marginBottom:8 }}>
                <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:14, fontWeight:600, color:C.txt, flex:1 }}>{t.titel}</span>
                  {statBdg(t.status)}
                </div>
                <div style={{ display:'flex', gap:10, fontSize:12, color:C.dim, marginBottom:t.foto?8:0 }}>
                  <span>{t.afd}</span><span>•</span>{prioBdg(t.prio)}
                </div>
                {t.foto && t.status !== 'Afgerond' && (
                  <Btn sm primary>📷 Foto toevoegen</Btn>
                )}
              </div>
            ))}
          </div>
        )}

        {screen === 'start' && (
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:C.txt, marginBottom:16 }}>Startcontrole</div>
            <Card style={{ marginBottom:14, background:C.accBg, border:`1px solid ${C.acc}44` }}>
              <div style={{ fontSize:13, fontWeight:600, color:C.acc }}>Selecteer machine</div>
              <select style={{ width:'100%', marginTop:8, padding:10, background:C.card, border:`1px solid ${C.bdr}`, borderRadius:6, color:C.txt, fontSize:13, fontFamily:C.F }}>
                {['Draaitrommel 1','Draaitrommel 2','Koeltrommel','Zeefinstallatie','Verpakkingslijn'].map(m=><option key={m}>{m}</option>)}
              </select>
            </Card>
            {['Veiligheidsafsluiting aanwezig','Noodstop bereikbaar','Smeerpunten op niveau','Geen abnormale geluiden','Persoonlijke beschermingsmiddelen aanwezig'].map((punt,i)=>(
              <div key={i} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:8, padding:14, marginBottom:8, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:13, color:C.txt, flex:1 }}>{punt}</span>
                <div style={{ display:'flex', gap:6 }}>
                  <button style={{ padding:'5px 12px', borderRadius:5, border:`1px solid ${C.grn}55`, background:C.grnBg, color:C.grn, fontSize:12, fontWeight:700, fontFamily:C.F }}>OK</button>
                  <button style={{ padding:'5px 12px', borderRadius:5, border:`1px solid ${C.bdr}`, background:'transparent', color:C.dim, fontSize:12, fontWeight:700, fontFamily:C.F }}>NOK</button>
                </div>
              </div>
            ))}
            <Btn primary>Controle opslaan</Btn>
          </div>
        )}

        {screen === 'melding' && (
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:C.txt, marginBottom:16 }}>Nieuwe melding</div>
            {['Gevaarlijke situatie','Bijna-incident','EHBO','Arbeidsongeval'].map((t,i)=>(
              <div key={i} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:10, padding:16, marginBottom:8, cursor:'pointer', display:'flex', alignItems:'center', gap:12 }}
                onMouseEnter={e=>e.currentTarget.style.borderColor=C.acc+'66'} onMouseLeave={e=>e.currentTarget.style.borderColor=C.bdr}>
                <span style={{ fontSize:22 }}>{['⚠️','🚨','🩹','🏥'][i]}</span>
                <span style={{ fontSize:14, color:C.txt, fontWeight:500 }}>{t}</span>
                <span style={{ marginLeft:'auto', color:C.dim }}>›</span>
              </div>
            ))}
            <div style={{ marginTop:8, background:C.mut, borderRadius:8, padding:12, fontSize:12, color:C.dim }}>
              💡 Je kan anoniem melden via de schakelaar bij het invullen
            </div>
          </div>
        )}

        {screen === 'docs' && (
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:C.txt, marginBottom:16 }}>Documenten</div>
            {D.documenten.map((d,i)=>(
              <div key={i} style={{ background:C.card, border:`1px solid ${C.bdr}`, borderRadius:8, padding:14, marginBottom:8, display:'flex', gap:12, alignItems:'center' }}>
                <span style={{ fontSize:18 }}>📄</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, color:C.txt, fontWeight:500 }}>{d.naam}</div>
                  <div style={{ fontSize:11, color:C.dim }}>{d.cat}</div>
                </div>
                <Bdg c={C.red} bg={C.redBg}>PDF</Bdg>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div style={{ position:'absolute', bottom:24, left:0, right:0, display:'flex', justifyContent:'space-around', background:C.panel, borderTop:`1px solid ${C.bdr}`, padding:'10px 0 4px' }}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setScreen(t.id)} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, border:'none', background:'transparent', cursor:'pointer' }}>
            <span style={{ fontSize:18 }}>{t.icon}</span>
            <span style={{ fontSize:10, color: screen===t.id?C.acc:C.dim, fontFamily:C.F, fontWeight: screen===t.id?700:400 }}>{t.l}</span>
          </button>
        ))}
      </div>
    </MobileWrap>
  );
}

// ─── MOBIEL: NIEUWE WERKNEMER ────────────────────────────────
function MobNieuw({ onLogout }) {
  const [step, setStep] = useState(0);
  const stappen = [
    { titel:'Welkom bij Argex! 👋', sub:'Onboarding nieuwe werknemer', content:'Je onboarding wordt begeleid door Marc Pieters. Volg de stappen hieronder om je eerste week correct te doorlopen.' },
    { titel:'Bedrijfspresentatie', sub:'Stap 1 van 10', content:'Lees de bedrijfspresentatie en het organogram van Argex Kleigebouw Burcht. Kennistest wordt afgelegd.' },
    { titel:'Veiligheidsregels', sub:'Stap 2 van 10', content:'Verplichte e-learning: "Veilig werken op site". Duur: 25 minuten. Certificaat wordt automatisch opgeslagen.' },
    { titel:'Rondleiding site', sub:'Stap 3 van 10', content:'Fysieke rondleiding met je begeleider. Nooduitgangen, verzamelpunt, EHBO-post en gevaarlijke zones.' },
    { titel:'PBM ontvangst', sub:'Stap 4 van 10', content:'Persoonlijke beschermingsmiddelen worden uitgedeeld. Teken ontvangstbewijs hieronder.' },
    { titel:'Digitale handtekening', sub:'Stap 10 van 10', content:'Ik verklaar alle onboarding-stappen te hebben doorlopen en de veiligheidsregels te kennen en te aanvaarden.' },
  ];
  const voortgang = Math.round((step / (stappen.length - 1)) * 100);
  const s = stappen[step];

  return (
    <MobileWrap onLogout={onLogout}>
      <div style={{ padding:'20px 20px 0' }}>
        <div style={{ fontSize:11, color:C.grn, fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:4 }}>ONBOARDING</div>
        <div style={{ fontSize:18, fontWeight:700, color:C.txt, marginBottom:4 }}>Sander Bols</div>
        <div style={{ fontSize:12, color:C.dim, marginBottom:14 }}>Productiebediende — gestart 10/03/2025</div>
        <div style={{ height:6, background:C.mut, borderRadius:3, marginBottom:4 }}>
          <div style={{ width:`${voortgang}%`, height:'100%', background:C.grn, borderRadius:3, transition:'width .4s' }} />
        </div>
        <div style={{ fontSize:11, color:C.grn, fontFamily:C.M }}>{voortgang}% voltooid</div>
      </div>

      <div style={{ flex:1, padding:'20px 20px 80px', overflowY:'auto' }}>
        <Card style={{ marginBottom:16, background:C.grnBg, border:`1px solid ${C.grn}44` }}>
          <div style={{ fontSize:16, fontWeight:700, color:C.txt, marginBottom:4 }}>{s.titel}</div>
          <div style={{ fontSize:12, color:C.grn, marginBottom:10 }}>{s.sub}</div>
          <p style={{ fontSize:13, color:C.dim, lineHeight:1.6 }}>{s.content}</p>
        </Card>

        <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:20 }}>
          {stappen.map((st,i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 14px', background:i<=step?C.grnBg:C.card, border:`1px solid ${i===step?C.grn:C.bdr}`, borderRadius:8 }}>
              <div style={{ width:22, height:22, borderRadius:11, background:i<step?C.grn:i===step?C.acc:C.mut, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:11, color:'#000', fontWeight:700 }}>
                {i<step?'✓':i+1}
              </div>
              <span style={{ fontSize:13, color:i<=step?C.txt:C.dim }}>{st.titel}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position:'absolute', bottom:44, left:20, right:20, display:'flex', gap:10 }}>
        {step > 0 && <Btn ghost onClick={()=>setStep(s=>s-1)}>← Vorige</Btn>}
        {step < stappen.length-1
          ? <Btn primary onClick={()=>setStep(s=>s+1)} style={{ flex:1 }}>Volgende stap →</Btn>
          : <Btn primary onClick={()=>alert('🎉 Onboarding voltooid! Handtekening opgeslagen.')}>✍️ Handtekening zetten</Btn>
        }
      </div>
    </MobileWrap>
  );
}

// ─── MOBIEL: EXTERNE / ONDERAANNEMER ─────────────────────────
function MobExterne({ onLogout }) {
  const [screen, setScreen] = useState('welkom');
  const [signed, setSigned] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const regels = [
    'U betreedt een industrieel terrein — veiligheidsregels zijn te allen tijde van toepassing.',
    'PBM (persoonlijke beschermingsmiddelen) zijn verplicht in aangeduide zones: veiligheidsschoenen, helm en veiligheidsbril.',
    'Gebruik uitsluitend de toegewezen wegen en werkzones.',
    'Rijsnelheid op het terrein: maximum 15 km/u.',
    'Roken is uitsluitend toegestaan in de aangeduide rookzone.',
    'Bij noodgevallen: bel 112 en verwittig de contactpersoon van Argex.',
    'Verzamelpunt bij evacuatie: parking aan de hoofdingang.',
    'Meld elk incident, bijna-incident of gevaarlijke situatie onmiddellijk.',
    'Noodstopknoppen zijn NOOIT te blokkeren.',
    'U heeft toestemming gelezen en begrepen. Door te tekenen aanvaardt u alle bovenstaande regels.',
  ];

  return (
    <MobileWrap onLogout={onLogout}>
      {screen === 'welkom' && (
        <div style={{ padding:24, flex:1, display:'flex', flexDirection:'column' }}>
          <div style={{ fontSize:32, marginBottom:16, textAlign:'center' }}>🏭</div>
          <div style={{ fontSize:22, fontWeight:800, color:C.txt, textAlign:'center', marginBottom:8 }}>Welkom bij Argex</div>
          <div style={{ fontSize:14, color:C.dim, textAlign:'center', marginBottom:24 }}>Kleigebouw Burcht — Zwijndrecht</div>
          <Card style={{ marginBottom:16, background:C.accBg, border:`1px solid ${C.acc}44` }}>
            <div style={{ fontSize:13, color:C.acc, fontWeight:700, marginBottom:8 }}>🚨 NOODINFORMATIE</div>
            <div style={{ fontSize:13, color:C.txt, marginBottom:3 }}>Hulpdiensten: <strong style={{color:C.red}}>112</strong></div>
            <div style={{ fontSize:13, color:C.txt, marginBottom:3 }}>Intern noodnummer: <span style={{fontFamily:C.M,color:C.acc}}>03/250.15.15</span></div>
            <div style={{ fontSize:13, color:C.txt, marginBottom:3 }}>Meldkamer productie: <span style={{fontFamily:C.M,color:C.acc}}>0497/51.50.95</span></div>
            <div style={{ fontSize:13, color:C.txt }}>Verzamelpunt: <strong>parking hoofdingang</strong></div>
          </Card>
          <Card style={{ marginBottom:24 }}>
            <div style={{ fontSize:13, color:C.dim, marginBottom:4 }}>Jouw contactpersoon bij Argex</div>
            <div style={{ fontSize:15, fontWeight:700, color:C.txt }}>Bert Verbraecken</div>
            <div style={{ fontSize:13, color:C.dim }}>Preventieadviseur</div>
          </Card>
          <Btn primary onClick={()=>setScreen('regels')}>→ Veiligheidsregels lezen</Btn>
        </div>
      )}

      {screen === 'regels' && (
        <div style={{ flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
          <div style={{ padding:'20px 20px 12px', borderBottom:`1px solid ${C.bdr}` }}>
            <div style={{ fontSize:16, fontWeight:700, color:C.txt }}>⚠️ Veiligheidsregels</div>
            <div style={{ fontSize:12, color:C.dim }}>Scroll tot het einde voor handtekening</div>
          </div>
          <div onScroll={e=>{ if(e.target.scrollTop + e.target.clientHeight >= e.target.scrollHeight - 20) setScrolled(true); }}
            style={{ flex:1, overflowY:'auto', padding:'16px 20px' }}>
            {regels.map((r,i)=>(
              <div key={i} style={{ display:'flex', gap:12, marginBottom:12 }}>
                <div style={{ width:24, height:24, borderRadius:12, background:C.accBg, border:`1px solid ${C.acc}44`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, color:C.acc, fontWeight:700, flexShrink:0 }}>{i+1}</div>
                <p style={{ fontSize:13, color:C.txt, lineHeight:1.6 }}>{r}</p>
              </div>
            ))}
          </div>
          <div style={{ padding:'14px 20px', borderTop:`1px solid ${C.bdr}` }}>
            <Btn primary onClick={()=>{ if(scrolled) setScreen('handtekening'); else alert('Scroll eerst tot het einde om door te gaan.'); }}>
              {scrolled ? '→ Naar handtekening' : '⬇ Scroll eerst volledig'}
            </Btn>
          </div>
        </div>
      )}

      {screen === 'handtekening' && (
        <div style={{ padding:24, flex:1, display:'flex', flexDirection:'column' }}>
          <div style={{ fontSize:16, fontWeight:700, color:C.txt, marginBottom:4 }}>✍️ Handtekening</div>
          <div style={{ fontSize:13, color:C.dim, marginBottom:20 }}>Ik bevestig de veiligheidsregels gelezen en begrepen te hebben.</div>
          <div style={{ height:140, background:C.card, border:`2px dashed ${signed?C.grn:C.bdrL}`, borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16, cursor:'pointer' }} onClick={()=>setSigned(true)}>
            {signed ? <div style={{ fontSize:28, color:C.grn }}>✅ Getekend</div> : <div style={{ fontSize:14, color:C.dim }}>Tik hier om te tekenen</div>}
          </div>
          {['Naam','Bedrijf','Reden bezoek'].map(lbl=>(
            <div key={lbl} style={{ marginBottom:12 }}>
              <div style={{ fontSize:11, color:C.dim, fontWeight:700, marginBottom:4 }}>{lbl.toUpperCase()}</div>
              <input style={{ width:'100%', padding:'10px 14px', background:C.card, border:`1px solid ${C.bdr}`, borderRadius:7, color:C.txt, fontSize:13, fontFamily:C.F, outline:'none' }} placeholder={lbl} />
            </div>
          ))}
          <Btn primary onClick={()=>{ if(signed) setScreen('dashboard'); else alert('Teken eerst het document.'); }}>✓ Inchecken</Btn>
        </div>
      )}

      {screen === 'dashboard' && (
        <div style={{ padding:24, flex:1 }}>
          <div style={{ textAlign:'center', marginBottom:24 }}>
            <div style={{ fontSize:40 }}>✅</div>
            <div style={{ fontSize:18, fontWeight:700, color:C.grn, marginTop:8 }}>Ingecheckt!</div>
            <div style={{ fontSize:13, color:C.dim, marginTop:4, fontFamily:C.M }}>09:47 — 22/03/2025</div>
          </div>
          <Card style={{ marginBottom:14, background:C.grnBg, border:`1px solid ${C.grn}44` }}>
            <div style={{ fontSize:12, color:C.grn, fontWeight:700, marginBottom:6 }}>JOUW TOEGANG VANDAAG</div>
            <div style={{ fontSize:13, color:C.txt }}>Zone: Draaitrommel — Productiehal</div>
            <div style={{ fontSize:13, color:C.txt }}>Contact: Bert Verbraecken</div>
          </Card>
          <Card style={{ background:C.accBg, border:`1px solid ${C.acc}44` }}>
            <div style={{ fontSize:13, fontWeight:700, color:C.acc, marginBottom:6 }}>🚨 Noodprocedure</div>
            <div style={{ fontSize:13, color:C.txt, lineHeight:1.6 }}>Bij alarm: verlaat onmiddellijk via dichtstbijzijnde nooduitgang → verzamel op hoofdparking → wacht op instructies.</div>
          </Card>
        </div>
      )}
    </MobileWrap>
  );
}

// ─── MOBILE ROUTER ───────────────────────────────────────────
function Mobile({ role, onLogout }) {
  if (role === 'werk')  return <MobWerknemer  onLogout={onLogout} />;
  if (role === 'nieuw') return <MobNieuw      onLogout={onLogout} />;
  if (role === 'ext')   return <MobExterne    onLogout={onLogout} />;
  return null;
}

// ─── APP ROOT ────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);
  if (!role) return <Login onLogin={setRole} />;
  const r = ROLES.find(x => x.id === role);
  if (r?.type === 'mobile') return <Mobile role={role} onLogout={() => setRole(null)} />;
  return <Desktop role={role} onLogout={() => setRole(null)} />;
}
