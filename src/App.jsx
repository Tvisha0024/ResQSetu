import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { useAppContext } from "./context/AppContext.jsx";
import FindVolunteers from "./pages/FindVolunteers.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
const safetyData = {
  Flood: { dos: ["Move to higher and safer ground.", "Keep drinking water and basic supplies ready.", "Follow official evacuation instructions."], donts: ["Do not walk or drive through flood water.", "Do not touch electrical equipment in wet areas.", "Do not ignore official warnings."] },
  Earthquake: { dos: ["Drop, cover and hold during shaking.", "Move away from windows and heavy objects.", "Check for official safety instructions."], donts: ["Do not use lifts during an earthquake.", "Do not stand near damaged buildings.", "Do not spread unverified information."] },
  Cyclone: { dos: ["Stay indoors and keep emergency supplies ready.", "Follow evacuation instructions.", "Keep important documents safe."], donts: ["Do not go outside during strong winds.", "Do not stand near trees or electric poles.", "Do not ignore cyclone warnings."] },
  Tsunami: { dos: ["Move inland or to higher ground immediately when warned.", "Follow official evacuation routes and alerts.", "Keep an emergency kit ready."], donts: ["Do not go to the shore to watch waves.", "Do not return until authorities say it is safe.", "Do not assume one wave is the last." ] },
  Heatwave: { dos: ["Drink water regularly and stay in shade.", "Wear light clothing and limit strenuous activity in peak heat.", "Check on children, older adults and neighbours."], donts: ["Do not leave children or pets in parked vehicles.", "Do not ignore signs of heat illness.", "Do not rely on thirst alone to decide when to drink." ] },
  Avalanche: { dos: ["Follow local mountain and weather advisories.", "Travel with trained guides in avalanche-prone areas.", "Know the emergency plan before entering the area."], donts: ["Do not enter closed or restricted slopes.", "Do not travel alone in high-risk terrain.", "Do not ignore changing snow and weather conditions." ] },
  "Cold Wave": { dos: ["Wear warm layers and keep indoor spaces safely heated.", "Check on older adults and people at risk.", "Keep phones charged and follow weather advisories."], donts: ["Do not use outdoor cooking devices indoors.", "Do not ignore numbness or confusion from cold.", "Do not stay in wet clothing." ] },
  "Heavy Rain": { dos: ["Monitor official weather alerts.", "Keep away from drains and flowing water.", "Move valuables and documents to a dry place."], donts: ["Do not cross flooded roads.", "Do not touch fallen electrical wires.", "Do not ignore evacuation instructions." ] },
  Fire: { dos: ["Leave the building using a safe exit.", "Call the fire service.", "Stay low if there is smoke."], donts: ["Do not use lifts during a fire.", "Do not go back inside a burning building.", "Do not block emergency exits."] }
};
const emergencyNumbers = [
  { type: "Police / All emergencies", number: "112", description: "Emergency response support in India" },
  { type: "Ambulance", number: "108", description: "Medical emergency services" },
  { type: "Fire Brigade", number: "101", description: "Fire and rescue services" },
  { type: "Women Helpline", number: "181", description: "Women assistance helpline" },
  { type: "Disaster Management", number: "1078", description: "Disaster management helpline — verify availability locally" }
];
const kitItems = ["Drinking water", "First-aid kit and essential medicines", "Torch and spare batteries", "Ready-to-eat food", "Copies of important documents", "Emergency contact list"];
const officialResources = [
  { key: "resource1", url: "https://ndma.gov.in/", detail: "ndma.gov.in" },
  { key: "resource2", url: "https://112.gov.in/", detail: "112.gov.in" },
  { key: "resource3", url: "https://ndrf.gov.in/", detail: "ndrf.gov.in" }
];
function Field({ label, children, hint }) { return <div className="field-wrap"><label>{label}</label>{children}{hint && <small className="field-hint">{hint}</small>}</div>; }
function SectionTitle({ eyebrow, title, desc }) { return <div className="section-title"><p>{eyebrow}</p><h2>{title}</h2><span>{desc}</span></div>; }

