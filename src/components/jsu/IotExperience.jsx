import { useId, useRef, useState } from "react";
import { BarChart3, Check, CheckCircle2, FileCheck2, Radio, ShieldCheck } from "lucide-react";
import { IOT_PRODUCTS, ISO } from "./data";
import { Btn } from "./shared";

const SECTIONS = [
  { id: "overview", title: "Overview", icon: Radio, text: "Reliable IoT connectivity for real-world operations." },
  { id: "results", title: "Field Results", icon: BarChart3, text: "Real transactions. Real data from the field." },
  { id: "architecture", title: "Integration Architecture", icon: ShieldCheck, text: "Private, secure and controlled connectivity." },
];
const features = [...new Set([...IOT_PRODUCTS.edt.features, ...IOT_PRODUCTS.nlink.features])];
const cases = {
  qris: {
    label: "QRIS / TOB Devices", title: "Real-World Testing. Real Performance.",
    text: "We validated connectivity in real operational environments using actual devices, routes and business applications before large-scale deployment.",
    subtitle: "Case Study: QRIS Field Test on TOB Devices",
    description: "Field testing was conducted at multiple stops using TOB QRIS devices to evaluate transaction performance, connectivity stability and real-world operational behavior.",
    metrics: [["< 1.5 seconds", "Payment to confirmation"], ["50–60 minutes", "Route duration per day/session"], ["11+ locations", "Test locations along the route"], ["2 days", "Field testing period"]],
    photos: [["qris-payment", "Successful QRIS payment during field testing (TOB device)."], ["qris-confirmation", "Consistent transaction performance across multiple test points."], ["qris-route", "Field testing conducted at multiple stops along the route."]],
    findings: ["QRIS transactions were generally completed within 1.5 seconds at multiple test points.", "One transaction failed when the SIM was still suspended during activation testing.", "After testing was completed, subsequent transactions returned to normal.", "Performance can be influenced by network conditions, device setup and payment-system availability."],
    conclusion: "QRIS payments on TOB devices were successfully completed within 1.5 seconds. Testing covered 11+ locations over 2 days, with a route duration of around 50–60 minutes per day/session.",
  },
  edc: {
    label: "EDC Devices", title: "EDC Field Testing. Real Transactions. Real Connectivity.",
    text: "We conducted field testing on EDC (Electronic Data Capture) devices using JSU M2M SIM cards to validate connectivity performance, transaction stability and real-world behavior in daily usage scenarios.",
    subtitle: "Testing Process & Results",
    description: "The EDC device (SUNMI V3 family) was tested in real operational scenarios to validate connectivity, payment transaction performance and network stability using JSU M2M SIM cards.",
    photos: [
      ["edc-installation", "Device & SIM Installation", "JSU M2M SIM card installed on an EDC device (SUNMI V3 family)."],
      ["edc-network", "Network Configuration", "4G/LTE with APN (eapn1.net) and roaming enabled, following the recommended settings for JSU M2M SIM cards."],
      ["edc-speed", "Connectivity Test", "Network speed testing on the EDC device showed stable 4G/LTE connectivity."],
      ["edc-payment", "Transaction Testing", "QRIS payment transactions were generally completed within 1.5 seconds on EDC devices."],
      ["edc-whitelist", "SIM Whitelisting Verification", "SIM whitelisting allowed the EDC device to connect only to authorized networks and services."],
      ["edc-monitoring", "Device Monitoring", "Device monitoring through the tracking platform provides visibility into connectivity, location and device status."],
    ],
    findings: ["EDC devices successfully connected to 4G/LTE using JSU M2M SIM cards with the recommended settings.", "QRIS transactions were generally completed within 1.5 seconds.", "SIM whitelisting worked properly, allowing connection only to authorized networks and services.", "Stable connectivity was observed during route operation, around 50–60 minutes per session."],
  },
};

