import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const Reviews = () => {
  const testimonials = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "CEO, TechCraft Studio",
      content: "Saad developed an exceptional AI automation system for our company. His Python skills and understanding of LangChain were impressive. He delivered ahead of schedule and was professional throughout.",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Marketing Director",
      content: "The social media automation bot Saad created saved us dozens of hours each week. His attention to detail and problem-solving skills are top-notch. Will definitely work with him again!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Startup Founder",
      content: "Hired Saad for a complex web scraping project. He not only delivered excellent results but also provided insightful suggestions to improve our workflow. Highly recommended for Python development.",
      rating: 4,
      avatar: "https://randomuser.me/api/portraits/men/75.jpg"
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      role: "Graphic Designer",
      content: "Collaborated with Saad on a design-to-code project. His implementation of my designs was pixel-perfect. Great communication and technical skills - a pleasure to work with!",
      rating: 5,
      avatar: "https://randomuser.me/api/portraits/women/63.jpg"
    }
  ];

  return (
    <div id="testimonials" className="py-10 md:py-24 px-6 md:px-12 bg-[#171d32]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Client Reviews</h1>
        <p className="text-lg md:text-xl text-gray-400 mb-12">
          What people say about working with me
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-gray-800 bg-opacity-50 rounded-xl p-8 hover:bg-opacity-70 transition-all duration-300"
            >
              <div className="flex items-start mb-6">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="text-xl font-semibold text-white">{testimonial.name}</h3>
                  <p className="text-blue-300 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="relative">
                <FaQuoteLeft className="text-blue-400 opacity-20 text-4xl absolute -top-2 -left-2" />
                <p className="text-gray-300 relative z-10 pl-6">{testimonial.content}</p>
              </div>
              
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i}
                    className={i < testimonial.rating ? "text-yellow-400" : "text-gray-600"}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;