import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, TrendingUp, MapPin, BarChart3, CheckCircle, ArrowRight } from "lucide-react";

export default function SEOServicesPage() {
  const scrollToContact = () => {
    window.location.href = createPageUrl("Home") + "#contact";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={createPageUrl("Home")} className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-inter font-medium text-sm mb-6">
                <Search className="w-4 h-4 mr-2" />
                SEO Services
              </div>
              
              <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
                Dominate Search Rankings with <span className="text-gradient">Expert SEO</span>
              </h1>
              
              <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
                Drive organic traffic, improve search rankings, and grow your business with comprehensive SEO strategies that deliver measurable results.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button onClick={scrollToContact} className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Get SEO Audit
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" onClick={scrollToContact} className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  See Results
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2426&q=80"
                alt="SEO analytics and search engine optimization results dashboard"
                loading="lazy"
                className="w-full rounded-3xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SEO Services Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
              Complete <span className="text-gradient">SEO Solutions</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Technical SEO</h3>
              <p className="text-gray-600 font-inter">Site speed, mobile optimization, and technical fixes</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">On-Page SEO</h3>
              <p className="text-gray-600 font-inter">Content optimization and keyword targeting</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Local SEO</h3>
              <p className="text-gray-600 font-inter">Google My Business and local search optimization</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">SEO Analytics</h3>
              <p className="text-gray-600 font-inter">Performance tracking and detailed reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-sora font-bold text-4xl text-gray-900 mb-8">
                Proven <span className="text-gradient">SEO Results</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">300% Traffic Increase</h3>
                    <p className="text-gray-600 font-inter">Average organic traffic growth within 6 months</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Top 3 Rankings</h3>
                    <p className="text-gray-600 font-inter">85% of targeted keywords reach first page rankings</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Higher Conversion Rates</h3>
                    <p className="text-gray-600 font-inter">Quality organic traffic that converts better</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Long-term Growth</h3>
                    <p className="text-gray-600 font-inter">Sustainable SEO strategies that build lasting results</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="SEO results and analytics showing improved search rankings and traffic"
                loading="lazy"
                className="w-full rounded-3xl shadow-xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-orange-900 to-red-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Ready to Rank Higher?
          </h2>
          <p className="text-xl text-orange-100 font-inter mb-8">
            Get a free SEO audit and discover how we can improve your search rankings.
          </p>
          <Button onClick={scrollToContact} className="bg-white text-orange-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Get Free SEO Audit
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}