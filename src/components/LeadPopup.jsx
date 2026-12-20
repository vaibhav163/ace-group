import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config.js";
import { PROJECTS, projectBySlug, sortProjects } from "../data/projects.js";
import { blogBySlug } from "../data/blogs.js";
import { submitLead, validName, validPhone } from "../lib/lead.js";
import { useToast } from "./Toast.jsx";
import Icon from "./Icon.jsx";

// Minimalist lead popup (user order): photo + Project + Name + Mobile +
// one button. Project preselected on project/blog pages, dropdown
// elsewhere, project name + intent in the enquiry email. Auto-opens
// once per session (6s home/other, 25s project pages); manual opens
// via openLead() for price / floor plan / location / brochure clicks.
const SEEN_KEY = "leadpop-seen-v3";

export default function LeadPopup() {
  const { pathname } = useLocation();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState("");
  const [intent, setIntent] = useState("");
  const [button, setButton] = useState("Enquire Now");
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const blogMatch = pathname.match(/^\/blogs\/([a-z0-9-]+)$/);
  const blogProject = blogMatch ? (blogBySlug(blogMatch[1]) || {}).projectSlug : null;
  const slugMatch = pathname.match(/^\/projects\/([a-z0-9-]+)$/) || (blogProject ? [null, blogProject] : null);
  const urlProject = slugMatch ? projectBySlug(slugMatch[1]) : null;
  const sel = projectBySlug(project);
  const heroImg = (sel && sel.img) || "/images/home-new/hero.webp";
  const sorted = sortProjects(PROJECTS);

  useEffect(() => {
    const onLead = (e) => {
      const d = e.detail || {};
      setProject(d.project || (urlProject ? urlProject.slug : sorted[0].slug));
      setIntent(d.intent || "");
      setButton(d.button || "Enquire Now");
      setErrors({});
      setOpen(true);
    };
    window.addEventListener("ace-lead", onLead);
    return () => window.removeEventListener("ace-lead", onLead);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem(SEEN_KEY); } catch (e) {}
    if (seen) return;
    const delay = urlProject ? 25000 : 6000;
    const t = setTimeout(() => {
      setProject(urlProject ? urlProject.slug : sorted[0].slug);
      setIntent(urlProject ? "Project enquiry" : "General enquiry");
      setButton("Enquire Now");
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
    }, delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  async function onSubmit(ev) {
    ev.preventDefault();
    const errs = {};
    if (!validName(name)) errs.name = "Please enter your name.";
    if (!validPhone(phone)) errs.phone = "Enter a valid 10-digit mobile number.";
    setErrors(errs);
    if (Object.keys(errs).length) { toast("Please fix the highlighted fields and try again.", "err"); return; }
    const projectName = (projectBySlug(project) || {}).name || "General enquiry";
    const payload = {
      name: name.trim(),
      phone: phone.trim(),
      project: projectName,
      message: "Enquiry via popup. Intent: " + (intent || "General enquiry") + ". Project: " + projectName + ".",
      _subject: "New enquiry - " + projectName + (intent ? " (" + intent + ")" : ""),
      _template: "table",
    };
    setSending(true);
    const sent = await submitLead(payload, project, toast);
    setSending(false);
    if (sent) setOpen(false);
  }

  return (
    <div className="leadpop-overlay" onClick={() => setOpen(false)} role="presentation">
      <div className="ah-pop" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="ah-pop-close" aria-label="Close popup" onClick={() => setOpen(false)}>&times;</button>
        <img className="ah-pop-photo" src={heroImg} alt="" />
        <form className="ah-pop-form" noValidate onSubmit={onSubmit} role="dialog" aria-modal="true" aria-label="Enquire now">
          <h2>Enquire <span>Now</span></h2>
          <label>Project
            <select name="project" value={project} onChange={(e) => setProject(e.target.value)}>
              {sorted.map((p) => (<option key={p.slug} value={p.slug}>{p.name} - {p.location}</option>))}
              <option value="general">General enquiry - help me choose</option>
            </select>
          </label>
          <label>Your Name
            <input type="text" name="name" autoComplete="name" placeholder="Your name" value={name}
              aria-invalid={String(!!errors.name)} onChange={(e) => setName(e.target.value)} />
            {errors.name && <span className="field-err">{errors.name}</span>}
          </label>
          <label>Mobile Number
            <input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" value={phone}
              aria-invalid={String(!!errors.phone)} onChange={(e) => setPhone(e.target.value)} />
            {errors.phone && <span className="field-err">{errors.phone}</span>}
          </label>
          <button className="ah-pop-submit" type="submit" disabled={sending}>
            {sending ? "Sending..." : button} <Icon name="arrow" size={18} />
          </button>
          <p className="fineprint">Prefer talking? Call <a href={"tel:+" + SITE.phoneIntl} data-track="call_click">{SITE.phoneDisplay}</a>.</p>
        </form>
      </div>
    </div>
  );
}
