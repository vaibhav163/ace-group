import { Link, useLocation } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { SITE } from "../config.js";

const PAGES = {
  "/privacy": ["Privacy Policy", "We collect only the details you share in enquiry forms (name, mobile number, email and message) so our channel-partner desk can respond with project information, price lists and site-visit assistance. We do not sell your details. You can ask us to delete your enquiry details anytime by calling " + SITE.phoneDisplay + " or emailing " + SITE.email + "."],
  "/terms": ["Terms & Conditions", "This website is operated by an authorized channel partner of Ace Group. Project names, images, configurations and RERA details are shown for information only and may change without notice. Prices are shared on request and confirmed on enquiry. Please verify all details, approvals and RERA registration on the official UP RERA portal and the developer's official website before booking."],
  "/disclaimer": ["Disclaimer", "This website is owned and operated by an authorized channel partner of Ace Group and is not the official website of Ace Group or its subsidiaries. Images are representative renders and may differ from the actual project. Nothing on this site is an offer or contract. Verify RERA registration at up-rera.in before booking."],
};
export default function Legal() {
  const { pathname } = useLocation();
  const [title, body] = PAGES[pathname] || PAGES["/disclaimer"];
  return (
    <div className="wrap ah-legal-page">
      <Seo title={title + " | ACE Group Sales"} description={body.slice(0, 150)} path={pathname.slice(1)} />
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">{title}</span></nav>
      <section className="block" style={{ paddingTop: 18 }}>
        <h1 className="ah-page-h1">{title}</h1>
        <p className="ah-body" style={{ marginTop: 16, maxWidth: "75ch" }}>{body}</p>
        <p style={{ marginTop: 18 }}><Link className="ah-btn red" to="/contact">Contact Us</Link></p>
      </section>
    </div>
  );
}
