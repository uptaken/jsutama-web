import { forwardRef, useState } from "react";
import { Link } from "react-router-dom";
import IotExperience from "./IotExperience";
import FleetExperience from "./FleetExperience";
import IntegrationArchitecture, { AutomationFlow } from "./IntegrationArchitecture";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import {
  AI, DEVICES, DEVICE_GROUP_PHOTO, FLEET, PHOTOS, SOLUTION_PHOTOS,
} from "./data";

/* An <img> that degrades to a text wordmark when the logo file is not uploaded yet. */
function LogoImage({ src, name, className }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className={`jsu-wordmark ${className}`}>{name}</span>;
  return <img className={className} src={src} alt={name} onError={() => setFailed(true)} />;
}
export function Logo({ src, name, className = "" }) {
  return <LogoImage key={src} src={src} name={name} className={className} />;
}

/* Hub-and-spoke diagram: logo in the middle, capabilities around it. */
export function Hub({ hub, tone }) {
  const n = hub.nodes.length;
  const CenterIcon = hub.icon;
  const pos = (i) => {
    const angle = (-90 + (i * 360) / n) * (Math.PI / 180);
    return [50 + 38 * Math.cos(angle), 50 + 38 * Math.sin(angle)];
  };
  return (
    <div className={`jsu-hub tone-${tone}`} role="img" aria-label={`${hub.center} ecosystem: ${hub.nodes.map((x) => x.label).join(", ")}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="38" className="jsu-hub-ring" />
        {hub.nodes.map((_, i) => {
          const [x, y] = pos(i);
          return <line key={i} x1="50" y1="50" x2={x} y2={y} />;
        })}
      </svg>
      {hub.nodes.map(({ icon: Icon, label, sub }, i) => {
        const [x, y] = pos(i);
        return (
          <div className="jsu-hub-node" key={label} style={{ left: `${x}%`, top: `${y}%` }}>
            <span><Icon size={20} strokeWidth={1.6} /></span>
            <b>{label}</b>
            {sub && <small>{sub}</small>}
          </div>
        );
      })}
      <div className="jsu-hub-center">{CenterIcon ? <span className="jsu-hub-symbol"><CenterIcon size={36} strokeWidth={1.5}/><b>{hub.center}</b></span> : <Logo src={hub.logo} name={hub.center} />}</div>
    </div>
  );
}

// "Public transportation, logistics, and enterprise mobility." -> ["Public transportation", "Logistics", "Enterprise mobility"]
const idealChips = (text) => text.replace(/\.$/, "").split(/,\s*(?:and\s+)?|\s+and\s+/).map((t) => t.trim()).filter(Boolean).map((t) => t[0].toUpperCase() + t.slice(1));

function Features({ title = "Key Features", items, ideal }) {
  return (
    <>
      <h3 className="jsu-modal-h">{title}</h3>
      <ul className="jsu-feature-list">
        {items.map((item) => <li key={item}><Check size={13} strokeWidth={3} />{item}</li>)}
      </ul>
      <h3 className="jsu-modal-h">Ideal For</h3>
      <ul className="jsu-chips">{idealChips(ideal).map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}

/* Real product / scene photos */
export function Photo({ id, className = "" }) {
  const p = PHOTOS[id];
  if (!p) return null;
  const Frame = id === "aiPartner" ? "a" : "div";
  const imageLink = id === "aiPartner" ? { href: p.src, target: "_blank", rel: "noopener noreferrer", "aria-label": "Open full-size AI & Automation case image" } : {};
  return (
    <figure className={`jsu-photo ${id === "aiPartner" ? "is-ai-case" : ""} ${className}`} style={{ "--ar": p.w / p.h, "--nat": `${p.w}px` }}>
      <Frame className="jsu-photo-frame" {...imageLink}><img src={p.src} width={p.w} height={p.h} alt={p.alt} decoding="async" style={{ maxWidth: p.w }} /></Frame>
      {p.caption && <figcaption>{p.caption}</figcaption>}
    </figure>
  );
}

function PhotoRow({ ids }) {
  if (!ids || ids.length === 0) return null;
  return (
    <section className="jsu-gallery" aria-label="In the field">
      <h3 className="jsu-modal-h">In the field</h3>
      <div className={`jsu-gallery-row n-${ids.length}`}>{ids.map((id) => <Photo key={id} id={id} />)}</div>
    </section>
  );
}

/* Product / solution detail with copy on the left and the diagram on the right. */
function Detail({ product, badge, tone, cta, onConsult, photos }) {
  const ProductIcon = product.icon;
  return (
    <div className={`jsu-detail tone-${tone}`}>
      <div className="jsu-detail-copy">
        {ProductIcon ? <div className="jsu-solution-identity"><ProductIcon size={36}/><h2>{product.name}</h2></div> : <Logo className="jsu-detail-logo" src={product.logo} name={product.name} />}
        <div className="jsu-badges">
          {(badge || []).map((b) => <span className="jsu-badge" key={b}>{b}</span>)}
        </div>
        <p className="jsu-tagline">{product.tagline}</p>
        <p className="jsu-headline">{product.headline}</p>
        <Features title={product.featuresTitle} items={product.features} ideal={product.ideal} />
      </div>
      {product === AI ? <AutomationFlow /> : <Hub hub={product.hub} tone={tone} />}

      <div className="jsu-detail-lower">
        <PhotoRow ids={photos} />
        {product === AI && <IntegrationArchitecture />}

        {product.collabPartners && (
          <section className="jsu-collab" aria-label={product.collabTitle}>
            <div className="jsu-collab-text">
              <span className="jsu-pill">STRATEGIC COLLABORATION</span>
              <h3>{product.collabTitle}</h3>
              <p>{product.collabText}</p>
            </div>
            <div className="jsu-collab-logos">
              {product.collabPartners.map((p, i) => (
                <span key={p.name} className="jsu-collab-item">
                  {i > 0 && <em aria-hidden="true">&amp;</em>}
                  <span className="jsu-collab-tile"><Logo src={p.logo} name={p.name} className="jsu-collab-logo" /></span>
                </span>
              ))}
            </div>
          </section>
        )}

        {product.panels && (
          <div className="jsu-panels">
            {product.panels.map(({ icon: Icon, title, tone: t, items }) => (
              <div key={title} className={`jsu-panel tone-${t}`}>
                <h4><Icon size={18} strokeWidth={1.7} />{title}</h4>
                <ul>{items.map((i) => <li key={i}><Check size={12} strokeWidth={3} />{i}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {product.stripTitle && (
          <div className="jsu-strip"><b>{product.stripTitle}</b><span>{product.stripText}</span></div>
        )}

        <div className="jsu-cta-bar">
          <div>
            <b>Ready to talk about {product.name}?</b>
            <span>Tell us about your operation and we will propose the right starting point.</span>
          </div>
          <button type="button" className="jsu-btn jsu-btn-white" onClick={onConsult}>
            {cta || "Schedule a Consultation"} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function DevicesDetail({ onConsult }) {
  return (
    <div className="jsu-devices jsu-m-stack">
      <header className="jsu-devices-head">
        <div className="jsu-devices-intro">
          <h2>{DEVICES.title}</h2>
          <p className="jsu-tagline">{DEVICES.tagline}</p>
          <p className="jsu-headline">{DEVICES.headline}</p>
        </div>
        <Photo id="devicesBanner" className="is-banner" />
      </header>

      <section className="jsu-m-section" aria-labelledby="dev-groups">
        <h3 className="jsu-modal-h" id="dev-groups">{DEVICES.groupsTitle}</h3>
        <div className="jsu-device-grid">
          {DEVICES.groups.map(({ icon: Icon, tone, title, text, items }) => (
            <article key={title} className={`jsu-device tone-${tone}`}>
              <Photo id={DEVICE_GROUP_PHOTO[title]} className="is-device" />
              <h4><Icon size={18} strokeWidth={1.7} />{title}</h4>
              <p>{text}</p>
              <ul>{items.map((i) => <li key={i}><Check size={12} strokeWidth={3} />{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="jsu-m-section" aria-labelledby="dev-why">
        <h3 className="jsu-modal-h" id="dev-why">{DEVICES.whyTitle}</h3>
        <div className="jsu-why-grid">
          {DEVICES.why.map(({ icon: Icon, title, text }) => (
            <div key={title}><span><Icon size={20} strokeWidth={1.7} /></span><b>{title}</b><p>{text}</p></div>
          ))}
        </div>
      </section>

      <div className="jsu-strip"><b>{DEVICES.stripTitle}</b><span>{DEVICES.stripText}</span></div>
      <button type="button" className="jsu-btn jsu-btn-primary jsu-btn-block" onClick={onConsult}>
        Schedule a Consultation <ArrowRight size={16} />
      </button>
    </div>
  );
}

const TITLES = { iot: "IoT Connectivity", fleet: "Fleet Intelligence", ai: "AI & Automation", devices: "Smart Devices" };

/**
 * `solution` is one of iot | fleet | ai | devices (or null when closed).
 * IoT Connectivity combines overview, field results and integration architecture.
 */
// Dialog.Portal keeps its children mounted for the exit animation by attaching a ref to each of them,
// so this wrapper must forward that ref to the real Dialog.Content.
const SolutionBody = forwardRef(function SolutionBody({ solution, onClose, onConsult }, forwardedRef) {
  const consult = (topic, source) => onConsult({ topics: topic ? [topic] : [], source });

  let body = null;
  if (solution === "iot") body = <IotExperience onConsult={() => consult("IoT Connectivity", "IoT Connectivity")} />;
  else if (solution === "fleet") body = <FleetExperience onConsult={() => consult(FLEET.topic, "Fleet Intelligence")} />;
  else if (solution === "ai") body = <Detail photos={SOLUTION_PHOTOS.ai} product={AI} badge={AI.badges} tone={AI.tone} onConsult={() => consult(AI.topic, "AI & Automation")} cta={AI.ctaLabel} />;
  else if (solution === "devices") body = <DevicesDetail onConsult={() => consult(DEVICES.topic, "Smart Devices")} />;

  return (
    <Dialog.Content ref={forwardedRef} className="jsu-site jsu-modal jsu-solution-modal tone-blue" aria-describedby={undefined}>
      <div className="jsu-modal-bar">
        <button type="button" className="jsu-back" onClick={onClose}>
          <ArrowLeft size={16} /> Back to Our Solutions
        </button>
        <div className="jsu-modal-bar-right">
          <Link className="jsu-fullpage" to={`/solutions/${solution}`} onClick={onClose}>View full page <ArrowRight size={14} /></Link>
          <Dialog.Close className="jsu-modal-close-inline" aria-label="Close"><X size={18} /></Dialog.Close>
        </div>
      </div>
      <Dialog.Title className="jsu-sr">{TITLES[solution] || "Solution"}</Dialog.Title>
      <div className="jsu-modal-body">{body}</div>
    </Dialog.Content>
  );
});

/**
 * `solution` is one of iot | fleet | ai | devices (or null when closed).
 * IoT Connectivity combines overview, field results and integration architecture.
 * The body is mounted only while open, so it always starts on the first page.
 */
export default function SolutionModal({ solution, onClose, onConsult }) {
  // keep showing the last solution while the pop-up animates out
  const [shown, setShown] = useState(solution);
  if (solution && solution !== shown) setShown(solution);
  return (
    <Dialog.Root open={!!solution} onOpenChange={(next) => { if (!next) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="jsu-overlay" />
        <SolutionBody solution={shown} onClose={onClose} onConsult={onConsult} />
      </Dialog.Portal>
    </Dialog.Root>
  );
}
