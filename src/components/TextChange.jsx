import React, { useState, useEffect } from "react";

const TextChange = () => {
  const texts = [
    "Python Expert",
    "Web Developer", 
    "AI Specialist",
    "Freelancer"
  ];
  
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseBetween = 1500;
    
    let timeout;

    if (isTyping) {
      if (charIndex < texts[currentIndex].length) {
        timeout = setTimeout(() => {
          setCurrentText(prev => prev + texts[currentIndex][charIndex]);
          setCharIndex(prev => prev + 1);
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, pauseBetween);
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(prev => prev.slice(0, -1));
        }, deletingSpeed);
      } else {
        setCurrentIndex((prev) => (prev + 1) % texts.length);
        setCharIndex(0);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, charIndex, isTyping, texts]);

  return (
    <span className="text-blue-400 text-xl md:text-6xl font-bold ml-2 transition-all duration-300">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default TextChange;