import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "E-commerce Platform",
    client: "TechStore BD",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    tags: ["E-commerce", "SEO", "WordPress"],
    metrics: {
      conversion: "+180%",
      traffic: "+250%", 
      revenue: "+320%"
    },
    description: "Complete e-commerce solution with advanced product filtering, payment integration, and SEO optimization."
  },
  {
    title: "AI Customer Support Bot",
    client: "ServicePro",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80",
    tags: ["AI Agent", "Automation", "Integration"],
    metrics: {
      response: "24/7",
      satisfaction: "+95%",
      cost_saving: "-60%"
    },
    description: "Intelligent AI agent that handles customer inquiries, processes orders, and provides instant support."
  },
  {
    title: "Corporate Website",
    client: "GlobalTech Ltd",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80",
    tags: ["Web Development", "Branding", "SEO"],
    metrics: {
      loading: "2.1s",
      leads: "+400%",
      ranking: "Top 3"
    },
    description: "Professional corporate website with modern design, optimized performance, and lead generation features."
  }
];

export default function FeaturedWork() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            Featured <span className="text-gradient">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            Real results from real clients who transformed their business with our solutions
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-500 hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.description}`}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Project Info */}
                <h3 className="font-sora font-semibold text-xl text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-green-600 font-inter font-medium mb-3">
                  {project.client}
                </p>
                <p className="text-gray-600 font-inter mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(project.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-bold text-green-600 font-sora">
                        {value}
                      </div>
                      <div className="text-xs text-gray-500 capitalize font-inter">
                        {key.replace('_', ' ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}