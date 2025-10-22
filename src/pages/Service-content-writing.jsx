import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, PenTool, Target, BookOpen, Zap, CheckCircle, ArrowRight } from "lucide-react";

export default function ContentWritingService() {
  const scrollToContact = () => {
    window.location.href = createPageUrl("Home") + "#contact";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={createPageUrl("Home")} className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-100 text-pink-700 font-inter font-medium text-sm mb-6">
                <PenTool className="w-4 h-4 mr-2" />
                Content Writing Services
              </div>
              
              <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
                Engaging <span className="text-gradient">Content</span> That Converts Readers to Customers
              </h1>
              
              <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
                Professional content writing services that tell your brand story, engage your audience, and drive conversions through strategic, SEO-optimized content.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button onClick={scrollToContact} className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Get Content Plan
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" onClick={scrollToContact} className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  See Samples
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2073&q=80"
                alt="Content writing and copywriting services - engaging blog posts and marketing content"
                loading="lazy"
                className="w-full rounded-3xl shadow-2xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content Types Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
              Content That <span className="text-gradient">Drives Results</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Blog Posts</h3>
              <p className="text-gray-600 font-inter">SEO-optimized articles that drive organic traffic</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <PenTool className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Website Copy</h3>
              <p className="text-gray-600 font-inter">Compelling web copy that converts visitors</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Marketing Content</h3>
              <p className="text-gray-600 font-inter">Sales pages, emails, and promotional materials</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Social Media</h3>
              <p className="text-gray-600 font-inter">Engaging social media posts and campaigns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-sora font-bold text-4xl text-gray-900 mb-8">
                Why Content <span className="text-gradient">Matters?</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Builds Trust & Authority</h3>
                    <p className="text-gray-600 font-inter">Quality content establishes your expertise and credibility</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Improves SEO Rankings</h3>
                    <p className="text-gray-600 font-inter">SEO-optimized content helps you rank higher in search results</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Engages Your Audience</h3>
                    <p className="text-gray-600 font-inter">Compelling content keeps visitors on your site longer</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Drives Conversions</h3>
                    <p className="text-gray-600 font-inter">Strategic content guides readers toward taking action</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Content marketing strategy and engaging written content creation"
                loading="lazy"
                className="w-full rounded-3xl shadow-xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-pink-900 to-rose-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Ready for Content That Converts?
          </h2>
          <p className="text-xl text-pink-100 font-inter mb-8">
            Let's create compelling content that tells your story and drives business results.
          </p>
          <Button onClick={scrollToContact} className="bg-white text-pink-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Start Content Strategy
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}