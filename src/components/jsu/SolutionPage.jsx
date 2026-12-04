import IotExperience from "./IotExperience";
import FleetExperience from "./FleetExperience";
import IntegrationArchitecture from "./IntegrationArchitecture";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import {
  DELIVERY_STEPS, DEVICE_GROUP_PHOTO, FEATURE_NOTES, SOLUTION_ORDER, SOLUTION_PAGES, SOLUTION_PHOTOS, faqFor,
} from "./data";
import { Btn } from "./shared";
import { useJsu } from "./context";
import { Hub, Logo, Photo } from "./SolutionModal";

const jump = (id) => (event) => {
  event.preventDefault();
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: "smooth" });
};

function CapabilityCards({ items, note = true }) {
  return (
    <div className="jsu-sp-cards">
      {items.map((item, i) => (
        <article key={item}>
          <span className="jsu-sp-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{item}</h3>
          {note && FEATURE_NOTES[item] && <p>{FEATURE_NOTES[item]}</p>}
        </article>
      ))}
    </div>
  );
}

function Chips({ items }) {
  return <ul className="jsu-sp-chips">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

export default function SolutionPage({ id }) {
  const { openForm } = useJsu();
  const page = SOLUTION_PAGES[id];
  const Icon = page.icon;
  const consult = (source = page.title, topic = page.topic) => openForm("consultation", { topics: [topic], source: `${source} (page)` });
  if (id === "iot") return <div className="jsu-iot-page"><div className="jsu-shell"><nav className="jsu-sp-crumbs" aria-label="Breadcrumb"><Link to="/solutions">Solutions</Link><span aria-hidden="true">/</span><span>IoT Connectivity</span></nav><h1>IoT Connectivity</h1></div><IotExperience fullPage onConsult={() => consult()} /></div>;
  if (id === "fleet") return <div className="jsu-fleet-page"><div className="jsu-shell"><nav className="jsu-sp-crumbs" aria-label="Breadcrumb"><Link to="/solutions">Solutions</Link><span aria-hidden="true">/</span><span>Fleet Intelligence</span></nav><h1>Fleet Intelligence</h1></div><FleetExperience fullPage onConsult={() => consult()} /></div>;
  const nav = [
    page.groups ? ["Devices", "capabilities"] : ["Capabilities", "capabilities"],
    ...(page.collab ? [["Partners", "collaboration"]] : []),
    ...(id === "ai" ? [["Integration Architecture", "integration"]] : []),
    ["Ideal for", "ideal"], ["How we deliver", "process"], ["FAQ", "faq"],
  ];
  const others = SOLUTION_ORDER.filter((k) => k !== id).map((k) => SOLUTION_PAGES[k]);

  return (
    <div className={`jsu-sp theme-${page.theme}`}>
      {/* ─── Hero ─── */}
      <section className="jsu-sp-hero">
        <div className="jsu-shell jsu-sp-hero-grid">
          <div className="jsu-sp-hero-copy">
            <nav className="jsu-sp-crumbs" aria-label="Breadcrumb"><Link to="/solutions">Solutions</Link><span aria-hidden="true">/</span><span>{page.title}</span></nav>
            <p className="jsu-sp-eyebrow"><Icon size={16} strokeWidth={1.8} />{page.eyebrow}</p>
            <h1>{page.title}</h1>
            <p className="jsu-sp-tagline">{page.tagline}</p>
            <p className="jsu-sp-headline">{page.headline}</p>
            <div className="jsu-actions">
              <Btn variant="white" onClick={() => consult()}>{page.ctaLabel || "Schedule a Consultation"}</Btn>
              <Btn variant="ghost" to="/solutions">All Solutions</Btn>
            </div>
            {page.collab && (
              <div className="jsu-sp-hero-partners">
                <span>{page.collab.title}</span>
                <div>{page.collab.partners.map((p) => <span className="jsu-sp-chip" key={p.name}><Logo src={p.logo} name={p.name} /></span>)}</div>
              </div>
            )}
          </div>
          <div className="jsu-sp-hero-visual"><Hub hub={page.hub} tone="blue" /></div>
        </div>
      </section>

      {/* ─── Sub navigation ─── */}
      <nav className="jsu-sp-subnav" aria-label="On this page">
        <div className="jsu-shell">{nav.map(([label, target]) => <a key={target} href={`#${target}`} onClick={jump(target)}>{label}</a>)}</div>
      </nav>

      {/* ─── In the field: real product / scene photos ─── */}
      {(
        <section className="jsu-sp-photos-section" aria-label={`${page.title} in practice`}>
          <div className="jsu-shell jsu-sp-photos">
            {(SOLUTION_PHOTOS[id] || []).map((pid, i) => <Photo key={pid} id={pid} className={i === 0 ? "is-lead" : ""} />)}
          </div>
        </section>
      )}

      {/* ─── Strategic collaboration (partner logos) ─── */}
      {page.collab && (
        <section className="jsu-sp-section jsu-sp-collab-feature" id="collaboration" aria-label={page.collab.title}>
          <div className="jsu-shell">
            <div className="jsu-bezel jsu-reveal"><div className="jsu-bezel-in jsu-sp-collab-card">
              <div className="jsu-sp-collab-copy">
                <span className="jsu-pill">STRATEGIC COLLABORATION</span>
                <h2>{page.name} is delivered together with {page.collab.partners.map((p) => p.name).join(" & ")}</h2>
                <p>{page.collab.text}</p>
              </div>
              <ul className="jsu-sp-collab-logos">
                {page.collab.partners.map((p) => (
                  <li key={p.name}><div><Logo src={p.logo} name={p.name} /></div><span>{p.name}</span></li>
                ))}
              </ul>
            </div></div>
          </div>
        </section>
      )}

      {/* ─── Main body ─── */}
      {(
        <section className="jsu-sp-section" id="capabilities">
          <div className="jsu-shell">
            {page.groups ? (
              <>
                <div className="jsu-sp-head"><p className="jsu-eyebrow">OUR DEVICE SOLUTIONS</p><h2>Connected hardware for real-world operations</h2></div>
                <div className="jsu-sp-groups">
                  {page.groups.map(({ icon: GIcon, tone, title, text, items }) => (
                    <article key={title} className={`tone-${tone}`}>
                      <Photo id={DEVICE_GROUP_PHOTO[title]} className="is-group" />
                      <span className="jsu-sp-group-icon"><GIcon size={26} strokeWidth={1.5} /></span>
                      <h3>{title}</h3>
                      <p>{text}</p>
                      <ul>{items.map((i) => <li key={i}><Check size={13} strokeWidth={3} /><span><b>{i}</b>{FEATURE_NOTES[i] && <small>{FEATURE_NOTES[i]}</small>}</span></li>)}</ul>
                    </article>
                  ))}
                </div>
                <div className="jsu-sp-why">
                  <h3>Why Choose JSU</h3>
                  <div>{page.why.map(({ icon: WIcon, title, text }) => (
                    <article key={title}><span><WIcon size={22} strokeWidth={1.6} /></span><b>{title}</b><p>{text}</p></article>
                  ))}</div>
                </div>
              </>
            ) : (
              <>
                <div className="jsu-sp-head"><p className="jsu-eyebrow">{page.name ? `${page.name.toUpperCase()} CAPABILITIES` : "CAPABILITIES"}</p><h2>Key capabilities</h2></div>
                <CapabilityCards items={page.capabilities} />
              </>
            )}

            {page.panels && (
              <div className="jsu-sp-panels">
                {page.panels.map(({ icon: PIcon, title, tone, items }) => (
                  <div key={title} className={`tone-${tone}`}>
                    <h3><PIcon size={22} strokeWidth={1.6} />{title}</h3>
                    <ul>{items.map((i) => <li key={i}><Check size={13} strokeWidth={3} />{i}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}

            {page.strip && <div className="jsu-sp-strip"><b>{page.strip.title}</b><span>{page.strip.text}</span></div>}
          </div>
        </section>
      )}

      {id === "ai" && <section className="jsu-sp-section" id="integration"><div className="jsu-shell"><IntegrationArchitecture /></div></section>}

      {/* ─── Ideal for ─── */}
      <section className="jsu-sp-section jsu-sp-soft" id="ideal">
        <div className="jsu-shell">
          <div className="jsu-sp-head"><p className="jsu-eyebrow">WHO IT IS FOR</p><h2>Ideal for</h2></div>
          <Chips items={page.ideal} />
        </div>
      </section>

      {/* ─── Delivery ─── */}
      <section className="jsu-sp-section" id="process">
        <div className="jsu-shell">
          <div className="jsu-sp-head"><p className="jsu-eyebrow">HOW WE DELIVER</p><h2>From first conversation to long-term partnership</h2></div>
          <ol className="jsu-sp-steps">
            {DELIVERY_STEPS.map(([title, text], i) => <li key={title}><b>{i + 1}</b><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="jsu-sp-section jsu-sp-soft" id="faq">
        <div className="jsu-shell jsu-sp-faq">
          <div className="jsu-sp-head"><p className="jsu-eyebrow">QUESTIONS</p><h2>Frequently asked</h2></div>
          <div>
            {faqFor(page.title).map(([q, a]) => (
              <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Other solutions ─── */}
      <section className="jsu-sp-section" id="more">
        <div className="jsu-shell">
          <div className="jsu-sp-head"><p className="jsu-eyebrow">EXPLORE MORE</p><h2>Other JSU solutions</h2></div>
          <div className="jsu-sp-related">
            {others.map(({ id: oid, icon: OIcon, title, tagline }) => (
              <Link to={`/solutions/${oid}`} key={oid} className="jsu-sp-related-card">
                <OIcon size={28} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{tagline}</p>
                <span className="jsu-card-cta">Learn more <ArrowRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
