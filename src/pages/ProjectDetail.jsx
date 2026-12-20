import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EnquiryForm from "../components/EnquiryForm.jsx";
import Icon from "../components/Icon.jsx";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { AMENITY_IMGS, DETAILS, LOCATION_POINTS, PROJECTS, projectBySlug, sortProjects } from "../data/projects.js";
import { openLead } from "../lib/lead.js";
import { track } from "../lib/tracking.js";
import NotFound from "./NotFound.jsx";

// Vibrant project pages (2026-12-20 ACE Verde reference), data-adapted
// for all 23 projects. Unverified sizes/distances stay On Request /
// Directions; floor plans are clear representative layouts, captioned.
const PIMG = "/images/project-new/";
const COMPLETION = {
  "ace-verde": "30 April 2029",
  "ace-hanei": "30 October 2028",
  "ace-arte": "15 February 2031",
};
const VERDE = {
  status: "Under Construction",
  config: "3 BHK, 3.5 BHK & Studio Apartments",
  plans: ["3 BHK", "3.5 BHK", "Studio"],
  facts: [["Location", "Sector 22A, Yamuna Expressway"], ["Project Area", "~8 Acres"], ["Township", "100-Acre Integrated Township"], ["Configuration", "3 BHK, 3.5 BHK & Studio Apartments"], ["Architecture", "Neo-Classical Design"], ["Developer", "ACE Group"]],
};

