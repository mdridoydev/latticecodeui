import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Brain, Code, Palette, Search, PenTool, BarChart3, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Agent Development",
    description: "Custom AI agents that automate workflows, handle customer service, and streamline business processes.",
    features: ["Conversational AI", "Process Automation", "24/7 Support"],
    color: "bg-purple-500",
    slug: "ai-agent-development"
  },
  {
    icon: Code,
    title: "Responsive Website Development",
    description: "Fast, modern websites built with cutting-edge technology for optimal performance and user experience.",
    features: ["Mobile-First Design", "Lightning Fast", "SEO Optimized"],
    color: "bg-blue-500",
    slug: "responsive-website-development"
  },
  {
    icon: Palette,
    title: "WordPress Website",
    description: "User-friendly WordPress solutions with custom themes and powerful content management capabilities.",
    features: ["Custom Themes", "Easy Management", "Plugin Integration"],
    color: "bg-green-500",
    slug: "wordpress-website"
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Technical, on-page, and local SEO strategies that improve rankings and drive organic traffic.",
    features: ["Technical SEO", "Local SEO", "Content Optimization"],
    color: "bg-orange-500",
    slug: "seo-services"
  },
  {
    icon: PenTool,
    title: "Content Writing",
    description: "Engaging, conversion-focused content that resonates with your audience and drives results.",
    features: ["Blog Posts", "Web Copy", "SEO Content"],
    color: "bg-pink-500",
    slug: "content-writing"
  },
  {
    icon: BarChart3,
    title: "Graphics & Logo Design",
    description: "Professional branding and visual identity that makes your business stand out from the competition.",
    features: ["Logo Design", "Brand Identity", "Marketing Materials"],
    color: "bg-indigo-500",
    slug: "graphics-logo-design"
  }
];

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            Our <span className="text-gradient">Expert Services</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-3xl mx-auto">
            From AI-powered solutions to stunning websites, we provide comprehensive digital services 
            that drive growth and deliver measurable results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="font-sora font-semibold text-xl text-gray-900 mb-4">
                {service.title}
              </h3>
              
              <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-700 font-inter">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Link to={createPageUrl(`Service-${service.slug}`)}>
                <Button variant="outline" className="w-full rounded-2xl group-hover:bg-gray-50 transition-all duration-300">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}