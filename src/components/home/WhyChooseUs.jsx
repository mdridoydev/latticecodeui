import React from "react";
import { Target, TrendingUp, Shield, Clock } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "Results-Driven Approach",
    description: "Every project is designed with clear KPIs and measurable outcomes. We don't just build, we deliver results that impact your bottom line."
  },
  {
    icon: TrendingUp,
    title: "Conversion-Focused Design",
    description: "Our designs aren't just beautiful—they're engineered to convert visitors into customers with strategic UX and persuasive copywriting."
  },
  {
    icon: Shield,
    title: "Expert SEO Knowledge",
    description: "Built-in SEO optimization ensures your website ranks higher, drives organic traffic, and outperforms competitors from day one."
  },
  {
    icon: Clock,
    title: "Long-Term Partnership",
    description: "We provide ongoing support, maintenance, and optimization to ensure your digital presence continues to grow and evolve."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl mb-6">
            Why Choose <span className="text-gradient">LatticeCode?</span>
          </h2>
          <p className="text-xl text-gray-300 font-inter max-w-3xl mx-auto">
            We're not just another agency. We're your strategic partner in digital transformation, 
            committed to delivering exceptional results that exceed expectations.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="flex items-start space-x-6 p-8 rounded-3xl bg-gray-800 hover:bg-gray-700 transition-all duration-300 hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 gradient-primary rounded-2xl flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
              </div>
              <div>
                <h3 className="font-sora font-semibold text-xl mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 font-inter leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-800">
          <div className="text-center animate-fade-in animation-delay-800">
            <div className="text-4xl font-bold text-green-400 font-sora mb-2">100+</div>
            <div className="text-gray-300 font-inter">Happy Clients</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-900">
            <div className="text-4xl font-bold text-blue-400 font-sora mb-2">300%</div>
            <div className="text-gray-300 font-inter">Average ROI</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-1000">
            <div className="text-4xl font-bold text-purple-400 font-sora mb-2">48h</div>
            <div className="text-gray-300 font-inter">Avg Response</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-1100">
            <div className="text-4xl font-bold text-orange-400 font-sora mb-2">5⭐</div>
            <div className="text-gray-300 font-inter">Client Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}