import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProjectCard, { SkeletonCards } from "../components/ProjectCard.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { useToast } from "../components/Toast.jsx";
import { PROJECTS, hasBhk, sortProjects, waLink } from "../data/projects.js";
import { SITE } from "../config.js";
import { openLead } from "../lib/lead.js";

export const LANDING_LINKS = [
  ["/2bhk-projects", "2 BHK Projects"],
  ["/3bhk-projects", "3 BHK Projects"],
  ["/4bhk-projects", "4 BHK Projects"],
  ["/5bhk-projects", "5 BHK Projects"],
  ["/residential-projects", "Residential Projects"],
  ["/commercial-projects", "Commercial Projects"],
];
import { track } from "../lib/tracking.js";

const VALID_CORRIDORS = ["all", "noida-expressway", "yamuna-expressway", "greater-noida-west", "gurugram"];
const TYPE_CHIPS = [
  ["all", "All projects"],
  ["Residential", "Residential"],
  ["Commercial", "Commercial"],
];
const CORRIDOR_CHIPS = [
  ["all", "All corridors"],
  ["noida-expressway", "Noida Expressway"],
  ["yamuna-expressway", "Yamuna Expressway"],
  ["greater-noida-west", "Greater Noida West"],
  ["gurugram", "Gurugram"],
];

