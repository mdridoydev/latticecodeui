import Layout from "./Layout.jsx";

import Home from "./Home";

import Contact from "./Contact";

import Work from "./Work";

import Service-ai-agent-development from "./Service-ai-agent-development";

import Service-responsive-website-development from "./Service-responsive-website-development";

import Service-wordpress-website from "./Service-wordpress-website";

import Service-seo-services from "./Service-seo-services";

import Service-content-writing from "./Service-content-writing";

import Service-graphics-logo-design from "./Service-graphics-logo-design";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Contact: Contact,
    
    Work: Work,
    
    Service-ai-agent-development: Service-ai-agent-development,
    
    Service-responsive-website-development: Service-responsive-website-development,
    
    Service-wordpress-website: Service-wordpress-website,
    
    Service-seo-services: Service-seo-services,
    
    Service-content-writing: Service-content-writing,
    
    Service-graphics-logo-design: Service-graphics-logo-design,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Contact" element={<Contact />} />
                
                <Route path="/Work" element={<Work />} />
                
                <Route path="/Service-ai-agent-development" element={<Service-ai-agent-development />} />
                
                <Route path="/Service-responsive-website-development" element={<Service-responsive-website-development />} />
                
                <Route path="/Service-wordpress-website" element={<Service-wordpress-website />} />
                
                <Route path="/Service-seo-services" element={<Service-seo-services />} />
                
                <Route path="/Service-content-writing" element={<Service-content-writing />} />
                
                <Route path="/Service-graphics-logo-design" element={<Service-graphics-logo-design />} />
                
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