import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE } from "../config.js";
import { PROJECTS, sortProjects } from "../data/projects.js";
import { track } from "../lib/tracking.js";
import Icon from "./Icon.jsx";

// Vibrant header (2026-12-20 reference): white bar, ACE Group Sales
// brand, dropdown nav, red phone pill.
export default function Header() {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState("");
  const close = () => { setOpen(false); setDrop(""); };
  // Hover intent: short delay before closing so moving from the button
  // down into the menu never drops it mid-way (user report 2026-12-23).
  const dropTimer = useRef(null);
  const openDrop = (label) => { clearTimeout(dropTimer.current); setDrop(label); };
  const closeDropSoon = () => {
    clearTimeout(dropTimer.current);
    dropTimer.current = setTimeout(() => setDrop(""), 300);
  };
  const top = sortProjects(PROJECTS).slice(0, 6);
  const menus = {
    Projects: [...top.map((p) => ["/projects/" + p.slug, p.name]), ["/projects", "All Projects"]],
    Locations: [
      ["/projects-in-noida", "Noida"],
      ["/projects-in-greater-noida-west", "Greater Noida West"],
      ["/projects-in-yamuna-expressway", "Yamuna Expressway"],
      ["/projects-in-gurugram", "Gurugram"],
    ],
    "Property by Type": [
      ["/projects?type=Residential", "Residential"],
      ["/projects?type=Commercial", "Commercial"],
      ["/projects?bhk=2", "2 BHK Flats"],
      ["/projects?bhk=3", "3 BHK Flats"],
      ["/projects?bhk=4", "4 BHK Flats"],
      ["/projects?status=new-launch", "New Launch"],
    ],
  };
  return (
    <header className="site-head ah-head">
      <div className="ah-wrap head-in">
        <Link className="brand ah-brand" to="/" aria-label="ACE Group Sales - home" onClick={close}>
          <img className="ah-logo-img" src="/assets/ace-group-logo.png" alt="ACE Group" width="239" height="90" />
          <span className="ah-brand-sub">Group Sales · Authorized Channel Partner</span>
        </Link>
        <button className="nav-toggle ah-toggle" aria-expanded={String(open)} aria-controls="mainNav" onClick={() => setOpen((o) => !o)}>Menu</button>
        <nav className={"main-nav ah-nav" + (open ? " open" : "")} id="mainNav" aria-label="Main">
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          {Object.entries(menus).map(([label, items]) => (
            <span className="ah-drop" key={label} onMouseEnter={() => openDrop(label)} onMouseLeave={closeDropSoon}
              onFocus={() => openDrop(label)}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeDropSoon(); }}
              onKeyDown={(e) => { if (e.key === "Escape") setDrop(""); }}>
              <button type="button" className="ah-drop-btn" aria-expanded={String(drop === label)} onClick={() => setDrop(drop === label ? "" : label)}>
                {label} <span aria-hidden="true">&#9662;</span>
              </button>
              {drop === label && (
                <span className="ah-drop-menu">
                  {items.map(([to, text]) => (
                    <Link key={to + text} to={to} onClick={close}>{text}</Link>
                  ))}
                </span>
              )}
            </span>
          ))}
          <NavLink to="/blogs" onClick={close}>Blogs</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>
        </nav>
        <a className="head-call ah-call" href={"tel:+" + SITE.phoneIntl} data-track="call_click"
          onClick={() => track("call_click", { href: "tel:+" + SITE.phoneIntl })} aria-label={"Call " + SITE.phoneDisplay}>
          <Icon name="phone" size={18} />
          <span className="call-label">{SITE.phoneDisplay}</span>
        </a>
      </div>
    </header>
  );
}