function Header({ onRegister, readerOn, setReaderOn, fontSize, setFontSize }) {
  const { language, setLanguage, t } = useAppContext();
  return <>
    <header className="top-header">
      <div className="government"><div className="emblem" aria-label="ResQSetu emblem">INDIA</div><div className="government-text"><h3>PUBLIC SAFETY PORTAL</h3><p>DISASTER PREPAREDNESS &amp; RESPONSE</p></div></div>
      <div className="top-options"><div className="reader-control"><span>{t("reader")}</span><label className="switch"><input type="checkbox" checked={readerOn} onChange={e => setReaderOn(e.target.checked)} aria-label={t("reader")}/><span className="slider"/></label><span style={{color: readerOn ? "#1764ad" : "#788698"}}>{readerOn ? "ON" : "OFF"}</span></div>
        <button type="button" onClick={() => setFontSize(s => Math.min(120, s + 10))} aria-label="Increase font size">A+</button><button type="button" onClick={() => setFontSize(s => Math.max(80, s - 10))} aria-label="Decrease font size">A−</button>
        <select aria-label="Language" value={language} onChange={e => setLanguage(e.target.value)}><option>English</option><option>हिन्दी</option><option>ਪੰਜਾਬੀ</option><option>বাংলা</option><option>ગુજરાતી</option><option>मराठी</option><option>தமிழ்</option><option>తెలుగు</option><option>ಕನ್ನಡ</option></select>
        <button type="button" className="register-top" onClick={onRegister}>{t("register")}</button>
      </div>
    </header>
    <nav className="navbar"><Link className="nav-logo" to="/"><span>R</span><div><strong>ResQSetu</strong><small>CONNECTING HELP WITH HOPE</small></div></Link>
      <div className="nav-links"><NavLink end to="/">{t("navHome")}</NavLink><NavLink to="/help">{t("navHelp")}</NavLink><NavLink to="/alerts">{t("navAlerts")}</NavLink><NavLink to="/safety">{t("navSafety")}</NavLink><NavLink to="/helplines">{t("navHelplines")}</NavLink><NavLink to="/preparedness">{t("navDashboard")}</NavLink><NavLink to="/find-volunteers">Find Volunteers</NavLink><a href="https://ndma.gov.in/" target="_blank" rel="noreferrer">NDMA ↗</a> <NavLink to="/login">Login</NavLink>
<NavLink to="/register">Register</NavLink>   </div>
    </nav>
  </>;
}
function HomePage() {
  const { t } = useAppContext(); const navigate = useNavigate();
  return <><section className="hero"><div><p className="welcome">{t("welcome")}</p><h1>{t("heroTitle")}<span>{t("heroTitle2")}</span></h1><p className="hero-description">{t("heroDesc")}</p><div className="hero-buttons"><button className="get-help-button" onClick={() => navigate("/help")}>{t("emergencyHelp")}</button><button className="register-button" onClick={() => navigate("/preparedness")}>{t("navDashboard")}</button></div></div><aside className="hero-info"><div className="info-title">{t("prepared")}</div><div className="info-item"><strong>{t("informed")}</strong><p>{t("informedDesc")}</p></div><div className="info-item"><strong>{t("plan")}</strong><p>{t("planDesc")}</p></div><div className="info-item"><strong>{t("together")}</strong><p>{t("togetherDesc")}</p></div></aside></section>
    <section className="quick-section">{[["/help","!","quickHelp","quickHelpDesc"],["/safety","✓","quickSafety","quickSafetyDesc"],["/helplines","☎","quickLines","quickLinesDesc"],["/alerts","i","quickAlerts","quickAlertsDesc"]].map(([to,icon,title,desc])=><Link className="quick-box" key={to} to={to}><div className="quick-icon">{icon}</div><h3>{t(title)}</h3><p>{t(desc)}</p></Link>)}</section>
    <section className="section home-resources"><SectionTitle eyebrow={t("contacts")} title={t("externalTitle")} desc={t("externalDesc")}/><div className="resource-grid">{officialResources.map(r=><a className="resource-card" key={r.url} href={r.url} target="_blank" rel="noreferrer"><span>↗</span><h3>{t(r.key)}</h3><p>{r.detail}</p><strong>{t("externalLink")}</strong></a>)}</div></section>
  </>;
}
function HelpPage() {
  const { t } = useAppContext();
const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);
const [aadhaar, setAadhaar] = useState("");
const [otp, setOtp] = useState("");
const [otpSent, setOtpSent] = useState(false);
const [aadhaarVerified, setAadhaarVerified] = useState(false);

