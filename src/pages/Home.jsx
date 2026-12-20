import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EnquiryForm from "../components/EnquiryForm.jsx";
import Icon from "../components/Icon.jsx";
import Seo, { PAGE_SEO } from "../components/Seo.jsx";
import { BLOGS } from "../data/blogs.js";
import { PROJECTS, projectBySlug, sortProjects } from "../data/projects.js";
import { openLead } from "../lib/lead.js";
import { track } from "../lib/tracking.js";

// Vibrant homepage (2026-12-20 reference, 13 coded sections).
const IMG = "/images/home-new/";

function Eyebrow({ children, center }) {
  return <p className={"ah-eyebrow" + (center ? " center" : "")}>{children}</p>;
}

function ProjectMiniCard({ slug, img, badge, badgeClass }) {
  const p = projectBySlug(slug);
  if (!p) return null;
  const parts = p.name.split(" ");
  return (
    <article className="ah-card">
      <Link className="ah-card-media" to={"/projects/" + p.slug} aria-label={"View " + p.name}>
        <img src={img || p.img} alt={p.name + " - " + p.location} loading="lazy" decoding="async" />
        <span className={"ah-badge " + (badgeClass || "")}>{badge || p.status || p.type}</span>
      </Link>
      <div className="ah-card-body">
        <h3>{parts[0]} <span>{parts.slice(1).join(" ")}</span></h3>
        <p className="ah-loc"><Icon name="pin" size={17} /> {p.location}</p>
        <div className="ah-card-foot">
          <button type="button" className="ah-conf" onClick={() => openLead(p.slug, "Price List", "Send Me Price List")} title="Get price list">
            <Icon name="bed" size={22} /><span>{p.config}</span>
          </button>
          <Link className="ah-view" to={"/projects/" + p.slug}>View Project <Icon name="arrow" size={16} /></Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [loc, setLoc] = useState("all");
  const [type, setType] = useState("all");
  const [bhk, setBhk] = useState("all");
  const [slide, setSlide] = useState(0);
  useEffect(() => { track("page_view", { view: "home" }); }, []);

  const featured = ["ace-arte", "ace-hanei", "ace-starlit"];
  const signature = ["ace-hanei", "ace-arte", "ace-yxp"];
  // carousel pages of 3 from sorted featured-first list
  const carouselPool = sortProjects(PROJECTS.filter((p) => p.featured));
  const pages = [];
  for (let i = 0; i < carouselPool.length; i += 3) pages.push(carouselPool.slice(i, i + 3));
  const page = pages[Math.min(slide, pages.length - 1)] || [];

  function search(e) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (loc !== "all") q.set("corridor", loc);
    if (type !== "all") q.set("type", type);
    if (bhk !== "all") q.set("bhk", bhk);
    navigate("/projects" + (q.toString() ? "?" + q.toString() : ""));
  }

  return (
    <div className="ah-home">
      <Seo title={PAGE_SEO.home.t} description={PAGE_SEO.home.d} path="" />

      {/* 1 Hero */}
      <section className="ah-hero">
        <img className="ah-hero-bg" src={IMG + "hero.webp"} alt="ACE Group premium residences with pool in Noida" fetchPriority="high" />
        <div className="ah-hero-fade" aria-hidden="true" />
        <div className="ah-corner tl" aria-hidden="true" />
        <div className="ah-corner br" aria-hidden="true" />
        <div className="ah-wrap ah-hero-in">
          <Eyebrow>ACE GROUP PROJECTS</Eyebrow>
          <h1>Premium Residences in <span>Noida &amp; Greater Noida</span></h1>
          <p className="ah-lede">Explore ACE Group's modern residential and commercial projects, designed for a superior lifestyle, comfort and long-term value.</p>
          <div className="ah-hero-chips">
            {[2, 3, 4].map((n) => (
              <Link key={n} to={"/projects?bhk=" + n} className="ah-chip"><Icon name="building" size={26} /><span><b>{n} BHK</b><small>Flats</small></span></Link>
            ))}
          </div>
          <div className="ah-hero-btns">
            <Link className="ah-btn red" to="/projects">Explore Projects <Icon name="arrow" size={18} /></Link>
            <button type="button" className="ah-btn outline" onClick={() => openLead("", "Site Visit", "Book Site Visit")}><Icon name="calendar" size={19} /> Schedule a Site Visit</button>
          </div>
        </div>
        <div className="ah-wrap"><form className="ah-search" onSubmit={search} aria-label="Search projects">
          <label><Icon name="pin" size={22} /><span className="ah-search-field"><small>Location</small>
            <select value={loc} onChange={(e) => setLoc(e.target.value)} aria-label="Select location">
              <option value="all">Select Location</option>
              <option value="noida-expressway">Noida</option>
              <option value="greater-noida-west">Greater Noida West</option>
              <option value="yamuna-expressway">Yamuna Expressway</option>
              <option value="gurugram">Gurugram</option>
            </select></span></label>
          <label><Icon name="building" size={22} /><span className="ah-search-field"><small>Property Type</small>
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Property type">
              <option value="all">Property Type</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
            </select></span></label>
          <label><Icon name="bed" size={22} /><span className="ah-search-field"><small>Configuration</small>
            <select value={bhk} onChange={(e) => setBhk(e.target.value)} aria-label="Configuration">
              <option value="all">Configuration</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4 BHK</option>
            </select></span></label>
          <button className="ah-btn red ah-search-btn" type="submit"><Icon name="search" size={19} /> Search Projects</button>
        </form></div>
        <div className="ah-dark-strip">
          <div className="ah-wrap ah-strip-in">
            {[["award", "Reputed Developer"], ["pin", "Prime Locations"], ["building", "Residential & Commercial Projects"], ["trees", "Modern Amenities"], ["chart", "High Investment Potential"]].map(([ic, t]) => (
              <span key={t}><Icon name={ic} size={30} /> {t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 2 About */}
      <section className="ah-sec ah-split">
        <div className="ah-split-photo left"><img src={IMG + "about.webp"} alt="ACE Group residential towers and greens" loading="lazy" /></div>
        <div className="ah-split-text">
          <Eyebrow>ABOUT ACE GROUP</Eyebrow>
          <h2>Building Landmarks for a <span>Better Tomorrow</span></h2>
          <p>ACE Group is a leading real estate developer known for delivering high-quality residential, commercial and mixed-use developments across Noida, Greater Noida and Yamuna Expressway. With a focus on modern design, timely delivery and customer trust, ACE creates spaces that offer a superior lifestyle and long-term value.</p>
          <div className="ah-icon-row">
            {[["building", "Multiple Projects"], ["pin", "Prime Locations"], ["award", "Quality Construction"], ["users", "Trusted Developers"]].map(([ic, t]) => (
              <span key={t}><Icon name={ic} size={34} /><b>{t}</b></span>
            ))}
          </div>
          <Link className="ah-btn red" to="/about">Know More About ACE Group <Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* 3 Featured carousel */}
      <section className="ah-sec ah-center-sec">
        <div className="ah-wrap">
          <Eyebrow center>OUR FEATURED PROJECTS</Eyebrow>
          <h2 className="ah-h2-center">Explore ACE Group's <span>Premier Projects</span></h2>
          <p className="ah-sub">Discover a curated selection of ACE Group's best residential and commercial developments across Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-carousel">
            <button type="button" className="ah-arrow" aria-label="Previous projects" onClick={() => setSlide((slide - 1 + pages.length) % pages.length)}>&lsaquo;</button>
            <div className="ah-grid3">
              {slide === 0
                ? featured.map((s, i) => <ProjectMiniCard key={s} slug={s} img={IMG + ["feat-arte.webp", "feat-hanei.webp", "feat-starlit.webp"][i]} badge={["Luxury Residences", "New Launch", "Well-Connected"][i]} badgeClass="cream" />)
                : page.map((p) => <ProjectMiniCard key={p.slug} slug={p.slug} />)}
            </div>
            <button type="button" className="ah-arrow red" aria-label="Next projects" onClick={() => setSlide((slide + 1) % pages.length)}>&rsaquo;</button>
          </div>
          <div className="ah-dots">
            {pages.map((_, i) => (
              <button key={i} type="button" aria-label={"Featured page " + (i + 1)} className={i === slide ? "on" : ""} onClick={() => setSlide(i)} />
            ))}
          </div>
          <Link className="ah-btn red" to="/projects">Explore All ACE Projects <Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* 4 Why choose */}
      <section className="ah-sec ah-split rev">
        <div className="ah-split-text">
          <Eyebrow>WHY CHOOSE ACE GROUP</Eyebrow>
          <h2>A Name You Can Trust in <span>Real Estate</span></h2>
          <p>With a strong legacy of quality, timely delivery and customer trust, ACE Group has emerged as a preferred choice for homebuyers and investors in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-why-grid">
            {[["building", "Proven Track Record", "Successful delivery of landmark projects"], ["diamond", "Premium Lifestyle", "Modern homes with world-class amenities"], ["pin", "Strategic Locations", "Prime connectivity across Noida & Greater Noida"], ["chart", "High Investment Value", "A strong choice for long-term growth"]].map(([ic, t, d]) => (
              <div key={t} className="ah-why-item"><span className="ah-why-icon"><Icon name={ic} size={30} /></span><div><b>{t}</b><p>{d}</p></div></div>
            ))}
          </div>
          <Link className="ah-btn red" to="/projects">Explore ACE Group Projects <Icon name="arrow" size={18} /></Link>
        </div>
        <div className="ah-split-photo right"><img src={IMG + "why.webp"} alt="ACE Group clubhouse pool and residences" loading="lazy" /></div>
      </section>

      {/* 5 Configuration */}
      <section className="ah-sec ah-center-sec">
        <div className="ah-wrap">
          <Eyebrow center>FIND YOUR HOME</Eyebrow>
          <h2 className="ah-h2-center">By <span>Configuration</span></h2>
          <p className="ah-sub">Choose from thoughtfully designed 2 BHK, 3 BHK and 4 BHK apartments across ACE Group's premium projects in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-grid3">
            {[[2, "cfg-2.webp", "home", "Smart & Functional Homes for Modern Living"], [3, "cfg-3.webp", "diamond", "Spacious Homes with Enhanced Comfort"], [4, "cfg-4.webp", "crown", "Premium Residences for a Luxury Lifestyle"]].map(([n, img, ic, d]) => (
              <article className="ah-card" key={n}>
                <Link className="ah-card-media" to={"/projects?bhk=" + n} aria-label={"Explore " + n + " BHK flats"}>
                  <img src={IMG + img} alt={n + " BHK living room"} loading="lazy" />
                  <span className="ah-badge dark">{n} BHK Flats</span>
                </Link>
                <div className="ah-card-body ah-cfg-body">
                  <span className="ah-cfg-item"><Icon name={ic} size={28} /><span>{d}</span></span>
                  <button type="button" className="ah-cfg-item link" onClick={() => openLead("", n + " BHK sizes & price", "Send Me Details")}>
                    <Icon name="expand" size={26} /><span>Size<br /><b>On Request</b></span>
                  </button>
                </div>
              </article>
            ))}
          </div>
          <Link className="ah-btn red" to="/projects">Explore Homes by Configuration <Icon name="arrow" size={18} /></Link>
        </div>
        <div className="ah-dark-strip gold">
          <div className="ah-wrap ah-strip-in four">
            {[["building", "Prime Locations"], ["sofa", "Modern Layouts"], ["leaf", "Lifestyle Amenities"], ["shield", "Safe & Planned Communities"]].map(([ic, t]) => (
              <span key={t}><Icon name={ic} size={30} /> {t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Locations */}
      <section className="ah-sec">
        <div className="ah-wrap">
          <div className="ah-loc-head">
            <div>
              <Eyebrow>PROJECTS BY LOCATION</Eyebrow>
              <h2>Explore ACE Group Projects Across <span>Prime Locations</span></h2>
              <p>Discover thoughtfully planned residential and commercial projects by ACE Group in Noida, Greater Noida and Yamuna Expressway — locations known for excellent connectivity, modern infrastructure and high investment potential.</p>
            </div>
            <img className="ah-loc-wide" src={IMG + "loc-wide.webp"} alt="Yamuna Expressway corridor" loading="lazy" />
          </div>
          <div className="ah-grid3">
            {[["Noida", "loc-noida.webp", "Premium residences in well-developed sectors", "/projects-in-noida"],
              ["Greater Noida", "loc-gn.webp", "Spacious homes with excellent appreciation", "/projects-in-greater-noida-west"],
              ["Yamuna Expressway", "loc-yamuna.webp", "High-growth corridor with residential, commercial and plotted developments", "/projects-in-yamuna-expressway"]].map(([t, img, d, to]) => (
              <article className="ah-card" key={t}>
                <Link className="ah-card-media" to={to} aria-label={"ACE projects in " + t}><img src={IMG + img} alt={t} loading="lazy" /></Link>
                <div className="ah-card-body ah-loc-body">
                  <h3><Icon name="pin" size={22} /> {t}</h3>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="ah-center-btn"><Link className="ah-btn red" to="/projects">Explore Projects by Location <Icon name="arrow" size={18} /></Link></div>
        </div>
      </section>

      {/* 7 Why invest */}
      <section className="ah-sec ah-split rev">
        <div className="ah-split-text">
          <Eyebrow>WHY INVEST HERE</Eyebrow>
          <h2>Why Choose a Home in <span>Noida &amp; Greater Noida?</span></h2>
          <p>A rapidly growing real estate hub with strong infrastructure, seamless connectivity and a lifestyle that perfectly balances work, leisure and long-term value.</p>
          <div className="ah-invest-grid">
            {[["road", "Excellent Connectivity"], ["chart", "High Appreciation Potential"], ["building", "Growing Infrastructure"], ["school", "Top Schools & Universities"], ["hospital", "Quality Healthcare Facilities"], ["trees", "Modern Lifestyle & Green Spaces"]].map(([ic, t]) => (
              <span key={t}><span className="ah-why-icon"><Icon name={ic} size={30} /></span><b>{t}</b></span>
            ))}
          </div>
        </div>
        <div className="ah-split-photo right"><img src={IMG + "invest.webp"} alt="ACE Group pool residences at dusk" loading="lazy" /></div>
      </section>

      {/* 8 Commercial */}
      <section className="ah-sec ah-split rev">
        <div className="ah-split-text">
          <Eyebrow>COMMERCIAL PROPERTIES</Eyebrow>
          <h2>Explore Commercial Projects by <span>ACE Group</span></h2>
          <p>Discover well-planned commercial spaces including retail shops, office spaces and high-street developments at strategic locations in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-icon-row three">
            {[["shop", "Retail Shops"], ["building", "Office Spaces"], ["bag", "High-Street Commercial"]].map(([ic, t]) => (
              <span key={t}><span className="ah-why-icon"><Icon name={ic} size={30} /></span><b>{t}</b></span>
            ))}
          </div>
          <Link className="ah-btn red" to="/projects?type=Commercial">Explore Commercial Projects <Icon name="arrow" size={18} /></Link>
        </div>
        <div className="ah-split-photo right"><img src={IMG + "commercial.webp"} alt="ACE Group high-street commercial" loading="lazy" /></div>
      </section>
      <div className="ah-light-strip">
        <div className="ah-wrap ah-strip-in five">
          {[["chart", "Prime Locations"], ["layers", "Modern Infrastructure"], ["users", "High Footfall"], ["diamond", "Strong Rental Potential"], ["leaf", "Long-Term Value"]].map(([ic, t]) => (
            <span key={t}><Icon name={ic} size={28} /> {t}</span>
          ))}
        </div>
      </div>

      {/* 9 Signature */}
      <section className="ah-sec ah-center-sec">
        <div className="ah-wrap">
          <Eyebrow center>FEATURED PROJECTS</Eyebrow>
          <h2 className="ah-h2-center">Our Signature <span>Projects</span></h2>
          <p className="ah-sub">Explore a curated selection of premium residential and commercial projects by ACE Group in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-grid3">
            {signature.map((s, i) => <ProjectMiniCard key={s} slug={s} img={IMG + ["sig-hanei.webp", "sig-arte.webp", "sig-yxp.webp"][i]} badge={projectBySlug(s).type} badgeClass="red" />)}
          </div>
          <Link className="ah-btn red" to="/projects">View All ACE Projects <Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* 10 Buying guide */}
      <section className="ah-sec ah-split">
        <div className="ah-split-photo left"><img src={IMG + "guide.webp"} alt="Balcony view of ACE Group residences" loading="lazy" /></div>
        <div className="ah-split-text">
          <Eyebrow center>PROPERTY BUYING GUIDE</Eyebrow>
          <h2 className="ah-h2-center">A Simple Guide to Buying Your <span>Dream Home</span></h2>
          <p className="ah-sub">Useful insights, expert tips and key considerations to help you make a confident and informed property investment in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-guide-grid">
            {[["home", "Define Your Requirements", "Choose the right location, size and configuration for your lifestyle."],
              ["layers", "Plan Your Budget", "Understand total costs including price, taxes and other charges."],
              ["search", "Compare Projects", "Evaluate locations, prices, amenities and future growth potential."],
              ["handshake", "Make a Smart Decision", "Book confidently and invest in a home with long-term value."]].map(([ic, t, d]) => (
              <div key={t} className="ah-guide-item"><span className="ah-why-icon pink"><Icon name={ic} size={30} /></span><b>{t}</b><p>{d}</p></div>
            ))}
          </div>
          <div className="ah-center-btn"><Link className="ah-btn red" to="/blogs">Read the Complete Buying Guide <Icon name="arrow" size={18} /></Link></div>
        </div>
      </section>

      {/* 11 Blogs (real 3) */}
      <section className="ah-sec ah-center-sec">
        <div className="ah-wrap">
          <Eyebrow center>LATEST BLOGS &amp; UPDATES</Eyebrow>
          <h2 className="ah-h2-center">Real Estate Insights &amp; <span>Market Updates</span></h2>
          <p className="ah-sub">Stay informed with the latest project updates, location guides, investment tips and real estate trends in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-grid3">
            {BLOGS.slice(0, 3).map((b, i) => (
              <article className="ah-card" key={b.slug}>
                <Link className="ah-card-media" to={"/blogs/" + b.slug} aria-label={b.title}>
                  <img src={b.img} alt={b.imgAlt} loading="lazy" />
                  <span className="ah-badge red">{b.cat}</span>
                </Link>
                <div className="ah-card-body">
                  <h3 className="ah-blog-title"><Link to={"/blogs/" + b.slug}>{b.title}</Link></h3>
                  <p className="ah-blog-desc">{b.desc}</p>
                  <div className="ah-blog-foot">
                    <span><Icon name="calendar" size={16} /> {b.date}</span>
                    <Link to={"/blogs/" + b.slug}>Read More <Icon name="arrow" size={15} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Link className="ah-btn red" to="/blogs">View All Blogs <Icon name="arrow" size={18} /></Link>
        </div>
      </section>

      {/* 12 Get in touch */}
      <section className="ah-sec ah-split">
        <div className="ah-split-photo left"><img src={IMG + "enquire.webp"} alt="ACE Group residences and landscaped path" loading="lazy" /></div>
        <div className="ah-split-text">
          <Eyebrow center>GET IN TOUCH</Eyebrow>
          <h2 className="ah-h2-center">Let's Find Your <span>Ideal Property</span> Together</h2>
          <p className="ah-sub">Share your requirements and our team will help you with the best options in Noida, Greater Noida and Yamuna Expressway.</p>
          <div className="ah-touch-grid">
            <div className="ah-touch-points">
              {[["headset", "Expert Guidance", "Get personalized property suggestions."], ["clock", "Quick Response", "Our team gets back to you promptly."], ["shield", "Hassle-Free Support", "From shortlisting to final selection."]].map(([ic, t, d]) => (
                <div key={t} className="ah-why-item"><span className="ah-why-icon pink"><Icon name={ic} size={28} /></span><div><b>{t}</b><p>{d}</p></div></div>
              ))}
            </div>
            <EnquiryForm heading="Enquire Now" intent="Homepage enquiry" showEmail buttonLabel="Submit Enquiry" className="ah-form" />
          </div>
        </div>
      </section>
    </div>
  );
}
