import React from "react";

const ProjectCard = ({ title, description, tags, demoLink, codeLink, image, isDesign }) => {
  return (
    <div className={`bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 ${
      isDesign ? "border-2 border-purple-500" : ""
    }`}>
      <img 
        src={image} 
        alt={title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className={`px-3 py-1 rounded-full text-xs ${
                isDesign ? "bg-purple-900 text-purple-300" : "bg-blue-900 text-blue-300"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-4">
          <a 
            href={demoLink} 
            className={`flex-1 text-center py-2 px-4 rounded-lg transition-colors duration-300 ${
              isDesign ? "bg-purple-600 hover:bg-purple-700" : "bg-blue-600 hover:bg-blue-700"
            } text-white`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isDesign ? "View Work" : "Demo"}
          </a>
          {!isDesign && (
            <a 
              href={codeLink} 
              className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;