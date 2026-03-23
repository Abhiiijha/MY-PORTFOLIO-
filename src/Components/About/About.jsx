import { Typewriter } from "react-simple-typewriter";
import Tilt from "react-parallax-tilt";
import portfolio_headshot from "../../assets/portfolio_headshot.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-16 px-[7vw] md:px-[7vw] lg:px-[15vw] font-sans mt-20 md:mt-28 lg:mt-36"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-16">
        {/* Left side - Text */}
        <div className="md:w-1/2 text-center md:text-left animate-fadeInUp">
          {/* Greetings */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Abhishek Jha
          </h2>

          {/* Short tagline */}
          <p className="text-lg text-gray-400 italic mb-6">
            Full Stack Developer | AI Enthusiast | Problem Solver
          </p>

          {/* Typewriter effect */}
          <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-8 leading-tight bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            <span className="text-white">I am a </span>
            <Typewriter
              words={[
                "Full Stack Developer",
                "AI Developer",
                "Problem Solver",
                "Coder",
              ]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h3>

          {/* About Paragraph */}
          <p className="text-base sm:text-lg text-gray-300 mb-8 leading-relaxed">
            I am a final-year Computer Science (AI) student with expertise in
            Full Stack Development (MERN). I combine scalable web development
            with AI-driven solutions to build impactful applications. Passionate
            about problem-solving and innovation, I strive to deliver modern,
            intelligent, and user-focused experiences.
          </p>

          {/* Resume Button */}
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full font-bold text-white 
                       bg-gradient-to-r from-purple-600 to-pink-500
                       shadow-lg shadow-purple-500/50 hover:scale-105 hover:shadow-xl 
                       transition duration-300"
          >
            Download CV
          </a>
        </div>

        {/* Right side - Profile Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end animate-fadeIn">
          <Tilt
            className="w-56 h-56 sm:w-64 sm:h-64 md:w-[22rem] md:h-[22rem] rounded-full overflow-hidden 
                       border-4 border-purple-600 shadow-lg animate-[pulse-glow_3s_infinite]"
            glareEnable={true}
            glareColor="white"
            glareMaxOpacity={0.2}
            scale={1.05}
          >
            <img
              src={portfolio_headshot}
              alt="Abhishek Jha"
              className="w-full h-full object-cover rounded-full"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