function planImg(plan) {
  const s = plan.toLowerCase();
  if (s.includes("studio")) return PIMG + "plan-studio.webp";
  if (s.includes("4")) return PIMG + "plan-4bhk.webp";
  if (s.includes("2")) return PIMG + "plan-2bhk.webp";
  return PIMG + "plan-3bhk.webp";
}
function splitName(name) {
  const parts = name.split(" ");
  return [parts[0], parts.slice(1).join(" ")];
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  const [tab, setTab] = useState("All");
  const [faq, setFaq] = useState(0);
  useEffect(() => { if (p) track("page_view", { view: "project", project: p.slug }); }, [slug]); // eslint-disable-line
  if (!p) return <NotFound />;
  const d = DETAILS[p.slug] || { tagline: p.desc, plans: [p.config], amenities: [] };
  const isVerde = p.slug === "ace-verde";
  const config = isVerde ? VERDE.config : p.config;
  const plans = isVerde ? VERDE.plans : d.plans;
  const status = isVerde ? VERDE.status : p.status || "Status on Enquiry";
  const [n1, n2] = splitName(p.name);
  const heroImg = isVerde ? PIMG + "verde-hero.webp" : p.img;
  const overviewImg = isVerde ? PIMG + "verde-overview.webp" : (p.gallery[0] && p.gallery[0][0]) || p.img;
  const whyImg = isVerde ? PIMG + "verde-why.webp" : (p.gallery[1] && p.gallery[1][0]) || p.img;
  const faqImg = isVerde ? PIMG + "verde-faq.webp" : p.img;
  const locImg = isVerde ? PIMG + "verde-location.webp" : "/images/home-new/loc-wide.webp";
  const facts = isVerde ? VERDE.facts : [
    ["Location", p.location], ["Project Type", p.type], ["Configuration", config],
    ["Status", status], ["Price", "On Request"], ["Developer", "ACE Group"],
  ];
  const amenityCards = (d.amenities.length ? d.amenities : [["pool", "Swimming Pool", ""], ["clubhouse", "Clubhouse", ""], ["gym", "Fitness Centre", ""], ["garden", "Landscaped Gardens", ""]]).slice(0, 6);
  const galleryAll = [
    [heroImg, p.name + " elevation (representative image)"],
    ...p.gallery.map(([src, cap]) => [src, cap]),
    ...amenityCards.slice(0, 4).map(([k, label]) => [(AMENITY_IMGS[k] || AMENITY_IMGS.pool).img, label + " - representative lifestyle image"]),
  ].filter((v, i, a) => a.findIndex((x) => x[0] === v[0]) === i);
  const galleryTabs = ["All", "Exterior", "Amenities", "Interiors", "Green Spaces"];
  const gallery = tab === "All" ? galleryAll.slice(0, 5)
    : tab === "Exterior" ? galleryAll.slice(0, 3)
    : galleryAll.slice(1, 6);
  const locPoints = LOCATION_POINTS[p.corridor] || [];
  const related = sortProjects(PROJECTS.filter((x) => x.slug !== p.slug && x.corridor === p.corridor))
    .concat(sortProjects(PROJECTS.filter((x) => x.slug !== p.slug && x.corridor !== p.corridor)))
    .slice(0, 3);
  const faqs = [
    ["Where is " + p.name + " located?", p.name + " is located at " + p.location + " (" + p.corridorLabel + "). Exact location and directions are shared on enquiry - tap Check Location on Map or enquire for a site visit."],
    ["What are the configurations at " + p.name + "?", config + ". Sizes and unit plans are shared on enquiry so you always get the current, verified details."],
    ["What is the project status" + (COMPLETION[p.slug] ? " and possession date" : "") + "?", "Current status: " + status + "." + (COMPLETION[p.slug] ? " Declared completion: " + COMPLETION[p.slug] + " (as per RERA record; verify tower-wise handover in the Agreement for Sale)." : " Latest construction and possession updates are shared on enquiry.")],
    ["What is the RERA number of " + p.name + "?", p.rera ? "UP RERA registration: " + p.rera + ". Please verify the current registration at up-rera.in before booking." : "RERA details are shared on enquiry - please verify the current registration at up-rera.in before booking."],
    ["What amenities are available at " + p.name + "?", amenityCards.map((a) => a[1]).join(", ") + ". The full amenity list is shared with the brochure on enquiry."],
    ["Is " + p.name + " a good investment option?", p.location + " is a growing corridor with improving connectivity and infrastructure. We share the current price list and payment plan on enquiry so you can judge value with verified numbers - no invented returns."],
  ];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
      { "@type": "ListItem", position: 2, name: "Projects", item: SITE.url + "/projects" },
      { "@type": "ListItem", position: 3, name: p.name, item: SITE.url + "/projects/" + p.slug },
    ],
  };

  return (
    <div className="ah-proj">
      <Seo title={p.name + " - " + p.location + " | Price, Floor Plans & RERA"} description={p.desc + " Price on request. Call " + SITE.phoneDisplay + "."} path={"projects/" + p.slug} image={p.img} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="ah-p-hero">
        <img className="ah-hero-bg" src={heroImg} alt={p.name + " - " + p.location} fetchPriority="high" />
        <div className="ah-hero-fade" aria-hidden="true" />
        <div className="ah-corner tl" aria-hidden="true" />
        <div className="ah-wrap ah-p-hero-in">
          <div className="ah-p-hero-text">
            <p className="ah-eyebrow">ACE GROUP</p>
            <h1>{n1} <span>{n2}</span></h1>
            <p className="ah-p-loc"><Icon name="pin" size={20} /> {isVerde ? "Sector 22A, Yamuna Expressway, Greater Noida" : p.location}</p>
            <h2 className="ah-p-tag">{isVerde ? "Luxury Residences in a 100-Acre Integrated Township" : d.tagline}</h2>
            <p className="ah-lede">{p.desc}</p>
            <div className="ah-p-facts">
              <span><Icon name="building" size={30} /><b>{config}</b></span>
              {isVerde && <span><Icon name="leaf" size={30} /><b>~8 Acres Project Area</b></span>}
              {isVerde && <span><Icon name="layers" size={30} /><b>100-Acre Township</b></span>}
              <span><Icon name="diamond" size={30} /><b>{isVerde ? "Neo-Classical Architecture" : p.type + " Project"}</b></span>
            </div>
            <div className="ah-hero-btns">
              <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Brochure", "Send Me Brochure")}><Icon name="download" size={18} /> Download Brochure</button>
              <button type="button" className="ah-btn outline" onClick={() => openLead(p.slug, "Project enquiry", "Enquire Now")}>Enquire Now <Icon name="arrow" size={18} /></button>
            </div>
          </div>
          <EnquiryForm key={p.slug} defaultProject={p.slug} heading={"Enquire About " + p.name} intent="Hero enquiry" showEmail buttonLabel="Submit Enquiry" compact className="ah-form ah-p-form ah-compact" />
        </div>
        <div className="ah-wrap">
          <div className="ah-status-strip">
            <span><Icon name="building" size={24} /><small>Project Status</small><b>{status}</b></span>
            <button type="button" onClick={() => openLead(p.slug, "Price List", "Send Me Price List")}><Icon name="doc" size={24} /><small>Price</small><b>On Request</b></button>
            <span><Icon name="calendar" size={24} /><small>Proposed Completion</small><b>{COMPLETION[p.slug] || "On Enquiry"}</b></span>
            <span><Icon name="shield" size={24} /><small>RERA Number</small><b>{p.rera || "Verify on UP RERA"}</b></span>
          </div>
          <nav className="ah-anchor" aria-label="Project sections">
            {[["overview", "Overview"], ["configurations", "Configurations"], ["floor-plans", "Floor Plans"], ["amenities", "Amenities"], ["location", "Location"], ["gallery", "Gallery"], ["why", "Why Choose"], ["faqs", "FAQs"], ["enquire", "Enquire"]].map(([id, label]) => (
              <a key={id} href={"#" + id}>{label}</a>
            ))}
          </nav>
        </div>
      </section>

      {/* Overview */}
      <section className="ah-sec" id="overview">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">PROJECT OVERVIEW</p>
          <h2 className="ah-h2-center">About {n1} <span>{n2}</span></h2>
          <div className="ah-overview-grid">
            <div>
              <p className="ah-body">{p.desc} {d.tagline}</p>
              <div className="ah-icon-row four">
                {[["building", "Premium " + (p.type === "Commercial" ? "Commercial" : "Residences")], ["trees", "Large Green Spaces"], ["pool", "Resort-Style Amenities"], ["award", "A Trusted ACE Group Project"]].map(([ic, t]) => (
                  <span key={t}><Icon name={ic} size={32} /><b>{t}</b></span>
                ))}
              </div>
              <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Project details", "Send Me Details")}>Know More About the Project <Icon name="arrow" size={18} /></button>
            </div>
            <figure className="ah-fig"><img src={overviewImg} alt={p.name + " overview"} loading="lazy" /><figcaption>Representative image</figcaption></figure>
          </div>
          <div className="ah-facts-strip">
            {facts.map(([k, v]) => (<span key={k}><small>{k}</small><b>{v}</b></span>))}
          </div>
        </div>
      </section>

      {/* Configurations */}
      <section className="ah-sec alt" id="configurations">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">CONFIGURATIONS &amp; PRICING</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - Configurations</h2>
          <p className="ah-sub">Choose from well-planned {config}, designed for modern living at {p.location}.</p>
          <div className="ah-grid3">
            {plans.slice(0, 3).map((plan, i) => (
              <article className="ah-card" key={plan}>
                <button type="button" className="ah-card-media btnlike" onClick={() => openLead(p.slug, plan + " price & size", "Send Me Price List")} aria-label={"Get " + plan + " price"}>
                  <img src={isVerde ? PIMG + ["cfg-a.webp", "cfg-b.webp", "cfg-c.webp"][i] : planImg(plan)} alt={plan + " at " + p.name} loading="lazy" />
                </button>
                <div className="ah-card-body">
                  <h3>{plan}{p.type === "Residential" && !/plot|township|floor/i.test(plan) ? " Apartments" : ""}</h3>
                  <div className="ah-size-price">
                    <button type="button" onClick={() => openLead(p.slug, plan + " size", "Send Me Details")}><small>Size</small><b>On Request</b></button>
                    <button type="button" onClick={() => openLead(p.slug, plan + " price", "Send Me Price List")}><small>Price</small><b>On Request</b></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="ah-light-strip inner">
            <div className="ah-strip-in five">
              {[["layers", "Multiple Configurations"], ["home", "Well-Planned Layouts"], ["expand", "Spacious Interiors"], ["diamond", "Premium Specifications"], ["chart", "High Investment Potential"]].map(([ic, t]) => (
                <span key={t}><Icon name={ic} size={26} /> {t}</span>
              ))}
            </div>
          </div>
          <div className="ah-center-btn">
            <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Price List & Brochure", "Send Me Price List")}><Icon name="download" size={18} /> Download Price List &amp; Brochure</button>
          </div>
        </div>
      </section>

      {/* Floor plans */}
      <section className="ah-sec" id="floor-plans">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">FLOOR PLANS &amp; MASTER PLAN</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - Floor Plans &amp; Master Plan</h2>
          <p className="ah-sub">Explore thoughtfully designed floor plans and a well-planned master layout for a modern and comfortable lifestyle.</p>
          <div className="ah-plan-grid">
            <figure className="ah-fig plan">
              <button type="button" className="btnlike" onClick={() => openLead(p.slug, "Master Plan", "Send Me Master Plan")} aria-label="Get master plan">
                <img src={PIMG + "master-plan.webp"} alt={p.name + " master plan - representative layout"} loading="lazy" />
              </button>
              <figcaption>Master Plan (representative layout) - actual plan shared on enquiry</figcaption>
            </figure>
            <div>
              <h3 className="ah-plan-h">Apartment Floor Plans</h3>
              <div className="ah-plan-cards">
                {plans.slice(0, 3).map((plan) => (
                  <button type="button" key={plan} className="ah-plan-card" onClick={() => openLead(p.slug, plan + " Floor Plan", "Send Me Floor Plans")}>
                    <img src={planImg(plan)} alt={plan + " floor plan - representative layout"} loading="lazy" />
                    <b>{plan}</b><small>Floor Plan</small>
                  </button>
                ))}
              </div>
              <p className="ah-caption">Representative layouts shown clear - actual {p.name} plans with sizes shared on enquiry.</p>
              <div className="ah-icon-row three">
                {[["expand", "Efficient Space Utilization"], ["home", "Modern Layouts"], ["leaf", "Well-Planned Living Spaces"]].map(([ic, t]) => (
                  <span key={t}><Icon name={ic} size={28} /><b>{t}</b></span>
                ))}
              </div>
            </div>
          </div>
          <div className="ah-center-btn two">
            <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Floor Plans & Brochure", "Send Me Floor Plans")}><Icon name="download" size={18} /> Download Floor Plan &amp; Brochure</button>
            <button type="button" className="ah-btn outline" onClick={() => openLead(p.slug, "Project enquiry", "Enquire Now")}>Enquire Now <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="ah-sec alt" id="amenities">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">AMENITIES &amp; LIFESTYLE</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - Premium Amenities for a Better Life</h2>
          <p className="ah-sub">Experience a modern, resort-style lifestyle with a wide range of amenities designed for comfort, leisure and well-being.</p>
          <div className="ah-amen-grid">
            <figure className="ah-fig amen-main">
              <img src={isVerde ? PIMG + "amen-pool.webp" : (AMENITY_IMGS.pool.img)} alt="Swimming pool - representative image" loading="lazy" />
              <figcaption>Representative image</figcaption>
            </figure>
            <div className="ah-amen-cards">
              {amenityCards.map(([k, label, desc], i) => (
                <article className="ah-amen-card" key={label}>
                  <img src={isVerde ? PIMG + ["amen-gym.webp", "amen-club.webp", "amen-sports.webp", "amen-kids.webp", "amen-garden.webp", "amen-yoga.webp"][i % 6] : (AMENITY_IMGS[k] || AMENITY_IMGS.pool).img} alt={label + " - representative image"} loading="lazy" />
                  <b>{label}</b>{desc ? <p>{desc}</p> : null}
                </article>
              ))}
            </div>
          </div>
          <div className="ah-light-strip inner">
            <div className="ah-strip-in">
              {[["pool", "Swimming Pool"], ["road", "Jogging & Cycling Track"], ["users", "Multipurpose Hall"], ["gym", "Indoor Games"], ["shield", "24x7 Security"], ["building", "Ample Parking"], ["trees", "Open Green Spaces"]].map(([ic, t]) => (
                <span key={t}><Icon name={ic} size={26} /> {t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="ah-sec" id="location">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">LOCATION &amp; CONNECTIVITY</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - A Well-Connected Address</h2>
          <p className="ah-sub">Strategically located at {p.location}, {p.name} offers seamless connectivity to key destinations, business hubs and upcoming infrastructure developments.</p>
          <div className="ah-loc-grid">
            <figure className="ah-fig">
              <img src={locImg} alt={p.location + " corridor"} loading="lazy" />
              <figcaption><Icon name="pin" size={16} /> {p.location}</figcaption>
            </figure>
            <div>
              <h3 className="ah-plan-h">Key Connectivity</h3>
              <div className="ah-loc-points">
                {locPoints.slice(0, 3).map(([title, items]) => (
                  <div key={title}><b>{title}</b><p>{items[0]}</p></div>
                ))}
              </div>
              <div className="ah-nearby">
                <h4>Nearby Destinations</h4>
                {locPoints.flatMap(([, items]) => items).slice(0, 6).map((item) => (
                  <button type="button" key={item} onClick={() => openLead(p.slug, "Location - " + item, "Send Location Details")}>
                    <span>{item}</span><b>Directions</b>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="ah-center-btn two">
            <a className="ah-btn red" href={"https://www.google.com/maps/search/" + encodeURIComponent(p.name + " " + p.location)} target="_blank" rel="noopener"><Icon name="pin" size={18} /> Check Location on Map</a>
            <button type="button" className="ah-btn outline" onClick={() => openLead(p.slug, "Location & directions", "Send Location Details")}>Enquire Now <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="ah-sec alt" id="gallery">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">PROJECT GALLERY</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - Project Gallery</h2>
          <p className="ah-sub">Take a closer look at the architecture, lifestyle amenities and thoughtfully designed spaces at {p.name}, {p.location}.</p>
          <div className="ah-tabs" role="tablist" aria-label="Gallery categories">
            {galleryTabs.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={String(tab === t)} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <div className="ah-gallery">
            {gallery.map(([src, cap], i) => (
              <figure key={src + i} className={i === 0 ? "main" : ""}>
                <img src={src} alt={cap} loading="lazy" />
                <figcaption>{cap}</figcaption>
              </figure>
            ))}
          </div>
          <div className="ah-center-btn two">
            <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Brochure", "Send Me Brochure")}><Icon name="download" size={18} /> Download Brochure</button>
            <button type="button" className="ah-btn outline" onClick={() => openLead(p.slug, "Project enquiry", "Enquire Now")}>Enquire Now <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="ah-sec" id="why">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">WHY CHOOSE {p.name.toUpperCase()}</p>
          <h2 className="ah-h2-center">Why Choose {n1} <span>{n2}?</span></h2>
          <p className="ah-sub">A perfect blend of trusted brand value, prime location, modern homes and a future-ready lifestyle at {p.location}.</p>
          <div className="ah-overview-grid">
            <figure className="ah-fig"><img src={whyImg} alt={p.name} loading="lazy" /><figcaption>Representative image</figcaption></figure>
            <div className="ah-why-list">
              {[["award", "Trusted Developer", "A landmark development by ACE Group, known for quality and timely delivery."],
                ["pin", "Prime Location", "Strategic location at " + p.location + " with excellent connectivity."],
                ["diamond", "Premium Living", "Thoughtfully designed spaces with modern layouts and premium finishes."],
                ["pool", "Resort-Style Amenities", "Clubhouse, pool, sports facilities, landscaped gardens and more."],
                ["chart", "High Growth Potential", "A fast-developing corridor with strong long-term value."],
                ["leaf", "Future Ready Location", "Close to upcoming infrastructure and key destinations."]].map(([ic, t, dsc]) => (
                <div key={t} className="ah-why-item"><span className="ah-why-icon"><Icon name={ic} size={28} /></span><div><b>{t}</b><p>{dsc}</p></div></div>
              ))}
            </div>
          </div>
          <div className="ah-light-strip inner">
            <div className="ah-strip-in five">
              {[["users", "Well-Planned Community"], ["trees", "Large Green Spaces"], ["shield", "Safe & Secure Living"], ["road", "Excellent Connectivity"], ["leaf", "Modern Lifestyle"]].map(([ic, t]) => (
                <span key={t}><Icon name={ic} size={26} /> {t}</span>
              ))}
            </div>
          </div>
          <div className="ah-center-btn">
            <button type="button" className="ah-btn red" onClick={() => openLead(p.slug, "Project enquiry", "Enquire Now")}>Enquire Now <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="ah-sec alt">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">MORE ACE GROUP PROJECTS</p>
          <h2 className="ah-h2-center">Related <span>Projects</span></h2>
          <p className="ah-sub">New launch projects first, then ongoing, under construction and delivered.</p>
          <div className="ah-grid3">
            {related.map((r) => {
              const [a, b] = splitName(r.name);
              return (
                <article className="ah-card" key={r.slug}>
                  <Link className="ah-card-media" to={"/projects/" + r.slug} aria-label={"View " + r.name}>
                    <img src={r.img} alt={r.name + " - " + r.location} loading="lazy" />
                    <span className="ah-badge red">{r.status || r.type}</span>
                  </Link>
                  <div className="ah-card-body">
                    <h3>{a} <span>{b}</span></h3>
                    <p className="ah-loc"><Icon name="pin" size={17} /> {r.location}</p>
                    <div className="ah-card-foot">
                      <button type="button" className="ah-conf" onClick={() => openLead(r.slug, "Price List", "Send Me Price List")}><Icon name="bed" size={22} /><span>{r.config}</span></button>
                      <Link className="ah-view" to={"/projects/" + r.slug}>View Project <Icon name="arrow" size={16} /></Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ah-sec" id="faqs">
        <div className="ah-wrap">
          <p className="ah-eyebrow center">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="ah-h2-center">{n1} <span>{n2}</span> - FAQs</h2>
          <p className="ah-sub">Get quick answers to common questions about {p.name}, {p.location}.</p>
          <div className="ah-overview-grid">
            <figure className="ah-fig"><img src={faqImg} alt={p.name} loading="lazy" /><figcaption>Representative image</figcaption></figure>
            <div className="ah-faqs">
              {faqs.map(([q, a], i) => (
                <div className={"ah-faq" + (faq === i ? " open" : "")} key={q}>
                  <button type="button" aria-expanded={String(faq === i)} onClick={() => setFaq(faq === i ? -1 : i)}>
                    {q}<span aria-hidden="true">{faq === i ? "-" : "+"}</span>
                  </button>
                  {faq === i && <p>{a}</p>}
                </div>
              ))}
            </div>
          </div>
          <div className="ah-faq-cta">
            <span><b>Still Have Questions?</b><small>Our property experts will help you with details, site visit and best offers.</small></span>
            <a className="ah-btn red" href={"tel:+" + SITE.phoneIntl} data-track="call_click" onClick={() => track("call_click")}><Icon name="phone" size={18} /> Talk to Our Expert {SITE.phoneDisplay}</a>
            <button type="button" className="ah-btn outline" onClick={() => openLead(p.slug, "Project enquiry", "Enquire Now")}>Enquire Now <Icon name="arrow" size={18} /></button>
          </div>
        </div>
      </section>

      {/* Enquire */}
      <section className="ah-sec alt" id="enquire">
        <div className="ah-wrap ah-enquire-grid">
          <div>
            <p className="ah-eyebrow">GET IN TOUCH</p>
            <h2>Enquire About {n1} <span>{n2}</span></h2>
            <p className="ah-body">Share your details for the latest price list, floor plans, availability and a site visit at {p.location}.</p>
            <div className="ah-touch-points">
              {[["headset", "Expert Guidance", "Get personalized project suggestions."], ["clock", "Quick Response", "Our team gets back to you promptly."], ["shield", "Hassle-Free Support", "From shortlisting to final selection."]].map(([ic, t, dsc]) => (
                <div key={t} className="ah-why-item"><span className="ah-why-icon pink"><Icon name={ic} size={28} /></span><div><b>{t}</b><p>{dsc}</p></div></div>
              ))}
            </div>
          </div>
          <EnquiryForm key={"bottom-" + p.slug} defaultProject={p.slug} heading="Enquire Now" intent="Project page enquiry" showEmail buttonLabel="Submit Enquiry" className="ah-form" />
        </div>
      </section>
    </div>
  );
}
