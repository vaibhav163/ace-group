import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";
import { BLOGS, blogBySlug } from "../data/blogs.js";
import { track } from "../lib/tracking.js";

export function BlogIndex() {
  useEffect(() => {
    track("page_view", { view: "blogs" });
  }, []);
  return (
    <div className="wrap">
      <Seo
        title="Ace Group Blog — Project Guides & Buyer Advice | Authorized Channel Partner"
        description="Guides to Ace Group projects in Noida and the Yamuna Expressway — prices on request, floor plans, RERA details and location advantages, from the authorized channel partner desk."
        path="blogs"
      />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Blogs</span>
      </nav>
      <section className="block" style={{ paddingTop: 18 }} aria-labelledby="blogs-h">
        <div className="sec-head">
          <div>
            <h1 id="blogs-h">Blogs</h1>
            <p>Project guides and buyer advice for Ace Group developments in Noida, the Yamuna Expressway and Greater Noida West.</p>
          </div>
        </div>
        <div className="blog-grid">
          {BLOGS.map((b) => (
            <article className="card blog-card" key={b.slug}>
              <Link className="card-media" to={"/blogs/" + b.slug} aria-label={b.title}>
                <img src={b.img} alt={b.imgAlt} loading="lazy" decoding="async" />
              </Link>
              <div className="card-body">
                <p className="blog-meta">{b.cat} · {b.date} · {b.read}</p>
                <h3>
                  <Link to={"/blogs/" + b.slug}>{b.title}</Link>
                </h3>
                <p className="card-desc">{b.desc}</p>
                <div className="card-foot">
                  <Link className="btn small" to={"/blogs/" + b.slug}>Read guide</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Block({ b }) {
  if (b.t === "h2") return <h2>{b.x}</h2>;
  if (b.t === "h3") return <h3>{b.x}</h3>;
  if (b.t === "ul")
    return (
      <ul>
        {b.items.map((it, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: it }} />
        ))}
      </ul>
    );
  if (b.t === "table")
    return (
      <div className="blog-table-wrap">
        <table className="blog-table">
          <tbody>
            {b.rows.map((r, i) =>
              i === 0 ? (
                <tr key={i}>
                  {r.map((c, j) => (
                    <th key={j}>{c}</th>
                  ))}
                </tr>
              ) : (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    );
  if (b.t === "img")
    return (
      <figure className="blog-fig">
        <img src={b.src} alt={b.alt} loading="lazy" decoding="async" />
        {b.caption ? <figcaption>{b.caption}</figcaption> : null}
      </figure>
    );
  return <p dangerouslySetInnerHTML={{ __html: b.x }} />;
}

export function BlogPost() {
  const { slug } = useParams();
  const b = blogBySlug(slug);
  useEffect(() => {
    if (b) track("page_view", { view: "blog", slug: b.slug });
  }, [b]);
  if (!b) {
    return (
      <div className="wrap">
        <Seo title="Blog Not Found | Ace Group — Authorized Channel Partner" description="This blog post could not be found. Browse Ace Group project guides instead." path="blogs" />
        <section className="block">
          <h1>Blog not found</h1>
          <p style={{ marginTop: 12 }}>
            <Link to="/blogs">← Back to all blogs</Link>
          </p>
        </section>
      </div>
    );
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: b.title,
        description: b.desc,
        image: SITE.url + b.img,
        datePublished: b.date,
        dateModified: b.date,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name },
        mainEntityOfPage: SITE.url + "/blogs/" + b.slug,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url + "/" },
          { "@type": "ListItem", position: 2, name: "Blogs", item: SITE.url + "/blogs" },
          { "@type": "ListItem", position: 3, name: b.title, item: SITE.url + "/blogs/" + b.slug },
        ],
      },
    ],
  };
  return (
    <div className="wrap">
      <Seo title={b.metaTitle} description={b.desc} path={"blogs/" + b.slug} image={b.img} jsonLd={jsonLd} />
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">›</span>
        <Link to="/blogs">Blogs</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{b.crumb || b.title}</span>
      </nav>
      <article className="blog-body">
        <p className="blog-meta">{b.cat} · {b.date} · {b.read}</p>
        <h1>{b.title}</h1>
        {b.blocks.map((blk, i) => (
          <Block b={blk} key={i} />
        ))}
        <div className="blog-cta">
          <h2>{b.ctaHeading || "Interested in this project?"}</h2>
          <p>
            Get the latest price list, floor plans, availability and site-visit assistance from the
            authorized channel partner desk. Prices are confirmed on enquiry.
          </p>
          <div className="hero-actions" style={{ marginTop: 16 }}>
            <Link className="btn" to={"/projects/" + b.projectSlug}>
              {b.ctaButton || "View project & enquire"}
            </Link>
            <a className="btn ghost" href={"tel:+" + SITE.phoneIntl}>
              ☎ Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
        <p style={{ marginTop: 26 }}>
          <Link to="/blogs">← Back to all blogs</Link>
        </p>
      </article>
    </div>
  );
}
