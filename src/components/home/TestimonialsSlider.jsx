import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Sarah Ahmed",
    company: "TechStart Bangladesh",
    role: "Founder & CEO",
    content: "LatticeCode transformed our online presence completely. Our website conversions increased by 280% within 3 months, and their AI chatbot handles 70% of customer inquiries automatically.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Mohammad Rahman",
    company: "Global Solutions Ltd",
    role: "Marketing Director", 
    content: "The SEO results have been phenomenal. We went from page 3 to top rankings for our main keywords. The team's expertise in local SEO helped us dominate our market in Bangladesh.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Fatima Khan", 
    company: "E-Fashion Hub",
    role: "Business Owner",
    content: "Our e-commerce platform built by LatticeCode has been a game-changer. Sales increased 450% in the first 6 months, and the custom features they developed are exactly what we needed.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Ahmed Hassan",
    company: "Digital Mart",
    role: "CEO",
    content: "Working with LatticeCode was the best decision for our business. Their AI agent development saved us thousands in customer support costs while improving response times dramatically.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Rashida Begum",
    company: "Creative Agency BD",
    role: "Creative Director",
    content: "The branding and logo design work exceeded our expectations. LatticeCode created a visual identity that perfectly represents our brand and resonates with our target audience.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    name: "Karim Uddin",
    company: "Tech Solutions Pro",
    role: "Founder",
    content: "The WordPress website they built is not only beautiful but also incredibly fast and user-friendly. Our bounce rate dropped by 60% and page views increased by 300%.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Responsive slides per view
  const [slidesPerView, setSlidesPerView] = useState(2);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesPerView(1);
      } else {
        setSlidesPerView(2);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = testimonials.length - slidesPerView;
        return prevIndex >= maxIndex ? 0 : prevIndex + 1;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slidesPerView]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const goToPrevious = () => {
    const maxIndex = testimonials.length - slidesPerView;
    setCurrentIndex(currentIndex === 0 ? maxIndex : currentIndex - 1);
    setIsAutoPlaying(false);
  };

  const goToNext = () => {
    const maxIndex = testimonials.length - slidesPerView;
    setCurrentIndex(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
  };

  const getVisibleTestimonials = () => {
    return testimonials.slice(currentIndex, currentIndex + slidesPerView);
  };

  const maxIndex = testimonials.length - slidesPerView;

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-sora font-bold text-4xl text-gray-900 mb-6">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 font-inter max-w-2xl mx-auto">
            Real feedback from businesses that have transformed their digital presence with us
          </p>
        </div>

        {/* Testimonial Slider */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div key={`${testimonial.name}-${currentIndex}-${index}`} className="bg-white rounded-3xl shadow-2xl p-8">
                <div className="flex flex-col items-center text-center space-y-6">
                  {/* Avatar */}
                  <img
                    src={testimonial.image}
                    alt={`${testimonial.name} - ${testimonial.role} at ${testimonial.company}`}
                    loading="lazy"
                    className="w-20 h-20 rounded-full object-cover shadow-lg"
                  />

                  {/* Stars */}
                  <div className="flex justify-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-lg text-gray-700 font-inter leading-relaxed">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Attribution */}
                  <div>
                    <div className="font-sora font-semibold text-lg text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 font-inter">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows - Show on Hover */}
          <Button
            variant="outline"
            size="icon"
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={goToPrevious}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={goToNext}
            disabled={currentIndex >= maxIndex}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-green-500 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}