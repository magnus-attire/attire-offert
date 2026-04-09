import { useState, useEffect } from "react";

// ── Brand tokens ──────────────────────────────────────────────
const B = {
  navy:"#14204C", navyD:"#0E1533", pink:"#EB5C8C", beige:"#F5F2E8", beigeD:"#E8E4D8",
  purple:"#4A3C6E", white:"#FFFFFF", text:"#14204C", muted:"#6B6F85", border:"#D8D4C8", success:"#1A7A4A",
};
const FONT="'Rethink Sans',system-ui,sans-serif";
const RETHINK="https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;600;700&display=swap";
const ADMIN_PASS="attire2025";
const FORMSPREE="https://formspree.io/f/xqegqeyg";
const STORAGE_KEY="attire_v3";

const INDUSTRIES=["Kläder & skor","Smycken & ur","Heminredning","Kosmetika & skönhetsprodukter"];

const B2B_TIERS=[
  {id:"starter",name:"Starter",price:1995,desc:"Upp till 20 återförsäljare, white-label portal, produktkatalog, orderläggning direkt i ERP."},
  {id:"growth",name:"Growth",price:3495,desc:"Upp till 60 återförsäljare, allt i Starter + produktfilter och kategorisök."},
  {id:"pro",name:"Pro",price:5495,desc:"Upp till 180 återförsäljare, allt i Growth + avancerad konfiguration."},
];

const PS_PKGS=[
  {id:"start",name:"START",price:23500,desc:"Halvdagsworkshop + nulägesanalys. Tydlig roadmap från nuläge till mål."},
  {id:"flow",name:"FLOW",price:89000,desc:"Roadmap + processkartor. Visuell karta över flöden och automatiseringspotential."},
  {id:"structure",name:"STRUCTURE",price:159000,desc:"Komplett systemdesign. Plan för att växa utan att växa i admin.",prefix:"fr. "},
];

const TESTIMONIALS=[
  {name:"Nina",role:"Founder, Green Laces",quote:"Attire är verkligen toppen. De har varit så lyhörda för mina behov och vill hitta lösningar som passar min affär."},
  {name:"Matilda",role:"Logistics, Abelle",quote:"Systemet följer en bra och tydlig struktur. Supporten är väldigt bra, kompetenta och återkommer alltid snabbt!"},
];

const PAINS={
  "Kläder & skor":{has:["Tappar koll på lager över säsonger","Manuell hantering av inköp och allokering","Svårt att samköra B2B och B2C"],hasNot:["Fragmenterade system och dubbelarbete","Brist på realtidsöversikt","Svårt att skala utan att öka admin"]},
  "Smycken & ur":{has:["Komplex artikelstruktur med varianter","Svårt att spåra lager per SKU","Manuell hantering av konsignation"],hasNot:["Ingen samlad bild av lager och värde","Tidskrävande rapportering","Svårt att hantera säsonger och kollektioner"]},
  "Heminredning":{has:["Stora volymer och komplexa leveransflöden","Svårt att hantera flera kanaler","Manuellt arbete vid orderhantering"],hasNot:["Ingen central kontroll av flöden","Hög administrativ börda","Svårt att ge kunden rätt information"]},
  "Kosmetika & skönhetsprodukter":{has:["Komplex hantering av batcher och hållbarhet","Svårt att koordinera DTC och återförsäljarkanaler","Manuell orderhantering bromsar tillväxten"],hasNot:["Ingen struktur för artikeldata och produktvarianter","Tidskrävande lageruppföljning utan realtidsdata","Svårt att växa i fler kanaler utan mer admin"]},
};

const GAINS={
  "Kläder & skor":["Full kontroll på lager och allokering per säsong","Automatiserade order- och leveransflöden","Sömlös koppling mellan webshop, lager och ekonomi"],
  "Smycken & ur":["Exakt lagerstatus per artikel och variant","Strukturerad hantering av inköp och konsignation","Rapporter som ger beslutsstöd i realtid"],
  "Heminredning":["Centraliserad orderhantering för alla kanaler","Automatiserade leverans- och lagerflöden","Skalbar lösning som växer med verksamheten"],
  "Kosmetika & skönhetsprodukter":["Strukturerad artikelhantering med batchdata och hållbarhet","Automatiserat orderflöde från DTC till återförsäljare","Skalbar plattform som växer med sortiment och kanaler"],
};

const T={
  sv:{
    heroSub:"Ett affärspartner som ger dig koll",
    about:"Om oss",aboutSub:"Erfarenhet & expertis",
    aboutPts:["Över 25 års erfarenhet av affärssystem och affärsanalys","Ursprungligen från modebranschen – branschagnostiska","Skräddarsydda lösningar för er verksamhet","Vi jobbar kundnära och utvecklar systemet i snabb takt efter era behov"],
    painsTitle:"Vi känner igen er resa",gainTitle:"Vad ni vinner med Attire",
    valueTitle:"Mervärden",
    values:[
      {t:"Struktur & ordning",p:"Effektiv hantering av information, bättre kontroll och mindre risk för fel."},
      {t:"Mer tid till kärnverksamheten",p:"Automatisering av administrativa flöden frigör tid att fokusera på det ni brinner för."},
      {t:"Skalbarhet",p:"Anpassningsbart system som växer med era behov. Framtidssäker lösning."},
      {t:"Smarta integrationer",p:"Sömlös koppling till Shopify, Fortnox, nShift, Ongoing och fler."},
    ],
    custTitle:"Kundcase",priceTitle:"Er investering",
    erpTitle:"Attire ERP",b2bTitle:"Attire B2B-portal",psTitle:"Professional Services",intelTitle:"Attire Intelligence",
    intelNote:"Kommer snart – kontakta oss för mer info.",
    perMonth:"/mån",startupLabel:"Uppstartskostnad",totalLabel:"Totalt per månad",
    discountLabel:"Rabatt",bindLabel:"30% rabatt (12 mån) – 24 mån bindning",
    acceptTitle:"Redo att komma igång?",acceptBtn:"Acceptera offert",
    acceptedMsg:"Tack! Vi återkommer inom kort.",namePh:"Ditt fullständiga namn",
    dateLabel:(d)=>"Offert daterad "+d,
    situationLabel:(h)=>h==="yes"?"Er nuvarande situation":"Utan affärssystem",
    fromOurTalks:"Från våra samtal",
  },
  en:{
    heroSub:"A business partner that keeps you in control",
    about:"About us",aboutSub:"Experience & expertise",
    aboutPts:["25+ years of ERP and business analysis experience","Fashion-native, industry-agnostic","Tailored solutions for your business","We work closely with clients and develop fast based on your needs"],
    painsTitle:"We know your journey",gainTitle:"What you gain with Attire",
    valueTitle:"Key benefits",
    values:[
      {t:"Structure & clarity",p:"Efficient information management, better control and less risk of errors."},
      {t:"More time for what matters",p:"Automation of admin tasks frees you to focus on your core business."},
      {t:"Scalability",p:"An adaptable system that grows with your needs. Future-proof."},
      {t:"Smart integrations",p:"Seamless connections to Shopify, Fortnox, nShift, Ongoing and more."},
    ],
    custTitle:"Customer stories",priceTitle:"Your investment",
    erpTitle:"Attire ERP",b2bTitle:"Attire B2B Portal",psTitle:"Professional Services",intelTitle:"Attire Intelligence",
    intelNote:"Coming soon – contact us for more information.",
    perMonth:"/month",startupLabel:"Onboarding cost",totalLabel:"Total per month",
    discountLabel:"Discount",bindLabel:"30% discount (12 mo) – 24 month commitment",
    acceptTitle:"Ready to get started?",acceptBtn:"Accept offer",
    acceptedMsg:"Thank you! We will be in touch shortly.",namePh:"Your full name",
    dateLabel:(d)=>"Offer dated "+d,
    situationLabel:(h)=>h==="yes"?"Your current situation":"Without an ERP system",
    fromOurTalks:"From our conversations",
  },
};

