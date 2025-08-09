import React from "react";
import ProjectCard from "./ProjectCard";
import blogAutomationImg from "../../assets/blog-automation.jpg";
import socialMediaBotImg from "../../assets/social-media-bot.jpg";
import aiChatbotImg from "../../assets/ai-chatbot.jpg";
import pythonAutomationImg from "../../assets/python-automation.jpg";
import webDevImg from "../../assets/web-development.jpg";
import graphicsDesignImg from "../../assets/image.png"; // New image import

const Projects = () => {
  const projects = [
    {
      title: "Automated Blog Posting System",
      description: "Built with Python and Make.com to automatically generate and post SEO-optimized blog content to multiple platforms.",
      tags: ["Python", "Make.com", "Automation"],
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Social Media Content Automator",
      description: "AI-powered system that creates and schedules social media posts across platforms using Python and APIs.",
      tags: ["Python", "AI", "Social Media API"],
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "LangChain AI Chatbot",
      description: "Custom chatbot solution integrating OpenAI and LangChain for natural language processing and conversation flow.",
      tags: ["LangChain", "OpenAI", "Python"],
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Python Automation Suite",
      description: "Collection of scripts for data processing, web scraping, and workflow automation using Python.",
      tags: ["Python", "Automation", "Web Scraping"],
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Portfolio Websites",
      description: "Multiple responsive websites built with React, Next.js and modern CSS frameworks for clients.",
      tags: ["React", "Next.js", "Tailwind CSS"],
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Graphics Design Projects",
      description: "Various digital design projects including logos, banners, and social media graphics.",
      tags: ["Photoshop", "Illustrator", "Figma"],
      demoLink: "#",
      codeLink: "#",
      isDesign: true // Added flag for design projects
    }
  ];

  return (
    <div id="projects" className="py-10 md:py-24 px-6 md:px-12 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">My Projects</h1>
        <p className="text-lg md:text-xl text-gray-400 mb-12">
          Here are some of my recent works across different domains
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              description={project.description}
              tags={project.tags}
              demoLink={project.demoLink}
              codeLink={project.codeLink}
              image={project.isDesign ? graphicsDesignImg : 
                     index === 0 ? blogAutomationImg : 
                     index === 1 ? socialMediaBotImg : 
                     index === 2 ? aiChatbotImg :
                     index === 3 ? pythonAutomationImg : webDevImg}
              isDesign={project.isDesign}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;