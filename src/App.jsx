import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import LeadPopup from "./components/LeadPopup.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import { ToastProvider } from "./components/Toast.jsx";
import { startPhotoSafety } from "./lib/photoSafety.js";
import About from "./pages/About.jsx";
import { BlogIndex, BlogPost } from "./pages/Blogs.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Legal from "./pages/Legal.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import Projects from "./pages/Projects.jsx";

// The static site scrolled to top on every view change.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

// Legacy URLs: the static site was served at /projects.html, /about.html,
// /contact.html, /projects/<slug>.html (and an earlier build used hash
// routes like #/project/<slug>). Redirect all of them to the clean
// React routes, preserving any query string (e.g. ?corridor=...).
function LegacyRedirects() {
  const location = useLocation();
  const { pathname, search, hash } = location;

  if (hash && hash.startsWith("#/")) {
    const raw = hash.replace(/^#\/?/, "");
    const [pathPart, qs] = raw.split("?");
    const parts = pathPart.split("/").filter(Boolean);
    let to = "/";
    if (parts[0] === "projects") to = "/projects";
    else if (parts[0] === "project" && parts[1]) to = "/projects/" + parts[1];
    else if (parts[0] === "about") to = "/about";
    else if (parts[0] === "contact") to = "/contact";
    else if (parts[0]) to = "/" + parts.join("/");
    return <Navigate to={to + (qs ? "?" + qs : "")} replace />;
  }
  if (pathname.endsWith(".html")) {
    let clean = pathname.replace(/\.html$/, "");
    if (clean === "/index" || clean === "") clean = "/";
    return <Navigate to={clean + search} replace />;
  }
  return null;
}

export default function App() {
  useEffect(() => startPhotoSafety(), []);
  return (
    <BrowserRouter>
      <ToastProvider>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <LegacyRedirects />
        <ScrollToTop />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/blogs" element={<BlogIndex />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects-in-noida" element={<Projects presetCorridor="noida-expressway" heading="ACE Group Projects in Noida" />} />
            <Route path="/projects-in-greater-noida-west" element={<Projects presetCorridor="greater-noida-west" heading="ACE Group Projects in Greater Noida West" />} />
            <Route path="/projects-in-yamuna-expressway" element={<Projects presetCorridor="yamuna-expressway" heading="ACE Group Projects on Yamuna Expressway" />} />
            <Route path="/projects-in-gurugram" element={<Projects presetCorridor="gurugram" heading="ACE Group Projects in Gurugram" />} />
            <Route path="/2bhk-projects" element={<Projects presetBhk="2" heading="2 BHK Flats by Ace Group in Noida & Greater Noida" intro="7 Ace Group projects in our current list offer 2 BHK apartments — across Sector 150 and Sector 152 in Noida, and Greater Noida West. Price and size on request; call or WhatsApp +91 87997 56026 for the current price list." seo={{ path: "2bhk-projects", t: "2 BHK Flats in Noida & Greater Noida | Ace Group Projects", d: "Explore 7 Ace Group projects with 2 BHK apartments in Noida and Greater Noida — ACE Starlit, Parkway, Golfshire, Divino, City and more. Price on request. Call +91 87997 56026." }} />} />
            <Route path="/3bhk-projects" element={<Projects presetBhk="3" heading="3 BHK Flats by Ace Group in Noida, Greater Noida & Yamuna Expressway" intro="11 Ace Group projects in our current list offer 3 BHK homes — including new launches ACE Hanei and ACE Arte, plus Yamuna Expressway addresses ACE Verde and ACE Terra. Price and size on request; call or WhatsApp +91 87997 56026." seo={{ path: "3bhk-projects", t: "3 BHK Flats in Noida, Greater Noida & Yamuna Expressway | Ace Group", d: "Explore 11 Ace Group projects with 3 BHK apartments across Noida, Greater Noida West and Yamuna Expressway — ACE Hanei, Arte, Verde, Terra, Starlit and more. Price on request." }} />} />
            <Route path="/4bhk-projects" element={<Projects presetBhk="4" heading="4 BHK Flats by Ace Group in Noida, Greater Noida & Yamuna Expressway" intro="6 Ace Group projects in our current list offer 4 BHK homes — ACE Hanei in Greater Noida West, ACE Arte and ACE Parkway in Noida, and ACE Terra on the Yamuna Expressway among them. Price and size on request; call or WhatsApp +91 87997 56026." seo={{ path: "4bhk-projects", t: "4 BHK Flats in Noida, Greater Noida & Yamuna Expressway | Ace Group", d: "Explore 6 Ace Group projects with 4 BHK apartments across Noida, Greater Noida and Yamuna Expressway — ACE Hanei, Arte, Terra, Parkway, Divino and Platinum. Price on request." }} />} />
            <Route path="/5bhk-projects" element={<Projects presetBhk="5" alternativesBhk="4" heading="5 BHK Homes by Ace Group — Availability on Request" intro="No project in our current Ace Group list records a 5 BHK configuration — the largest listed homes are 4 BHK (and 3.5 BHK at ACE Verde), so this page lists none rather than invent one. See the 4 BHK alternatives below, or call / WhatsApp +91 87997 56026 and we will check the latest availability." seo={{ path: "5bhk-projects", t: "5 BHK Homes by Ace Group — Availability on Request | Noida", d: "No 5 BHK configuration is recorded in the current Ace Group project list; the largest listed homes are 4 BHK. See 4 BHK alternatives in Noida and Greater Noida, or call +91 87997 56026." }} />} />
            <Route path="/residential-projects" element={<Projects presetType="Residential" heading="Ace Group Residential Projects in Noida, Greater Noida & Yamuna Expressway" intro="All 15 residential projects in our current Ace Group list — apartments, penthouses, independent floors and residential plots across Noida, Greater Noida, Yamuna Expressway and Gurugram, new launches first. Price and size on request; call or WhatsApp +91 87997 56026." seo={{ path: "residential-projects", t: "Ace Group Residential Projects in Noida, Greater Noida & Yamuna Expressway", d: "Browse 15 Ace Group residential projects — 1 to 4 BHK apartments, penthouses, floors and plots across Noida, Greater Noida, Yamuna Expressway and Gurugram. Price on request." }} />} />
            <Route path="/commercial-projects" element={<Projects presetType="Commercial" heading="Ace Group Commercial Projects in Noida, Greater Noida & Yamuna Expressway" intro="All 8 commercial projects in our current Ace Group list — office spaces, high-street retail and business suites across Noida, Greater Noida West and Yamuna Expressway, new launches first. Price and size on request; call or WhatsApp +91 87997 56026." seo={{ path: "commercial-projects", t: "Ace Group Commercial Projects in Noida, Greater Noida & Yamuna Expressway", d: "Browse 8 Ace Group commercial projects — offices, retail and business suites in Noida, Greater Noida West and Yamuna Expressway, incl. ACE Hive, Edit, 153 and Medley Avenue. Price on request." }} />} />
            <Route path="/privacy" element={<Legal />} />
            <Route path="/terms" element={<Legal />} />
            <Route path="/disclaimer" element={<Legal />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <LeadPopup />
      </ToastProvider>
    </BrowserRouter>
  );
}
