import { Link } from "react-router-dom";
import { SITE } from "../config.js";
import { PROJECTS, sortProjects, waLink } from "../data/projects.js";
import { openLead } from "../lib/lead.js";
import { track } from "../lib/tracking.js";
import Icon from "./Icon.jsx";

// Vibrant footer (2026-12-20 reference): red CTA banner, link columns,
// skyline strip, dark legal bar. Disclaimer kept in full.
export default function Footer() {
  const top = sortProjects(PROJECTS).slice(0, 4);
  return (
    <>
      <footer className="ah-foot">
        <div className="ah-wrap">
          <div className="ah-foot-cta">
            <Icon name="building" size={54} className="ah-cta-icon" />
            <h2>Ready to Buy Your <span>Dream Home?</span></h2>
            <p>Get expert assistance, project details and the best options in Noida, Greater Noida &amp; Yamuna Expressway.</p>
            <a className="ah-cta-call" href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>
              <Icon name="phone" size={18} /> {SITE.phoneDisplay}
            </a>
            <button type="button" className="ah-cta-enquire" onClick={() => openLead("", "General enquiry", "Enquire Now")}>
              Enquire Now <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="ah-foot-grid">
            <div>
              <img className="ah-logo-img ah-logo-foot" src="/assets/ace-group-logo.png" alt="ACE Group" width="239" height="90" loading="lazy" />
              <span className="ah-brand-sub">   </span>
              <p>Explore premium residential and commercial properties in Noida, Greater Noida and Yamuna Expressway with ACE Group Sales —  .</p>
              <div className="ah-social">
                <a href={waLink("Hi, I'm interested in an Ace Group project.")} target="_blank" rel="noopener" aria-label="WhatsApp" data-track="whatsapp_click" onClick={() => track("whatsapp_click")}><Icon name="phone" size={18} /></a>
                <a href={"mailto:" + SITE.email} aria-label="Email"><Icon name="mail" size={18} /></a>
                <a href={"tel:+" + SITE.phoneIntl} aria-label="Call" data-track="call_click" onClick={() => track("call_click")}><Icon name="headset" size={18} /></a>
                <Link to="/blogs" aria-label="Blogs"><Icon name="doc" size={18} /></Link>
              </div>
            </div>
            <nav aria-label="Quick links">
              <h3>Quick Links</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/projects?type=Residential">Property by Type</Link></li>
                <li><Link to="/projects-in-noida">Locations</Link></li>
                <li><Link to="/blogs">Blogs</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </nav>
            <nav aria-label="Our projects">
              <h3>Our Projects</h3>
              <ul>
                {top.map((p) => (<li key={p.slug}><Link to={"/projects/" + p.slug}>{p.name}</Link></li>))}
                <li><Link to="/projects?status=new-launch">Upcoming Projects</Link></li>
                <li><Link to="/projects">All Projects</Link></li>
              </ul>
            </nav>
            <nav aria-label="Locations">
              <h3>Locations</h3>
              <ul>
                <li><Link to="/projects-in-noida">Noida</Link></li>
                <li><Link to="/projects-in-greater-noida-west">Greater Noida</Link></li>
                <li><Link to="/projects-in-greater-noida-west">Greater Noida West</Link></li>
                <li><Link to="/projects-in-yamuna-expressway">Yamuna Expressway</Link></li>
                <li><Link to="/projects-in-gurugram">Gurugram</Link></li>
              </ul>
            </nav>
            <nav aria-label="Popular searches">
              <h3>Popular Searches</h3>
              <ul>
                <li><Link to="/2bhk-projects">2 BHK Projects</Link></li>
                <li><Link to="/3bhk-projects">3 BHK Projects</Link></li>
                <li><Link to="/4bhk-projects">4 BHK Projects</Link></li>
                <li><Link to="/5bhk-projects">5 BHK Projects</Link></li>
                <li><Link to="/residential-projects">Residential Projects</Link></li>
                <li><Link to="/commercial-projects">Commercial Projects</Link></li>
              </ul>
            </nav>
            <div>
              <h3>Contact Info</h3>
              <ul className="ah-contact-list">
                <li><Icon name="phone" size={18} /><a href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>{SITE.phoneDisplay}</a></li>
                <li><Icon name="mail" size={18} /><a href={"mailto:" + SITE.email}>{SITE.email}</a></li>
                <li><Icon name="pin" size={18} /><span>Noida, Greater Noida, Yamuna Expressway</span></li>
              </ul>
            </div>
          </div>
          <div className="disclaimer ah-disclaimer">
            <p>
              <b>Disclaimer:</b> This website is owned and operated by an <b> </b> of
              Ace Group and is <b>not</b> the official website of Ace Group or its subsidiaries. Project
              names, images and details are shown for information only; images on this site are representative
              renders and may differ from the actual project. Prices and availability change without notice and
              are confirmed on enquiry. RERA numbers, where shown, are as listed in project sources — please
              verify the current registration at up-rera.in and on the developer's official website before booking.
            </p>
          </div>
        </div>
        <div className="ah-skyline" aria-hidden="true" />
        <div className="ah-legal">
          <div className="ah-wrap ah-legal-in">
            <span>&copy; 2026 ACE Group Sales. All Rights Reserved.</span>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/disclaimer">Disclaimer</Link>
            <button type="button" className="ah-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>&uarr;</button>
          </div>
        </div>
      </footer>
      <div className="action-bar">
        <a className="btn small" href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>Call now</a>
        <a className="btn small wa" target="_blank" rel="noopener" data-track="whatsapp_click" onClick={() => track("whatsapp_click")} href={waLink("Hi, I'm interested in an Ace Group project.")}>WhatsApp</a>
        <button type="button" className="btn small on-dark" onClick={() => openLead("", "General enquiry", "Enquire Now")}>Enquire</button>
      </div>
    </>
  );
}