export default function Projects({ presetCorridor = "", presetType = "", presetBhk = "", heading = "", intro = "", seo = null, alternativesBhk = "" }) {
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const initialCorridor = presetCorridor || searchParams.get("corridor");
  const [type, setType] = useState(presetType || searchParams.get("type") || "all");
  const [bhk, setBhk] = useState(presetBhk || searchParams.get("bhk") || "all");
  const [status, setStatus] = useState(searchParams.get("status") || "all");
  const [corridor, setCorridor] = useState(
    VALID_CORRIDORS.includes(initialCorridor) ? initialCorridor : "all"
  );
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const timers = useRef([]);
  const searchRef = useRef(null);

  useEffect(() => {
    track("page_view", { view: "projects" });
    return () => timers.current.forEach(clearTimeout);
  }, []);

  // Keep the corridor filter in sync if the URL query changes while mounted.
  useEffect(() => {
    const c = presetCorridor || searchParams.get("corridor");
    if (c && VALID_CORRIDORS.includes(c)) setCorridor(c);
    setType(presetType || searchParams.get("type") || "all");
    setBhk(presetBhk || searchParams.get("bhk") || "all");
    setStatus(searchParams.get("status") || "all");
  }, [searchParams, presetCorridor, presetType, presetBhk]);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return sortProjects(PROJECTS).filter(
      (p) =>
        (type === "all" || p.type === type) &&
        (bhk === "all" || hasBhk(p, bhk)) &&
        (status === "all" || (status === "new-launch" ? /new launch/i.test(p.status || "") : status === "delivered" ? /delivered|ready/i.test(p.status || "") : !(p.status || ""))) &&
        (corridor === "all" || p.corridor === corridor) &&
        (!needle ||
          (p.name + " " + p.location + " " + p.config + " " + p.corridorLabel + " " + p.type)
            .toLowerCase()
            .includes(needle))
    );
  }, [type, corridor, q, bhk, status]);

  function animateRender() {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 300);
    timers.current.push(t);
  }
  function pickType(v) {
    setType(v);
    animateRender();
  }
  function pickCorridor(v) {
    setCorridor(v);
    animateRender();
  }
  function onSearch(e) {
    const v = e.target.value;
    const t = setTimeout(() => setQ(v), 180);
    timers.current.push(t);
  }
  function resetFilters() {
    setType(presetType || "all");
    setBhk(presetBhk || "all");
    setStatus("all");
    setCorridor(presetCorridor || "all");
    setQ("");
    if (searchRef.current) searchRef.current.value = "";
    animateRender();
    toast("Filters cleared — showing all projects.", "ok");
  }

  const alternatives = alternativesBhk
    ? sortProjects(PROJECTS).filter((p) => hasBhk(p, alternativesBhk))
    : [];
  const isLanding = Boolean(seo);

  return (
    <div className="wrap">
      <Seo title={seo ? seo.t : PAGE_SEO.projects.t} description={seo ? seo.d : PAGE_SEO.projects.d} path={seo ? seo.path : "projects"} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        {isLanding ? (<><Link to="/projects">Projects</Link><span aria-hidden="true">›</span><span aria-current="page">{heading}</span></>) : (<span aria-current="page">Projects</span>)}
      </nav>
      <section className="block" style={{ paddingTop: 18 }} aria-labelledby="proj-h">
        <div className="sec-head">
          <div>
            <h1 id="proj-h" className="ah-page-h1">{heading || "All Ace Group Projects"}</h1>
            <p>
              {intro || "Filter by type or corridor, or search by name, sector or configuration. Prices are shared on request — call or WhatsApp for the current price list."}
            </p>
          </div>
        </div>
        <div className="filters" role="group" aria-label="Filter by type">
          {TYPE_CHIPS.map(([v, label]) => (
            <button
              key={v}
              className="chip"
              data-type={v}
              aria-pressed={String(type === v)}
              onClick={() => pickType(v)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="filters" role="group" aria-label="Filter by corridor">
          {CORRIDOR_CHIPS.map(([v, label]) => (
            <button
              key={v}
              className="chip"
              data-corridor={v}
              aria-pressed={String(corridor === v)}
              onClick={() => pickCorridor(v)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="filters" role="group" aria-label="Filter by configuration and status">
          {[["all", "All configurations"], ["2", "2 BHK"], ["3", "3 BHK"], ["4", "4 BHK"], ["5", "5 BHK"]].map(([v, label]) => (
            <button key={v} className="chip" aria-pressed={String(bhk === v)} onClick={() => { setBhk(v); animateRender(); }}>{label}</button>
          ))}
          {[["all", "All status"], ["new-launch", "New Launch"], ["ongoing", "Ongoing"], ["delivered", "Delivered"]].map(([v, label]) => (
            <button key={v} className="chip" aria-pressed={String(status === v)} onClick={() => { setStatus(v); animateRender(); }}>{label}</button>
          ))}
        </div>
        <div className="search-row">
          <input
            ref={searchRef}
            type="search"
            placeholder="Search — try “Sector 150”, “3 BHK”, “plots”…"
            aria-label="Search projects"
            onChange={onSearch}
          />
          <span className="result-count" role="status">
            {list.length === PROJECTS.length
              ? "Showing all " + list.length + " projects"
              : "Showing " + list.length + " of " + PROJECTS.length + " projects"}
          </span>
        </div>
        {loading ? (
          <div className="grid" aria-live="polite">
            <SkeletonCards n={3} />
          </div>
        ) : list.length ? (
          <div className="grid" aria-live="polite">
            {list.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>{isLanding && !q ? "No matching projects in the current Ace Group list" : "No projects match that search"}</h3>
            <p>
              {isLanding && !q
                ? "We have no project of this type in our current Ace Group inventory, so we will not list one here. See the closest alternatives below, or call / WhatsApp " + SITE.phoneDisplay + " and we will check the latest availability for you."
                : "Try a different sector, configuration or corridor — or ask us and we’ll point you to the closest Ace Group match."}
            </p>
            <button className="btn ghost" type="button" onClick={resetFilters}>
              Clear filters
            </button>
            <a
              className="btn wa"
              style={{ marginLeft: 8 }}
              target="_blank"
              rel="noopener"
              data-track="whatsapp_click"
              onClick={() => track("whatsapp_click")}
              href={waLink("Hi, I'm looking for an Ace Group project. Please guide me.")}
            >
              Ask on WhatsApp
            </a>
            <a className="btn ghost" style={{ marginLeft: 8 }} href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>
              Call {SITE.phoneDisplay}
            </a>
          </div>
        )}
        {!loading && !list.length && alternatives.length ? (
          <>
            <div className="sec-head" style={{ marginTop: 34 }}>
              <div>
                <h2 className="ah-page-h1" style={{ fontSize: "1.6rem" }}>Closest alternatives — {alternativesBhk} BHK projects</h2>
                <p>These are the largest configurations in our current Ace Group list. Price and size on request.</p>
              </div>
            </div>
            <div className="grid">
              {alternatives.map((p) => (<ProjectCard key={p.slug} p={p} />))}
            </div>
          </>
        ) : null}
        {isLanding ? (
          <>
            <div className="empty" style={{ marginTop: 34 }}>
              <h3>Interested in {heading}?</h3>
              <p>Share your details and our desk will call back with the current price list and availability. Prefer talking? Call or WhatsApp {SITE.phoneDisplay}.</p>
              <button className="btn" type="button" onClick={() => openLead("", heading + " enquiry", "Enquire Now")}>Enquire Now</button>
              <a className="btn ghost" style={{ marginLeft: 8 }} href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}>Call {SITE.phoneDisplay}</a>
              <a className="btn wa" style={{ marginLeft: 8 }} target="_blank" rel="noopener" data-track="whatsapp_click" onClick={() => track("whatsapp_click")} href={waLink("Hi, I'm interested in " + heading + ". Please share details.")}>Ask on WhatsApp</a>
            </div>
            <nav className="filters" style={{ marginTop: 26 }} aria-label="Explore more Ace Group projects">
              {LANDING_LINKS.filter(([to]) => to !== "/" + seo.path).map(([to, label]) => (
                <Link key={to} className="chip" style={{ textDecoration: "none" }} to={to}>{label}</Link>
              ))}
              <Link className="chip" style={{ textDecoration: "none" }} to="/projects">All Projects</Link>
            </nav>
          </>
        ) : null}
      </section>
    </div>
  );
}