async function submit(e) {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const requestData = {
    fullName: formData.get("name"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    location: formData.get("location"),
    disasterType: formData.get("disaster"),
    helpRequired: formData.get("help"),
    urgencyLevel: formData.get("level"),
    details: formData.get("details")
  };

  setMessage("");
  setLoading(true);

  try {
    const response = await fetch(
      "http://localhost:8080/api/help-requests",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request submission failed");
    }

    setMessage("Emergency help request submitted successfully!");
    form.reset();

  } catch (error) {
    setMessage(error.message || "Unable to connect to server");
  } finally {
    setLoading(false);
  }
}
  return <section className="section" id="help"><SectionTitle eyebrow={t("assistance")} title={t("requestTitle")} desc={t("requestDesc")}/><div className="help-container"><form className="help-form" onSubmit={submit}><div className="form-heading"><h3>{t("requestForm")}</h3><p>{t("requiredNote")}</p></div>
    <div className="form-row"><Field label={`${t("fullName")} *`}><input name="name" required minLength="2" placeholder={t("fullName")}/></Field><Field label={`${t("phone")} *`}><input name="phone" required type="tel" pattern="[0-9+\-\s()]{7,}" title="Enter a valid phone number" placeholder={t("phone")}/></Field></div>
    <div className="form-row"><Field label={`${t("city")} *`}><input name="city" required placeholder={t("city")}/></Field><Field label={`${t("location")} *`}><input name="location" required placeholder={t("location")}/></Field></div>
    <div className="form-row"><Field label={`${t("disaster")} *`}><select name="disaster" required defaultValue=""><option value="" disabled>{t("selectDisaster")}</option>{Object.keys(safetyData).map(x=><option key={x}>{x}</option>)}<option>Other</option></select></Field><Field label={`${t("helpRequired")} *`}><select name="help" required defaultValue=""><option value="" disabled>{t("selectAssistance")}</option><option>Medical assistance</option><option>Rescue / evacuation</option><option>Food and water</option><option>Shelter</option><option>Other support</option></select></Field></div>
    <Field label={`${t("level")} *`}><select name="level" required defaultValue=""><option value="" disabled>{t("selectUrgency")}</option><option>Critical — immediate danger</option><option>Urgent — assistance needed soon</option><option>Non-urgent</option></select></Field><Field label={t("details")}><textarea name="details" maxLength="500" placeholder={t("details")}/></Field><button
  className="submit-button"
  type="submit"
  disabled={loading}
>
  {loading ? "Submitting..." : t("submitRequest")}
</button>{message && <p role="status" className="success-message">{message}</p>}<p className="form-disclaimer">{t("disclaimer")}</p></form>
    <aside className="help-side"><h3>{t("whatNext")}</h3>{[["1","step1","step1Desc"],["2","step2","step2Desc"],["3","step3","step3Desc"]].map(([n,title,desc])=><div className="side-step" key={n}><span>{n}</span><div><strong>{t(title)}</strong><p>{t(desc)}</p></div></div>)}<div className="important-note"><strong>{t("important")}</strong><p>{t("disclaimer")}</p></div></aside></div></section>;
}
function AlertsPage() {
 const { t }=useAppContext();
 const [mapArea, setMapArea] = useState("India");
 const mapAreas = {
  India: { label: "India overview", bbox: "68.1%2C6.5%2C97.4%2C35.7" },
  Punjab: { label: "Punjab", bbox: "73.8%2C29.4%2C76.9%2C32.6" },
  Delhi: { label: "Delhi NCR", bbox: "76.7%2C28.2%2C77.6%2C28.9" },
  Mumbai: { label: "Mumbai", bbox: "72.7%2C18.8%2C73.1%2C19.4" },
  Chennai: { label: "Chennai", bbox: "80.0%2C12.8%2C80.5%2C13.3" }
 };
 const alerts=[{level:t("alertHigh"),color:"red",title:t("stayInformed"),body:t("stayInformedDesc"),foot:t("officialAdvisories")},{level:t("preparedness"),color:"orange",title:t("kitTitle"),body:t("kitDesc"),foot:t("reviewKit")},{level:t("community"),color:"yellow",title:t("neighbourTitle"),body:t("neighbourDesc"),foot:t("communityMatters")}];
 const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapAreas[mapArea].bbox}&layer=mapnik`;
 return <section className="section grey"><SectionTitle eyebrow={t("alertsEyebrow")} title={t("alertsTitle")} desc={t("alertsDesc")}/>
  <div className="map-panel"><div className="map-heading"><div><span className="map-eyebrow">RESQSETU MAP</span><h2>Disaster awareness map</h2><p>Explore the map by choosing a region.</p></div><label className="map-location-select">Map area<select value={mapArea} onChange={e=>setMapArea(e.target.value)}>{Object.entries(mapAreas).map(([key,area])=><option value={key} key={key}>{area.label}</option>)}</select></label></div>
   <iframe key={mapArea} className="disaster-map" title={`OpenStreetMap showing ${mapAreas[mapArea].label}`} src={mapUrl} loading="lazy" referrerPolicy="no-referrer" />
   <div className="map-caption"><span>🗺️ Showing: <strong>{mapAreas[mapArea].label}</strong></span><a href={`https://www.openstreetmap.org/?bbox=${mapAreas[mapArea].bbox}&layer=mapnik`} target="_blank" rel="noreferrer">Open larger map ↗</a></div>
   <p className="map-disclaimer">Map provided by OpenStreetMap. It shows geographic context only; it does not display live disaster alerts, verified shelters, or rescue-team locations.</p>
  </div>
  <h2 className="map-section-heading">Preparedness information</h2><div className="alert-list">{alerts.map(a=><article className={`alert-card ${a.color}`} key={a.title}><span>{a.level}</span><h3>{a.title}</h3><p>{a.body}</p><small>{a.foot}</small></article>)}</div><p className="form-disclaimer">{t("demoNote")}</p></section>;
}
function SafetyPage() {
 const { t }=useAppContext(); const [disaster,setDisaster]=useState("Cyclone"); const [search,setSearch]=useState(""); const categories=Object.keys(safetyData).filter(d=>d.toLowerCase().includes(search.toLowerCase()));
 return <section className="section"><SectionTitle eyebrow={t("knowDo")} title={t("safetyTitle")} desc={t("safetyDesc")}/><div className="safety-tools"><input className="disaster-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search disaster type…" aria-label="Search disaster type"/><div className="disaster-selector">{categories.map(d=><button key={d} className={disaster===d?"active":""} onClick={()=>setDisaster(d)}>{d}</button>)}</div></div><div className="safety-container"><div className="dos"><div className="safety-heading green">✓ &nbsp; {t("dos")}</div><ul>{safetyData[disaster].dos.map(x=><li key={x}>{x}</li>)}</ul></div><div className="donts"><div className="safety-heading red-heading">× &nbsp; {t("donts")}</div><ul>{safetyData[disaster].donts.map(x=><li key={x}>{x}</li>)}</ul></div></div><p className="form-disclaimer">Follow official local instructions; these general tips are not a substitute for emergency services.</p></section>;
}
function HelplinesPage() {
 const { t }=useAppContext(); const [index,setIndex]=useState(0); const number=emergencyNumbers[index];
 return <section className="section grey"><SectionTitle eyebrow={t("contacts")} title={t("helplinesTitle")} desc={t("helplinesDesc")}/><div className="number-slider"><button className="slider-button" aria-label="Previous helpline" onClick={()=>setIndex(i=>(i-1+emergencyNumbers.length)%emergencyNumbers.length)}>‹</button><article className="number-card"><div className="number-icon">HELP</div><div><span>{number.type}</span><h3><a href={`tel:${number.number}`}>{number.number}</a></h3><p>{number.description}</p></div></article><button className="slider-button" aria-label="Next helpline" onClick={()=>setIndex(i=>(i+1)%emergencyNumbers.length)}>›</button></div><div className="slider-dots">{emergencyNumbers.map((n,i)=><button aria-label={`Show ${n.type}`} className={i===index?"active-dot":""} key={n.type} onClick={()=>setIndex(i)}/>)}</div><p className="form-disclaimer">Always verify contact numbers with official sources. In India, 112 is the pan-India emergency number.</p></section>;
}
function PreparednessPage() {
 const { t, checklist, setChecklist }=useAppContext(); const [tips,setTips]=useState({status:"loading",text:""});
 useEffect(()=>{let live=true;setTips({status:"loading",text:""});const id=window.setTimeout(()=>{if(live)setTips({status:"success",text:"Keep an emergency contact list, agree on a family meeting point, and check your supplies regularly."});},450);return()=>{live=false;window.clearTimeout(id)};},[]);
 const ready=checklist.filter(Boolean).length;
 return <section className="section"><SectionTitle eyebrow={t("prepared")} title={t("resourcesTitle")} desc={t("resourcesDesc")}/><div className="stats-grid"><article className="stat-card"><span className="stat-icon">⚠️</span><p>Preparedness reminders</p><strong>04</strong><small>Demo information cards</small></article><article className="stat-card"><span className="stat-icon">☎️</span><p>Emergency number</p><strong>112</strong><small>India-wide emergency response</small></article><article className="stat-card"><span className="stat-icon">🎒</span><p>Kit readiness</p><strong>{Math.round(ready/kitItems.length*100)}%</strong><small>Based on your checklist</small></article><article className="stat-card"><span className="stat-icon">🌐</span><p>Verified resources</p><strong>03</strong><small>External official websites</small></article></div><div className="dashboard-grid"><div className="dashboard-card"><div className="dashboard-card-heading"><div><h3>{t("checklistTitle")}</h3><p>{t("checklistDesc")}</p></div><strong>{ready}/{kitItems.length}</strong></div><div className="progress-track"><span style={{width:`${ready/kitItems.length*100}%`}}/></div><p className="progress-label">{t("progress")}: {ready} / {kitItems.length}</p>{kitItems.map((item,i)=><label className="checklist-item" key={item}><input type="checkbox" checked={checklist[i]} onChange={e=>setChecklist(old=>old.map((v,j)=>i===j?e.target.checked:v))}/><span>{item}</span></label>)}<button className="secondary-action" onClick={()=>setChecklist(kitItems.map(()=>false))}>Reset checklist</button></div><div className="dashboard-card"><h3>{t("externalTitle")}</h3><p>{t("externalDesc")}</p>{tips.status==="loading"?<p role="status">{t("loading")}</p>:tips.status==="error"?<button onClick={()=>setTips({status:"success",text:"Keep an emergency contact list, agree on a family meeting point, and check your supplies regularly."})}>{t("retry")}</button>:<div className="tip-box"><strong>Preparedness tip</strong><p>{tips.text}</p></div>}<div className="external-list">{officialResources.map(r=><a key={r.url} href={r.url} target="_blank" rel="noreferrer"><span>{t(r.key)}</span><strong>{t("externalLink")}</strong></a>)}</div></div></div><p className="form-disclaimer">{t("demoNote")}</p></section>;
}

