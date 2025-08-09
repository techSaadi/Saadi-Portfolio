import React, { useState, useRef } from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub, FaWhatsapp, FaPaperPlane } from "react-icons/fa";
import { toast, Toaster } from "react-hot-toast";
import emailjs from "@emailjs/browser";

export const Footer = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Contact handler functions
  const handleEmailClick = () => {
    window.location.href = "mailto:techsavvy.saadi@gmail.com?subject=Let's Collaborate&body=Hi Saad,";
  };

  const handleLinkedInClick = () => {
    window.open("https://www.linkedin.com/in/saad-ali-41b270301", "_blank");
  };

  const handleGithubClick = () => {
    window.open("https://github.com/techSaadi", "_blank");
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/923217767019?text=Hi%20Saad,%20I%20found%20your%20portfolio%20and...", "_blank");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all fields");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send message:", error);
      toast.error(`Failed to send message: ${error.text || error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="Footer"
      className="flex flex-col justify-around bg-[#465697] text-white p-6 md:p-12 gap-8 md:gap-12"
    >
      <Toaster position="top-center" />
      
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        {/* Contact Info Section */}
        <div className="w-full md:w-1/3">
          <h1 className="text-2xl md:text-4xl font-bold mb-4">Get In Touch</h1>
          <h3 className="text-sm md:text-xl font-normal">
            Feel free to reach out for collaborations or opportunities!
          </h3>
          
          <ul className="mt-6 text-sm md:text-lg space-y-3">
            <li 
              className="flex gap-3 items-center hover:text-blue-200 transition-colors cursor-pointer"
              onClick={handleEmailClick}
            >
              <MdOutlineEmail size={20} />
              <span>techsavvy.saadi@gmail.com</span>
            </li>
            
            <li 
              className="flex gap-3 items-center hover:text-blue-200 transition-colors cursor-pointer"
              onClick={handleLinkedInClick}
            >
              <CiLinkedin size={20} />
              <span>Saad Ali (LinkedIn)</span>
            </li>
            
            <li 
              className="flex gap-3 items-center hover:text-blue-200 transition-colors cursor-pointer"
              onClick={handleGithubClick}
            >
              <FaGithub size={18} />
              <span>techSaadi (GitHub)</span>
            </li>
            
            <li 
              className="flex gap-3 items-center hover:text-blue-200 transition-colors cursor-pointer"
              onClick={handleWhatsAppClick}
            >
              <FaWhatsapp size={18} />
              <span>+92 321 7767019 (WhatsApp)</span>
            </li>
          </ul>
        </div>

        {/* Contact Form Section */}
        <form 
          ref={formRef}
          onSubmit={handleSubmit}
          className="w-full md:w-1/2 bg-white bg-opacity-10 p-6 rounded-lg"
        >
          <h2 className="text-xl md:text-2xl font-bold mb-6">Send Me a Message</h2>
          
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium mb-1">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-white bg-opacity-20 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
              placeholder="Enter your name"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Your Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-white bg-opacity-20 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
              placeholder="Enter your email"
            />
          </div>
          
          <div className="mb-4">
            <label htmlFor="message" className="block text-sm font-medium mb-1">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-white bg-opacity-20 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-white"
              placeholder="Type your message here..."
            ></textarea>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex items-center justify-center gap-2 w-full ${
              isSubmitting ? 'bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'
            } text-white py-2 px-4 rounded-md transition-colors duration-300`}
          >
            <FaPaperPlane />
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
      
      <div className="text-center text-sm text-white text-opacity-70 pt-4 border-t border-white border-opacity-20">
        <p>© {new Date().getFullYear()} Saad Ali. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;