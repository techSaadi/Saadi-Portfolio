import React from "react";
import avatarImg from "../../assets/7358602-removebg-preview.png";
import TextChange from "../TextChange";

const Home = () => {
  return (
    <div className="text-white flex w-full justify-between items-start p-10 md:p-20">
      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-xl md:text-6xl font-bold leading-normal tracking-tighter">
          Hi, I'm Saad Ali
        </h1>
        <div className="flex items-center">
          <h2 className="text-xl md:text-6xl font-bold leading-normal tracking-tighter">
            I am a 
          </h2>
          <TextChange />
        </div>
        <p className="text-sm md:text-2xl tracking-tight mt-4">
          Building innovative solutions with Python, React, and AI technologies.<br />
          Currently studying at Federal Urdu University of Arts, Science & Technology, Islamabad.
        </p>
        <button className="mt-5 md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]">
          Contact Me
        </button>
      </div>
      <div>
        <img 
          className="w-40 h-40 md:w-80 md:h-80 object-contain" 
          src={avatarImg} 
          alt="Saad Ali" 
        />
      </div>
    </div>
  );
};

export default Home;