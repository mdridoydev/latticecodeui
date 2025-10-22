import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Palette, Settings, Zap, Shield, CheckCircle, ArrowRight } from "lucide-react";

export default function WordPressWebsiteService() {
  const scrollToContact = () => {
    window.location.href = createPageUrl("Home") + "#contact";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-green-50 via-white to-teal-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={createPageUrl("Home")} className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 font-inter font-medium text-sm mb-6">
                <Palette className="w-4 h-4 mr-2" />
                WordPress Development
              </div>
              
              <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
                Custom <span className="text-gradient">WordPress Websites</span> Made Easy
              </h1>
              
              <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
                Professional WordPress solutions with custom themes, powerful plugins, and user-friendly content management that you can easily update yourself.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button onClick={scrollToContact} className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Get WordPress Site
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" onClick={scrollToContact} className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  See Examples
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2339&q=80"
                alt="WordPress website development - content management and custom design"
                loading="lazy"
                className="w-full rounded-3xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
              WordPress <span className="text-gradient">Features & Benefits</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Easy Management</h3>
              <p className="text-gray-600 font-inter">User-friendly dashboard to update content effortlessly</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Custom Themes</h3>
              <p className="text-gray-600 font-inter">Unique designs tailored to your brand identity</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Plugin Integration</h3>
              <p className="text-gray-600 font-inter">Extend functionality with powerful WordPress plugins</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Security & Updates</h3>
              <p className="text-gray-600 font-inter">Regular security updates and maintenance included</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why WordPress Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-sora font-bold text-4xl text-gray-900 mb-8">
                Why Choose <span className="text-gradient">WordPress?</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Powers 40% of the Web</h3>
                    <p className="text-gray-600 font-inter">Most popular CMS trusted by millions of websites worldwide</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">SEO-Friendly</h3>
                    <p className="text-gray-600 font-inter">Built-in SEO features to help your site rank higher</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Scalable & Flexible</h3>
                    <p className="text-gray-600 font-inter">Grows with your business from blog to enterprise</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Cost-Effective</h3>
                    <p className="text-gray-600 font-inter">Lower development and maintenance costs</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="WordPress content management system interface and customization"
                loading="lazy"
                className="w-full rounded-3xl shadow-xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-green-900 to-teal-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Ready for Your WordPress Website?
          </h2>
          <p className="text-xl text-green-100 font-inter mb-8">
            Get a powerful, easy-to-manage WordPress website that grows with your business.
          </p>
          <Button onClick={scrollToContact} className="bg-white text-green-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Start Your WordPress Project
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}