const fmt=(n)=>Math.round(n).toLocaleString("sv-SE")+" kr";
const genPwd=(name)=>name.replace(/\s/g,"").toLowerCase().slice(0,6)+Math.floor(1000+Math.random()*9000);
const genId=()=>Math.random().toString(36).slice(2,9);

function calcERP(o){
  const base=2495;
  let userCost=0,users=o.erpUsers||0;
  if(users>2){
    let rem=users-2;
    const t1=Math.min(rem,3);userCost+=t1*925;rem-=t1;
    const t2=Math.min(rem,8);userCost+=t2*850;rem-=t2;
    const t3=Math.min(rem,5);userCost+=t3*775;
  }
  const intCost=(o.erpIntegrations||0)*995;
  const total=base+userCost+intCost;
  const after=total*(1-(o.erpDiscount||0)/100);
  const bind=o.erpBindning==="24"?after*0.7:null;
  return {base,userCost,intCost,total,after,bind};
}

function loadOffers(){
  try{ return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]"); }
  catch{ return []; }
}
function persistOffers(list){
  try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(list)); }
  catch{}
}

async function callClaude(messages,maxTokens=600){
  const resp=await fetch("/api/claude",{
    method:"POST",
    headers:{"content-type":"application/json"},
    body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:maxTokens,messages}),
  });
  if(!resp.ok) throw new Error("HTTP "+resp.status);
  const d=await resp.json();
  if(d.error) throw new Error(d.error.message||JSON.stringify(d.error));
  return d?.content?.[0]?.text||"";
}

async function parseContactWithAI(raw){
  if(!raw||!raw.trim()) return {name:"",title:"",phone:"",email:""};
  try{
    const txt=await callClaude([{role:"user",content:`Extrahera kontaktinformation från följande text. Ta bort all onödig text, skiljetecken och brödtext. Returnera ENDAST giltig JSON utan kodblock:
{"name":"","title":"","phone":"","email":""}
Om ett fält saknas, lämna det som tom sträng. Telefonnummer ska behålla +landskod om det finns.
Text: ${raw}`}],200);
    return JSON.parse(txt.replace(/```[a-z]*\n?|```/g,"").trim());
  }catch{
    return {name:raw,title:"",phone:"",email:""};
  }
}

const inp={width:"100%",padding:"9px 12px",border:`1px solid ${B.border}`,borderRadius:8,fontSize:14,boxSizing:"border-box",background:B.white,color:B.text,fontFamily:FONT};
const lbl={display:"block",fontSize:12,color:B.muted,marginBottom:4,fontFamily:FONT,fontWeight:600,letterSpacing:"0.04em",textTransform:"uppercase"};
const btnPrimary={padding:"10px 20px",background:B.navy,color:B.white,border:"none",borderRadius:8,fontSize:14,cursor:"pointer",fontFamily:FONT,fontWeight:600};
const btnGhost={padding:"10px 16px",background:"transparent",color:B.muted,border:`1px solid ${B.border}`,borderRadius:8,fontSize:13,cursor:"pointer",fontFamily:FONT};

