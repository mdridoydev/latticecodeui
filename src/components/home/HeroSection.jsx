import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, TrendingUp, Users, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 text-green-700 font-inter font-medium text-sm mb-6">
              <Star className="w-4 h-4 mr-2" />
              #1 Results-Focused Agency
            </div>
            
            <h1 className="font-sora font-bold text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
              AI Agent + Web & Brand — 
              <span className="text-gradient block mt-2">
                Results-Focused Agency
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
              Transform your digital presence with cutting-edge AI agents, responsive websites, 
              and data-driven SEO strategies that deliver measurable results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link to={createPageUrl("Contact")}>
                <Button className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <button onClick={() => {
                const element = document.querySelector('#services');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}>
                <Button variant="outline" className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  View Services
                </Button>
              </button>
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 text-gray-500">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <span className="font-inter font-medium">300% ROI Average</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span className="font-inter font-medium">100+ Happy Clients</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-purple-500" />
                <span className="font-inter font-medium">5-Star Rated</span>
              </div>
            </div>
          </div>
          
          {/* Visual */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative">
              {/* Main image placeholder - modern workspace */}
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Modern workspace with laptops, notebooks, and creative tools representing digital agency services"
                loading="lazy"
                className="w-full rounded-3xl shadow-2xl hover-lift"
              />
              {/* Attribution: Photo by Marvin Meyer on Unsplash */}
            </div>
            
            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 hover-lift z-20">
              <div className="text-3xl font-bold text-green-600 font-sora">250%</div>
              <div className="text-gray-600 font-inter">Traffic Increase</div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-6 hover-lift z-20">
              <div className="text-3xl font-bold text-blue-600 font-sora">48h</div>
              <div className="text-gray-600 font-inter">Delivery Time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}