import { useId, useState } from "react";
import { BarChart3, Cable, Camera, Check, ChevronDown, ClipboardCheck, Cloud, Fuel, Gauge, Layers, MapPin, Monitor, Route, Settings, ShieldCheck, Truck, UserRound, Wrench } from "lucide-react";
import { FLEET, faqFor } from "./data";
import { Btn } from "./shared";
import IntegrationArchitecture from "./IntegrationArchitecture";

const tabs = [
  { id: "overview", title: "Overview", icon: Truck, text: "Solution overview and key capabilities." },
  { id: "field", title: "In the Field", icon: BarChart3, text: "Core features for day-to-day operations." },
  { id: "integration", title: "Integration", icon: Cable, text: "How devices, data and systems work together." },
];
const capabilities = [
  [MapPin, "Live vehicle tracking", "Monitor vehicle location and movement in real time."],
  [UserRound, "Driving quality assessment", "Understand driver behavior and support safer operations."],
  [Fuel, "Fuel control & misuse detection", "Monitor fuel and asset usage."],
  [Route, "Route & mileage optimization", "Track routes, mileage and operating efficiency."],
  [Wrench, "Vehicle & machinery maintenance", "Plan maintenance and reduce unnecessary downtime."],
  [Camera, "Video telematics", "In-cab and road-view video for operational visibility."],
  [BarChart3, "Advanced reporting & alerts", "Turn fleet data into dashboards, alerts and insights."],
  [ShieldCheck, "Theft protection & driver safety", "Support operational security and compliance."],
];
const fieldCapabilities = [
  [MapPin, "Real-Time GPS Tracking", "Monitor vehicle location and movement in real time."],
  [Route, "Route Monitoring", "Track and analyze vehicle routes across operational areas."],
  [ShieldCheck, "Geofence Monitoring & Alerts", "Define operational zones, such as pit, haul road and stockpile, with automatic entry and exit alerts."],
  [Camera, "Video Telematics", "In-cab and road-view video for operational visibility."],
  [UserRound, "Driver Fatigue Monitoring (DMS)", "AI-based monitoring to detect fatigue, distraction and unsafe driving behavior."],
  [Monitor, "Visual Activity Recording", "Capture loading, hauling, dumping and other activities for audit and review."],
];
const serviceSteps = [
  [Settings, "Device Installation & Testing", ["Install dashcam, GPS and supporting devices, including SIM and TF cards.", "Test devices at the installation site.", "Check installation standards and integration with the vehicle control panel."]],
  [ClipboardCheck, "Vehicle Handover", ["Verify installation results and test together with the client.", "Hand over the vehicle with installed devices.", "Provide installation documentation as a reference and record."]],
  [Wrench, "Technical Support & Monitoring", ["Monitor device conditions through the technical team and operation center.", "Dispatch a technician when needed for troubleshooting, repair and normalization.", "Provide responsive support to keep the operational fleet running."]],
  [BarChart3, "Operational Monitoring & Insight", ["Help clients monitor operating vehicles in real time.", "Provide insights to optimize asset utilization and fleet operations.", "Deliver operational reports according to client needs."]],
  [Gauge, "Periodic Inspection & Site Visit", ["Conduct periodic site visits and inspections as needed.", "Identify potential improvements and required enhancements.", "Coordinate device updates, new features and improved solutions."]],
];
function FleetConnectivityDiagram() {
  const nodes = FLEET.hub.nodes;
  const position = (index) => {
    const angle = (-90 + index * 360 / nodes.length) * Math.PI / 180;
    return [50 + 37 * Math.cos(angle), 50 + 37 * Math.sin(angle)];
  };
  return <section className="jsu-fleet-ecosystem" aria-labelledby="fleet-ecosystem-title">
    <h3 id="fleet-ecosystem-title">Connected Fleet Intelligence</h3>
    <div className="jsu-fleet-wheel" role="img" aria-label={`Fleet Intelligence connects ${nodes.map(node => node.label).join(", ")}`}>
      <svg className="jsu-fleet-wheel-lines" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="37" />
        {nodes.map(({label},index) => { const [x,y]=position(index); return <line key={label} x1="50" y1="50" x2={x} y2={y} />; })}
      </svg>
      {nodes.map(({icon: Icon,label,sub},index) => { const [x,y]=position(index); return <div className="jsu-fleet-wheel-node" key={label} style={{left:`${x}%`,top:`${y}%`}}><span><Icon size={27} strokeWidth={1.6}/></span><b>{label}</b><small>{sub}</small></div>; })}
      <div className="jsu-fleet-wheel-center"><Truck size={42} strokeWidth={1.5}/><b>Fleet Intelligence</b></div>
    </div>
  </section>;
}
function Disclosure({title, children}) {
  return <details className="jsu-fleet-disclosure"><summary>{title}<ChevronDown size={19} aria-hidden="true"/></summary><div>{children}</div></details>;
}
function Overview() {
  return <div className="jsu-fleet-simple-overview">
    <div className="jsu-fleet-simple-hero"><div><span className="jsu-pill">ONE CONNECTED FLEET</span><h2>See your fleet.<br/><em>Act with confidence.</em></h2><p>Live tracking, driver insights and maintenance planning in one connected solution.</p></div><img src="/brand/fleet/fleet-overview.jpg" width="337" height="128" alt="Fleet dashboard connecting trucks, buses and heavy equipment"/></div>
    <div className="jsu-fleet-value-grid">{[
      [MapPin,"Know where every vehicle is","Track locations, routes and geofences in real time."],
      [ShieldCheck,"Protect drivers and assets","Combine driving insights, video and fuel monitoring."],
      [Wrench,"Keep operations moving","Use alerts, reports and maintenance planning to reduce downtime."],
    ].map(([Icon,title,text])=><article key={title}><Icon size={26} strokeWidth={1.6}/><h3>{title}</h3><p>{text}</p></article>)}</div>
    <div className="jsu-fleet-simple-facts"><span><Cloud size={19}/>Cloud or on-premise</span><span><Layers size={19}/>CRM / ERP / BI integration</span><span><Truck size={19}/>One accountable JSU team</span></div>
    <Disclosure title="View all capabilities & technical details"><div className="jsu-fleet-expanded-grid">{capabilities.map(([Icon,title,text])=><article key={title}><Icon size={23}/><div><h4>{title}</h4><p>{text}</p></div></article>)}</div><p className="jsu-fleet-sla">99.5% platform SLA, subject to provider terms and deployment configuration.</p></Disclosure>
    <Disclosure title="View the connected fleet ecosystem"><FleetConnectivityDiagram/></Disclosure>
  </div>;
}
const fieldValidation = [
  "GPS tracking and AI dashcam were successfully tested in a mining site.",
  "Vehicle movement and routes were monitored according to the operational plan.",
  "Geofence testing worked effectively across pit areas, restricted zones and stockpiles.",
  "In-cab and road video could be recorded and reviewed through the platform.",
];
const fieldTakeaways = [
  "Stable and reliable connectivity in mining conditions.",
  "Real-time visibility of vehicles, routes and operational zones.",
  "Improved operational control, safety and compliance through video and driver monitoring.",
];
const serviceSummaries = [
  ["Install & test", "Fit devices and confirm they work on site."],
  ["Hand over", "Verify results with your team and document the setup."],
  ["Support", "Monitor device health and resolve technical issues."],
  ["Monitor & improve", "Turn live fleet data into useful operational reports."],
  ["Inspect & visit", "Review performance and improve the setup over time."],
];
function FieldCapabilities() {
  return <div className="jsu-fleet-simple-field">
    <div className="jsu-fleet-simple-hero"><div><span className="jsu-pill">IN THE FIELD</span><h2>Connected on site.<br/><em>Supported at every stage.</em></h2><p>GPS tracking and AI dashcam bring visibility to mining operations, from vehicle movement to driver safety.</p></div><img src="/brand/fleet/mining-operations.jpg" width="392" height="160" alt="Haul trucks operating at a mining site"/></div>
    <div className="jsu-fleet-simple-devices"><div><img src="/brand/fleet/gps-tracker.jpg" width="173" height="107" alt="GPS tracking device"/><p><b>GPS tracking</b><span>Location, routes and geofences.</span></p></div><span aria-hidden="true">+</span><div><img src="/brand/fleet/ai-dashcam.jpg" width="155" height="115" alt="AI dashcam"/><p><b>AI dashcam</b><span>Driver safety and road video.</span></p></div></div>
    <div className="jsu-fleet-simple-proof"><h3>Validated in mining operations</h3><ul>{["Vehicle routes and geofences monitored.","Driver and road video recorded for review.","Connectivity tested in mining conditions."].map(text=><li key={text}><Check size={17}/>{text}</li>)}</ul></div>
    <Disclosure title="View field capabilities & monitoring results"><div className="jsu-fleet-expanded-grid">{fieldCapabilities.map(([Icon,title,text])=><article key={title}><Icon size={23}/><div><h4>{title}</h4><p>{text}</p></div></article>)}</div><div className="jsu-fleet-evidence"><figure className="jsu-fleet-monitor"><div className="jsu-fleet-monitor-screen"><b><Truck size={15}/>Fleet Intelligence</b><img src="/brand/fleet/route-geofence-illustration.svg" width="1200" height="720" alt="Illustrative vector map of a vehicle route, checkpoints and geofence boundary" loading="lazy"/></div><div className="jsu-fleet-monitor-base" aria-hidden="true"/></figure><div className="jsu-fleet-video-evidence"><figure><img src="/brand/fleet/driver-monitoring-hd.webp" width="1672" height="941" alt="AI-generated illustration of an attentive mining truck driver wearing a helmet and seatbelt" loading="lazy"/><figcaption>Driver Monitoring · Illustration</figcaption></figure><figure><img src="/brand/fleet/road-recording-hd.webp" width="1672" height="941" alt="AI-generated illustration of a dashcam view following a haul truck on a mine road" loading="lazy"/><figcaption>Road View · Illustration</figcaption></figure></div></div><div className="jsu-fleet-expanded-proof"><div><h4>Field validation</h4><ul>{fieldValidation.map(text=><li key={text}>{text}</li>)}</ul></div><div><h4>Field takeaways</h4><ul>{fieldTakeaways.map(text=><li key={text}>{text}</li>)}</ul></div></div></Disclosure>
    <section className="jsu-fleet-simple-service"><span className="jsu-pill">END-TO-END SUPPORT</span><h3>From installation to ongoing support.</h3><ol>{serviceSummaries.map(([title,text],index)=><li key={title}><span>0{index+1}</span><h4>{title}</h4><p>{text}</p></li>)}</ol><Disclosure title="View the full service scope"><div className="jsu-fleet-expanded-service">{serviceSteps.map(([Icon,title,items])=><section key={title}><h4><Icon size={21}/>{title}</h4><ul>{items.map(text=><li key={text}>{text}</li>)}</ul></section>)}</div></Disclosure></section>
  </div>;
}
export function FleetFaq() {
  return <section className="jsu-fleet-faq"><span className="jsu-pill">QUESTIONS</span><h2>Frequently asked</h2>{faqFor("Fleet Intelligence").map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={17}/></summary><p>{a}</p></details>)}</section>;
}
export default function FleetExperience({onConsult, fullPage = false}) {
  const [active,setActive]=useState("overview");
  const uid=useId();
  const navigate=(event,index)=>{
    let next;
    if(["ArrowRight","ArrowDown"].includes(event.key)) next=(index+1)%tabs.length;
    else if(["ArrowLeft","ArrowUp"].includes(event.key)) next=(index+tabs.length-1)%tabs.length;
    else if(event.key==="Home")next=0;
    else if(event.key==="End")next=tabs.length-1;
    else return;
    event.preventDefault();setActive(tabs[next].id);document.getElementById(`${uid}-${tabs[next].id}`).focus();
  };
  return <div className={`jsu-fleet-experience is-simple ${fullPage?"jsu-shell is-page":""}`}>
    <nav className="jsu-fleet-nav" aria-label="Fleet Intelligence sections"><div role="tablist" aria-label="Fleet Intelligence">{tabs.map(({id,title,icon: Icon,text},index)=><button type="button" role="tab" id={`${uid}-${id}`} key={id} aria-controls={`${uid}-panel`} aria-selected={active===id} tabIndex={active===id?0:-1} onClick={()=>setActive(id)} onKeyDown={event=>navigate(event,index)}><Icon size={23}/><span><b>{title}</b><small>{text}</small></span></button>)}</div></nav>
    <div className="jsu-fleet-body"><section role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${active}`} tabIndex={0} key={active}>
      {active==="overview"?<Overview/>:active==="field"?<FieldCapabilities/>:<><span className="jsu-pill">HOW IT CONNECTS</span><h2>From vehicle data<br/>to better decisions.</h2><p className="jsu-fleet-simple-lead">Devices, connectivity and business systems work together in one managed flow.</p><IntegrationArchitecture type="fleet" compact/></>}
      <div className="jsu-fleet-simple-cta"><div><h3>Plan your fleet solution.</h3><p>Talk to JSU about your vehicles, operations and existing systems.</p></div><Btn variant="primary" onClick={onConsult}>Schedule a Consultation</Btn></div>
    </section>{fullPage&&<FleetFaq/>}</div>
  </div>;
}
