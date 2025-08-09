import React from "react";
import AboutImg from "../../assets/7358653-removebg-preview.png";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-8 md:p-12"
    >
      <div className="w-full">
        <h2 className="text-2xl md:text-4xl font-bold mb-6">About Me</h2>
        <div className="md:flex items-center gap-8">
          <img 
            className="md:h-80 mx-auto mb-8 md:mb-0" 
            src={AboutImg} 
            alt="Saad Ali" 
          />

          <ul className="space-y-4">
            <div className="flex gap-3">
              <IoArrowForward size={30} className="mt-1 text-blue-400" />
              <span className="w-full">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Python Developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Expert in Python programming with experience in web scraping, automation, 
                  and backend development. Skilled in Django, Flask, and FastAPI frameworks.
                </p>
              </span>
            </div>

            <div className="flex gap-3">
              <IoArrowForward size={30} className="mt-1 text-blue-400" />
              <span className="w-full">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Web Developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Full-stack developer specializing in React, Next.js, and modern 
                  JavaScript frameworks. Create responsive, high-performance web applications.
                </p>
              </span>
            </div>

            <div className="flex gap-3">
              <IoArrowForward size={30} className="mt-1 text-blue-400" />
              <span className="w-full">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  AI & Automation Specialist
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Developing intelligent solutions using LangChain, OpenAI, and machine learning. 
                  Build automation systems that enhance productivity and efficiency.
                </p>
              </span>
            </div>

            <div className="flex gap-3">
              <IoArrowForward size={30} className="mt-1 text-blue-400" />
              <span className="w-full">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Education
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Currently pursuing Computer Science at Federal Urdu University of Arts, 
                  Science & Technology, Islamabad. Passionate about continuous learning.
                </p>
              </span>
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;