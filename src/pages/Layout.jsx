
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "#hero" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" }
];

const services = [
  "AI Agent Development",
  "Responsive Websites", 
  "WordPress Development",
  "SEO & Digital Marketing",
  "Content Writing",
  "Graphics & Logo Design"
];

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== createPageUrl("Home")) {
      window.location.href = createPageUrl("Home") + sectionId;
      return;
    }
    
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const isServicePage = currentPageName?.includes('Service');

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
        
        :root {
          --primary: #1DB954;
          --primary-dark: #1aa14a;
          --dark: #0B0F14;
          --accent: #0285D2;
          --accent-dark: #0267a3;
          --gray-50: #f8fafc;
          --gray-100: #f1f5f9;
          --gray-200: #e2e8f0;
          --gray-300: #cbd5e1;
          --gray-400: #94a3b8;
          --gray-500: #64748b;
          --gray-600: #475569;
          --gray-700: #334155;
          --gray-800: #1e293b;
          --gray-900: #0f172a;
        }

        * {
          scroll-behavior: smooth;
        }

        .font-sora {
          font-family: 'Sora', 'Poppins', 'Inter', sans-serif;
        }

        .font-inter {
          font-family: 'Inter', sans-serif;
        }

        .gradient-primary {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
        }

        .gradient-accent {
          background: linear-gradient(135deg, var(--accent) 0%, var(--accent-dark) 100%);
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .hover-lift {
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .section-padding {
          padding: 6rem 1rem;
        }

        @media (max-width: 768px) {
          .section-padding {
            padding: 4rem 1rem;
          }
        }
      `}</style>

      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center space-x-3">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/e131c18bc_WhatsApp_Image_2025-08-17_at_174406_9db2bd54-removebg-preview1.png"
                alt="LatticeCode Logo"
                className="w-12 h-12 object-contain"
              />
              <span className="font-sora font-bold text-xl text-gray-900">
                LatticeCode
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {!isServicePage ? (
                <>
                  {navigation.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => scrollToSection(item.href)}
                      className="font-inter font-medium transition-colors duration-200 text-gray-700 hover:text-blue-600"
                    >
                      {item.name}
                    </button>
                  ))}
                </>
              ) : (
                <>
                  <Link to={createPageUrl("Home")} className="font-inter font-medium text-gray-700 hover:text-blue-600 transition-colors">
                    Home
                  </Link>
                  <button onClick={() => scrollToSection("#contact")} className="font-inter font-medium text-gray-700 hover:text-blue-600 transition-colors">
                    Contact
                  </button>
                </>
              )}
              <button onClick={() => scrollToSection("#contact")}>
                <Button className="gradient-primary text-white rounded-2xl px-6 py-3 font-inter font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Quote
                </Button>
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-900" />
              ) : (
                <Menu className="w-6 h-6 text-gray-900" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl rounded-b-2xl border-t border-gray-100">
              <div className="px-4 py-6 space-y-4">
                {!isServicePage ? (
                  <>
                    {navigation.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => scrollToSection(item.href)}
                        className="block w-full text-left py-2 font-inter font-medium transition-colors text-gray-700 hover:text-blue-600"
                      >
                        {item.name}
                      </button>
                    ))}
                  </>
                ) : (
                  <>
                    <Link to={createPageUrl("Home")} className="block py-2 font-inter font-medium text-gray-700 hover:text-blue-600 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                      Home
                    </Link>
                    <button onClick={() => scrollToSection("#contact")} className="block w-full text-left py-2 font-inter font-medium text-gray-700 hover:text-blue-600 transition-colors">
                      Contact
                    </button>
                  </>
                )}
                <button onClick={() => scrollToSection("#contact")}>
                  <Button className="w-full gradient-primary text-white rounded-2xl py-3 font-inter font-semibold mt-4">
                    Get Quote
                  </Button>
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/e131c18bc_WhatsApp_Image_2025-08-17_at_174406_9db2bd54-removebg-preview1.png"
                  alt="LatticeCode Logo"
                  className="w-10 h-10 object-contain"
                />
                <span className="font-sora font-bold text-xl">LatticeCode</span>
              </div>
              <p className="text-gray-300 font-inter">
                Results-focused digital agency specializing in AI agents, web development, and SEO solutions.
              </p>
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-sora font-semibold text-lg mb-4">Quick Links</h3>
              <div className="space-y-2">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="block text-left text-gray-300 hover:text-white transition-colors font-inter"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-sora font-semibold text-lg mb-4">Services</h3>
              <div className="space-y-2">
                {services.map((service) => (
                  <div key={service} className="text-gray-300 font-inter">
                    {service}
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-sora font-semibold text-lg mb-4">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-green-400" />
                  <span className="text-gray-300 font-inter">+8801786490687</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-green-400" />
                  <span className="text-gray-300 font-inter">contact@latticecode.pro</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-green-400 mt-1" />
                  <span className="text-gray-300 font-inter">
                    Muzuggni Residence Area<br />
                    Road 13, Khulna
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-inter">
              © {new Date().getFullYear()} LatticeCode. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