export default function App(){
  const [screen,setScreen]=useState("adminLogin");
  const [adminPw,setAdminPw]=useState("");
  const [adminErr,setAdminErr]=useState("");
  const [offers,setOffers]=useState(()=>loadOffers());
  const [editOffer,setEditOffer]=useState(null);
  const [viewId,setViewId]=useState(null);
  const [custPw,setCustPw]=useState("");
  const [custErr,setCustErr]=useState("");
  const [accepted,setAccepted]=useState(false);
  const [acceptName,setAcceptName]=useState("");
  const [submitting,setSubmitting]=useState(false);
  const [copiedId,setCopiedId]=useState(null);

  useEffect(()=>{
    const l=document.createElement("link");
    l.rel="stylesheet";l.href=RETHINK;document.head.appendChild(l);
    const params=new URLSearchParams(window.location.search);
    const offerId=params.get("offer");
    if(offerId){setViewId(offerId);setScreen("custLogin");}
  },[]);

  function saveOffers(list){setOffers(list);persistOffers(list);}

  function loginAdmin(){
    if(adminPw===ADMIN_PASS){setAdminErr("");setScreen("dashboard");}
    else setAdminErr("Fel lösenord");
  }

  function loginCust(){
    const o=offers.find(x=>x.id===viewId);
    if(!o){setCustErr("Offerten hittades inte");return;}
    if(custPw.toLowerCase()===o.password.toLowerCase()){setCustErr("");setScreen("offer");}
    else setCustErr("Fel lösenord");
  }

  function newOffer(){
    setEditOffer({
      id:genId(),orgNr:"",company:"",address:"",contactRaw:"",contactParsed:null,
      industry:INDUSTRIES[0],hasSystem:"no",notes:"",lang:"sv",
      erpEnabled:true,erpUsers:3,erpIntegrations:4,erpDiscount:0,erpBindning:"none",erpStartup:25000,
      trainingCost:0,migrationCost:0,onboardingCost:0,
      b2bEnabled:false,b2bTier:"starter",intelEnabled:false,
      psPackage:null,psPrice:23500,psDiscount:0,
      created:new Date().toISOString().slice(0,10),status:"draft",password:"",
      hubspotKey:"",analysis:"",aiPains:null,aiGains:null,
    });
    setScreen("edit");
  }

  async function lookupOrg(orgNr,setFn){
    const clean=orgNr.replace(/\D/g,"");
    if(clean.length<6) return;
    try{
      const r=await fetch(`https://data.bolagsverket.se/api/v1/foretagsinformation?organisationsnummer=${clean}`);
      if(r.ok){
        const d=await r.json();
        const name=d?.foretagsnamn||d?.namn||"";
        const adr=d?.besoksadress||d?.postadress||{};
        const address=[adr.gatuadress,adr.postnummer,adr.postort].filter(Boolean).join(", ");
        if(name) setFn(p=>({...p,company:name,address}));
      }
    }catch{}
  }

  async function saveEdit(){
    if(!editOffer.company) return;
    const pwd=editOffer.password||genPwd(editOffer.company);
    let o={...editOffer,password:pwd};

    if(o.contactRaw){
      const parsed=await parseContactWithAI(o.contactRaw);
      o={...o,contactParsed:parsed};
    }

    if(o.notes){
      try{
        const systemCtx=o.hasSystem==="yes"
          ?"Företaget har redan ett affärssystem men upplever utmaningar."
          :"Företaget saknar idag ett affärssystem och hanterar manuellt.";

        const combinedPrompt=`Du är en senior affärsexpert med djup erfarenhet av ERP-implementationer och digital transformation inom handels- och konsumentvarubolag. Du skriver på uppdrag av Attire – ett modernt affärssystem för handelsbolag som jobbar kundnära och utvecklar systemet i snabb takt.

Kunden heter: ${o.company}
Kunden är verksam inom: ${o.industry}
${systemCtx}

Underlag från säljmötet (använd som grund för analys – återge inte ordagrant):
${o.notes}

Returnera ENDAST giltig JSON utan kodblock eller förklaringar:
{
  "pains": ["strategisk utmaning 1", "strategisk utmaning 2", "strategisk utmaning 3"],
  "gains": ["strategiskt affärsvärde 1", "strategiskt affärsvärde 2", "strategiskt affärsvärde 3"],
  "analysis": "stycke1\\n\\nstycke2\\n\\nstycke3"
}

REGLER FÖR PAINS (3 st, max 12 ord var):
Strategiska affärsrisker och strukturella tillväxthinder på C-level. Vad kostar det dem i tillväxttakt, marginal eller skalbarhet?

REGLER FÖR GAINS (3 st, max 12 ord var):
Strategiska affärsvärden som direkt adresserar respektive pain i samma ordning. Pain 1 möts av gain 1, osv.

REGLER FÖR ANALYSIS (tre stycken separerade med \\n\\n):
Professionell C-level ton. Adressera kunden med ${o.company} i första meningen, därefter ni/er. Inga rubriker, inga punktlistor.

Stycke 1 – Situationsanalys (2–3 meningar): Börja med "${o.company} [verb]..." – skarp affärsmässig analys av strategiskt nuläge.
Stycke 2 – Affärskritiska utmaningar (2–3 meningar): Strukturella hinder som speglar de tre pains. CFO/COO-perspektiv.
Stycke 3 – Varför Attire (4–5 meningar): Övertygande kundspecifik pitch. Strategiska effekter, inte funktioner. Attire bygger infrastruktur för tillväxt. Avsluta starkt.`;

        const raw=await callClaude([{role:"user",content:combinedPrompt}],1200);
        const parsed=JSON.parse(raw.replace(/```[a-z]*\n?|```/g,"").trim());
        o={...o,analysis:parsed?.analysis||"",aiPains:parsed?.pains||null,aiGains:parsed?.gains||null};
      }catch(e){console.error("AI generation failed:",e);}
    }

    const exists=offers.find(x=>x.id===o.id);
    saveOffers(exists?offers.map(x=>x.id===o.id?o:x):[...offers,o]);
    setScreen("dashboard");
  }

  function copyLink(o){
    const url=window.location.origin+window.location.pathname+"?offer="+o.id;
    navigator.clipboard.writeText("Lösenord: "+o.password+"\n"+url).then(()=>{
      setCopiedId(o.id);setTimeout(()=>setCopiedId(null),2000);
    });
  }

  function openPreview(id){
    setViewId(id);setCustPw("");setCustErr("");setAccepted(false);setAcceptName("");setScreen("custLogin");
  }

  async function submitAccept(){
    if(!acceptName.trim()) return;
    setSubmitting(true);
    const o=offers.find(x=>x.id===viewId);
    try{
      await fetch(FORMSPREE,{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:acceptName,company:o?.company,offerId:viewId,_subject:"Offert accepterad – "+o?.company})});
      if(o?.hubspotKey){
        await fetch("https://api.hubapi.com/crm/v3/objects/deals",{
          method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+o.hubspotKey},
          body:JSON.stringify({properties:{dealname:o.company+" – Attire offert",dealstage:"closedwon",closedate:new Date().toISOString().slice(0,10)}})
        }).catch(()=>{});
      }
      setAccepted(true);
      saveOffers(offers.map(x=>x.id===viewId?{...x,status:"accepted"}:x));
    }catch{}
    setSubmitting(false);
  }

  if(screen==="adminLogin") return <AuthScreen title="Admin · logga in" pw={adminPw} setPw={setAdminPw} err={adminErr} onLogin={loginAdmin} btnLabel="Logga in"/>;
  if(screen==="custLogin"){
    const o=offers.find(x=>x.id===viewId);
    return <AuthScreen title={"Offert för "+(o?.company||"")} sub="Ange lösenord för att visa offerten" pw={custPw} setPw={setCustPw} err={custErr} onLogin={loginCust} btnLabel="Visa offert" extra={<div style={{marginTop:12}}><span onClick={()=>setScreen("dashboard")} style={{fontSize:12,color:B.muted,cursor:"pointer"}}>← Admin-vy</span></div>}/>;
  }
  if(screen==="dashboard") return <Dashboard offers={offers} onNew={newOffer} onEdit={o=>{setEditOffer({...o});setScreen("edit");}} onDelete={id=>saveOffers(offers.filter(x=>x.id!==id))} onCopy={copyLink} copiedId={copiedId} onPreview={openPreview} onLogout={()=>setScreen("adminLogin")}/>;
  if(screen==="edit"&&editOffer) return <EditForm eo={editOffer} setEo={setEditOffer} onSave={saveEdit} onCancel={()=>setScreen("dashboard")} onLookup={lookupOrg}/>;
  if(screen==="offer"){
    const o=offers.find(x=>x.id===viewId);
    if(!o) return <div style={{padding:32,fontFamily:FONT}}>Offerten hittades inte.</div>;
    return <OfferView o={o} t={T[o.lang||"sv"]} accepted={accepted} acceptName={acceptName} setAcceptName={setAcceptName} onAccept={submitAccept} submitting={submitting}/>;
  }
  return null;
}

