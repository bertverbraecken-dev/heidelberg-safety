import { useState } from "react";

// ─── BRAND ────────────────────────────────────────────────────────────────────
const HM = {
  green:"#009D57", greenDark:"#007A43", greenDeep:"#005C32",
  greenLight:"#E6F5EE", white:"#FFFFFF",
  gray900:"#1C1C1C", gray800:"#2E2E2E", gray700:"#484848",
  gray500:"#767676", gray300:"#C8C8C8", gray100:"#F0F0F0", gray50:"#F8FAF8",
  red:"#C0392B", redLight:"#FFF0EE", amber:"#D97706", amberLight:"#FFF8EE",
  blue:"#1565C0", blueLight:"#EEF4FF", bg:"#F4F6F4",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const USERS_DB = {
  "admin@heidelbergsafety.be":       { pw:"admin2026",       id:1, name:"Jan Vermeersch",      role:"admin",          avatar:"JV", site:"Antwerpen Noord", onboardingDone:true  },
  "leidinggevende@heidelbergsafety.be":{ pw:"leidinggevende2026", id:2, name:"Sara Bogaert",   role:"leidinggevende", avatar:"SB", site:"Antwerpen Noord", onboardingDone:true  },
  "werknemer@heidelbergsafety.be":   { pw:"werknemer2026",   id:3, name:"Mihai Ionescu",       role:"medewerker",     avatar:"MI", site:"Antwerpen Noord", onboardingDone:true  },
  "aannemer@heidelbergsafety.be":    { pw:"aannemer2026",    id:4, name:"Thomas Declercq",     role:"aannemer",       avatar:"TD", site:"Extern",          onboardingDone:true  },
  "nieuw@heidelbergsafety.be":       { pw:"nieuw2026",       id:5, name:"Nieuwe Medewerker",   role:"medewerker",     avatar:"NM", site:"Antwerpen Noord", onboardingDone:false },
};

const TEAM = [
  { id:3, name:"Mihai Ionescu",   avatar:"MI", functie:"Productie-operator",   opleidingen:[{naam:"Heftruck B+C",verval:"2025-04-10",ok:false},{naam:"VCA Basis",verval:"2027-01-15",ok:true},{naam:"EHBO",verval:"2026-06-01",ok:true}]},
  { id:5, name:"Piotr Kowalski",  avatar:"PK", functie:"Onderhoudstechnieker", opleidingen:[{naam:"Valbeveiliging",verval:"2025-11-05",ok:false},{naam:"VCA VOL",verval:"2026-09-10",ok:true},{naam:"Elektrisch BA4",verval:"2026-02-20",ok:true}]},
  { id:6, name:"Lena Martens",    avatar:"LM", functie:"Kwaliteitscontrole",   opleidingen:[{naam:"VCA VOL",verval:"2028-07-01",ok:true},{naam:"Heftruck B",verval:"2026-01-15",ok:true}]},
  { id:7, name:"Ahmed Benali",    avatar:"AB", functie:"Onderhoud elektrisch", opleidingen:[{naam:"Elektrisch BA4/BA5",verval:"2025-05-20",ok:false},{naam:"Gevaarlijke stoffen",verval:"2027-03-10",ok:true}]},
];

const MIJN_OPL = [
  {naam:"VCA Basis",        datum:"2022-01-15", verval:"2027-01-15", status:"ok"},
  {naam:"EHBO Level 1",     datum:"2024-06-01", verval:"2026-06-01", status:"ok"},
  {naam:"Heftruck B+C",     datum:"2023-04-10", verval:"2025-04-10", status:"verlopen"},
  {naam:"Brandbestrijding", datum:"2023-09-01", verval:"2025-09-01", status:"binnenkort"},
];

const VERTROUWENSPERSONEN = [
  {naam:"Karen Pieters", rol:"Vertrouwenspersoon intern",  tel:"0478 55 23 10", email:"k.pieters@heidelbergmaterials.com", desc:"Bereikbaar ma–vr 8u–17u. Vertrouwelijk gesprek mogelijk.", kleur:"#1565C0", init:"KP"},
  {naam:"Marc Declercq", rol:"Vertrouwenspersoon extern",  tel:"0474 88 01 34", email:"m.declercq@idewe.be",               desc:"Externe vertrouwenspersoon via IDEWE. NL/FR/EN.", kleur:"#1565C0", init:"MD"},
];
const EHBO = [
  {naam:"Sofie Vandenberghe", rol:"EHBO'er — Hal 1 & 2", tel:"0479 12 34 56", email:"s.vandenberghe@heidelbergmaterials.com", desc:"AED: ingang hal 1.", kleur:HM.green, init:"SV"},
  {naam:"Bram Wouters",       rol:"EHBO'er — Hal 3 & 4", tel:"0476 98 76 54", email:"b.wouters@heidelbergmaterials.com",      desc:"AED: naast kantine.", kleur:HM.green, init:"BW"},
  {naam:"Yasmine El Haddad",  rol:"EHBO'er — Kantoor",   tel:"0472 44 55 66", email:"y.elhaddad@heidelbergmaterials.com",    desc:"Ma/Wo/Vr aanwezig. AED: receptie.", kleur:HM.green, init:"YE"},
];

const TOOLBOXEN = [
  {id:1, titel:"Werken op hoogte",          duur:"20 min", cat:"Val & hoogte",       verplicht:true,  gevolgd:false, datum:null},
  {id:2, titel:"LOTO — Lockout/Tagout",     duur:"25 min", cat:"Machines & energie", verplicht:true,  gevolgd:true,  datum:"10 mrt 2025"},
  {id:3, titel:"Gevaarlijke stoffen",       duur:"30 min", cat:"Chemisch",           verplicht:true,  gevolgd:false, datum:null},
  {id:4, titel:"Heftruck & intern verkeer", duur:"20 min", cat:"Transport",          verplicht:false, gevolgd:true,  datum:"05 feb 2025"},
  {id:5, titel:"Brandveiligheid & BHV",     duur:"35 min", cat:"Brand & evacuatie",  verplicht:true,  gevolgd:false, datum:null},
];

const COMITE = [
  {id:1, datum:"12 feb 2025", titel:"CPBW vergadering Q1 2025", punten:["Incidentenrapport Q4 2024","Nieuwe VIK heftruck goedgekeurd","Actieplan geluid hal 3","Rondgangverslag goedgekeurd"]},
  {id:2, datum:"14 nov 2024", titel:"CPBW vergadering Q4 2024", punten:["Evaluatie toolbox-campagne","Ziekteverzuim besproken","Noodplan locatie B geüpdatst","Vragen medewerkers: ventilatie & parkeren"]},
  {id:3, datum:"22 aug 2024", titel:"CPBW vergadering Q3 2024", punten:["Jaarplan preventie 2025","Evaluatie EHBO-opleidingen","Nieuwe vertrouwenspersoon","Zomerrondgang resultaten"]},
];

const NOODPLAN = {
  stappen:[
    {nr:1,ico:"🔴",tit:"Alarm slaan",          txt:"Druk op het dichtstbijzijnde brandalarm of bel intern 333."},
    {nr:2,ico:"📢",tit:"Collega's verwittigen", txt:"Waarschuw collega's. Zorg dat niemand achterblijft."},
    {nr:3,ico:"🚪",tit:"Evacueren",             txt:"Neem de dichtstbijzijnde nooduitgang. Gebruik NOOIT de lift."},
    {nr:4,ico:"📍",tit:"Verzamelplaats",        txt:"Parkeerplaats hoofdingang — zone A (groen bord)."},
    {nr:5,ico:"👤",tit:"Aanwezigheid melden",   txt:"Meld je bij de ploegverantwoordelijke of BHV'er."},
    {nr:6,ico:"🚒",tit:"Wacht hulpdiensten",    txt:"Keer NIET terug tot hulpdiensten toestemming geven."},
  ],
};

// ─── BIBLIOTHEEK DATA ─────────────────────────────────────────────────────────
const BIBLIOTHEEK = [
  // PROCEDURES
  {id:1, cat:"Procedures", titel:"Procedure gevaarlijke stoffen — opslag & gebruik",    versie:"v2.1", datum:"jan 2025", auteur:"J. Vermeersch", tags:["MSDS","Chemisch","Opslag"],    beschrijving:"Procedure voor veilig werken met en opslaan van gevaarlijke stoffen conform REACH-wetgeving."},
  {id:2, cat:"Procedures", titel:"Procedure werken op hoogte — steigers & ladders",     versie:"v3.0", datum:"mrt 2025", auteur:"S. Bogaert",    tags:["Hoogte","Steiger","Val"],      beschrijving:"Verplichte procedure voor alle werkzaamheden op meer dan 1,5 meter hoogte."},
  {id:3, cat:"Procedures", titel:"Procedure LOTO — energiebronnen vergrendelen",        versie:"v1.4", datum:"feb 2025", auteur:"J. Vermeersch", tags:["LOTO","Machines","Energie"],   beschrijving:"Lockout/Tagout procedure voor het veiligstellen van machines voor onderhoud."},
  {id:4, cat:"Procedures", titel:"Procedure intern transport & heftruck",               versie:"v2.0", datum:"dec 2024", auteur:"S. Bogaert",    tags:["Heftruck","Transport","Hal"],  beschrijving:"Regels voor veilig intern transport met heftruck en andere transportmiddelen."},
  // HANDLEIDINGEN
  {id:5, cat:"Handleidingen", titel:"Handleiding persoonlijke beschermingsmiddelen",    versie:"v1.2", datum:"nov 2024", auteur:"J. Vermeersch", tags:["PBM","Helm","Handschoenen"],  beschrijving:"Overzicht van alle verplichte en aanbevolen PBM's per werkzone en taak."},
  {id:6, cat:"Handleidingen", titel:"Handleiding brandblussers — gebruik & onderhoud", versie:"v1.0", datum:"sep 2024", auteur:"S. Bogaert",    tags:["Brand","Blusmiddelen","BHV"],  beschrijving:"Praktische handleiding voor het gebruik van draagbare brandblussers."},
  {id:7, cat:"Handleidingen", titel:"Handleiding onboarding nieuwe medewerkers",       versie:"v2.3", datum:"jan 2025", auteur:"J. Vermeersch", tags:["Onboarding","Nieuw","Dag 1"],  beschrijving:"Stap-voor-stap handleiding voor de eerste werkdag — veiligheid, locaties en contacten."},
  // VIK
  {id:8,  cat:"VIK", titel:"VIK — Heftruck bedienen (type Toyota 8FB)",    versie:"v1.1", datum:"feb 2025", auteur:"S. Bogaert",    tags:["Heftruck","Hal","PBM"],      beschrijving:"Veiligheidsinstructiekaart voor het rijden met een elektrische heftruck."},
  {id:9,  cat:"VIK", titel:"VIK — Slijpen & zagen van metaal",             versie:"v2.0", datum:"jan 2025", auteur:"J. Vermeersch", tags:["Slijpen","Vonken","PBM"],     beschrijving:"Gevaren, maatregelen en verboden handelingen bij het bewerken van metaal."},
  {id:10, cat:"VIK", titel:"VIK — Werken met chemische reiniger",          versie:"v1.3", datum:"mrt 2025", auteur:"S. Bogaert",    tags:["Chemisch","Huid","Ogen"],     beschrijving:"Veiligheidsinstructies voor gebruik van alkalische reinigingsmiddelen."},
  {id:11, cat:"VIK", titel:"VIK — Elektrisch gereedschap",                 versie:"v1.0", datum:"dec 2024", auteur:"J. Vermeersch", tags:["Elektra","Gereedschap","BA4"],beschrijving:"Veilig gebruik van elektrisch handgereedschap: boormachines, slijpers, schroefmachines."},
  // WIK
  {id:12, cat:"WIK", titel:"WIK — Productiemachine type A opstarten",      versie:"v3.1", datum:"mrt 2025", auteur:"S. Bogaert",    tags:["Productie","Machine","SOP"],  beschrijving:"Stap-voor-stap werkinstructie voor het veilig opstarten van productielijn A."},
  {id:13, cat:"WIK", titel:"WIK — Hydrauliekfilter vervangen",             versie:"v1.2", datum:"feb 2025", auteur:"J. Vermeersch", tags:["Onderhoud","Hydrauliek","LOTO"],beschrijving:"Gedetailleerde werkinstructie voor het wisselen van het hydrauliekfilter."},
  {id:14, cat:"WIK", titel:"WIK — Dagelijks onderhoud heftruck",           versie:"v2.0", datum:"jan 2025", auteur:"S. Bogaert",    tags:["Heftruck","Onderhoud","Check"],beschrijving:"Dagelijkse controles en klein onderhoud van de elektrische heftruck."},
];

// ─── INCIDENTEN DATA ──────────────────────────────────────────────────────────
const INCIDENT_TYPES = [
  {id:"gevaarlijk", ico:"⚠️", label:"Gevaarlijke situatie",  kleur:HM.amber,  bg:HM.amberLight, desc:"Gevaar of bijna-ongeval dat letsel had kunnen veroorzaken maar niet heeft."},
  {id:"ongeval",    ico:"🚨", label:"Ongeval met letsel",     kleur:HM.red,    bg:HM.redLight,   desc:"Incident waarbij een persoon gewond is geraakt, ook bij licht letsel."},
  {id:"materieel",  ico:"🔧", label:"Materiële schade",       kleur:HM.blue,   bg:HM.blueLight,  desc:"Schade aan machines, installaties, voertuigen of gebouwen zonder letsel."},
];

const ERNST_NIVEAUS = [
  {id:"laag",   label:"Laag",    kleur:HM.green, desc:"Minimaal gevaar of schade, geen letsel"},
  {id:"matig",  label:"Matig",   kleur:HM.amber, desc:"Beperkt letsel of schade, beheersbaar"},
  {id:"hoog",   label:"Hoog",    kleur:HM.red,   desc:"Ernstig letsel of grote schade"},
  {id:"kritiek",label:"Kritiek", kleur:"#7B1FA2", desc:"Levensbedreigend of catastrofale schade"},
];

const OORZAKEN = ["Menselijke fout","Onvoldoende instructie/opleiding","Defect materieel","Onveilige omstandigheid","Ontbrekende PBM's","Procedure niet gevolgd","Tijdsdruk","Communicatiefout","Andere"];

const MOCK_MELDINGEN = [
  {id:1, type:"gevaarlijk", titel:"Olievlek gangpad hal 3",         ernst:"matig", status:"afgehandeld", datum:"10 mrt 2025", melder:"Mihai Ionescu",   locatie:"Hal 3 — gangpad B", oorzaak:"Onveilige omstandigheid", actie:"Lek gestopt, vloer gereinigd, preventieve check alle leidingen", verantwoordelijke:"Sara Bogaert",    deadline:"17 mrt 2025"},
  {id:2, type:"ongeval",    titel:"Snijwond rechterhand slijpen",   ernst:"matig", status:"onderzoek",   datum:"08 mrt 2025", melder:"Piotr Kowalski",  locatie:"Hal 2 — slijppost",  oorzaak:"Ontbrekende PBM's",      actie:"EHBO verleend, snijwerende handschoenen verplicht gesteld",    verantwoordelijke:"Jan Vermeersch",   deadline:"15 mrt 2025"},
  {id:3, type:"materieel",  titel:"Vorkheftruck raakt pallet rek",  ernst:"laag",  status:"gemeld",      datum:"12 mrt 2025", melder:"Thomas Declercq", locatie:"Magazijn — rij C",   oorzaak:"Menselijke fout",        actie:"Inspectie rek gepland, chauffeur extra instructie",             verantwoordelijke:"Sara Bogaert",    deadline:"19 mrt 2025"},
];

const ONBOARDING_STAPPEN = [
  {id:"huisregels",ico:"📜",tit:"Huisregels & Gedragscode",  desc:"Lees en bevestig de Heidelberg Safety bedrijfsregels."},
  {id:"noodplan",  ico:"🚨",tit:"Noodplan & Evacuatieplan",  desc:"Ken de evacuatieroute en noodnummers van onze site."},
  {id:"contacten", ico:"🩺",tit:"EHBO & Vertrouwenspersonen",desc:"Maak kennis met je contactpersonen."},
  {id:"toolbox",   ico:"🎬",tit:"Introductietoolbox",        desc:"Verplichte veiligheidstoolbox volgen en tekenen."},
  {id:"vik",       ico:"📋",tit:"VIK & WIK van jouw functie",desc:"Lees de veiligheidsinstructies voor jouw taken."},
  {id:"quiz",      ico:"🧠",tit:"Kennisquiz",                desc:"5 vragen om je onboarding af te ronden."},
];
const QUIZ=[
  {v:"Wat is het interne noodnummer?",              opts:["222","333","444","112"],                                juist:1},
  {v:"Waar is de verzamelplaats bij evacuatie?",    opts:["Kantine","Hal 3","Parking zone A","Receptie"],         juist:2},
  {v:"Wat doe je EERST bij een incident?",          opts:["Doorgaan","Melden aan leidinggevende","Foto nemen","Niets"], juist:1},
  {v:"Wat betekent LOTO?",                          opts:["Lock Out Tag Out","Light Off Turn Off","Load On Take Over","Line Of Training"], juist:0},
  {v:"Waar vind je de AED in hal 1?",              opts:["Kantine","Magazijn","Ingang hal 1","Directiekantoor"], juist:2},
];

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css=`
@import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&family=Source+Serif+4:wght@700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{background:#F4F6F4;font-family:'Source Sans 3',sans-serif;}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
.fu{animation:fadeUp 0.25s ease forwards;}
input,select,textarea{outline:none;font-family:inherit;}
input:focus,select:focus,textarea:focus{border-color:#009D57!important;box-shadow:0 0 0 3px rgba(0,157,87,0.1)!important;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:#F4F6F4;}
::-webkit-scrollbar-thumb{background:#C8C8C8;border-radius:3px;}
select option{background:#fff;color:#1C1C1C;}
.rh:hover{background:#EDF7F2!important;cursor:pointer;}
.bh{transition:all .15s;} .bh:hover{filter:brightness(0.91);transform:translateY(-1px);}
`;

// ─── UI BOUWSTENEN ─────────────────────────────────────────────────────────────
const HLogo=({s=32})=>(
  <svg width={s} height={s} viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="8" fill="#009D57"/>
    <rect x="10" y="8" width="6" height="24" rx="3" fill="white"/>
    <rect x="10" y="18" width="13" height="6" rx="3" fill="white"/>
    <path d="M20 18 Q30 16 30 25 Q30 32 23 32 L20 32 L20 26 Q24 26 24 25 Q24 22 20 22Z" fill="white"/>
  </svg>
);
const Av=({i,s=36,c=HM.green})=>(<div style={{width:s,height:s,borderRadius:"50%",background:c+"22",border:`2px solid ${c}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:s*.3,fontWeight:700,color:c,flexShrink:0}}>{i}</div>);
const Tag=({label,color=HM.green})=>(<span style={{fontSize:11,fontWeight:700,padding:"3px 9px",borderRadius:4,background:color+"18",color,letterSpacing:".02em",whiteSpace:"nowrap"}}>{label}</span>);
const Card=({children,style={},onClick,className=""})=>(<div className={className} onClick={onClick} style={{background:HM.white,borderRadius:10,border:`1px solid #E0E8E2`,boxShadow:"0 1px 3px rgba(0,80,40,0.05)",padding:20,...style}}>{children}</div>);
const SectionHead=({children,sub,right})=>(<div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:22}}><div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:4,height:26,background:HM.green,borderRadius:2}}/><div><h2 style={{fontFamily:"'Source Serif 4',serif",fontSize:19,fontWeight:800,color:HM.gray900,letterSpacing:"-0.02em"}}>{children}</h2>{sub&&<div style={{fontSize:12,color:HM.gray500,marginTop:2}}>{sub}</div>}</div></div>{right&&<div>{right}</div>}</div>);
const Btn=({onClick,children,variant="primary",disabled,style:sx={}})=>{const v={primary:{background:disabled?"#aaa":HM.green,color:HM.white,border:"none"},ghost:{background:"transparent",color:HM.gray700,border:`1.5px solid ${HM.gray300}`},danger:{background:HM.redLight,color:HM.red,border:`1px solid ${HM.red}44`},white:{background:HM.white,color:HM.green,border:`1.5px solid ${HM.green}`}};return(<button onClick={onClick} disabled={disabled} className="bh" style={{padding:"9px 18px",borderRadius:6,cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",fontWeight:700,fontSize:13,...v[variant],...sx}}>{children}</button>);};
const Inp=({label,type="text",value,onChange,placeholder,rows})=>(<div style={{marginBottom:14}}>{label&&<div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:5}}>{label}</div>}{rows?<textarea value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"10px 13px",color:HM.gray900,fontSize:13,lineHeight:1.6,resize:"vertical"}}/>:<input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"10px 13px",color:HM.gray900,fontSize:13}}/>}</div>);
const Sel=({label,value,onChange,options})=>(<div style={{marginBottom:14}}>{label&&<div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:5}}>{label}</div>}<select value={value} onChange={e=>onChange(e.target.value)} style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"10px 13px",color:HM.gray900,fontSize:13,background:HM.white,cursor:"pointer"}}>{options.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}</select></div>);

