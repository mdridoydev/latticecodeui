import React from "react";
import { Search, Lightbulb, Wrench, Rocket } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description: "We analyze your business, goals, and target audience to create a strategic foundation."
  },
  {
    icon: Lightbulb,
    title: "Strategy",
    description: "Develop a comprehensive plan with clear objectives, timelines, and success metrics."
  },
  {
    icon: Wrench,
    title: "Build",
    description: "Execute the strategy with precision, creating high-quality solutions tailored to your needs."
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description: "Deploy your solution and provide ongoing optimization and support for continued success."
  }
];

export default function ProcessSteps() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            Our Proven <span className="text-gradient">Process</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            A systematic approach that ensures every project delivers exceptional results
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.title} className="relative animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-green-400 to-blue-400 opacity-30"></div>
              )}
              
              <div className="text-center">
                <div className="relative inline-block">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center text-sm font-bold text-green-600 font-sora shadow-md">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="font-sora font-semibold text-xl text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 font-inter leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}