function AuthScreen({title,sub,pw,setPw,err,onLogin,btnLabel,extra}){
  return(
    <div style={{minHeight:"100vh",background:B.beige,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FONT}}>
      <div style={{background:B.white,border:`1px solid ${B.border}`,borderRadius:16,padding:"48px 40px",width:340,textAlign:"center",boxShadow:"0 4px 24px rgba(20,32,76,0.08)"}}>
        <div style={{fontFamily:"Georgia,serif",fontSize:36,color:B.navy,marginBottom:4,fontStyle:"italic"}}>Attire</div>
        <div style={{fontSize:14,fontWeight:600,color:B.navy,marginTop:10,marginBottom:sub?2:24}}>{title}</div>
        {sub&&<div style={{fontSize:13,color:B.muted,marginBottom:24}}>{sub}</div>}
        <input type="password" placeholder="Lösenord" value={pw} onChange={e=>setPw(e.target.value)} onKeyDown={e=>e.key==="Enter"&&onLogin()} style={{...inp,marginBottom:10}}/>
        {err&&<div style={{color:"#c0392b",fontSize:13,marginBottom:8}}>{err}</div>}
        <button onClick={onLogin} style={{...btnPrimary,width:"100%"}}>{btnLabel}</button>
        {extra}
      </div>
    </div>
  );
}

function Dashboard({offers,onNew,onEdit,onDelete,onCopy,copiedId,onPreview,onLogout}){
  const sColor={draft:B.muted,sent:B.navy,accepted:B.success};
  const sLabel={draft:"Utkast",sent:"Skickad",accepted:"Accepterad"};
  return(
    <div style={{minHeight:"100vh",background:B.beige,padding:"40px 28px",fontFamily:FONT}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:26,color:B.navy,fontStyle:"italic"}}>Attire</div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={onNew} style={btnPrimary}>+ Ny offert</button>
            <button onClick={onLogout} style={btnGhost}>Logga ut</button>
          </div>
        </div>
        {offers.length===0
          ?<div style={{textAlign:"center",padding:80,color:B.muted}}>Inga offerter ännu. Skapa din första!</div>
          :offers.map(o=>{
            const s=calcERP(o);
            const mo=o.erpEnabled?(o.erpBindning==="24"?Math.round(s.bind):Math.round(s.after)):0;
            const b2b=o.b2bEnabled?(B2B_TIERS.find(t=>t.id===o.b2bTier)?.price||0):0;
            return(
              <div key={o.id} style={{background:B.white,border:`1px solid ${B.border}`,borderRadius:12,padding:"14px 18px",marginBottom:10,display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:160}}>
                  <div style={{fontWeight:700,fontSize:14,color:B.navy}}>{o.company}</div>
                  <div style={{fontSize:12,color:B.muted,marginTop:2}}>{o.industry} · {o.created} · {fmt(mo+b2b)}/mån</div>
                </div>
                <div style={{fontSize:12,fontWeight:600,color:sColor[o.status]||B.muted,background:B.beige,padding:"3px 10px",borderRadius:20,border:`1px solid ${B.border}`}}>{sLabel[o.status]||o.status}</div>
                <div style={{fontSize:11,color:B.muted,background:B.beige,padding:"3px 10px",borderRadius:6,border:`1px solid ${B.border}`,fontFamily:"monospace"}}>{o.password}</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <TBtn onClick={()=>onCopy(o)} label={copiedId===o.id?"✓ Kopierad":"Kopiera länk"} success={copiedId===o.id}/>
                  <TBtn onClick={()=>onPreview(o.id)} label="Förhandsgranska" accent/>
                  <TBtn onClick={()=>onEdit(o)} label="Redigera"/>
                  <TBtn onClick={()=>onDelete(o.id)} label="Ta bort" danger/>
                </div>
              </div>
            );
          })
        }
      </div>
    </div>
  );
}