// ─── LOGIN ─────────────────────────────────────────────────────────────────────
function Login({onLogin}){
  const [email,setEmail]=useState(""); const [pw,setPw]=useState("");
  const [err,setErr]=useState(""); const [loading,setLoading]=useState(false);
  const go=async()=>{setErr("");if(!email||!pw){setErr("Vul e-mail en wachtwoord in.");return;}setLoading(true);await new Promise(r=>setTimeout(r,700));const u=USERS_DB[email.toLowerCase()];if(!u||u.pw!==pw){setErr("Ongeldige combinatie.");setLoading(false);return;}setLoading(false);onLogin({...u,email:email.toLowerCase()});};
  return(
    <div style={{minHeight:"100vh",background:`linear-gradient(150deg,${HM.greenDeep} 0%,${HM.greenDark} 60%,${HM.green} 100%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div className="fu" style={{width:"100%",maxWidth:430}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:14,background:"rgba(255,255,255,0.13)",backdropFilter:"blur(10px)",borderRadius:14,padding:"14px 26px",border:"1px solid rgba(255,255,255,0.2)"}}>
            <HLogo s={42}/><div style={{textAlign:"left"}}><div style={{fontFamily:"'Source Serif 4',serif",fontSize:22,fontWeight:800,color:HM.white,lineHeight:1}}>Heidelberg Safety</div><div style={{fontSize:12,color:"rgba(255,255,255,0.65)",marginTop:3}}>Heidelberg Materials · Antwerpen Noord</div></div>
          </div>
        </div>
        <div style={{background:HM.white,borderRadius:14,padding:30,boxShadow:"0 20px 60px rgba(0,50,25,0.35)"}}>
          <div style={{fontFamily:"'Source Serif 4',serif",fontSize:17,fontWeight:800,color:HM.gray900,marginBottom:22}}>Aanmelden</div>
          {[["E-mailadres","email",email,setEmail,"naam@heidelbergmaterials.com"],["Wachtwoord","password",pw,setPw,"••••••••"]].map(([l,t,v,s,p])=>(
            <div key={l} style={{marginBottom:14}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:5}}>{l}</div><input type={t} value={v} onChange={e=>s(e.target.value)} placeholder={p} style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"11px 13px",color:HM.gray900,fontSize:14}}/></div>
          ))}
          {err&&<div style={{fontSize:13,color:HM.red,marginBottom:12,padding:"9px 13px",background:HM.redLight,borderRadius:6}}>⚠ {err}</div>}
          <button onClick={go} disabled={loading} className="bh" style={{width:"100%",padding:12,background:loading?"#aaa":HM.green,color:HM.white,border:"none",borderRadius:7,fontFamily:"'Source Serif 4',serif",fontWeight:800,fontSize:15,cursor:loading?"not-allowed":"pointer"}}>{loading?"Aanmelden…":"Aanmelden →"}</button>
          <div style={{marginTop:20}}>
            <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:8}}>🔑 Klik om in te loggen</div>
            {[
              ["admin@heidelbergsafety.be","admin2026","Admin","#005C32"],
              ["leidinggevende@heidelbergsafety.be","leidinggevende2026","Leidinggevende","#1565C0"],
              ["werknemer@heidelbergsafety.be","werknemer2026","Werknemer","#2E7D32"],
              ["aannemer@heidelbergsafety.be","aannemer2026","Aannemer / Extern","#E65100"],
              ["nieuw@heidelbergsafety.be","nieuw2026","Nieuwe medewerker","#6A1B9A"],
            ].map(([e,p,r,c])=>(
              <div key={e} onClick={()=>{setEmail(e);setPw(p);}} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",borderRadius:8,marginBottom:6,cursor:"pointer",border:`1.5px solid ${c}22`,background:email===e?c+"12":"#fafafa",transition:"all .15s"}}
                onMouseEnter={ev=>ev.currentTarget.style.background=c+"12"}
                onMouseLeave={ev=>ev.currentTarget.style.background=email===e?c+"12":"#fafafa"}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:c+"22",border:`2px solid ${c}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,color:c,flexShrink:0}}>{r.substring(0,2).toUpperCase()}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:700,color:"#1C1C1C"}}>{r}</div>
                    <div style={{fontSize:11,color:"#767676"}}>{e}</div>
                  </div>
                </div>
                <div style={{fontSize:11,color:c,fontWeight:700,background:c+"15",padding:"3px 9px",borderRadius:4}}>
                  {email===e?"✓ Geselecteerd":"Klik"}
                </div>
              </div>
            ))}
            <div style={{fontSize:11,color:"#aaa",textAlign:"center",marginTop:8}}>Klik op een account, dan op Aanmelden</div>
          </div>
        </div>
        <div style={{textAlign:"center",marginTop:14,fontSize:12,color:"rgba(255,255,255,0.4)"}}>🔒 HTTPS beveiligd · Alleen bevoegde gebruikers</div>
      </div>
    </div>
  );
}

