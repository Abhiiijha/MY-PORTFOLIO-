import React from "react";
import { education } from "../../Constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white inline-block relative">
          EDUCATION
          <span className="block h-1 bg-purple-500 mt-2 w-full"></span>
        </h2>
        <p className="text-gray-400 mt-6 text-lg">
          My education has been a journey of continuous learning and growth.
          Below are the details of my academic background.
        </p>
      </div>

      {/* EDUCATION Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        {/* On mobile the line sits on the left; on sm+ it’s centered */}
        <div className="absolute left-0 sm:left-1/2 sm:-translate-x-1/2 w-px bg-white h-full z-0" />

        {education.map((edu, index) => (
          /* Timeline Item */
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            {/* Logo on Vertical Line */}
            {/* Match the line position: left on mobile, center on sm+ */}
            <div className="absolute top-0 sm:left-1/2 -translate-x-1/2 bg-white border-4 border-[#8245e6] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center z-10">
              {edu.img && (
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                />
              )}
            </div>

            {/* Content Card */}
            <div
              className={`w-full sm:max-w-md p-6 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md transform transition-transform duration-300 hover:scale-105 z-20
                ml-16 ${
                  index % 2 === 0 ? "sm:ml-44 sm:mr-0" : "sm:mr-44 sm:ml-0"
                }`}
            >
              {/* Text Section */}
              <div className="flex flex-col">
                <h3 className="text-xl sm:text-2xl font-semibold text-white">
                  {edu.degree}
                </h3>
                <h4 className="text-md sm:text-sm text-gray-300">
                  {edu.school}
                </h4>
                <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
              </div>

              {/* Grade & Description */}
              {edu.grade && (
                <p className="mt-4 text-purple-400 font-semibold">
                  Grade: {edu.grade}
                </p>
              )}
              <p className="mt-2 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
