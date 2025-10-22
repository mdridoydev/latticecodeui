import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Palette, Eye, Layers, Zap, CheckCircle, ArrowRight } from "lucide-react";

export default function GraphicsLogoDesignService() {
  const scrollToContact = () => {
    window.location.href = createPageUrl("Home") + "#contact";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={createPageUrl("Home")} className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 font-inter font-medium text-sm mb-6">
                <Palette className="w-4 h-4 mr-2" />
                Graphics & Logo Design
              </div>
              
              <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
                Professional <span className="text-gradient">Branding & Graphics</span> That Make You Stand Out
              </h1>
              
              <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
                Create a memorable visual identity with professional logo design, branding packages, and marketing materials that reflect your brand's personality and values.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button onClick={scrollToContact} className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Start Design Project
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" onClick={scrollToContact} className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  View Portfolio
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2064&q=80"
                alt="Professional graphic design and logo creation process with design tools"
                loading="lazy"
                className="w-full rounded-3xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Services Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
              Complete <span className="text-gradient">Visual Identity</span> Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Logo Design</h3>
              <p className="text-gray-600 font-inter">Memorable logos that represent your brand perfectly</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Brand Identity</h3>
              <p className="text-gray-600 font-inter">Complete branding packages with guidelines</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Layers className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Marketing Materials</h3>
              <p className="text-gray-600 font-inter">Brochures, flyers, and promotional graphics</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Digital Graphics</h3>
              <p className="text-gray-600 font-inter">Social media graphics and web assets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-sora font-bold text-4xl text-gray-900 mb-8">
                Our Design <span className="text-gradient">Process</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Discovery & Research</h3>
                    <p className="text-gray-600 font-inter">Understanding your brand, values, and target audience</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Concept Development</h3>
                    <p className="text-gray-600 font-inter">Creating multiple design concepts and variations</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Refinement & Feedback</h3>
                    <p className="text-gray-600 font-inter">Collaborative refinement based on your feedback</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Final Delivery</h3>
                    <p className="text-gray-600 font-inter">High-resolution files and brand guidelines</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Creative design process showing sketches, color palettes, and brand development"
                loading="lazy"
                className="w-full rounded-3xl shadow-xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-indigo-900 to-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Ready to Build Your Brand?
          </h2>
          <p className="text-xl text-indigo-100 font-inter mb-8">
            Let's create a visual identity that makes your business memorable and professional.
          </p>
          <Button onClick={scrollToContact} className="bg-white text-indigo-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Start Design Project
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}