// ─── ONBOARDING ────────────────────────────────────────────────────────────────
function Onboarding({user,onComplete}){
  const [stap,setStap]=useState(0); const [gedaan,setGedaan]=useState({});
  const [naam,setNaam]=useState(""); const [quizAntw,setQuizAntw]=useState({}); const [quizDone,setQuizDone]=useState(false);
  const h=ONBOARDING_STAPPEN[stap]; const score=Object.entries(quizAntw).filter(([i,a])=>QUIZ[+i].juist===a).length;
  const bevestig=()=>{setGedaan(p=>({...p,[h.id]:true}));if(stap<ONBOARDING_STAPPEN.length-1)setStap(s=>s+1);};
  return(
    <div style={{minHeight:"100vh",background:HM.bg}}>
      <div style={{background:HM.green,padding:"0 20px",height:54,display:"flex",alignItems:"center",gap:12}}><HLogo s={32}/><div><div style={{fontFamily:"'Source Serif 4',serif",fontSize:15,fontWeight:800,color:HM.white}}>Heidelberg Safety</div><div style={{fontSize:11,color:"rgba(255,255,255,0.7)"}}>Onboarding · Welkom, {user.name.split(" ")[0]}</div></div></div>
      <div style={{maxWidth:580,margin:"0 auto",padding:"28px 20px"}}>
        <div style={{marginBottom:24}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:HM.gray500,marginBottom:6}}><span>Stap {stap+1} van {ONBOARDING_STAPPEN.length}</span><span style={{color:HM.green,fontWeight:700}}>{Math.round((Object.keys(gedaan).length/ONBOARDING_STAPPEN.length)*100)}% voltooid</span></div>
          <div style={{height:7,background:"#D5EDE3",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${(Object.keys(gedaan).length/ONBOARDING_STAPPEN.length)*100}%`,background:HM.green,borderRadius:4,transition:"width .4s"}}/></div>
          <div style={{display:"flex",gap:5,marginTop:10}}>{ONBOARDING_STAPPEN.map((s,i)=><div key={s.id} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}><div style={{width:22,height:22,borderRadius:"50%",background:gedaan[s.id]?HM.green:i===stap?HM.greenLight:"#fff",border:`2px solid ${gedaan[s.id]?HM.green:i===stap?HM.green:HM.gray300}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:gedaan[s.id]?HM.white:i===stap?HM.green:HM.gray300}}>{gedaan[s.id]?"✓":i+1}</div><span style={{fontSize:8,color:gedaan[s.id]?HM.green:i===stap?HM.green:HM.gray300,fontWeight:700,textTransform:"uppercase",textAlign:"center"}}>{s.tit.split(" ")[0].substring(0,6)}</span></div>)}</div>
        </div>
        <Card style={{marginBottom:16}}>
          <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:18,paddingBottom:14,borderBottom:`1px solid ${HM.gray100}`}}>
            <div style={{width:48,height:48,borderRadius:10,background:HM.greenLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>{h.ico}</div>
            <div><div style={{fontFamily:"'Source Serif 4',serif",fontSize:17,fontWeight:800,color:HM.gray900}}>{h.tit}</div><div style={{fontSize:13,color:HM.gray500,marginTop:2}}>{h.desc}</div></div>
          </div>
          {h.id==="huisregels"&&(<div><div style={{background:HM.gray50,borderRadius:8,padding:14,fontSize:13,color:HM.gray700,lineHeight:1.85,marginBottom:14,maxHeight:190,overflowY:"auto",border:`1px solid ${HM.gray100}`}}>{["Draag altijd verplichte PBM's in aangewezen zones.","Meld elk incident, hoe klein ook, onmiddellijk.","Geen gsm tijdens het bedienen van machines.","Respecteer alle collega's — zero tolerance voor pesten of agressie.","Roken enkel in de aangeduide rookzone buiten het gebouw.","Verlaat je werkpost altijd netjes en veiliggesteld.","Bij twijfel over veiligheid: STOP en vraag advies.","Zero tolerance voor alcohol en drugs op de werkvloer."].map((r,i)=><div key={i} style={{paddingBottom:6,paddingTop:i>0?6:0,borderBottom:i<7?`1px solid ${HM.gray100}`:"none"}}>{i+1}. {r}</div>)}</div><Inp label="Digitale handtekening — typ je volledige naam" value={naam} onChange={setNaam} placeholder="Volledige naam"/><Btn onClick={bevestig} disabled={naam.trim().length<3}>✅ Bevestigen & volgende stap</Btn></div>)}
          {h.id==="noodplan"&&(<div><div style={{display:"flex",gap:10,marginBottom:14}}>{[["112","Hulpdiensten",HM.red],["333","Intern noodnum.",HM.green]].map(([n,l,c])=><div key={n} style={{flex:1,background:c+"12",border:`2px solid ${c}33`,borderRadius:9,padding:"12px 14px",textAlign:"center"}}><div style={{fontSize:11,fontWeight:700,color:c,textTransform:"uppercase"}}>{l}</div><div style={{fontSize:32,fontWeight:800,color:c,fontFamily:"'Source Serif 4',serif"}}>{n}</div></div>)}</div>{NOODPLAN.stappen.map(s=><div key={s.nr} style={{display:"flex",gap:10,alignItems:"flex-start",background:HM.gray50,borderRadius:7,padding:"10px 12px",marginBottom:7,border:`1px solid ${HM.gray100}`}}><span style={{fontSize:18,flexShrink:0}}>{s.ico}</span><div><div style={{fontSize:13,fontWeight:700,color:HM.gray900,marginBottom:1}}>Stap {s.nr}: {s.tit}</div><div style={{fontSize:12,color:HM.gray500}}>{s.txt}</div></div></div>)}<Btn onClick={bevestig} style={{marginTop:6}}>✅ Noodplan begrepen</Btn></div>)}
          {h.id==="contacten"&&(<div>{[["EHBO'ers",EHBO],["Vertrouwenspersonen",VERTROUWENSPERSONEN]].map(([t,l])=><div key={t} style={{marginBottom:14}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:8}}>{t}</div>{l.map(p=><div key={p.naam} style={{display:"flex",gap:10,alignItems:"center",background:HM.gray50,borderRadius:8,padding:"10px 12px",marginBottom:7,border:`1px solid ${HM.gray100}`}}><Av i={p.init} s={38} c={p.kleur}/><div><div style={{fontSize:13,fontWeight:700,color:HM.gray900}}>{p.naam}</div><div style={{fontSize:11,color:p.kleur,fontWeight:600}}>{p.rol}</div><div style={{fontSize:12,color:HM.gray500}}>📞 {p.tel}</div></div></div>)}</div>)}<Btn onClick={bevestig}>✅ Kennisgemaakt</Btn></div>)}
          {h.id==="toolbox"&&(<div><div style={{background:HM.gray50,borderRadius:8,padding:14,marginBottom:14,border:`1px solid ${HM.gray100}`}}><div style={{fontWeight:700,color:HM.gray900,marginBottom:8}}>🎬 Introductietoolbox — Veiligheid dag 1 (20 min)</div>{["PBM's: wat, wanneer en hoe.","Gevaarlijke zones en signalisatie.","Wat te doen bij een incident.","Jouw rechten en plichten rond veiligheid.","Wie bereik je voor veiligheidsvragen?"].map((p,i)=><div key={i} style={{fontSize:13,color:HM.gray700,paddingBottom:5,borderBottom:i<4?`1px solid ${HM.gray100}`:"none"}}>{i+1}. {p}</div>)}<div style={{background:HM.greenLight,borderRadius:6,padding:"9px 12px",marginTop:10,fontSize:12,color:HM.greenDark}}>✅ Echte app: video + automatische voortgang + digitale handtekening.</div></div><Btn onClick={bevestig}>✍ Toolbox gevolgd & ondertekend</Btn></div>)}
          {h.id==="vik"&&(<div>{[["📋","VIK — Veiligheidsinstructiekaart Operator","PBM-gebruik, gevaren en verboden handelingen."],["🔧","WIK — Werkinstructiekaart productielijn","Stap-voor-stap werkvoorschriften voor jouw taken."]].map(([ico,t,d])=><div key={t} style={{background:HM.gray50,borderRadius:8,padding:"12px 14px",marginBottom:9,display:"flex",gap:10,border:`1px solid ${HM.gray100}`}}><span style={{fontSize:22}}>{ico}</span><div><div style={{fontSize:13,fontWeight:700,color:HM.gray900,marginBottom:2}}>{t}</div><div style={{fontSize:12,color:HM.gray500}}>{d}</div><div style={{fontSize:11,color:HM.green,marginTop:5,fontWeight:600}}>→ Echte app: PDF openen en lezen</div></div></div>)}<Btn onClick={bevestig}>✅ VIK & WIK gelezen</Btn></div>)}
          {h.id==="quiz"&&!quizDone&&(<div>{QUIZ.map((q,i)=><div key={i} style={{marginBottom:16}}><div style={{fontSize:13,fontWeight:700,color:HM.gray900,marginBottom:7}}>{i+1}. {q.v}</div><div style={{display:"flex",flexDirection:"column",gap:5}}>{q.opts.map((o,j)=><div key={j} onClick={()=>setQuizAntw(p=>({...p,[i]:j}))} style={{padding:"9px 13px",borderRadius:7,cursor:"pointer",fontSize:13,transition:"all .15s",background:quizAntw[i]===j?HM.greenLight:HM.gray50,border:`1.5px solid ${quizAntw[i]===j?HM.green:HM.gray300}`,color:quizAntw[i]===j?HM.greenDark:HM.gray700,fontWeight:quizAntw[i]===j?700:400}}>{["A","B","C","D"][j]}. {o}</div>)}</div></div>)}<Btn onClick={()=>setQuizDone(true)} disabled={Object.keys(quizAntw).length<QUIZ.length}>📊 Resultaat bekijken</Btn></div>)}
          {h.id==="quiz"&&quizDone&&(<div style={{textAlign:"center",padding:"12px 0"}}><div style={{fontSize:48,marginBottom:10}}>{score>=4?"🎉":"📚"}</div><div style={{fontFamily:"'Source Serif 4',serif",fontSize:26,fontWeight:800,color:score>=4?HM.green:HM.amber,marginBottom:8}}>{score}/5 correct</div><div style={{fontSize:14,color:HM.gray500,marginBottom:20}}>{score===5?"Uitstekend! Je kent de Heidelberg Safety regels perfect.":score>=3?"Goed resultaat! Je bent klaar om veilig te starten.":"Bekijk het noodplan en de huisregels nog eens."}</div>{score>=3?<Btn onClick={onComplete}>🚀 Onboarding voltooien & app openen</Btn>:<Btn variant="ghost" onClick={()=>{setQuizDone(false);setQuizAntw({});}}>🔄 Quiz opnieuw</Btn>}</div>)}
        </Card>
      </div>
    </div>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({user,setTab}){
  const isLead=user.role==="leidinggevende"||user.role==="admin";
  const snelLinks=[
    {ico:"🩺",lbl:"EHBO & Contacten",tab:"contacten"},
    {ico:"🚨",lbl:"Noodplan",tab:"noodplan"},
    {ico:"📚",lbl:"Bibliotheek",tab:"bibliotheek"},
    {ico:"⚠️",lbl:"Incident melden",tab:"incidenten"},
  ];
  return(
    <div className="fu">
      <SectionHead sub={`Welkom, ${user.name.split(" ")[0]} · Site Antwerpen Noord`}>Dashboard</SectionHead>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:22}}>
        {[{v:TOOLBOXEN.filter(t=>!t.gevolgd&&t.verplicht).length,l:"Toolboxen te volgen",c:TOOLBOXEN.filter(t=>!t.gevolgd&&t.verplicht).length>0?HM.red:HM.green,ico:"🎬"},{v:MIJN_OPL.filter(o=>o.status==="ok").length,l:"Certificaten geldig",c:HM.green,ico:"✅"},{v:MIJN_OPL.filter(o=>o.status!=="ok").length,l:"Verlopen/binnenkort",c:HM.amber,ico:"⚠"},{v:47,l:"Dagen zonder ongeval",c:HM.blue,ico:"🛡"}].map(s=>(
          <Card key={s.l} style={{borderLeft:`4px solid ${s.c}`}}><div style={{fontSize:11,color:HM.gray500,marginBottom:4}}>{s.ico} {s.l}</div><div style={{fontSize:28,fontWeight:800,color:s.c,fontFamily:"'Source Serif 4',serif"}}>{s.v}</div></Card>
        ))}
      </div>
      <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Snelle toegang</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginBottom:22}}>
        {snelLinks.map(({ico,lbl,tab})=>(
          <Card key={lbl} className="rh" onClick={()=>setTab(tab)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",cursor:"pointer"}}>
            <div style={{width:34,height:34,borderRadius:8,background:HM.greenLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>{ico}</div>
            <span style={{fontSize:13,fontWeight:600,color:HM.gray800}}>{lbl}</span>
            <span style={{marginLeft:"auto",color:HM.gray300,fontSize:14}}>→</span>
          </Card>
        ))}
      </div>
      {isLead&&(<><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Open incidenten</div>
      <Card style={{marginBottom:16}}>
        {MOCK_MELDINGEN.filter(m=>m.status!=="afgehandeld").map(m=>{const t=INCIDENT_TYPES.find(x=>x.id===m.type);return(<div key={m.id} style={{display:"flex",gap:12,alignItems:"center",padding:"10px 0",borderBottom:`1px solid ${HM.gray100}`}}><div style={{width:34,height:34,borderRadius:8,background:t.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0}}>{t.ico}</div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:HM.gray900}}>{m.titel}</div><div style={{fontSize:11,color:HM.gray500}}>{m.datum} · {m.locatie}</div></div><Tag label={m.status==="onderzoek"?"In onderzoek":"Gemeld"} color={m.status==="onderzoek"?HM.blue:HM.amber}/></div>);})}</Card>
      <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Vervallende certificaten</div>
      <Card>{TEAM.map(m=>{const nok=m.opleidingen.filter(o=>!o.ok);if(!nok.length)return null;return(<div key={m.id} style={{marginBottom:10,paddingBottom:10,borderBottom:`1px solid ${HM.gray100}`}}><div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}><Av i={m.avatar} s={26} c={HM.amber}/><span style={{fontSize:13,fontWeight:700,color:HM.gray900}}>{m.naam}</span></div>{nok.map(o=><div key={o.naam} style={{marginLeft:34,fontSize:12,color:HM.red}}>⚠ {o.naam} — vervallen op {o.verval}</div>)}</div>);})}</Card></>)}
    </div>
  );
}

