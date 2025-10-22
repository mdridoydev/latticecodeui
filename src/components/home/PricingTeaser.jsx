import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "15,000৳",
    description: "Perfect for small businesses starting their digital journey",
    features: [
      "Responsive Website",
      "Basic SEO Setup",
      "Contact Forms",
      "1 Month Support"
    ],
    popular: false
  },
  {
    name: "Growth", 
    price: "35,000৳",
    description: "Ideal for growing businesses that need comprehensive solutions",
    features: [
      "Advanced Website",
      "SEO Optimization", 
      "Content Writing",
      "AI Chatbot",
      "3 Months Support"
    ],
    popular: true
  },
  {
    name: "Prime",
    price: "65,000৳", 
    description: "Complete digital transformation for established businesses",
    features: [
      "Custom AI Agents",
      "E-commerce Platform",
      "Advanced SEO",
      "Branding Package",
      "6 Months Support"
    ],
    popular: false
  }
];

export default function PricingTeaser() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            Simple, <span className="text-gradient">Transparent Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            Choose the perfect plan for your business needs. All packages include our quality guarantee.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              className={`relative bg-white rounded-3xl border-2 transition-all duration-300 hover-lift animate-fade-in ${
                tier.popular 
                  ? 'border-green-500 shadow-2xl scale-105' 
                  : 'border-gray-200 hover:border-green-300 hover:shadow-xl'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="gradient-primary text-white px-6 py-2 rounded-full font-inter font-semibold text-sm">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="font-sora font-bold text-2xl text-gray-900 mb-2">
                    {tier.name}
                  </h3>
                  <div className="text-4xl font-bold text-gray-900 font-sora mb-2">
                    {tier.price}
                  </div>
                  <p className="text-gray-600 font-inter">
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center font-inter">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  onClick={scrollToContact}
                  className={`w-full py-4 rounded-2xl font-inter font-semibold transition-all duration-300 ${
                    tier.popular 
                      ? 'gradient-primary text-white shadow-lg hover:shadow-xl' 
                      : 'border-2 border-gray-200 bg-white text-gray-900 hover:border-green-500 hover:bg-green-50'
                  }`}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}