// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import angularLogo from "./assets/tech_logo/angular.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import firebaseLogo from "./assets/tech_logo/firebase.png";
import clogo from "./assets/tech_logo/clogo.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
//import netlifyLogo from './assets/tech_logo/netlify.png';
//import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from "./assets/tech_logo/postgre.png";

// Education Section Logo's

// Project Section Logo's

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Angular", logo: angularLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "Firebase", logo: firebaseLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: clogo },
      { name: "C++", logo: cppLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

export const education = [
  {
    id: 0,
    // img: bsaLogo,
    school: "Budge Budge Institute of Technology, Kolkata",
    date: "Sept 2022 - July 2026",
    grade: "8.03 CGPA",
    desc: "Pursuing a Bachelor of Technology in Computer Science and Engineering with specialization in Artificial Intelligence under MAKAUT University. Built a strong foundation in Data Structures and Algorithms, Web Development, and Database Management Systems, while also working on projects that applied theoretical concepts to real-world software solutions.",
    degree:
      "Bachelor of Technology (B.Tech) in Computer Science Engineering (Artificial Intelligence)",
  },
  {
    id: 1,
    // img: vpsLogo,
    school: "Cathedral Mission High School, Kolkata",
    date: "Apr 2019 - March 2021",
    grade: "73.8%",
    desc: "Completed Higher Secondary Education under WBCHSE with a focus on Physics, Chemistry, and Mathematics (PCM). Strengthened analytical and problem-solving skills through rigorous coursework in science and mathematics.",
    degree: "WBCHSE (Class XII) – Science (PCM)",
  },
  {
    id: 2,
    // img: vpsLogo,
    school: "Tollygunge Adarsha Hindi High School, Kolkata",
    date: "Till March 2019",
    grade: "60%",
    desc: "Completed Secondary Education under WBBSE with a focus on Science and Computer Studies, laying the academic foundation for higher studies in technology and engineering.",
    degree: "WBBSE (Class X) – Science with Computer",
  },
];

export const projects = [
  {
    id: 0,
    title: "Full Stack Car-Rental Platform",
    description:
      "This project is a full-stack Car Rental Web Application developed as a final year project. It enables users to browse available cars, check real-time availability, and make bookings through an intuitive interface. The system also includes a dedicated admin panel for managing vehicle listings, bookings, and overall operations.The application integrates a secure payment system, allowing users to complete transactions seamlessly. It is built using modern web technologies, focusing on responsive design, efficient data handling, and a smooth user experience.",

    tags: ["HTML", "Tailwind-CSS", "JavaScript", "React JS", " REST API", "Node JS","Express JS"],
    github: "https://github.com/Abhiiijha/fullstack-car-rental-platform",
    webapp: "",
  },
  {
    id: 1,
    title: "Attendence Management System ",
    description:
      "This project is a database-driven Student Attendance Management System implemented using MySQL. It focuses on designing relational schemas and executing structured queries to manage and analyze student attendance data efficiently.",
    tags: ["SQL", "My-SQl"],
    github: "https://github.com/Abhiiijha/Attendance-Management-System",
    webapp: "",
  },
  {
    id: 2,
    title: "Oil Spill Detectionn Using SAR Images ",
    description:
      "A deep learning-based project for oil spill detection in SAR (Synthetic Aperture Radar) images using semantic segmentation. The system utilizes a U-Net architecture with a pretrained ResNet34 encoder to generate multi-class segmentation maps, enabling accurate identification of spill regions for environmental monitoring.The project repository is currently private as it is an ongoing final-year GROUP PROJECT undergoing further refinement to improve model accuracy.",

    tags: [
      "Python",
      "Deep Learning",
      "Computer Vision",
      "Image Segmentation",
      "U-Net",
      "ResNet34",
      "SAR Imaging",
      "PyTorch",
      "Machine Learning",
    ],
    github: "",
    webapp: "",
  },
];
