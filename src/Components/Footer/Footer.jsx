import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, } from "react-icons/fa";

const Footer = () => {
  const handleonScroll = (sectionId) =>{
    const section = document.getElementById(sectionId);
    if(section){
      section.scrollIntoView({behavior:"smooth"})
    }
  }
  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">Abhishek Jha</h2>
        {/* Ṇavigation Link */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            //{name:"Experience", id:"experience" },
            { name: "Project", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleonScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            {icon: <FaFacebook/>, link: "https://www.facebook.com/abhishekjha.aj.7" },
            {icon: <FaTwitter/>, link: "" },
            {icon: <FaLinkedin/>, link: "www.linkedin.com/in/abhishek-jha-3568a02ab" },
            {icon: <FaInstagram/>, link: "https://www.instagram.com/abhi_0245/?hl=en" },
          ].map((item, index) => (
            <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferreer"
            className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>

          ))}
        </div>
        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          2025 Abhishek Jha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