// ─── BIBLIOTHEEK ──────────────────────────────────────────────────────────────
function Bibliotheek(){
  const [actieveCat,setActieveCat]=useState("Alles");
  const [zoek,setZoek]=useState("");
  const [geselecteerd,setGeselecteerd]=useState(null);
  const CATS=["Alles","Procedures","Handleidingen","VIK","WIK"];
  const CAT_ICONS={"Procedures":"📋","Handleidingen":"📖","VIK":"🛡","WIK":"🔧"};
  const CAT_DESC={"Procedures":"Verplichte stappen voor risicovolle activiteiten","Handleidingen":"Praktische gidsen voor materiaal en situaties","VIK":"Veiligheidsinstructiekaarten per taak","WIK":"Werkinstructiekaarten — stap voor stap"};

  const gefilterd=BIBLIOTHEEK.filter(d=>{
    if(actieveCat!=="Alles"&&d.cat!==actieveCat)return false;
    if(zoek&&!d.titel.toLowerCase().includes(zoek.toLowerCase())&&!d.tags.some(t=>t.toLowerCase().includes(zoek.toLowerCase())))return false;
    return true;
  });

  if(geselecteerd){
    const d=BIBLIOTHEEK.find(x=>x.id===geselecteerd);
    return(
      <div className="fu">
        <button onClick={()=>setGeselecteerd(null)} style={{background:"transparent",border:`1px solid ${HM.gray300}`,color:HM.gray700,padding:"7px 13px",borderRadius:7,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:20}}>← Terug naar bibliotheek</button>
        <Card>
          <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:18,paddingBottom:16,borderBottom:`1px solid ${HM.gray100}`}}>
            <div style={{width:52,height:52,borderRadius:10,background:HM.greenLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>{CAT_ICONS[d.cat]}</div>
            <div style={{flex:1}}>
              <Tag label={d.cat}/><div style={{fontFamily:"'Source Serif 4',serif",fontSize:18,fontWeight:800,color:HM.gray900,marginTop:6,marginBottom:4}}>{d.titel}</div>
              <div style={{display:"flex",gap:10,fontSize:12,color:HM.gray500,flexWrap:"wrap"}}><span>Versie: <strong>{d.versie}</strong></span><span>Gepubliceerd: <strong>{d.datum}</strong></span><span>Auteur: <strong>{d.auteur}</strong></span></div>
            </div>
          </div>
          <div style={{fontSize:14,color:HM.gray700,lineHeight:1.7,marginBottom:18}}>{d.beschrijving}</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:18}}>{d.tags.map(t=><Tag key={t} label={t} color={HM.blue}/>)}</div>
          <div style={{background:HM.greenLight,borderRadius:9,padding:18,border:`1px solid ${HM.green}33`,textAlign:"center"}}>
            <div style={{fontSize:32,marginBottom:8}}>📄</div>
            <div style={{fontSize:14,fontWeight:700,color:HM.greenDark,marginBottom:4}}>{d.titel}</div>
            <div style={{fontSize:12,color:HM.gray500,marginBottom:14}}>PDF document · In de echte app kun je dit document openen, lezen en downloaden.</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
              <Btn>📄 Document openen</Btn>
              <Btn variant="white">⬇ Downloaden</Btn>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return(
    <div className="fu">
      <SectionHead sub={`${BIBLIOTHEEK.length} documenten beschikbaar`}>Documentenbibliotheek</SectionHead>
      {/* Categorieën */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginBottom:20}}>
        {CATS.filter(c=>c!=="Alles").map(c=>(
          <Card key={c} className="rh" onClick={()=>setActieveCat(actieveCat===c?"Alles":c)} style={{padding:"12px 16px",borderLeft:`4px solid ${actieveCat===c?HM.green:HM.gray300}`,background:actieveCat===c?HM.greenLight:HM.white}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontSize:22}}>{CAT_ICONS[c]}</span>
              <div><div style={{fontSize:13,fontWeight:700,color:actieveCat===c?HM.greenDark:HM.gray900}}>{c}</div><div style={{fontSize:11,color:HM.gray500}}>{BIBLIOTHEEK.filter(d=>d.cat===c).length} doc. · {CAT_DESC[c]}</div></div>
            </div>
          </Card>
        ))}
      </div>
      {/* Zoeken */}
      <div style={{position:"relative",marginBottom:16}}>
        <span style={{position:"absolute",left:13,top:"50%",transform:"translateY(-50%)",color:HM.gray400,fontSize:14}}>🔍</span>
        <input value={zoek} onChange={e=>setZoek(e.target.value)} placeholder="Zoek op titel of trefwoord…" style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:8,padding:"10px 12px 10px 36px",color:HM.gray900,fontSize:13}}/>
      </div>
      {/* Filter chip */}
      {actieveCat!=="Alles"&&<div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}><Tag label={actieveCat}/><button onClick={()=>setActieveCat("Alles")} style={{fontSize:12,color:HM.gray500,background:"transparent",border:"none",cursor:"pointer"}}>× wis filter</button></div>}
      {/* Documenten */}
      <div style={{display:"flex",flexDirection:"column",gap:7}}>
        {gefilterd.length===0&&<div style={{textAlign:"center",padding:28,color:HM.gray500,fontSize:14}}>Geen documenten gevonden.</div>}
        {gefilterd.map(d=>(
          <Card key={d.id} className="rh" onClick={()=>setGeselecteerd(d.id)} style={{padding:"13px 16px"}}>
            <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:38,height:38,borderRadius:8,background:HM.greenLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0}}>{CAT_ICONS[d.cat]}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}>
                  <div style={{fontSize:14,fontWeight:600,color:HM.gray900,flex:1}}>{d.titel}</div>
                  <Tag label={d.cat}/>
                </div>
                <div style={{fontSize:11,color:HM.gray500,marginTop:3}}>{d.versie} · {d.datum} · {d.auteur}</div>
                <div style={{display:"flex",gap:5,marginTop:6,flexWrap:"wrap"}}>{d.tags.map(t=><Tag key={t} label={t} color={HM.blue}/>)}</div>
              </div>
              <span style={{color:HM.gray300,fontSize:16,flexShrink:0}}>→</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── INCIDENTEN ────────────────────────────────────────────────────────────────