function Standards() {
  return <section className="jsu-iot-standards"><h3><FileCheck2 size={20} />International Standards & Certifications</h3><p>Our commitment to quality, security, sustainability and operational resilience.</p><ul>{ISO.map(([code, label]) => <li key={code}><b>{code}</b><span>{label}</span></li>)}</ul></section>;
}
function Overview() {
  return <>
    <span className="jsu-pill">IOT CONNECTIVITY</span>
    <h2>Connect Devices. Enable Possibilities.</h2>
    <p className="jsu-iot-lead">Reliable M2M connectivity for payment transactions, industrial IoT, fleet, CCTV and mission-critical operational devices.</p>
    <div className="jsu-iot-overview">
      <div><h3>Key Features</h3><ul className="jsu-feature-list">{features.map(feature => <li key={feature}><Check size={14} />{feature}</li>)}</ul><h3>Ideal For</h3><p>{IOT_PRODUCTS.edt.ideal}</p><p>{IOT_PRODUCTS.nlink.ideal}</p></div>
      <div className="jsu-iot-applications">{[IOT_PRODUCTS.edt, IOT_PRODUCTS.nlink].map((product, index) => <section key={product.id}><h3>{index === 0 ? "Payments & Transactions" : "Business Operations"}</h3><div>{product.hub.nodes.map(({ icon: Icon, label }) => <article key={label}><Icon size={25} strokeWidth={1.5}/><span>{label}</span></article>)}</div></section>)}</div>
    </div>
    <Standards />
  </>;
}
function FieldResults() {
  const [active, setActive] = useState("qris");
  const data = cases[active];
  return <>
    <span className="jsu-pill">FIELD TESTING RESULTS</span><h2>{data.title}</h2><p className="jsu-iot-lead">{data.text}</p>
    <div className="jsu-iot-case-switch" aria-label="Field case studies">{Object.entries(cases).map(([key, item]) => <button type="button" key={key} aria-pressed={active === key} onClick={() => setActive(key)}>{item.label}</button>)}</div>
    {data.metrics && <dl className="jsu-iot-metrics">{data.metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
    <h3>{data.subtitle}</h3><p>{data.description}</p>
    <div className="jsu-iot-results-layout"><div>
      <div className="jsu-iot-evidence">{data.photos.map(([photo, title, caption], index) => <figure key={photo}>
        {caption && <h4><span>{index + 1}</span>{title}</h4>}
        <img src={`/brand/field-results/${photo}.jpg`} alt={caption || title} loading="lazy" />
        <figcaption>{caption || title}</figcaption>
      </figure>)}</div>
      {data.conclusion && <div className="jsu-iot-conclusion"><CheckCircle2 size={28}/><div><h3>Field Test Conclusion</h3><p>{data.conclusion}</p></div></div>}
    </div><aside className="jsu-iot-findings"><h3>Key Findings</h3><ol>{data.findings.map(text => <li key={text}>{text}</li>)}</ol><p className="jsu-iot-note"><b>Important Note</b>These results are based on specific devices, routes and test conditions, and are not a guarantee of universal performance. Actual performance may vary depending on network conditions, device configuration, application server and service setup.</p></aside></div>
  </>;
}
function Architecture() {
  return <><span className="jsu-pill">INTEGRATION ARCHITECTURE</span><h2>Private, secure and controlled connectivity.</h2><p className="jsu-iot-lead">Connect payment and operational devices with your existing platforms through M2M connectivity and system integration.</p><ol className="jsu-iot-flow">{[
    ["Connected devices", "EDC, payment soundbox, fleet, CCTV and industrial IoT devices."],
    ["Multi-network M2M SIM", "Connectivity with SIM provisioning, usage monitoring and management."],
    ["Private APN & VPN options", "Secure connectivity and authorized network access, configured for your operation."],
    ["Your platforms & systems", "Broad device compatibility and integration with your business systems."],
  ].map(([title, text], index) => <li key={title}><b>0{index + 1}</b><h3>{title}</h3><p>{text}</p></li>)}</ol><div className="jsu-strip"><b>End-to-End Support</b><span>JSU designs and integrates the solution, supports enterprise deployment and helps monitor connectivity in operation.</span></div></>;
}
export default function IotExperience({ onConsult, fullPage = false }) {
  const [active, setActive] = useState("overview");
  const uid = useId();
  const panel = useRef(null);
  const select = (next) => { setActive(next); panel.current?.scrollTo({ top: 0 }); };
  const keyDown = (event, index) => {
    let next;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % SECTIONS.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + SECTIONS.length - 1) % SECTIONS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = SECTIONS.length - 1;
    else return;
    event.preventDefault();select(SECTIONS[next].id);document.getElementById(`${uid}-${SECTIONS[next].id}`).focus();
  };
  return <div className={`jsu-iot-experience ${fullPage ? "is-page jsu-shell" : ""}`}>
    <nav className="jsu-iot-nav" aria-label="IoT Connectivity sections"><div role="tablist" aria-label="IoT Connectivity">{SECTIONS.map(({id,title,icon: Icon,text}, index) => <button type="button" role="tab" id={`${uid}-${id}`} aria-selected={active === id} aria-controls={`${uid}-panel`} tabIndex={active === id ? 0 : -1} key={id} onKeyDown={event => keyDown(event,index)} onClick={() => select(id)}><span>0{index + 1}</span><Icon size={23}/><span><b>{title}</b><small>{text}</small></span></button>)}</div><Btn variant="primary" onClick={onConsult}>Talk to Our Team</Btn></nav>
    <section className="jsu-iot-panel" ref={panel} role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-${active}`} tabIndex={0} key={active}>
      {active === "overview" ? <Overview/> : active === "results" ? <FieldResults/> : <Architecture/>}
      <div className="jsu-iot-consult"><Btn variant="primary" onClick={onConsult}>Schedule a Consultation</Btn></div>
    </section>
  </div>;
}
