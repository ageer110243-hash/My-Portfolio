import { FaHtml5, FaCss3Alt, FaBootstrap, FaJsSquare, FaReact, FaLaptopCode } from 'react-icons/fa';

export const profile = {
  name: "Alamgeer",
  fullName: "Alamgeer Umrani",
  email: "ageer110243@gmail.com",
  phone: "+92 306 3230434",
  location: "Pakistan",
  github: "https://github.com/ageer110243-hash",
  githubLabel: "github.com/ageer110243-hash",
  linkedin: "https://www.linkedin.com/in/alam-geer-15aa443a1/",
  linkedinLabel: "Alam Geer",
  facebook: "https://facebook.com",
  // Apni CV ki PDF `public/resume.pdf` mein rakh dein — saare "Download Resume" buttons isi ko use karte hain
  resume: "/resume.pdf",
};

export const techSkills = [
  { name: "HTML5", level: 95, icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", level: 90, icon: FaCss3Alt, color: "#1572B6" },
  { name: "Bootstrap", level: 88, icon: FaBootstrap, color: "#7952B3" },
  { name: "JavaScript", level: 82, icon: FaJsSquare, color: "#F7DF1E" },
  { name: "React.js", level: 80, icon: FaReact, color: "#61DAFB" },
  { name: "Responsive Design", level: 92, icon: FaLaptopCode, color: "var(--primary-color)" },
];

export const learningSkills = ["Node.js", "Express.js", "MongoDB", "Git & GitHub", "REST APIs"];

export const projects = [
  {
    id: 1,
    title: "Microsoft Clone",
    description: "A pixel-close, fully responsive clone of the Microsoft homepage built with pure HTML & CSS.",
    tags: ["HTML", "CSS"],
    image: "/project-1.png",
    liveLink: "https://clone-microsoft-khaki.vercel.app/"
  },
  {
    id: 2,
    title: "Bonanza Satrangi Clone",
    description: "Fashion e-commerce landing page clone with elegant layout grids and premium banner positioning.",
    tags: ["HTML", "CSS"],
    image: "/project-5.png",
    liveLink: "https://pakecommerce.vercel.app/"
  },
  {
    id: 3,
    title: "Ecommerce Website",
    description: "Responsive storefront featuring product cards, dynamic categories, and interactive JavaScript features.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/project-2.png",
    liveLink: "https://ecommerce-fronted-design.vercel.app/"
  },
  {
    id: 4,
    title: "Todo List",
    description: "Task management app with add, delete, and complete features — smooth UX with localStorage.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/project-3.png",
    liveLink: "https://to-do-list-js-kappa-sooty.vercel.app/"
  },
  {
    id: 5,
    title: "Form Validation",
    description: "Responsive form with real-time JavaScript validation, error states, and clean UI mechanics.",
    tags: ["HTML", "CSS", "JavaScript"],
    image: "/project-4.png",
    liveLink: "https://js-form-validation-project.vercel.app/"
  },
  {
    id: 6,
    title: "React Counter App",
    description: "Interactive counter with increment, decrement and reset — my first hands-on React component.",
    tags: ["React", "CSS"],
    image: "/project-6.png",
    liveLink: "https://counter-react-wine.vercel.app/"
  },
];