function Incidenten({user}){
  const [view,setView]=useState("lijst"); // lijst | nieuw | detail
  const [meldingen,setMeldingen]=useState(MOCK_MELDINGEN);
  const [detailId,setDetailId]=useState(null);
  const [filter,setFilter]=useState("alles");

  // Nieuw meldingsformulier state
  const leegFormulier={type:"",ernst:"matig",datum:new Date().toISOString().split("T")[0],tijd:"",locatie:"",beschrijving:"",letsel:"",getuigen:"",materieleSchade:"",directeActie:"",oorzaak:"",corrigerendeActie:"",verantwoordelijke:"",deadline:"",fotosBeschikbaar:false};
  const [form,setForm]=useState(leegFormulier);
  const [stap,setStap]=useState(0); // 0=type, 1=details, 2=analyse, 3=bevestiging
  const set=k=>v=>setForm(p=>({...p,[k]:v}));

  const verstuurMelding=()=>{
    const t=INCIDENT_TYPES.find(x=>x.id===form.type);
    const nieuw={id:meldingen.length+1,...form,status:"gemeld",datum:form.datum,melder:user.name,titel:form.beschrijving.substring(0,45)+(form.beschrijving.length>45?"…":"")};
    setMeldingen(p=>[nieuw,...p]);
    setForm(leegFormulier); setStap(0); setView("lijst");
  };

  // DETAIL VIEW
  if(view==="detail"&&detailId){
    const m=meldingen.find(x=>x.id===detailId);
    const t=INCIDENT_TYPES.find(x=>x.id===m.type);
    const e=ERNST_NIVEAUS.find(x=>x.id===m.ernst);
    const STATUS_STAPPEN=["gemeld","onderzoek","afgehandeld"];
    const statusIdx=STATUS_STAPPEN.indexOf(m.status);
    return(
      <div className="fu">
        <button onClick={()=>{setView("lijst");setDetailId(null);}} style={{background:"transparent",border:`1px solid ${HM.gray300}`,color:HM.gray700,padding:"7px 13px",borderRadius:7,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:20}}>← Terug naar overzicht</button>
        {/* Header */}
        <div style={{background:t.bg,border:`1px solid ${t.kleur}33`,borderRadius:12,padding:"18px 20px",marginBottom:14}}>
          <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
            <div style={{fontSize:32}}>{t.ico}</div>
            <div style={{flex:1}}><Tag label={t.label} color={t.kleur}/><div style={{fontFamily:"'Source Serif 4',serif",fontSize:18,fontWeight:800,color:HM.gray900,marginTop:5,marginBottom:4}}>{m.titel}</div><div style={{fontSize:12,color:HM.gray500}}>{m.datum} · {m.locatie} · Gemeld door {m.melder}</div></div>
            <div style={{textAlign:"right"}}><Tag label={e?.label||m.ernst} color={e?.kleur||HM.amber}/></div>
          </div>
        </div>
        {/* Statusbalk */}
        <Card style={{marginBottom:14}}>
          <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:12}}>Status & voortgang</div>
          <div style={{display:"flex",alignItems:"center",gap:0}}>
            {["Gemeld","In onderzoek","Afgehandeld"].map((s,i)=>(
              <div key={s} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                <div style={{display:"flex",alignItems:"center",width:"100%"}}>
                  {i>0&&<div style={{flex:1,height:3,background:i<=statusIdx?HM.green:HM.gray200}}/>}
                  <div style={{width:28,height:28,borderRadius:"50%",background:i<=statusIdx?HM.green:"#fff",border:`2.5px solid ${i<=statusIdx?HM.green:HM.gray300}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:i<=statusIdx?HM.white:HM.gray400,fontWeight:800,flexShrink:0}}>{i<statusIdx?"✓":i+1}</div>
                  {i<2&&<div style={{flex:1,height:3,background:i<statusIdx?HM.green:HM.gray200}}/>}
                </div>
                <span style={{fontSize:10,fontWeight:700,color:i<=statusIdx?HM.green:HM.gray400,textTransform:"uppercase",letterSpacing:".04em",textAlign:"center"}}>{s}</span>
              </div>
            ))}
          </div>
        </Card>
        {/* Details */}
        <Card style={{marginBottom:12}}>
          <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:12}}>Wat is er gebeurd?</div>
          <div style={{fontSize:14,color:HM.gray800,lineHeight:1.7,marginBottom:12}}>{m.beschrijving}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {[["📍 Locatie",m.locatie],["📅 Datum & tijd",`${m.datum}${m.tijd?" om "+m.tijd:""}`],["👤 Getuigen",m.getuigen||"—"],m.letsel&&["🩺 Letsel",m.letsel],m.materieleSchade&&["🔧 Materiële schade",m.materieleSchade]].filter(Boolean).map(([l,v])=>(
              <div key={l} style={{background:HM.gray50,borderRadius:7,padding:"10px 12px",border:`1px solid ${HM.gray100}`}}><div style={{fontSize:11,color:HM.gray500,marginBottom:3}}>{l}</div><div style={{fontSize:13,color:HM.gray900,fontWeight:600}}>{v}</div></div>
            ))}
          </div>
        </Card>
        {/* Oorzaak + actie */}
        <Card style={{marginBottom:12,borderLeft:`4px solid ${HM.green}`}}>
          <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:12}}>Oorzaakanalyse & corrigerende actie</div>
          <div style={{marginBottom:10}}><div style={{fontSize:11,color:HM.gray500,marginBottom:3}}>🔍 Vastgestelde oorzaak</div><div style={{fontSize:13,color:HM.gray900}}>{m.oorzaak||"—"}</div></div>
          <div style={{marginBottom:10}}><div style={{fontSize:11,color:HM.gray500,marginBottom:3}}>✅ Direct genomen actie</div><div style={{fontSize:13,color:HM.gray900}}>{m.directeActie||"—"}</div></div>
          <div style={{marginBottom:10}}><div style={{fontSize:11,color:HM.gray500,marginBottom:3}}>🔧 Corrigerende maatregel</div><div style={{fontSize:13,color:HM.gray900}}>{m.actie||"—"}</div></div>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <div style={{background:HM.greenLight,borderRadius:7,padding:"9px 12px",flex:1}}><div style={{fontSize:11,color:HM.gray500,marginBottom:2}}>👤 Verantwoordelijke</div><div style={{fontSize:13,fontWeight:700,color:HM.greenDark}}>{m.verantwoordelijke||"—"}</div></div>
            <div style={{background:HM.greenLight,borderRadius:7,padding:"9px 12px",flex:1}}><div style={{fontSize:11,color:HM.gray500,marginBottom:2}}>📅 Deadline</div><div style={{fontSize:13,fontWeight:700,color:HM.greenDark}}>{m.deadline||"—"}</div></div>
          </div>
        </Card>
        {(user.role==="admin"||user.role==="leidinggevende")&&m.status!=="afgehandeld"&&(
          <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
            {m.status==="gemeld"&&<Btn onClick={()=>setMeldingen(p=>p.map(x=>x.id===m.id?{...x,status:"onderzoek"}:x))}>🔍 In onderzoek zetten</Btn>}
            {m.status==="onderzoek"&&<Btn onClick={()=>setMeldingen(p=>p.map(x=>x.id===m.id?{...x,status:"afgehandeld"}:x))}>✅ Afhandelen</Btn>}
          </div>
        )}
      </div>
    );
  }

  // NIEUW FORMULIER
  if(view==="nieuw"){
    const t=INCIDENT_TYPES.find(x=>x.id===form.type);
    return(
      <div className="fu">
        <button onClick={()=>{setView("lijst");setStap(0);setForm(leegFormulier);}} style={{background:"transparent",border:`1px solid ${HM.gray300}`,color:HM.gray700,padding:"7px 13px",borderRadius:7,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:20}}>← Annuleren</button>
        <SectionHead sub="Vul zo volledig mogelijk in — elk detail helpt">Nieuwe melding</SectionHead>
        {/* Stap indicator */}
        <div style={{display:"flex",gap:6,marginBottom:22}}>
          {["Type","Details","Analyse","Bevestiging"].map((s,i)=>(
            <div key={s} style={{flex:1,padding:"7px 0",textAlign:"center",borderRadius:7,fontSize:12,fontWeight:700,background:stap===i?HM.green:i<stap?HM.greenLight:"#fff",color:stap===i?HM.white:i<stap?HM.greenDark:HM.gray400,border:`1.5px solid ${stap===i?HM.green:i<stap?HM.green+"44":HM.gray200}`}}>{i<stap?"✓ ":""}{s}</div>
          ))}
        </div>

        {/* STAP 0: Type kiezen */}
        {stap===0&&(<Card>
          <div style={{fontFamily:"'Source Serif 4',serif",fontSize:16,fontWeight:800,color:HM.gray900,marginBottom:16}}>Wat wil je melden?</div>
          {INCIDENT_TYPES.map(t=>(
            <div key={t.id} onClick={()=>set("type")(t.id)} style={{display:"flex",gap:14,alignItems:"flex-start",padding:14,borderRadius:10,marginBottom:8,cursor:"pointer",background:form.type===t.id?t.bg:"#fafafa",border:`2px solid ${form.type===t.id?t.kleur:HM.gray200}`,transition:"all .15s"}}>
              <div style={{width:44,height:44,borderRadius:10,background:t.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{t.ico}</div>
              <div><div style={{fontSize:14,fontWeight:700,color:HM.gray900,marginBottom:3}}>{t.label}</div><div style={{fontSize:12,color:HM.gray500,lineHeight:1.5}}>{t.desc}</div></div>
              {form.type===t.id&&<div style={{marginLeft:"auto",width:22,height:22,borderRadius:"50%",background:t.kleur,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#fff",fontWeight:800,flexShrink:0}}>✓</div>}
            </div>
          ))}
          <div style={{marginTop:16}}><Btn onClick={()=>setStap(1)} disabled={!form.type}>Volgende →</Btn></div>
        </Card>)}

        {/* STAP 1: Details */}
        {stap===1&&(<Card>
          <div style={{fontFamily:"'Source Serif 4',serif",fontSize:16,fontWeight:800,color:HM.gray900,marginBottom:4}}>Wat is er gebeurd?</div>
          <div style={{display:"flex",gap:8,marginBottom:16}}><Tag label={t?.ico+" "+t?.label} color={t?.kleur}/></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}><Inp label="Datum" type="date" value={form.datum} onChange={set("datum")}/><Inp label="Tijdstip" type="time" value={form.tijd} onChange={set("tijd")}/></div>
          <Inp label="Locatie / afdeling" value={form.locatie} onChange={set("locatie")} placeholder="bijv. Hal 3 — gangpad B, Magazijn rij C…"/>
          <Inp label="Beschrijving — wat is er precies gebeurd?" value={form.beschrijving} onChange={set("beschrijving")} placeholder="Beschrijf zo gedetailleerd mogelijk wat er is voorgevallen…" rows={4}/>
          {form.type==="ongeval"&&<Inp label="Letsel / verwondingen" value={form.letsel} onChange={set("letsel")} placeholder="bijv. Snijwond rechterhand, oogirritatie, geen letsel…"/>}
          {form.type==="materieel"&&<Inp label="Beschrijving materiële schade" value={form.materieleSchade} onChange={set("materieleSchade")} placeholder="bijv. Rek beschadigd, machine stilgelegd, raam gebroken…"/>}
          <Inp label="Getuigen (namen)" value={form.getuigen} onChange={set("getuigen")} placeholder="Naam 1, Naam 2 — of 'geen getuigen'"/>
          <Inp label="Direct genomen actie" value={form.directeActie} onChange={set("directeActie")} placeholder="bijv. EHBO toegepast, zone afgezet, productie gestopt…"/>
          {form.type==="ongeval"&&<div style={{background:HM.redLight,border:`1px solid ${HM.red}44`,borderRadius:8,padding:"10px 14px",marginBottom:14,fontSize:13,color:HM.red}}>🚨 Bij ernstig letsel: bel direct <strong>112</strong> en intern noodnum. <strong>333</strong></div>}
          {/* Foto */}
          <div style={{background:HM.gray50,border:`2px dashed ${HM.gray300}`,borderRadius:8,padding:"16px",textAlign:"center",marginBottom:14,cursor:"pointer"}} onClick={()=>set("fotosBeschikbaar")(!form.fotosBeschikbaar)}>
            <div style={{fontSize:24,marginBottom:4}}>{form.fotosBeschikbaar?"✅":"📷"}</div>
            <div style={{fontSize:13,color:HM.gray500}}>{form.fotosBeschikbaar?"Foto's toegevoegd (demo)":"Foto's toevoegen als bewijs (optioneel)"}</div>
            <div style={{fontSize:11,color:HM.gray400,marginTop:2}}>In de volledige app: foto's rechtstreeks vanuit je camera</div>
          </div>
          <div style={{display:"flex",gap:8}}><Btn variant="ghost" onClick={()=>setStap(0)}>← Terug</Btn><Btn onClick={()=>setStap(2)} disabled={!form.beschrijving||!form.locatie}>Volgende →</Btn></div>
        </Card>)}

        {/* STAP 2: Analyse */}
        {stap===2&&(<Card>
          <div style={{fontFamily:"'Source Serif 4',serif",fontSize:16,fontWeight:800,color:HM.gray900,marginBottom:14}}>Oorzaak & corrigerende actie</div>
          <div style={{fontSize:12,color:HM.gray500,marginBottom:14,background:HM.greenLight,borderRadius:7,padding:"9px 12px"}}>💡 Deze informatie helpt om gelijkaardige incidenten in de toekomst te voorkomen. Vul zo volledig mogelijk in.</div>
          <div style={{marginBottom:14}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>Ernst van het incident</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:7}}>
            {ERNST_NIVEAUS.map(e=><div key={e.id} onClick={()=>set("ernst")(e.id)} style={{padding:"10px 12px",borderRadius:8,cursor:"pointer",border:`2px solid ${form.ernst===e.id?e.kleur:HM.gray200}`,background:form.ernst===e.id?e.kleur+"15":"#fafafa",transition:"all .15s"}}><div style={{fontSize:13,fontWeight:700,color:form.ernst===e.id?e.kleur:HM.gray700}}>{e.label}</div><div style={{fontSize:11,color:HM.gray500,marginTop:1}}>{e.desc}</div></div>)}
          </div></div>
          <Sel label="Oorzaak (selecteer meest passende)" value={form.oorzaak} onChange={set("oorzaak")} options={["Selecteer oorzaak...",...OORZAKEN]}/>
          <Inp label="Corrigerende maatregel (wat moet er gebeuren?)" value={form.actie} onChange={set("actie")} placeholder="bijv. PBM verplichting verstrengd, procedure herzien, machine gerepareerd…" rows={3}/>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 12px"}}><Inp label="Verantwoordelijke opvolging" value={form.verantwoordelijke} onChange={set("verantwoordelijke")} placeholder="Naam leidinggevende…"/><Inp label="Deadline" type="date" value={form.deadline} onChange={set("deadline")}/></div>
          <div style={{display:"flex",gap:8}}><Btn variant="ghost" onClick={()=>setStap(1)}>← Terug</Btn><Btn onClick={()=>setStap(3)}>Controleren →</Btn></div>
        </Card>)}

        {/* STAP 3: Bevestiging */}
        {stap===3&&(<Card>
          <div style={{fontFamily:"'Source Serif 4',serif",fontSize:16,fontWeight:800,color:HM.gray900,marginBottom:16}}>Controleer je melding</div>
          {[["Type",INCIDENT_TYPES.find(x=>x.id===form.type)?.label],[`Ernst`,ERNST_NIVEAUS.find(x=>x.id===form.ernst)?.label],["Datum & tijd",`${form.datum}${form.tijd?" · "+form.tijd:""}`],["Locatie",form.locatie],["Beschrijving",form.beschrijving],form.letsel&&["Letsel",form.letsel],form.materieleSchade&&["Materiële schade",form.materieleSchade],["Getuigen",form.getuigen||"—"],["Direct genomen actie",form.directeActie||"—"],["Oorzaak",form.oorzaak||"—"],["Corrigerende maatregel",form.actie||"—"],["Verantwoordelijke",form.verantwoordelijke||"—"],["Deadline",form.deadline||"—"]].filter(Boolean).map(([l,v])=>(
            <div key={l} style={{display:"flex",gap:10,padding:"8px 0",borderBottom:`1px solid ${HM.gray100}`,flexWrap:"wrap"}}><span style={{fontSize:12,color:HM.gray500,minWidth:120,flexShrink:0}}>{l}</span><span style={{fontSize:13,color:HM.gray900,fontWeight:600,flex:1}}>{v}</span></div>
          ))}
          <div style={{display:"flex",gap:8,marginTop:16,flexWrap:"wrap"}}><Btn variant="ghost" onClick={()=>setStap(2)}>← Aanpassen</Btn><Btn onClick={verstuurMelding}>📤 Melding indienen</Btn></div>
        </Card>)}
      </div>
    );
  }

  // LIJSTWEERGAVE
  const gefilterd=filter==="alles"?meldingen:meldingen.filter(m=>m.status===filter);
  return(
    <div className="fu">
      <SectionHead sub={`${meldingen.length} meldingen in totaal`} right={<Btn onClick={()=>{setStap(0);setForm(leegFormulier);setView("nieuw");}}>+ Nieuwe melding</Btn>}>Incidenten & Meldingen</SectionHead>
      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:18}}>
        {[["gemeld","Gemeld",HM.amber],["onderzoek","In onderzoek",HM.blue],["afgehandeld","Afgehandeld",HM.green]].map(([s,l,c])=>(
          <Card key={s} style={{textAlign:"center",borderTop:`3px solid ${c}`,cursor:"pointer",background:filter===s?c+"10":HM.white}} onClick={()=>setFilter(filter===s?"alles":s)}>
            <div style={{fontSize:22,fontWeight:800,color:c,fontFamily:"'Source Serif 4',serif"}}>{meldingen.filter(m=>m.status===s).length}</div>
            <div style={{fontSize:11,color:HM.gray500,marginTop:1}}>{l}</div>
          </Card>
        ))}
      </div>
      {/* Filters */}
      <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
        {[["alles","Alles",HM.gray700],...INCIDENT_TYPES.map(t=>[t.id,t.ico+" "+t.label,t.kleur])].map(([id,lbl,c])=>(
          <button key={id} onClick={()=>setFilter(id)} style={{padding:"6px 13px",borderRadius:20,border:"none",cursor:"pointer",fontSize:12,fontWeight:700,fontFamily:"inherit",background:filter===id?c:HM.gray100,color:filter===id?HM.white:HM.gray700,transition:"all .15s"}}>{lbl}</button>
        ))}
      </div>
      {gefilterd.length===0&&<div style={{textAlign:"center",padding:28,color:HM.gray500}}>Geen meldingen gevonden.</div>}
      {gefilterd.map(m=>{
        const t=INCIDENT_TYPES.find(x=>x.id===m.type);
        const e=ERNST_NIVEAUS.find(x=>x.id===m.ernst);
        const statusKleur={gemeld:HM.amber,onderzoek:HM.blue,afgehandeld:HM.green}[m.status];
        return(
          <Card key={m.id} className="rh" onClick={()=>{setDetailId(m.id);setView("detail");}} style={{marginBottom:8,padding:"13px 16px"}}>
            <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <div style={{width:40,height:40,borderRadius:9,background:t?.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{t?.ico}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap",marginBottom:3}}>
                  <div style={{fontSize:14,fontWeight:600,color:HM.gray900,flex:1}}>{m.titel}</div>
                  <Tag label={m.status==="gemeld"?"Nieuw gemeld":m.status==="onderzoek"?"In onderzoek":"Afgehandeld"} color={statusKleur}/>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
                  <span style={{fontSize:11,color:HM.gray500}}>📅 {m.datum}</span>
                  <span style={{fontSize:11,color:HM.gray500}}>📍 {m.locatie}</span>
                  <span style={{fontSize:11,color:HM.gray500}}>👤 {m.melder}</span>
                  {e&&<Tag label={e.label} color={e.kleur}/>}
                </div>
              </div>
              <span style={{color:HM.gray300,fontSize:14,flexShrink:0}}>→</span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

// ─── ANDERE MODULES (compact) ──────────────────────────────────────────────────
const NOODSCENARIOS = [
  {id:"brand", ico:"🔥", label:"Brand", kleur:"#C0392B", bg:"#FFF0EE", stappen:[
    {nr:1,ico:"🔴",tit:"Alarm slaan",          txt:"Druk op het dichtstbijzijnde brandalarm of bel intern 333."},
    {nr:2,ico:"📢",tit:"Collega's verwittigen", txt:"Waarschuw iedereen in de buurt. Niemand mag achterblijven."},
    {nr:3,ico:"🚪",tit:"Evacueer onmiddellijk", txt:"Gebruik de dichtstbijzijnde nooduitgang. NOOIT de lift gebruiken."},
    {nr:4,ico:"🚒",tit:"Bel hulpdiensten",      txt:"Bel 112 — geef locatie, wat er brandt en aantal personen door."},
    {nr:5,ico:"📍",tit:"Verzamelplaats",        txt:"Ga naar parking hoofdingang — zone A (groen bord). Meld je aan bij BHV."},
    {nr:6,ico:"🚫",tit:"Niet terugkeren",       txt:"Keer NOOIT terug naar het gebouw tot brandweer toestemming geeft."},
  ]},
  {id:"bommelding", ico:"💣", label:"Bommelding", kleur:"#7B1FA2", bg:"#F3E8FF", stappen:[
    {nr:1,ico:"📞",tit:"Neem de melding aan",   txt:"Blijf rustig. Noteer exact wat de beller zegt, welke taal, stem, achtergrondgeluiden."},
    {nr:2,ico:"🔕",tit:"Alarm NIET activeren",  txt:"Activeer het brandalarm NIET — dit kan ontsteking veroorzaken."},
    {nr:3,ico:"📱",tit:"Verwittig intern 333",  txt:"Bel intern 333 en geef alle informatie door. Verwittig daarna de politie: 101."},
    {nr:4,ico:"👔",tit:"Leidinggevende besluit",txt:"De leidinggevende beslist over evacuatie. Volg hun instructies op."},
    {nr:5,ico:"🚶",tit:"Rustig evacueren",      txt:"Bij evacuatie: rustig en ordelijk via aangeduide routes. Geen liften."},
    {nr:6,ico:"🔍",tit:"Niets aanraken",        txt:"Raak GEEN verdachte voorwerpen aan. Laat alles ongemoeid voor de politie."},
  ]},
  {id:"olielek", ico:"🛢", label:"Olielek", kleur:"#5D4037", bg:"#EFEBE9", stappen:[
    {nr:1,ico:"🚫",tit:"Stop de activiteit",    txt:"Stop onmiddellijk alle werkzaamheden in de buurt. Zet machines uit."},
    {nr:2,ico:"🔥",tit:"Ontstekingsbronnen weg", txt:"Verwijder alle ontstekingsbronnen — geen roken, geen open vuur, geen vonken."},
    {nr:3,ico:"📢",tit:"Verwittig leidinggevende",txt:"Meld het lek onmiddellijk aan je leidinggevende en intern op 333."},
    {nr:4,ico:"🧱",tit:"Begrens het lek",       txt:"Gebruik absorptiemateriaal (zandzakken, absorptiematten) om verspreiding te beperken. PBM's dragen!"},
    {nr:5,ico:"🚰",tit:"Voorkom afvoer",        txt:"Zorg dat olie NIET in riool of waterloop terechtkomt. Sluit dichtstbijzijnde rioolput."},
    {nr:6,ico:"📋",tit:"Meld als incident",     txt:"Registreer het lek als milieu-incident in de Heidelberg Safety app."},
  ]},
  {id:"gaslek", ico:"💨", label:"Gaslek", kleur:"#1565C0", bg:"#EEF4FF", stappen:[
    {nr:1,ico:"👃",tit:"Gaslucht vastgesteld",  txt:"Ruik je gas of hoor je een sissend geluid? Handelingen onmiddellijk stoppen."},
    {nr:2,ico:"💡",tit:"Geen elektriciteit",    txt:"Schakel GEEN lichten of apparaten aan of uit — dit kan vonken veroorzaken."},
    {nr:3,ico:"🚪",tit:"Evacueer & ventileer",  txt:"Verlaat de ruimte onmiddellijk. Laat deuren open voor ventilatie. Gebruik de trap."},
    {nr:4,ico:"📵",tit:"Geen GSM in de buurt",  txt:"Telefoneer NIET in de buurt van het lek. Ga minstens 50m weg voor je belt."},
    {nr:5,ico:"📞",tit:"Bel 112 en intern 333", txt:"Bel de hulpdiensten (112) en intern (333). Geef locatie en situatie door."},
    {nr:6,ico:"🚫",tit:"Niet terugkeren",       txt:"Betreed de ruimte NIET opnieuw tot brandweer en gasdienst veiligheid bevestigen."},
  ]},
  {id:"arbeidsongeval", ico:"🚑", label:"Arbeidsongeval", kleur:"#C0392B", bg:"#FFF0EE", stappen:[
    {nr:1,ico:"🔒",tit:"Beveilig de omgeving",  txt:"Zorg dat het gevaar geweken is. Stel de zone veilig — geen extra slachtoffers."},
    {nr:2,ico:"🩺",tit:"Verleen eerste hulp",   txt:"Bel onmiddellijk de EHBO'er. Beweeg het slachtoffer NIET tenzij er acuut gevaar is."},
    {nr:3,ico:"📞",tit:"Bel 112 bij ernstig letsel",txt:"Bij ernstig letsel: bel 112. Intern noodnummer: 333. Geef locatie door."},
    {nr:4,ico:"📢",tit:"Verwittig leidinggevende",txt:"Informeer onmiddellijk je leidinggevende en de veiligheidscoördinator."},
    {nr:5,ico:"🔍",tit:"Bewaar de situatie",    txt:"Wijzig NIETS aan de situatie op de werkplek tot onderzoek is afgerond."},
    {nr:6,ico:"📋",tit:"Registreer het ongeval",txt:"Meld het arbeidsongeval zo snel mogelijk via de Heidelberg Safety app."},
  ]},
];

function Noodplan(){
  const [actief,setActief]=useState(null);
  const scenario = actief ? NOODSCENARIOS.find(s=>s.id===actief) : null;

  if(scenario) return(
    <div className="fu">
      <button onClick={()=>setActief(null)} style={{background:"transparent",border:`1px solid ${HM.gray300}`,color:HM.gray700,padding:"7px 13px",borderRadius:7,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:20}}>← Terug naar noodplan</button>
      <div style={{background:scenario.bg,border:`1px solid ${scenario.kleur}33`,borderRadius:12,padding:"16px 18px",marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
        <div style={{fontSize:36}}>{scenario.ico}</div>
        <div><div style={{fontFamily:"'Source Serif 4',serif",fontSize:20,fontWeight:800,color:HM.gray900}}>{scenario.label}</div><div style={{fontSize:13,color:HM.gray500,marginTop:2}}>Volg de stappen in volgorde op</div></div>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:18}}>
        {[["112","Hulpdiensten",HM.red],["333","Intern noodnum.",HM.green]].map(([n,l,c])=>(
          <div key={n} style={{flex:1,background:c+"12",border:`2px solid ${c}33`,borderRadius:9,padding:"10px 14px",textAlign:"center"}}>
            <div style={{fontSize:11,fontWeight:700,color:c,textTransform:"uppercase"}}>{l}</div>
            <div style={{fontSize:30,fontWeight:800,color:c,fontFamily:"'Source Serif 4',serif"}}>{n}</div>
          </div>
        ))}
      </div>
      {scenario.stappen.map((s,i)=>(
        <div key={s.nr} style={{display:"flex",gap:0,alignItems:"stretch",marginBottom:8}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginRight:12}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:scenario.kleur,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:"#fff",flexShrink:0}}>{s.nr}</div>
            {i<scenario.stappen.length-1&&<div style={{width:2,flex:1,background:scenario.kleur+"33",marginTop:4}}/>}
          </div>
          <Card style={{flex:1,padding:"12px 14px",marginBottom:0,display:"flex",gap:10,alignItems:"flex-start"}}>
            <span style={{fontSize:20,flexShrink:0}}>{s.ico}</span>
            <div><div style={{fontSize:13,fontWeight:700,color:HM.gray900,marginBottom:2}}>{s.tit}</div><div style={{fontSize:12,color:HM.gray500,lineHeight:1.6}}>{s.txt}</div></div>
          </Card>
        </div>
      ))}
    </div>
  );

  return(
    <div className="fu">
      <SectionHead sub="Klik op een scenario voor de stap-voor-stap procedure">Noodplan & Evacuatie</SectionHead>
      <div style={{display:"flex",gap:10,marginBottom:20}}>
        {[["112","Hulpdiensten",HM.red],["333","Intern noodnum.",HM.green]].map(([n,l,c])=>(
          <Card key={n} style={{flex:1,textAlign:"center",borderTop:`4px solid ${c}`}}>
            <div style={{fontSize:11,fontWeight:700,color:c,textTransform:"uppercase"}}>{l}</div>
            <div style={{fontSize:34,fontWeight:800,color:c,fontFamily:"'Source Serif 4',serif"}}>{n}</div>
          </Card>
        ))}
      </div>
      <div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:12}}>Noodscenario — kies je situatie</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:20}}>
        {NOODSCENARIOS.map(s=>(
          <Card key={s.id} className="rh" onClick={()=>setActief(s.id)} style={{padding:"14px 16px",borderLeft:`4px solid ${s.kleur}`,cursor:"pointer"}}>
            <div style={{fontSize:28,marginBottom:6}}>{s.ico}</div>
            <div style={{fontSize:14,fontWeight:700,color:HM.gray900,marginBottom:2}}>{s.label}</div>
            <div style={{fontSize:11,color:s.kleur,fontWeight:600}}>{s.stappen.length} stappen →</div>
          </Card>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
        <Card><div style={{fontSize:11,fontWeight:700,color:HM.gray500,marginBottom:8,textTransform:"uppercase",letterSpacing:".08em"}}>BHV Team</div>{["Sofie Vandenberghe (Hal 1+2)","Bram Wouters (Hal 3+4)","Jan Vermeersch (Coördinatie)"].map(b=><div key={b} style={{fontSize:12,color:HM.gray700,marginBottom:4}}>🦺 {b}</div>)}</Card>
        <Card><div style={{fontSize:11,fontWeight:700,color:HM.gray500,marginBottom:8,textTransform:"uppercase",letterSpacing:".08em"}}>AED Locaties</div>{["Ingang hal 1 — drankautomaat","Naast kantine — hal 3","Receptie kantoorgebouw"].map(a=><div key={a} style={{fontSize:12,color:HM.gray700,marginBottom:4}}>❤️ {a}</div>)}</Card>
      </div>
    </div>
  );
}
function Contacten(){return(<div className="fu"><SectionHead sub="Jouw contactpersonen op de werkvloer">EHBO & Vertrouwenspersonen</SectionHead>{[["EHBO'ers",EHBO],["Vertrouwenspersonen",VERTROUWENSPERSONEN]].map(([tit,lijst])=><div key={tit} style={{marginBottom:22}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:10}}>{tit}</div>{lijst.map(p=><Card key={p.naam} style={{marginBottom:10}}><div style={{display:"flex",gap:14,alignItems:"center"}}><Av i={p.init} s={50} c={p.kleur}/><div style={{flex:1}}><div style={{fontSize:15,fontWeight:700,color:HM.gray900}}>{p.naam}</div><Tag label={p.rol} color={p.kleur}/><div style={{fontSize:12,color:HM.gray500,marginTop:6,lineHeight:1.6}}>{p.desc}</div><div style={{display:"flex",gap:14,marginTop:8}}><a href={`tel:${p.tel}`} style={{fontSize:13,color:p.kleur,fontWeight:700,textDecoration:"none"}}>📞 {p.tel}</a><a href={`mailto:${p.email}`} style={{fontSize:13,color:HM.gray500,textDecoration:"none"}}>✉ {p.email}</a></div></div></div></Card>)}</div>)}<Card style={{background:HM.greenLight,border:`1px solid ${HM.green}33`}}><div style={{fontSize:12,color:HM.greenDark,lineHeight:1.7}}>🔒 <strong>Vertrouwelijk:</strong> Gesprekken zijn strikt vertrouwelijk. Anoniem via IDEWE: <strong>0800 30 801</strong> (gratis).</div></Card></div>);}
function Toolboxen(){const [toolboxen,setToolboxen]=useState(TOOLBOXEN);const [actief,setActief]=useState(null);const [signing,setSigning]=useState(false);const [signNaam,setSignNaam]=useState("");const teken=id=>{setToolboxen(p=>p.map(t=>t.id===id?{...t,gevolgd:true,datum:new Date().toLocaleDateString("nl-BE")}:t));setSigning(false);setActief(null);setSignNaam("");};if(actief){const t=toolboxen.find(x=>x.id===actief);return(<div className="fu"><button onClick={()=>setActief(null)} style={{background:"transparent",border:`1px solid ${HM.gray300}`,color:HM.gray700,padding:"7px 13px",borderRadius:7,cursor:"pointer",fontSize:13,fontFamily:"inherit",marginBottom:20}}>← Terug</button><SectionHead>{t.titel}</SectionHead><Card><div style={{display:"flex",gap:7,marginBottom:14,flexWrap:"wrap"}}><Tag label={t.cat}/><Tag label={t.duur} color={HM.gray500}/>{t.verplicht&&<Tag label="Verplicht" color={HM.red}/>}</div><div style={{background:HM.gray50,borderRadius:8,padding:14,marginBottom:14,border:`1px solid ${HM.gray100}`,fontSize:13,color:HM.gray700,lineHeight:1.7}}>In de volledige app: video of interactieve presentatie. Ondertekening pas mogelijk na volledige weergave.<div style={{marginTop:10,padding:"8px 12px",background:HM.greenLight,borderRadius:6,color:HM.greenDark,fontSize:12}}>🎬 Video: {t.duur} — automatisch bijgehouden</div></div>{!t.gevolgd&&!signing&&<Btn onClick={()=>setSigning(true)}>✍ Toolbox ondertekenen</Btn>}{t.gevolgd&&<div style={{color:HM.green,fontWeight:700,fontSize:14}}>✅ Gevolgd op {t.datum}</div>}{signing&&<div style={{marginTop:14,borderTop:`1px solid ${HM.gray100}`,paddingTop:14}}><div style={{fontSize:13,color:HM.gray500,marginBottom:8}}>Typ je volledige naam als digitale handtekening:</div><input value={signNaam} onChange={e=>setSignNaam(e.target.value)} placeholder="Volledige naam" style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"10px 13px",color:HM.gray900,fontSize:13,marginBottom:10}}/><div style={{display:"flex",gap:8}}><Btn onClick={()=>teken(t.id)} disabled={signNaam.trim().length<3}>✅ Bevestigen</Btn><Btn variant="ghost" onClick={()=>setSigning(false)}>Annuleren</Btn></div></div>}</Card></div>);}const g=[["⚠ Verplicht — te volgen",toolboxen.filter(t=>t.verplicht&&!t.gevolgd),HM.red],["✅ Gevolgd",toolboxen.filter(t=>t.gevolgd),HM.green],["📚 Optioneel",toolboxen.filter(t=>!t.verplicht&&!t.gevolgd),HM.gray500]];return(<div className="fu"><SectionHead sub={`${toolboxen.filter(t=>t.gevolgd).length}/${toolboxen.length} gevolgd`}>Toolboxen</SectionHead>{toolboxen.filter(t=>t.verplicht&&!t.gevolgd).length>0&&<div style={{background:HM.redLight,border:`1px solid ${HM.red}33`,borderRadius:9,padding:"11px 14px",marginBottom:16,fontSize:13,color:HM.red}}>⚠ Je hebt nog <strong>{toolboxen.filter(t=>t.verplicht&&!t.gevolgd).length} verplichte toolbox(en)</strong> te volgen.</div>}{g.map(([tit,lijst,klr])=>lijst.length>0&&<div key={tit} style={{marginBottom:18}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:8}}>{tit}</div>{lijst.map(t=><Card key={t.id} className="rh" onClick={()=>setActief(t.id)} style={{marginBottom:7,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 16px"}}><div><div style={{fontSize:14,fontWeight:600,color:HM.gray900,marginBottom:4}}>{t.titel}</div><div style={{display:"flex",gap:6,flexWrap:"wrap"}}><Tag label={t.cat}/><Tag label={t.duur} color={HM.gray500}/>{t.datum&&<span style={{fontSize:11,color:HM.green,fontWeight:600}}>✓ {t.datum}</span>}</div></div><span style={{color:klr,fontSize:18}}>{t.gevolgd?"✅":t.verplicht?"⚠":"→"}</span></Card>)}</div>)}</div>);}
function MijnOpleidingen(){const klr=s=>({ok:HM.green,binnenkort:HM.amber,verlopen:HM.red}[s]);const lbl=s=>({ok:"Geldig",binnenkort:"Binnenkort",verlopen:"Verlopen"}[s]);return(<div className="fu"><SectionHead sub="Persoonlijk certificatenoverzicht">Mijn Opleidingen</SectionHead><div style={{display:"flex",gap:8,marginBottom:18}}>{["ok","binnenkort","verlopen"].map(s=><Card key={s} style={{flex:1,textAlign:"center",borderTop:`3px solid ${klr(s)}`}}><div style={{fontSize:24,fontWeight:800,color:klr(s),fontFamily:"'Source Serif 4',serif"}}>{MIJN_OPL.filter(o=>o.status===s).length}</div><div style={{fontSize:11,color:HM.gray500}}>{lbl(s)}</div></Card>)}</div>{MIJN_OPL.map(o=><Card key={o.naam} style={{marginBottom:7,display:"flex",justifyContent:"space-between",alignItems:"center"}}><div><div style={{fontSize:14,fontWeight:600,color:HM.gray900,marginBottom:3}}>{o.naam}</div><div style={{fontSize:12,color:HM.gray500}}>Behaald: {o.datum} · Geldig tot: <span style={{color:klr(o.status),fontWeight:700}}>{o.verval}</span></div></div><Tag label={lbl(o.status)} color={klr(o.status)}/></Card>)}<Card style={{background:HM.greenLight,border:`1px solid ${HM.green}33`,marginTop:6}}><div style={{fontSize:12,color:HM.greenDark}}>💡 Verlopen certificaat? Meld dit aan je leidinggevende voor herinschrijving.</div></Card></div>);}
function Comite(){const [open,setOpen]=useState(null);return(<div className="fu"><SectionHead sub="Openbaar voor alle medewerkers">CPBW Vergadering</SectionHead><Card style={{background:HM.greenLight,border:`1px solid ${HM.green}33`,marginBottom:18}}><div style={{fontSize:12,color:HM.greenDark}}>ℹ Het Comité voor Preventie en Bescherming op het Werk vergadert 4x per jaar. Alle verslagen zijn openbaar.</div></Card>{COMITE.map(v=><Card key={v.id} className="rh" onClick={()=>setOpen(open===v.id?null:v.id)} style={{marginBottom:8}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:open===v.id?10:0}}><div><div style={{fontSize:14,fontWeight:700,color:HM.gray900}}>{v.titel}</div><div style={{fontSize:12,color:HM.gray500,marginTop:2}}>📅 {v.datum}</div></div><span style={{color:HM.gray400}}>{open===v.id?"▲":"▼"}</span></div>{open===v.id&&<div style={{borderTop:`1px solid ${HM.gray100}`,paddingTop:10}}>{v.punten.map((p,i)=><div key={i} style={{fontSize:13,color:HM.gray700,padding:"6px 0",borderBottom:i<v.punten.length-1?`1px solid ${HM.gray100}`:"none",display:"flex",gap:8}}><span style={{color:HM.green,fontWeight:700,flexShrink:0}}>{i+1}.</span>{p}</div>)}</div>}</Card>)}</div>);}
function Team(){const [sel,setSel]=useState(null);return(<div className="fu"><SectionHead sub="Certificaten & opleidingen van je ploeg">Team Overzicht</SectionHead>{TEAM.map(m=><Card key={m.id} className="rh" onClick={()=>setSel(sel===m.id?null:m.id)} style={{marginBottom:8}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:sel===m.id?10:0}}><div style={{display:"flex",gap:10,alignItems:"center"}}><Av i={m.avatar} s={38} c={m.opleidingen.some(o=>!o.ok)?HM.amber:HM.green}/><div><div style={{fontSize:14,fontWeight:600,color:HM.gray900}}>{m.naam}</div><div style={{fontSize:12,color:HM.gray500}}>{m.functie}</div></div></div><div style={{display:"flex",gap:7,alignItems:"center"}}>{m.opleidingen.some(o=>!o.ok)&&<Tag label={`${m.opleidingen.filter(o=>!o.ok).length} verlopen`} color={HM.red}/>}<span style={{color:HM.gray300,fontSize:13}}>{sel===m.id?"▲":"▼"}</span></div></div>{sel===m.id&&<div style={{borderTop:`1px solid ${HM.gray100}`,paddingTop:10}}>{m.opleidingen.map(o=><div key={o.naam} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${HM.gray100}`}}><div><div style={{fontSize:13,color:HM.gray900}}>{o.naam}</div><div style={{fontSize:11,color:HM.gray500}}>Geldig tot {o.verval}</div></div><Tag label={o.ok?"Geldig":"Verlopen"} color={o.ok?HM.green:HM.red}/></div>)}</div>}</Card>)}</div>);}
function Inspectie(){const [items,setItems]=useState(TOOLBOXEN.map(()=>null).concat([...Array(10)].map(()=>null)));const IT=TOOLBOXEN.map(()=>({}));const [its,setIts]=useState([{cat:"Orde & netheid",punt:"Gangpaden vrij van obstakels",ok:null},{cat:"Orde & netheid",punt:"Geen olie of vloeistofplassen op vloer",ok:null},{cat:"Brandveiligheid",punt:"Brandblussers zichtbaar en vrij",ok:null},{cat:"Brandveiligheid",punt:"Nooduitgangen niet geblokkeerd",ok:null},{cat:"Machines",punt:"Machines hebben veiligheidskapjes",ok:null},{cat:"Machines",punt:"Gereedschap opgeruimd na gebruik",ok:null},{cat:"PBM's",punt:"PBM's beschikbaar en in orde",ok:null},{cat:"PBM's",punt:"Medewerkers dragen verplichte PBM's",ok:null},{cat:"Noodvoorzieningen",punt:"AED aanwezig en batterij OK",ok:null},{cat:"Noodvoorzieningen",punt:"EHBO-kit volledig en niet vervallen",ok:null}]);const [loc,setLoc]=useState("");const [klaar,setKlaar]=useState(false);const toggle=(i,v)=>setIts(p=>p.map((x,j)=>j===i?{...x,ok:v}:x));const inv=its.filter(x=>x.ok!==null).length;const score=Math.round((its.filter(x=>x.ok===true).length/its.length)*100);const cats=[...new Set(its.map(i=>i.cat))];if(klaar)return(<div className="fu"><SectionHead>Inspectie Rapport</SectionHead><Card style={{textAlign:"center",marginBottom:14,borderTop:`4px solid ${score>=80?HM.green:score>=50?HM.amber:HM.red}`}}><div style={{fontSize:40,marginBottom:6}}>{score>=80?"✅":score>=50?"⚠":"🔴"}</div><div style={{fontFamily:"'Source Serif 4',serif",fontSize:28,fontWeight:800,color:score>=80?HM.green:score>=50?HM.amber:HM.red}}>{score}%</div><div style={{fontSize:12,color:HM.gray500,marginTop:3}}>{loc||"Locatie niet opgegeven"} · {new Date().toLocaleDateString("nl-BE")}</div></Card>{its.filter(x=>x.ok===false).length>0&&<Card style={{borderLeft:`4px solid ${HM.red}`,marginBottom:12}}><div style={{fontSize:13,fontWeight:700,color:HM.gray900,marginBottom:8}}>Verbeterpunten</div>{its.filter(x=>x.ok===false).map((x,i)=><div key={i} style={{fontSize:12,color:HM.red,padding:"5px 0",borderBottom:`1px solid ${HM.gray100}`}}>✗ {x.punt}</div>)}</Card>}<Btn onClick={()=>{setIts(its.map(x=>({...x,ok:null})));setKlaar(false);setLoc("");}}>+ Nieuwe inspectie</Btn></div>);return(<div className="fu"><SectionHead sub="Werkplekinspectie uitvoeren">Werkplaatsinspectie</SectionHead><input value={loc} onChange={e=>setLoc(e.target.value)} placeholder="Locatie / afdeling…" style={{width:"100%",border:`1.5px solid ${HM.gray300}`,borderRadius:7,padding:"10px 13px",color:HM.gray900,fontSize:13,marginBottom:14}}/><div style={{display:"flex",justifyContent:"space-between",marginBottom:14,fontSize:12,color:HM.gray500}}><span>{inv}/{its.length} ingevuld</span><div style={{height:5,width:100,background:HM.gray100,borderRadius:3,overflow:"hidden",alignSelf:"center"}}><div style={{height:"100%",width:`${(inv/its.length)*100}%`,background:HM.green,transition:"width .3s"}}/></div></div>{cats.map(cat=><div key={cat} style={{marginBottom:14}}><div style={{fontSize:11,fontWeight:700,color:HM.gray500,letterSpacing:".08em",textTransform:"uppercase",marginBottom:7}}>{cat}</div>{its.map((item,i)=>item.cat===cat&&<Card key={i} style={{marginBottom:6,display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",background:item.ok===true?HM.greenLight:item.ok===false?HM.redLight:HM.white,borderColor:item.ok===true?HM.green+"44":item.ok===false?HM.red+"44":HM.gray200}}><div style={{fontSize:13,color:HM.gray800,flex:1,paddingRight:10}}>{item.punt}</div><div style={{display:"flex",gap:5,flexShrink:0}}>{[true,false,null].map((v,j)=><button key={j} onClick={()=>toggle(i,v)} style={{padding:"5px 10px",borderRadius:5,border:`1.5px solid ${item.ok===v?v===true?HM.green:v===false?HM.red:"#888":HM.gray200}`,cursor:"pointer",fontFamily:"inherit",fontSize:11,fontWeight:700,background:item.ok===v?v===true?HM.green:v===false?HM.red:"#888":"transparent",color:item.ok===v?"#fff":HM.gray500}}>{v===true?"OK":v===false?"NOK":"—"}</button>)}</div></Card>)}</div>)}<Btn onClick={()=>setKlaar(true)} disabled={inv<its.length}>📊 Rapport genereren</Btn>{inv<its.length&&<span style={{fontSize:12,color:HM.gray500,marginLeft:10}}>Vul alle punten in</span>}</div>);}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV=[
  {id:"dashboard",  ico:"⊞", lbl:"Home",       roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"toolboxen",  ico:"🎬", lbl:"Toolboxen",  roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"opleidingen",ico:"🎓", lbl:"Opleiding",  roles:["admin","leidinggevende","medewerker"]},
  {id:"bibliotheek",ico:"📚", lbl:"Biblio",     roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"contacten",  ico:"🩺", lbl:"EHBO",       roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"noodplan",   ico:"🚨", lbl:"Noodplan",   roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"incidenten", ico:"⚠️", lbl:"Incidenten", roles:["admin","leidinggevende","medewerker","aannemer"]},
  {id:"comite",     ico:"📋", lbl:"Comité",     roles:["admin","leidinggevende","medewerker"]},
  {id:"team",       ico:"👥", lbl:"Team",       roles:["admin","leidinggevende"]},
  {id:"inspectie",  ico:"🔍", lbl:"Inspectie",  roles:["admin","leidinggevende"]},
];
const ROLE_LABELS={admin:"Veiligheidscoördinator",leidinggevende:"Leidinggevende",medewerker:"Medewerker",aannemer:"Aannemer"};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
function MainApp({user,onLogout}){
  const [tab,setTab]=useState("dashboard");
  const nav=NAV.filter(n=>n.roles.includes(user.role));
  const renderTab=()=>{switch(tab){case "dashboard":return <Dashboard user={user} setTab={setTab}/>;case "toolboxen":return <Toolboxen/>;case "opleidingen":return <MijnOpleidingen/>;case "bibliotheek":return <Bibliotheek/>;case "contacten":return <Contacten/>;case "noodplan":return <Noodplan/>;case "incidenten":return <Incidenten user={user}/>;case "comite":return <Comite/>;case "team":return <Team/>;case "inspectie":return <Inspectie/>;default:return <Dashboard user={user} setTab={setTab}/>;}}
  return(
    <div style={{display:"flex",height:"100vh",background:HM.bg,fontFamily:"'Source Sans 3',sans-serif",color:HM.gray900}}>
      <div style={{width:68,background:HM.greenDeep,display:"flex",flexDirection:"column",alignItems:"center",paddingTop:12,flexShrink:0}}>
        <div style={{marginBottom:14}}><HLogo s={34}/></div>
        <div style={{flex:1,display:"flex",flexDirection:"column",gap:1,width:"100%",padding:"0 5px",overflowY:"auto"}}>
          {nav.map(n=><button key={n.id} onClick={()=>setTab(n.id)} style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"8px 3px",borderRadius:8,border:"none",cursor:"pointer",fontFamily:"inherit",transition:"all .15s",background:tab===n.id?"rgba(255,255,255,0.18)":"transparent",marginBottom:1}}><span style={{fontSize:17}}>{n.ico}</span><span style={{fontSize:7.5,fontWeight:700,letterSpacing:".03em",textTransform:"uppercase",color:tab===n.id?HM.white:"rgba(255,255,255,0.45)"}}>{n.lbl.substring(0,7)}</span></button>)}
        </div>
        <div style={{padding:"10px 5px",borderTop:"1px solid rgba(255,255,255,0.12)",width:"100%",display:"flex",flexDirection:"column",alignItems:"center",gap:5}}><Av i={user.avatar} s={30} c={HM.white}/><button onClick={onLogout} style={{fontSize:7.5,color:"rgba(255,255,255,0.35)",background:"transparent",border:"none",cursor:"pointer",fontFamily:"inherit",textTransform:"uppercase",letterSpacing:".03em"}}>Afmelden</button></div>
      </div>
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{height:50,background:HM.white,borderBottom:`1px solid ${HM.gray100}`,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 22px",flexShrink:0,boxShadow:"0 1px 3px rgba(0,60,30,0.05)"}}>
          <div><span style={{fontFamily:"'Source Serif 4',serif",fontSize:15,fontWeight:800,color:HM.gray900}}>Heidelberg Safety</span><span style={{fontSize:12,color:HM.gray500,marginLeft:10}}>Antwerpen Noord</span></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}><Tag label={ROLE_LABELS[user.role]}/><span style={{fontSize:13,color:HM.gray700,fontWeight:600}}>{user.name}</span><div style={{width:7,height:7,borderRadius:"50%",background:HM.green}}/></div>
        </div>
        <div style={{flex:1,overflowY:"auto",padding:22}}>{renderTab()}</div>
      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App(){
  const [user,setUser]=useState(null);
  const [onboardingDone,setOnboardingDone]=useState(false);
  return(<><style>{css}</style>{!user?<Login onLogin={u=>{setUser(u);setOnboardingDone(u.onboardingDone);}}/>:!onboardingDone?<Onboarding user={user} onComplete={()=>setOnboardingDone(true)}/>:<MainApp user={user} onLogout={()=>{setUser(null);setOnboardingDone(false);}}/>}</>);
}
