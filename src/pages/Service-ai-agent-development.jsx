import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Brain, Zap, Clock, Users, CheckCircle, ArrowRight } from "lucide-react";

export default function AIAgentDevelopmentService() {
  const scrollToContact = () => {
    window.location.href = createPageUrl("Home") + "#contact";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to={createPageUrl("Home")} className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-inter font-medium text-sm mb-6">
                <Brain className="w-4 h-4 mr-2" />
                AI Agent Development
              </div>
              
              <h1 className="font-sora font-bold text-4xl md:text-5xl text-gray-900 leading-tight mb-6">
                Custom <span className="text-gradient">AI Agents</span> That Transform Your Business
              </h1>
              
              <p className="text-xl text-gray-600 font-inter leading-relaxed mb-8">
                Automate workflows, enhance customer service, and streamline operations with intelligent AI agents tailored to your specific business needs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button onClick={scrollToContact} className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  Get Started Today
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" onClick={scrollToContact} className="px-8 py-4 rounded-2xl font-inter font-semibold border-2 hover:bg-gray-50 transition-all duration-300">
                  Free Consultation
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80"
                alt="AI Agent Development - Custom chatbots and automation solutions"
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
              What Our <span className="text-gradient">AI Agents</span> Can Do
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Customer Support</h3>
              <p className="text-gray-600 font-inter">24/7 automated customer service that handles inquiries instantly</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Process Automation</h3>
              <p className="text-gray-600 font-inter">Streamline repetitive tasks and workflows automatically</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Smart Analytics</h3>
              <p className="text-gray-600 font-inter">Intelligent data analysis and insights generation</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-sora font-semibold text-lg mb-2">Always Available</h3>
              <p className="text-gray-600 font-inter">Round-the-clock service without breaks or downtime</p>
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
                Why Choose Our <span className="text-gradient">AI Solutions?</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Cost Reduction</h3>
                    <p className="text-gray-600 font-inter">Reduce operational costs by up to 60% with automated processes</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Improved Efficiency</h3>
                    <p className="text-gray-600 font-inter">Handle 10x more customer inquiries simultaneously</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Custom Integration</h3>
                    <p className="text-gray-600 font-inter">Seamlessly integrate with your existing systems and workflows</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-sora font-semibold text-lg mb-2">Scalable Solution</h3>
                    <p className="text-gray-600 font-inter">Grows with your business needs without additional hiring</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="AI automation in modern workspace - streamlined business processes"
                loading="lazy"
                className="w-full rounded-3xl shadow-xl hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-purple-900 to-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Ready to Automate Your Business?
          </h2>
          <p className="text-xl text-purple-100 font-inter mb-8">
            Let's discuss how AI agents can transform your operations and boost your bottom line.
          </p>
          <Button onClick={scrollToContact} className="bg-white text-purple-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300">
            Get Your Free AI Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}