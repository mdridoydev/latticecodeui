import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Calendar } from "lucide-react";

export default function ContactCTA() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="section-padding bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-64 h-64 bg-green-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h2 className="font-sora font-bold text-4xl md:text-5xl mb-6">
            Ready to Transform Your 
            <span className="text-gradient block mt-2">Digital Presence?</span>
          </h2>
          
          <p className="text-xl text-gray-300 font-inter mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 100+ successful businesses who have chosen LatticeCode for their digital transformation. 
            Let's create something amazing together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={scrollToContact}
              className="gradient-primary text-white px-8 py-4 rounded-2xl font-inter font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 group"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              onClick={scrollToContact}
              variant="outline" 
              className="border-2 border-white bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-2xl font-inter font-semibold transition-all duration-300"
            >
              <Calendar className="mr-2 w-5 h-5" />
              Free Consultation
            </Button>
          </div>

          {/* Contact Info Quick Access */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-green-400 font-sora font-semibold">Call Us</div>
              <div className="text-gray-300 font-inter">+8801786490687</div>
            </div>
            <div className="space-y-2">
              <div className="text-green-400 font-sora font-semibold">Email Us</div>
              <div className="text-gray-300 font-inter">contact@latticecode.pro</div>
            </div>
            <div className="space-y-2">
              <div className="text-green-400 font-sora font-semibold">Response Time</div>
              <div className="text-gray-300 font-inter">Within 2 hours</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}