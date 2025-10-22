import Layout from "./Layout.jsx";

import Home from "./Home";
import Contact from "./Contact";
import Work from "./Work";

// ✅ হাইফেন ছাড়া বৈধ কম্পোনেন্ট নাম
import ServiceAiAgentDevelopment from "./Service-ai-agent-development";
import ServiceResponsiveWebsiteDevelopment from "./Service-responsive-website-development";
import ServiceWordpressWebsite from "./Service-wordpress-website";
import ServiceSeoServices from "./Service-seo-services";
import ServiceContentWriting from "./Service-content-writing";
import ServiceGraphicsLogoDesign from "./Service-graphics-logo-design";

import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";

// currentPage দেখানোর জন্য পেজ ম্যাপ (keys = URL slug)
const PAGES = {
  home: Home,
  contact: Contact,
  work: Work,
  "service-ai-agent-development": ServiceAiAgentDevelopment,
  "service-responsive-website-development": ServiceResponsiveWebsiteDevelopment,
  "service-wordpress-website": ServiceWordpressWebsite,
  "service-seo-services": ServiceSeoServices,
  "service-content-writing": ServiceContentWriting,
  "service-graphics-logo-design": ServiceGraphicsLogoDesign,
};

function _getCurrentPage(url) {
  if (url.endsWith("/")) url = url.slice(0, -1);

  let urlLastPart = url.split("/").pop() || "home";
  if (urlLastPart.includes("?")) urlLastPart = urlLastPart.split("?")[0];

  const pageName = Object.keys(PAGES).find(
    (page) => page.toLowerCase() === urlLastPart.toLowerCase()
  );
  return pageName || "home";
}

// Router context-এর ভিতরে useLocation ব্যবহার
function PagesContent() {
  const location = useLocation();
  const currentPage = _getCurrentPage(location.pathname);

  return (
    <Layout currentPageName={currentPage}>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* Top-level pages */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/work" element={<Work />} />

        {/* Service pages */}
        <Route
          path="/service-ai-agent-development"
          element={<ServiceAiAgentDevelopment />}
        />
        <Route
          path="/service-responsive-website-development"
          element={<ServiceResponsiveWebsiteDevelopment />}
        />
        <Route
          path="/service-wordpress-website"
          element={<ServiceWordpressWebsite />}
        />
        <Route path="/service-seo-services" element={<ServiceSeoServices />} />
        <Route path="/service-content-writing" element={<ServiceContentWriting />} />
        <Route
          path="/service-graphics-logo-design"
          element={<ServiceGraphicsLogoDesign />}
        />
      </Routes>
    </Layout>
  );
}

export default function Pages() {
  return (
    <Router>
      <PagesContent />
    </Router>
  );
}
