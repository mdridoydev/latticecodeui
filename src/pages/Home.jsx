import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, CheckCircle, Star, TrendingUp, Users, Award, 
  Zap, Target, Shield, Clock, Brain, Code, Palette, Search,
  PenTool, BarChart3, ChevronRight
} from "lucide-react";

import HeroSection from "../components/home/HeroSection";
import ServicesGrid from "../components/home/ServicesGrid";
import ProcessSteps from "../components/home/ProcessSteps";
import FeaturedWork from "../components/home/FeaturedWork";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PricingTeaser from "../components/home/PricingTeaser";
import TestimonialsSlider from "../components/home/TestimonialsSlider";
import FAQAccordion from "../components/home/FAQAccordion";
import ContactCTA from "../components/home/ContactCTA";

export default function Home() {
  useEffect(() => {
    // Handle hash navigation on page load
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="font-inter">
      <div id="hero">
        <HeroSection />
      </div>
      <div id="services">
        <ServicesGrid />
      </div>
      <ProcessSteps />
      <div id="work">
        <FeaturedWork />
      </div>
      <WhyChooseUs />
      <div id="pricing">
        <PricingTeaser />
      </div>
      <TestimonialsSlider />
      <div id="faq">
        <FAQAccordion />
      </div>
      <div id="contact">
        <ContactCTA />
      </div>
    </div>
  );
}