function EditForm({eo,setEo,onSave,onCancel,onLookup}){
  const set=(k,v)=>setEo(p=>({...p,[k]:v}));
  const s=calcERP(eo);
  const psItem=PS_PKGS.find(p=>p.id===eo.psPackage);
  const psNet=psItem?Math.round(eo.psPrice*(1-eo.psDiscount/100)):null;
  const [lookingUp,setLookingUp]=useState(false);
  const [saving,setSaving]=useState(false);

  async function handleLookup(){
    setLookingUp(true);
    await onLookup(eo.orgNr,setEo);
    setLookingUp(false);
  }

  async function handleSave(){
    setSaving(true);
    await onSave();
    setSaving(false);
  }

  return(
    <div style={{minHeight:"100vh",background:B.beige,padding:"40px 28px",fontFamily:FONT}}>
      <div style={{maxWidth:760,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:28}}>
          <span onClick={onCancel} style={{fontSize:13,color:B.muted,cursor:"pointer"}}>← Tillbaka</span>
          <div style={{fontFamily:"Georgia,serif",fontSize:22,color:B.navy,fontStyle:"italic"}}>Attire</div>
        </div>

        <ECard title="Kunduppgifter">
          <div style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-end"}}>
            <div style={{flex:1}}>
              <label style={lbl}>Org.nr</label>
              <input value={eo.orgNr} onChange={e=>set("orgNr",e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleLookup()} style={inp} placeholder="556000-0000"/>
            </div>
            <button onClick={handleLookup} disabled={lookingUp} style={{...btnPrimary,whiteSpace:"nowrap",padding:"9px 16px",fontSize:13}}>{lookingUp?"Söker...":"Hämta från Bolagsverket"}</button>
          </div>
          <ERow><EF label="Företagsnamn" v={eo.company} onChange={v=>set("company",v)}/><EF label="Adress" v={eo.address} onChange={v=>set("address",v)}/></ERow>
          <div style={{marginBottom:10}}>
            <label style={lbl}>Kontaktinfo (namn, titel, telefon, e-post – fri text)</label>
            <textarea value={eo.contactRaw} onChange={e=>set("contactRaw",e.target.value)} rows={2} style={{...inp,resize:"vertical"}} placeholder="Anna Karlsson, VD, 073-123 45 67, anna@foretag.se"/>
          </div>
          <ERow>
            <ESel label="Bransch" v={eo.industry} onChange={v=>set("industry",v)} opts={INDUSTRIES}/>
            <ESel label="Affärssystem idag?" v={eo.hasSystem} onChange={v=>set("hasSystem",v)} opts={[["yes","Ja"],["no","Nej"]]}/>
            <ESel label="Språk" v={eo.lang} onChange={v=>set("lang",v)} opts={[["sv","Svenska"],["en","Engelska"]]}/>
          </ERow>
          <div>
            <label style={lbl}>Mötesanteckningar / kundanpassning</label>
            <textarea value={eo.notes} onChange={e=>set("notes",e.target.value)} rows={5} style={{...inp,resize:"vertical"}} placeholder="Insikter från möten, specifika behov, smärtpunkter..."/>
          </div>
        </ECard>

        <ECard title="Attire ERP">
          <Toggle label="Inkludera Attire ERP" on={eo.erpEnabled} onToggle={v=>set("erpEnabled",v)}/>
          {eo.erpEnabled&&<>
            <ERow>
              <EN label="Antal användare (inkl. 2 i bas)" v={eo.erpUsers} onChange={v=>set("erpUsers",v)}/>
              <EN label="Antal integrationer (inkl. 2 i bas)" v={eo.erpIntegrations} onChange={v=>set("erpIntegrations",v)}/>
              <EN label="Rabatt %" v={eo.erpDiscount} onChange={v=>set("erpDiscount",Math.min(100,v))}/>
            </ERow>
            <ERow>
              <ESel label="Bindningstid" v={eo.erpBindning} onChange={v=>set("erpBindning",v)} opts={[["none","Ingen bindning"],["24","24 månader (30% rabatt 12 mån)"]]}/>
            </ERow>
            <div style={{background:B.beige,borderRadius:8,padding:14,fontSize:13,display:"flex",gap:20,flexWrap:"wrap",marginTop:4}}>
              <span><span style={{color:B.muted}}>Bas: </span>{fmt(s.base)}/mån</span>
              <span><span style={{color:B.muted}}>Anv: </span>{fmt(s.userCost)}/mån</span>
              <span><span style={{color:B.muted}}>Int: </span>{fmt(s.intCost)}/mån</span>
              <span style={{fontWeight:700}}><span style={{color:B.muted}}>Totalt: </span>{fmt(s.total)}/mån</span>
              {eo.erpDiscount>0&&<span style={{color:B.pink,fontWeight:700}}><span style={{color:B.muted}}>Rabatt: </span>{fmt(s.after)}/mån</span>}
              {s.bind&&<span style={{color:B.pink,fontWeight:700}}><span style={{color:B.muted}}>Bindning: </span>{fmt(s.bind)}/mån</span>}
            </div>
          </>}
        </ECard>

        <ECard title="Uppstartskostnader">
          <ERow>
            <EN label="Uppstartskostnad ERP (kr)" v={eo.erpStartup} onChange={v=>set("erpStartup",v)}/>
            <EN label="Utbildning (kr)" v={eo.trainingCost||0} onChange={v=>set("trainingCost",v)}/>
          </ERow>
          <ERow>
            <EN label="Datamigrering (kr)" v={eo.migrationCost||0} onChange={v=>set("migrationCost",v)}/>
            <EN label="Onboarding (kr)" v={eo.onboardingCost||0} onChange={v=>set("onboardingCost",v)}/>
          </ERow>
          <div style={{fontSize:12,color:B.muted,marginTop:4}}>Alla uppstartskostnader visas med "fr." i offerten.</div>
        </ECard>

        <ECard title="Attire B2B-portal">
          <Toggle label="Inkludera B2B-portal" on={eo.b2bEnabled} onToggle={v=>set("b2bEnabled",v)}/>
          {eo.b2bEnabled&&<div style={{display:"flex",gap:10,marginTop:12}}>
            {B2B_TIERS.map(t=>(
              <div key={t.id} onClick={()=>set("b2bTier",t.id)} style={{flex:1,border:`${eo.b2bTier===t.id?"2px solid "+B.pink:"1px solid "+B.border}`,borderRadius:10,padding:12,cursor:"pointer",background:eo.b2bTier===t.id?"#FEF0F5":B.white}}>
                <div style={{fontWeight:700,fontSize:13,color:B.navy}}>{t.name}</div>
                <div style={{fontSize:13,color:B.pink,fontWeight:600}}>{t.price.toLocaleString("sv-SE")} kr/mån</div>
                <div style={{fontSize:11,color:B.muted,marginTop:4,lineHeight:1.4}}>{t.desc}</div>
              </div>
            ))}
          </div>}
        </ECard>

        <ECard title="Attire Intelligence">
          <Toggle label="Inkludera Attire Intelligence (kommer snart)" on={eo.intelEnabled} onToggle={v=>set("intelEnabled",v)}/>
          {eo.intelEnabled&&<div style={{marginTop:10,fontSize:13,color:B.muted,background:B.beige,borderRadius:8,padding:12}}>Prisinformation tillkommer.</div>}
        </ECard>

        <ECard title="Professional Services (valfritt)">
          <div style={{display:"flex",gap:10,marginBottom:14}}>
            {PS_PKGS.map(p=>(
              <div key={p.id} onClick={()=>set("psPackage",eo.psPackage===p.id?null:p.id)} style={{flex:1,border:`${eo.psPackage===p.id?"2px solid "+B.navy:"1px solid "+B.border}`,borderRadius:10,padding:12,cursor:"pointer",background:eo.psPackage===p.id?"#EEF1F8":B.white}}>
                <div style={{fontWeight:700,fontSize:13,color:B.navy}}>{p.name}</div>
                <div style={{fontSize:13,color:B.navy,fontWeight:600}}>{p.prefix||""}{p.price.toLocaleString("sv-SE")} kr</div>
                <div style={{fontSize:11,color:B.muted,marginTop:4,lineHeight:1.4}}>{p.desc}</div>
              </div>
            ))}
          </div>
          {eo.psPackage&&<ERow>
            <EN label="Pris PS (kr)" v={eo.psPrice} onChange={v=>set("psPrice",v)}/>
            <EN label="Rabatt PS %" v={eo.psDiscount} onChange={v=>set("psDiscount",Math.min(100,v))}/>
            <div style={{display:"flex",alignItems:"flex-end",paddingBottom:2,flex:1}}>
              <div style={{fontSize:13}}>Netto: <strong>{fmt(psNet)}</strong></div>
            </div>
          </ERow>}
        </ECard>

        <ECard title="HubSpot (valfritt)">
          <EF label="HubSpot Private App Token" v={eo.hubspotKey} onChange={v=>set("hubspotKey",v)} placeholder="pat-na1-xxxxxxxx-..."/>
        </ECard>

        <ECard title="Lösenord för kunden">
          <EF label="Auto-genererat – redigera om du vill" v={eo.password||(eo.company?genPwd(eo.company):"")} onChange={v=>set("password",v)} placeholder={eo.company?genPwd(eo.company):"Ange företagsnamn..."}/>
        </ECard>

        <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:24}}>
          <button onClick={onCancel} style={btnGhost}>Avbryt</button>
          <button onClick={handleSave} disabled={!eo.company||saving} style={{...btnPrimary,opacity:eo.company&&!saving?1:0.5,cursor:eo.company&&!saving?"pointer":"default"}}>
            {saving?"Genererar analys...":"Spara & generera analys"}
          </button>
        </div>
      </div>
    </div>
  );
}

