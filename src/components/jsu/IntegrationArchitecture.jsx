import { ArrowLeftRight, ArrowRight, ChevronDown, Camera, Laptop, Monitor, Truck, BrainCircuit, Building2, Cable, Cloud, Database, FileCheck, FileText, LockKeyhole, Radio } from "lucide-react";

export default function IntegrationArchitecture({ type = "ai", compact = false }) {
  if (type === "fleet") return compact ? <CompactFleetArchitecture/> : <FleetArchitecture />;
  const stages = [
    [Building2, "Users & Branches", "Office, branch and remote users."],
    [LockKeyhole, "Private Network", "VPN / SD-WAN connectivity."],
    [BrainCircuit, "AI Automation Platform", "On-premise or cloud deployment."],
    [Database, "Your Business Systems", "ERP, applications and databases."],
  ];
  return <section className="jsu-integration" aria-label={`AI Automation Integration Architecture`}>
    <div className="jsu-integration-head"><Cable size={25} aria-hidden="true"/><div><h3>Integration Architecture</h3><p>Secure, reliable and integrated connectivity to run AI and automation across your systems.</p></div></div>
    <ol>{stages.map(([Icon, title, text], index) => <li key={title}><Icon size={30} aria-hidden="true"/><h4>{title}</h4><p>{text}</p>{index < stages.length - 1 && <ArrowRight className="jsu-integration-arrow" size={19} aria-hidden="true"/>}</li>)}</ol>
  </section>;
}

function CompactFleetArchitecture() {
  return <div className="jsu-fleet-compact-integration"><ol>{[
    [Camera,"Vehicles & devices","GPS, dashcams, sensors and vehicle diagnostics."],
    [Radio,"IoT connectivity","Multi-network M2M SIMs connect your fleet."],
    [Laptop,"Fleet platform","Live tracking, alerts, reports and geofencing."],
    [Database,"Business systems","Dashboards, maintenance, dispatch, ERP and BI."],
  ].map(([Icon,title,text],index)=><li key={title}><span className="jsu-fleet-flow-number">0{index+1}</span><Icon size={28}/><h3>{title}</h3><p>{text}</p>{index<3&&<ArrowLeftRight className="jsu-fleet-flow-arrow" size={20} aria-hidden="true"/>}</li>)}</ol><p className="jsu-fleet-deployment"><Cloud size={19}/>Cloud or on-premise deployment, integrated with your existing systems.</p><details className="jsu-fleet-disclosure"><summary>View the technical architecture<ChevronDown size={19} aria-hidden="true"/></summary><div><FleetArchitecture/></div></details></div>;
}

function FleetArchitecture() {
  const layers = [
    { label: "01 · EDGE", title: "Vehicles & assets", icon: Truck, items: ["GPS trackers", "AI dashcams / video", "Fuel sensors", "Vehicle diagnostics"] },
    { label: "02 · NETWORK", title: "IoT connectivity", icon: Radio, items: ["Cellular M2M SIM", "Multi-network connectivity", "4G / LTE mobile networks"] },
    { label: "03 · PLATFORM", title: "Fleet intelligence", icon: Monitor, items: ["Fleet tracking & geofencing", "Monitoring & alerts", "Analytics & reporting"] },
    { label: "04 · APPLICATIONS", title: "Business systems", icon: Database, items: ["Fleet dashboard", "Maintenance management", "Dispatch & operations", "ERP / BI / API"] },
  ];
  return <section className="jsu-fleet-schematic" aria-label="Fleet Intelligence Integration Architecture">
    <header><span>TECHNICAL ARCHITECTURE</span><h3>One connected flow.</h3><p>Vehicle data moves through the network and fleet platform into your business systems.</p></header>
    <ol>{layers.map(({label,title,icon: Icon,items},index)=><li key={title}>
      <div className="jsu-fleet-schematic-label"><span>{label}</span><Icon size={20} strokeWidth={1.5} aria-hidden="true"/></div>
      <h4>{title}</h4>
      <ul>{items.map(item=><li key={item}>{item}</li>)}</ul>
      {index<layers.length-1&&<ArrowLeftRight className="jsu-fleet-schematic-link" size={19} strokeWidth={1.5} aria-hidden="true"/>}
    </li>)}</ol>
    <footer><span><Cloud size={17} aria-hidden="true"/>Cloud or on-premise deployment</span><span><ArrowLeftRight size={17} aria-hidden="true"/>Bidirectional data flow between stages</span></footer>
  </section>;
}

export function AutomationFlow() {
  return <section className="jsu-automation-flow" aria-label="AI document processing workflow">
    <div><FileText size={25}/><h3>Documents & Data</h3><p>Invoices · Purchase orders · Contracts · Forms · Reports</p></div>
    <ArrowRight aria-hidden="true"/>
    <div><BrainCircuit size={30}/><h3>AI Automation</h3><ul><li>OCR & data extraction</li><li>Classification & matching</li><li>Validation & verification</li><li>Process automation</li></ul></div>
    <ArrowRight aria-hidden="true"/>
    <div><FileCheck size={25}/><h3>Structured Data Output</h3><p>Vendor name · Invoice number · Date · Amount · Tax · Items</p></div>
    <div className="jsu-automation-systems"><Cloud size={22}/><b>Business Systems</b><span>ERP / accounting · Email notifications · Approval workflow · Dashboards & reporting · API integration</span></div>
  </section>;
}
