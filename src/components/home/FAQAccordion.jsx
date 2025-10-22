import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does it take to complete a project?",
    answer: "Project timelines vary based on complexity. A basic website typically takes 1-2 weeks, while complex projects with AI agents or e-commerce functionality can take 4-6 weeks. We always provide detailed timelines during consultation."
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes! All our packages include ongoing support ranging from 1-6 months depending on your plan. We also offer extended maintenance plans to ensure your website stays updated, secure, and performing optimally."
  },
  {
    question: "What's the difference between WordPress and custom development?",
    answer: "WordPress is great for content-heavy sites and quick deployment. Custom development offers unlimited flexibility, better performance, and unique features tailored to your needs. We'll recommend the best approach based on your goals."
  },
  {
    question: "Is SEO included in your web development packages?",
    answer: "Basic SEO optimization is included in all packages, including meta tags, site structure, and performance optimization. Advanced SEO strategies like content marketing and link building are available as separate services."
  },
  {
    question: "Can you integrate AI agents with existing systems?",
    answer: "Absolutely! Our AI agents can integrate with CRMs, e-commerce platforms, booking systems, and other business tools. We ensure seamless integration that enhances your existing workflow."
  },
  {
    question: "What happens if I'm not satisfied with the results?",
    answer: "We offer unlimited revisions during the development phase and have a satisfaction guarantee. If you're not happy with the final product, we'll work with you until it meets your expectations or provide a full refund."
  }
];

export default function FAQAccordion() {
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  return (
    <section className="section-padding bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter">
            Everything you need to know about working with us
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                onClick={() => toggleItem(index)}
              >
                <span className="font-sora font-semibold text-lg text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                    openItems.has(index) ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItems.has(index) ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 font-inter leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}