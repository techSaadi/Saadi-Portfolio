import React from "react";
import { 
  FaPython, FaReact, FaNodeJs, FaAws, 
  FaFigma, FaHubspot 
} from "react-icons/fa";
import { 
  SiLangchain, SiOpenai, SiDjango, SiFlask, 
  SiFastapi, SiMongodb, SiPostgresql, SiZapier,
  SiTensorflow, SiPytorch, SiAdobe, 
  SiAdobeillustrator, SiAdobephotoshop
} from "react-icons/si";
import { DiIllustrator } from "react-icons/di";
import octaloopLogo from "../../assets/octaloop.png";
import uptechLogo from "../../assets/uptech.png";
import freelanceLogo from "../../assets/freelance.png";

const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24 bg-gray-900">
      <h1 className="text-2xl md:text-4xl text-white font-bold mb-12">Professional Experience</h1>
      
      <div className="flex flex-col md:flex-row gap-12">
        {/* Skills Section */}
        <div className="md:w-1/3">
          <h2 className="text-xl md:text-2xl text-white font-semibold mb-6">Technical Skills</h2>
          <div className="grid grid-cols-3 gap-4">
            {/* AI/ML Skills */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiOpenai color="#412991" size={40} />
              <span className="text-white mt-2 text-sm">OpenAI</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiLangchain color="#00AC47" size={40} />
              <span className="text-white mt-2 text-sm">LangChain</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiTensorflow color="#FF6F00" size={40} />
              <span className="text-white mt-2 text-sm">TensorFlow</span>
            </div>

            {/* Web Development */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaPython color="#3776AB" size={40} />
              <span className="text-white mt-2 text-sm">Python</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaReact color="#61DAFB" size={40} />
              <span className="text-white mt-2 text-sm">React</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaNodeJs color="#339933" size={40} />
              <span className="text-white mt-2 text-sm">Node.js</span>
            </div>

            {/* Backend & Databases */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiDjango color="#092E20" size={40} />
              <span className="text-white mt-2 text-sm">Django</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiFastapi color="#009688" size={40} />
              <span className="text-white mt-2 text-sm">FastAPI</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiMongodb color="#47A248" size={40} />
              <span className="text-white mt-2 text-sm">MongoDB</span>
            </div>

            {/* Automation Tools */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiZapier color="#FF4A00" size={40} />
              <span className="text-white mt-2 text-sm">Zapier</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaAws color="#FF9900" size={40} />
              <span className="text-white mt-2 text-sm">AWS</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiFlask color="#000000" size={40} />
              <span className="text-white mt-2 text-sm">Flask</span>
            </div>

            {/* Design & Marketing */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiAdobephotoshop color="#31A8FF" size={40} />
              <span className="text-white mt-2 text-sm">Photoshop</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiAdobeillustrator color="#FF9A00" size={40} />
              <span className="text-white mt-2 text-sm">Illustrator</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaFigma color="#F24E1E" size={40} />
              <span className="text-white mt-2 text-sm">Figma</span>
            </div>

            {/* Additional Tools */}
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <FaHubspot color="#FF7A59" size={40} />
              <span className="text-white mt-2 text-sm">HubSpot</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiPytorch color="#EE4C2C" size={40} />
              <span className="text-white mt-2 text-sm">PyTorch</span>
            </div>
            <div className="p-4 bg-gray-800 rounded-xl flex flex-col items-center hover:bg-gray-700 transition-all">
              <SiPostgresql color="#336791" size={40} />
              <span className="text-white mt-2 text-sm">PostgreSQL</span>
            </div>
          </div>
        </div>
        {/* Experience Section (unchanged) */}
        <div className="md:w-2/3 space-y-6">
          {/* Octaloop Technologies */}
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
            <div className="flex gap-6 items-start">
              <div className="bg-white p-2 rounded-full w-16 h-16 flex items-center justify-center">
                <img 
                  src={octaloopLogo} 
                  alt="Octaloop Technologies" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="text-white">
                <h2 className="text-xl font-semibold">AI Developer</h2>
                <h3 className="text-blue-300">Octaloop Technologies, Islamabad</h3>
                <p className="text-gray-400 text-sm mt-1">2024</p>
                <ul className="mt-3 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Developed AI-powered automation systems using Python, LangChain, and n8n
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Built custom chatbots with OpenAI and TensorFlow integration
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Created marketing automation workflows with HubSpot API
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Uptech Solutions */}
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
            <div className="flex gap-6 items-start">
              <div className="bg-white p-2 rounded-full w-16 h-16 flex items-center justify-center">
                <img 
                  src={uptechLogo} 
                  alt="Uptech Solutions" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="text-white">
                <h2 className="text-xl font-semibold">Full Stack Developer</h2>
                <h3 className="text-blue-300">Uptech Solutions</h3>
                <p className="text-gray-400 text-sm mt-1">2024 - 2025</p>
                <ul className="mt-3 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Developed responsive web applications with React and Figma designs
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Created RESTful APIs using FastAPI and Node.js
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Designed UI/UX components in Adobe Illustrator
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Freelance Work */}
          <div className="bg-gray-800 rounded-lg p-6 hover:bg-gray-700 transition-all">
            <div className="flex gap-6 items-start">
              <div className="bg-white p-2 rounded-full w-16 h-16 flex items-center justify-center">
                <img 
                  src={freelanceLogo} 
                  alt="Freelance Work" 
                  className="w-12 h-12 object-contain"
                />
              </div>
              <div className="text-white">
                <h2 className="text-xl font-semibold">Freelance Developer</h2>
                <h3 className="text-blue-300">Fiverr & Upwork</h3>
                <p className="text-gray-400 text-sm mt-1">2025 - Present</p>
                <ul className="mt-3 space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Developed automation scripts with Python and Zapier integrations
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Created AI solutions using PyTorch and custom ML models
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    Designed marketing materials and social media graphics
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;