function OfferView({o,t,accepted,acceptName,setAcceptName,onAccept,submitting}){
  const pains=PAINS[o.industry]||PAINS["Kläder & skor"];
  const gains=GAINS[o.industry]||GAINS["Kläder & skor"];
  const s=calcERP(o);
  const cp=o.contactParsed||{};
  const hasContact=cp.name||cp.title||cp.phone||cp.email;
  const psItem=PS_PKGS.find(p=>p.id===o.psPackage);
  const psNet=psItem?Math.round(o.psPrice*(1-o.psDiscount/100)):null;
  const b2bItem=o.b2bEnabled?B2B_TIERS.find(x=>x.id===o.b2bTier):null;

  return(
    <div style={{background:B.beige,minHeight:"100vh",fontFamily:FONT,color:B.text}}>
      <style>{`@import url('${RETHINK}');*{box-sizing:border-box}@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      <div style={{background:`linear-gradient(135deg,${B.navyD} 0%,${B.purple} 45%,${B.pink} 80%,${B.beige} 100%)`,padding:"80px 32px",textAlign:"center"}}>
        <div style={{fontSize:15,color:"rgba(255,255,255,0.7)",marginBottom:20,letterSpacing:"0.05em"}}>{t.heroSub}</div>
        <div style={{width:40,height:2,background:"rgba(255,255,255,0.3)",margin:"0 auto 20px"}}/>
        <div style={{fontSize:30,fontWeight:700,color:B.white}}>{o.company}</div>
        {hasContact&&(
          <div style={{marginTop:14,fontSize:14,color:"rgba(255,255,255,0.65)",lineHeight:2}}>
            {cp.name&&<div style={{fontWeight:600,color:"rgba(255,255,255,0.85)"}}>{cp.name}</div>}
            {cp.title&&<div>{cp.title}</div>}
            {cp.phone&&<div>{cp.phone}</div>}
            {cp.email&&<div>{cp.email}</div>}
          </div>
        )}
        <div style={{fontSize:12,color:"rgba(255,255,255,0.4)",marginTop:14,letterSpacing:2}}>{t.dateLabel(o.created).toUpperCase()}</div>
      </div>

      <div style={{maxWidth:800,margin:"0 auto",padding:"0 24px 80px"}}>
        <OS title={t.about}>
          <div style={{fontSize:13,fontWeight:700,color:B.pink,marginBottom:10,letterSpacing:"0.06em"}}>{t.aboutSub.toUpperCase()}</div>
          {t.aboutPts.map((p,i)=><Bullet key={i} text={p}/>)}
        </OS>

        <OS title={t.painsTitle}>
          <StaticPainsGains
            pains={o.aiPains||(o.hasSystem==="yes"?pains.has:pains.hasNot)}
            gains={o.aiGains||gains} t={t} hasSystem={o.hasSystem}/>
        </OS>

        <OS title={t.valueTitle}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {t.values.map((v,i)=>(
              <div key={i} style={{background:B.white,border:`1px solid ${B.border}`,borderRadius:12,padding:18}}>
                <div style={{fontSize:14,fontWeight:700,color:B.navy,marginBottom:6}}>{v.t}</div>
                <div style={{fontSize:13,color:B.muted,lineHeight:1.6}}>{v.p}</div>
              </div>
            ))}
          </div>
        </OS>

        {o.analysis&&(
          <OS title={t.fromOurTalks}>
            <AIAnalysis analysis={o.analysis}/>
          </OS>
        )}

        <OS title={t.custTitle}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            {TESTIMONIALS.map((tc,i)=>(
              <div key={i} style={{background:B.white,border:`1px solid ${B.border}`,borderRadius:12,padding:18}}>
                <div style={{fontSize:14,color:B.text,lineHeight:1.7,fontStyle:"italic",marginBottom:12}}>"{tc.quote}"</div>
                <div style={{fontSize:13,fontWeight:700,color:B.navy}}>{tc.name}</div>
                <div style={{fontSize:12,color:B.muted}}>{tc.role}</div>
              </div>
            ))}
          </div>
        </OS>

        <OS title={t.priceTitle}>
          {o.erpEnabled&&(
            <PriceBox title={t.erpTitle} color={B.navy}>
              <PL label="Baslicens (inkl. 2 användare + 2 integrationer)" val={fmt(s.base)+t.perMonth}/>
              {s.userCost>0&&<PL label={`Extra användare (${(o.erpUsers||0)-2} st)`} val={fmt(s.userCost)+t.perMonth}/>}
              {s.intCost>0&&<PL label={`Extra integrationer (${(o.erpIntegrations||0)-2} st)`} val={fmt(s.intCost)+t.perMonth}/>}
              <div style={{borderTop:"1px solid rgba(255,255,255,0.15)",marginTop:10,paddingTop:10}}>
                <PL label={t.totalLabel} val={fmt(s.total)+t.perMonth} bold/>
                {(o.erpDiscount||0)>0&&<PL label={`${t.discountLabel} ${o.erpDiscount}%`} val={fmt(s.after)+t.perMonth} bold pink/>}
                {s.bind&&<PL label={t.bindLabel} val={fmt(s.bind)+t.perMonth} bold highlight/>}
              </div>
              {(o.erpStartup>0||o.trainingCost>0||o.migrationCost>0||o.onboardingCost>0)&&(
                <div style={{marginTop:12,borderTop:"1px solid rgba(255,255,255,0.15)",paddingTop:12}}>
                  {o.erpStartup>0&&<PL label={t.startupLabel} val={"fr. "+fmt(o.erpStartup)} muted/>}
                  {o.trainingCost>0&&<PL label="Utbildning" val={"fr. "+fmt(o.trainingCost)} muted/>}
                  {o.migrationCost>0&&<PL label="Datamigrering" val={"fr. "+fmt(o.migrationCost)} muted/>}
                  {o.onboardingCost>0&&<PL label="Onboarding" val={"fr. "+fmt(o.onboardingCost)} muted/>}
                </div>
              )}
            </PriceBox>
          )}
          {b2bItem&&(
            <PriceBox title={t.b2bTitle} color={B.purple} mt={12}>
              <PL label="Attire B2B-portal" val={fmt(b2bItem.price)+t.perMonth} bold/>
            </PriceBox>
          )}
          {o.intelEnabled&&(
            <PriceBox title={t.intelTitle} color="#2D3560" mt={12}>
              <div style={{fontSize:14,color:"rgba(255,255,255,0.75)"}}>{t.intelNote}</div>
            </PriceBox>
          )}
          {psItem&&(
            <PriceBox title={`${t.psTitle} – ${psItem.name}`} color="#1A2B4A" mt={12}>
              <div style={{fontSize:13,color:"rgba(255,255,255,0.75)",lineHeight:1.6,marginBottom:12}}>{psItem.desc}</div>
              <PL label="Pris" val={(psItem.prefix||"")+fmt(o.psPrice)} bold/>
              {o.psDiscount>0&&<PL label={`${t.discountLabel} ${o.psDiscount}%`} val={fmt(psNet)} bold pink/>}
            </PriceBox>
          )}
          <TotalSummary o={o} s={s} b2bItem={b2bItem} psItem={psItem} psNet={psNet} t={t}/>
        </OS>

        <OS title={t.acceptTitle}>
          {accepted
            ?<div style={{textAlign:"center",padding:"48px 0",color:B.success,fontSize:20,fontWeight:700}}>✓ {t.acceptedMsg}</div>
            :<div>
              <input value={acceptName} onChange={e=>setAcceptName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&onAccept()} placeholder={t.namePh} style={{...inp,marginBottom:12,fontSize:15}}/>
              <button onClick={onAccept} disabled={submitting||!acceptName.trim()} style={{...btnPrimary,width:"100%",padding:14,fontSize:16,opacity:submitting||!acceptName.trim()?0.5:1}}>
                {submitting?"...":t.acceptBtn}
              </button>
            </div>
          }
        </OS>

        <div style={{textAlign:"center",marginTop:48,paddingTop:28,borderTop:`1px solid ${B.border}`}}>
          <div style={{fontFamily:"Georgia,serif",fontSize:20,color:B.navy,fontStyle:"italic"}}>Attire</div>
          <div style={{fontSize:13,color:B.muted,marginTop:10}}>Magnus Rudling · +46 73-544 38 41 · magnus.rudling@attiresoftware.com</div>
          <div style={{fontSize:13,color:B.muted}}>Forumvägen 12, Nacka Forum · www.attire.se</div>
        </div>
      </div>
    </div>
  );
}

function AIAnalysis({analysis}){
  if(!analysis) return null;
  const paragraphs=analysis.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean);
  return(
    <div style={{background:"#EEF2FA",border:"1px solid #C8D4EC",borderRadius:12,padding:24}}>
      {paragraphs.map((p,i)=>(
        <p key={i} style={{fontSize:15,color:B.text,lineHeight:1.85,margin:0,marginBottom:i<paragraphs.length-1?20:0}}>{p}</p>
      ))}
    </div>
  );
}

function TotalSummary({o,s,b2bItem,psItem,psNet}){
  let monthly=0;
  if(o.erpEnabled){const m=o.erpBindning==="24"?s.bind:s.after;monthly+=m||0;}
  if(b2bItem) monthly+=b2bItem.price;
  const oneTime=(o.erpStartup||0)+(o.trainingCost||0)+(o.migrationCost||0)+(o.onboardingCost||0)+(psItem?psNet:0);
  return(
    <div style={{marginTop:16,background:B.beige,border:`2px solid ${B.pink}`,borderRadius:14,padding:24}}>
      <div style={{fontSize:11,fontWeight:700,color:B.pink,letterSpacing:3,marginBottom:16}}>SAMMANFATTNING</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={{background:B.white,borderRadius:10,padding:16,border:`1px solid ${B.border}`}}>
          <div style={{fontSize:12,color:B.muted,fontWeight:600,letterSpacing:"0.05em",marginBottom:8}}>TOTAL PER MÅNAD</div>
          <div style={{fontSize:28,fontWeight:700,color:B.navy}}>{fmt(Math.round(monthly))}</div>
          <div style={{fontSize:13,color:B.muted,marginTop:2}}>/mån exkl. moms</div>
        </div>
        <div style={{background:B.white,borderRadius:10,padding:16,border:`1px solid ${B.border}`}}>
          <div style={{fontSize:12,color:B.muted,fontWeight:600,letterSpacing:"0.05em",marginBottom:8}}>TOTAL ENGÅNGSINVESTERING</div>
          <div style={{fontSize:28,fontWeight:700,color:B.navy}}>{oneTime>0?"fr. "+fmt(oneTime):"–"}</div>
          <div style={{fontSize:13,color:B.muted,marginTop:2}}>exkl. moms</div>
        </div>
      </div>
    </div>
  );
}

function StaticPainsGains({pains,gains,t,hasSystem}){
  return(
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{background:"#FEF5F7",border:"1px solid #F5C4D0",borderRadius:12,padding:18}}>
        <div style={{fontSize:11,fontWeight:700,color:"#c0392b",marginBottom:10,letterSpacing:2}}>{t.situationLabel(hasSystem).toUpperCase()}</div>
        {pains.map((p,i)=><Bullet key={i} text={p} dot="–" color="#c0392b"/>)}
      </div>
      <div style={{background:"#F0FAF5",border:"1px solid #9FE1CB",borderRadius:12,padding:18}}>
        <div style={{fontSize:11,fontWeight:700,color:"#0F6E56",marginBottom:10,letterSpacing:2}}>{t.gainTitle.toUpperCase()}</div>
        {gains.map((g,i)=><Bullet key={i} text={g} dot="✓" color="#0F6E56"/>)}
      </div>
    </div>
  );
}

function OS({title,children}){
  return(
    <div style={{marginTop:48}}>
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
        <div style={{fontSize:11,letterSpacing:3,color:B.muted,fontWeight:700,whiteSpace:"nowrap"}}>{title.toUpperCase()}</div>
        <div style={{flex:1,height:1,background:B.pink}}/>
      </div>
      {children}
    </div>
  );
}

function PriceBox({title,color,children,mt}){
  return(
    <div style={{background:color,borderRadius:14,overflow:"hidden",marginTop:mt||0}}>
      <div style={{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.12)",fontSize:13,fontWeight:700,color:B.white,letterSpacing:1}}>{title.toUpperCase()}</div>
      <div style={{padding:20}}>{children}</div>
    </div>
  );
}

function PL({label,val,bold,pink,muted,highlight}){
  const bg=highlight?"rgba(235,92,140,0.2)":"transparent";
  const vc=pink?B.pink:muted?"rgba(255,255,255,0.45)":"rgba(255,255,255,0.9)";
  return(
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:7,fontSize:14,background:bg,padding:highlight?"4px 8px":"0",borderRadius:highlight?6:0}}>
      <span style={{color:muted?"rgba(255,255,255,0.45)":"rgba(255,255,255,0.7)"}}>{label}</span>
      <span style={{fontWeight:bold?700:400,color:vc}}>{val}</span>
    </div>
  );
}

function Bullet({text,dot="·",color=B.muted}){
  return(
    <div style={{display:"flex",gap:10,marginBottom:8,fontSize:14}}>
      <span style={{color,fontWeight:700,minWidth:14,marginTop:1}}>{dot}</span>
      <span style={{color:B.text,lineHeight:1.6}}>{text}</span>
    </div>
  );
}

function ECard({title,children}){
  return(
    <div style={{background:B.white,border:`1px solid ${B.border}`,borderRadius:12,padding:"18px 22px",marginBottom:14}}>
      <div style={{fontWeight:700,fontSize:13,color:B.navy,marginBottom:14,letterSpacing:"0.05em",textTransform:"uppercase"}}>{title}</div>
      {children}
    </div>
  );
}
function ERow({children}){return <div style={{display:"flex",gap:10,marginBottom:10}}>{children}</div>;}
function EF({label,v,onChange,placeholder}){
  return <div style={{flex:1}}><label style={lbl}>{label}</label><input value={v} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={inp}/></div>;
}
function EN({label,v,onChange}){
  return <div style={{flex:1}}><label style={lbl}>{label}</label><input type="number" min={0} value={v} onChange={e=>onChange(Number(e.target.value))} style={inp}/></div>;
}
function ESel({label,v,onChange,opts}){
  return(
    <div style={{flex:1}}>
      <label style={lbl}>{label}</label>
      <select value={v} onChange={e=>onChange(e.target.value)} style={inp}>
        {opts.map(o=>Array.isArray(o)?<option key={o[0]} value={o[0]}>{o[1]}</option>:<option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
function Toggle({label,on,onToggle}){
  return(
    <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:on?14:0}}>
      <div onClick={()=>onToggle(!on)} style={{width:40,height:22,borderRadius:11,background:on?B.pink:B.border,cursor:"pointer",position:"relative",transition:"background 0.2s"}}>
        <div style={{position:"absolute",top:3,left:on?20:3,width:16,height:16,borderRadius:8,background:B.white,transition:"left 0.2s"}}/>
      </div>
      <span style={{fontSize:13,color:B.text,fontWeight:on?600:400}}>{label}</span>
    </div>
  );
}
function TBtn({onClick,label,danger,accent,success}){
  return(
    <button onClick={onClick} style={{padding:"6px 11px",fontSize:12,border:`1px solid ${B.border}`,borderRadius:6,cursor:"pointer",fontFamily:FONT,
      background:danger?"#FEF2F2":success?"#F0FAF5":B.white,
      color:danger?"#c0392b":success?B.success:accent?B.pink:B.text}}>
      {label}
    </button>
  );
}