function VolunteerModal({ open, close }) {
  const { t } = useAppContext();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [volunteerId, setVolunteerId] = useState(null);
  const [demoOtp, setDemoOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [otpGenerated, setOtpGenerated] = useState(false);
  const [verified, setVerified] = useState(false);

  async function handleVolunteerSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const volunteerData = {
      name: formData.get("name"),
      age: Number(formData.get("age")),
      phone: formData.get("phone"),
      email: formData.get("email"),
      address: formData.get("address"),
      city: formData.get("city"),
      terrain: formData.get("terrain")
    };

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/volunteers/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(volunteerData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setVolunteerId(data.volunteerId);
      setMessage("Registration successful! You can now try demo OTP verification.");
      form.reset();

    } catch (error) {
      setMessage(error.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  }

  async function generateOtp() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:8080/api/volunteers/${volunteerId}/aadhaar/demo-otp`,
        { method: "POST" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP generation failed");
      }

      setDemoOtp(data.demoOtp);
      setOtpGenerated(true);
      setEnteredOtp("");
      setMessage("Demo OTP generated. This is not an actual Aadhaar verification.");

    } catch (error) {
      setMessage(error.message || "Unable to generate OTP");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:8080/api/volunteers/${volunteerId}/aadhaar/verify-demo-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ otp: enteredOtp })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "OTP verification failed");
      }

      setVerified(true);
      setMessage("Demo OTP verified successfully!");

    } catch (error) {
      setMessage(error.message || "Unable to verify OTP");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!open) return;

    const key = e => {
      if (e.key === "Escape") close();
    };

    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="modal show"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registrationTitle"
      onMouseDown={e => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal-box">

        <button
          className="close-button"
          onClick={close}
          aria-label="Close registration"
        >
          ×
        </button>

        <h2 id="registrationTitle">{t("volunteerTitle")}</h2>
        <p className="modal-subtitle">{t("volunteerDesc")}</p>
        <div className="volunteer-welcome-strip">
          <span className="welcome-sparkle">✦</span>
          <span>Be part of the response. Help communities recover, together.</span>
        </div>

        <div className="privacy-note">
          <strong>{t("privacy")}</strong>
          <p>{t("privacyDesc")}</p>
        </div>

        {!volunteerId && (
          <form onSubmit={handleVolunteerSubmit}>

            <div className="form-row">
              <Field label={`${t("fullName")} *`}>
                <input required minLength="2" name="name"
                  placeholder={t("fullName")} />
              </Field>

              <Field label={`${t("age")} *`}>
                <input required type="number" min="18" max="100"
                  name="age" placeholder={t("age")} />
              </Field>
            </div>

            <div className="form-row">
              <Field label={`${t("phone")} *`}>
                <input required type="tel"
                  pattern="[0-9+\-\s()]{7,}"
                  name="phone" placeholder={t("phone")} />
              </Field>

              <Field label={`${t("email")} *`}>
                <input required type="email"
                  name="email" placeholder={t("email")} />
              </Field>
            </div>

            <Field label={`${t("address")} *`}>
              <input required name="address"
                placeholder={t("address")} />
            </Field>

            <Field label={`${t("city")} *`}>
              <input required name="city"
                placeholder={t("city")} />
            </Field>

            <Field label={`${t("terrain")} *`}>
              <select required name="terrain" defaultValue="">
                <option value="" disabled>{t("selectArea")}</option>
                <option>Urban</option>
                <option>Rural</option>
                <option>Coastal</option>
                <option>Hilly / Mountain</option>
                <option>Flood-prone</option>
                <option>Other</option>
              </select>
            </Field>

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? "Registering..." : t("completeRegistration")}
            </button>
          </form>
        )}

        {volunteerId && (
          <div className="verification-section">

            <h3>Volunteer Registration Complete</h3>
            <p className="volunteer-id-line">Volunteer ID: <strong>{volunteerId}</strong></p>
            <div className={`verification-status ${verified ? "is-verified" : otpGenerated ? "is-pending" : "is-not-started"}`}>
              <span className="status-dot" />
              {verified ? "DEMO_VERIFIED" : otpGenerated ? "OTP_PENDING" : "NOT_STARTED"}
            </div>

            <h3>Demo OTP Verification</h3>

            <p>
              This is a simulated OTP workflow for the ResQSetu
              project demonstration. No Aadhaar number is collected
              and no real Aadhaar verification takes place.
            </p>

            {!otpGenerated && !verified && (
              <button
                type="button"
                className="submit-button"
                onClick={generateOtp}
                disabled={loading}
              >
                {loading ? "Generating..." : "Generate Demo OTP"}
              </button>
            )}

            {otpGenerated && !verified && (
              <>
                <div className="privacy-note">
                  <strong>Demo OTP: {demoOtp}</strong>
                  <p>Use this code to demonstrate the verification flow.</p>
                </div>

                <form onSubmit={verifyOtp}>
                  <Field label="Enter Demo OTP">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength="6"
                      pattern="[0-9]{6}"
                      required
                      value={enteredOtp}
                      onChange={e => setEnteredOtp(e.target.value)}
                      placeholder="Enter six-digit OTP"
                    />
                  </Field>

                  <button
                    type="submit"
                    className="submit-button"
                    disabled={loading}
                  >
                    {loading ? "Verifying..." : "Verify OTP"}
                  </button>
                </form>
              </>
            )}

            {verified && (
              <div className="success-message">
                <strong>Demo Verification Status: DEMO_VERIFIED</strong>
                <p>Volunteer registration and demo verification completed.</p>
              </div>
            )}

          </div>
        )}

        {message && (
          <div
            className={`toast-popup ${verified ? "toast-success" : message.toLowerCase().includes("unable") || message.toLowerCase().includes("failed") || message.toLowerCase().includes("error") ? "toast-error" : "toast-info"}`}
            role="status"
            aria-live="polite"
          >
            <span className="toast-icon">{verified ? "✓" : message.toLowerCase().includes("unable") || message.toLowerCase().includes("failed") || message.toLowerCase().includes("error") ? "!" : "✦"}</span>
            <span>{message}</span>
          </div>
        )}

      </div>
    </div>
  );
}


export default function App() {
 const { t, language }=useAppContext(); const [readerOn,setReaderOn]=useState(false);const [fontSize,setFontSize]=useState(100);const [modalOpen,setModalOpen]=useState(false);const [showTop,setShowTop]=useState(false);
 useEffect(()=>{document.documentElement.lang=({English:"en", "हिन्दी":"hi", "ਪੰਜਾਬੀ":"pa", "বাংলা":"bn", "ગુજરાતી":"gu", "मराठी":"mr", "தமிழ்":"ta", "తెలుగు":"te", "ಕನ್ನಡ":"kn"})[language]||"en";},[language]);
 useEffect(()=>{const onScroll=()=>setShowTop(window.scrollY>500);window.addEventListener("scroll",onScroll);return()=>window.removeEventListener("scroll",onScroll)},[]);
 useEffect(()=>{if(readerOn){const content=document.getElementById("mainContent")?.innerText||"";window.speechSynthesis?.cancel();const utterance=new SpeechSynthesisUtterance(content);utterance.lang=({English:"en-IN","हिन्दी":"hi-IN","ਪੰਜਾਬੀ":"pa-IN","বাংলা":"bn-IN","ગુજરાતી":"gu-IN","मराठी":"mr-IN","தமிழ்":"ta-IN","తెలుగు":"te-IN","ಕನ್ನಡ":"kn-IN"})[language]||"en-IN";window.speechSynthesis?.speak(utterance)}else window.speechSynthesis?.cancel();return()=>window.speechSynthesis?.cancel()},[readerOn,language]);
 return <div className="app-shell" style={{fontSize:`${fontSize}%`}}><Header onRegister={()=>setModalOpen(true)} readerOn={readerOn} setReaderOn={setReaderOn} fontSize={fontSize} setFontSize={setFontSize}/><main id="mainContent"><Routes><Route path="/" element={<HomePage/>}/><Route path="/help" element={<HelpPage/>}/><Route path="/alerts" element={<AlertsPage/>}/><Route path="/safety" element={<SafetyPage/>}/><Route path="/helplines" element={<HelplinesPage/>}/><Route path="/preparedness" element={<PreparednessPage/>}/><Route path="/find-volunteers" element={<FindVolunteers />} /> <Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/><Route path="*" element={<section className="section"><h2>Page not found</h2><Link to="/">Return home</Link></section>}/></Routes></main><footer><div className="footer-logo">ResQSetu</div><p>{t("footerLine")}</p><p>{t("footerDesc")}</p><div className="footer-links"><Link to="/">{t("navHome")}</Link><Link to="/help">{t("navHelp")}</Link><Link to="/preparedness">{t("navDashboard")}</Link><a href="https://ndma.gov.in/" target="_blank" rel="noreferrer">NDMA ↗</a><a href="https://112.gov.in/" target="_blank" rel="noreferrer">112 India ↗</a></div><small>{t("prototype")}</small></footer><div className="demo-banner">{t("demoNote")}</div>{showTop&&<button className="back-to-top show" aria-label="Back to top" title="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>↑</button>}<VolunteerModal open={modalOpen} close={()=>setModalOpen(false)}/></div>;
}
