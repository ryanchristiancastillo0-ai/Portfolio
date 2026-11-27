// Each project feeds both the card in the "Selected work" strip and the
// details popup that opens when the card is clicked.
//
//   summary  — 1–2 sentence description shown in the popup
//   features — short list of key features (optional, popup only)
//   link     — live demo URL; leave "" to hide the "Live demo" button
//   source   — public GitHub URL; leave "" to hide the "Source code" button
//   img      — screenshots; 1 renders static, 2+ becomes a gallery
//   alt      — describes what the screenshots show (used as image alt text)
export const PROJECTS = [

  {
    tag: "Personal Task Management",
    title: "Taskora",
    link: "",
    source: "https://github.com/ryanchristiancastillo0-ai/Taskora",
    span: "large",
    tech: ["React", "Node.js", "Express", "Prisma", "MYSQL"],
    summary:
      "A personal productivity app that brings tasks, projects, goals, habits, and notes together, with an AI assistant that suggests tasks based on how you work.",
    features: [
      "Projects, tasks, subtasks, and tags with priorities and statuses",
      "Goal and habit tracking alongside personal notes",
      "AI assistant with personalized task suggestions",
      "Friends, real-time chat, and web push notifications",
    ],
    alt: "Screenshot of the Taskora task management dashboard",
    img: ["/img/taskora/taskora1.png", "/img/taskora/taskora2.png"],
  },
    {
    tag: "AI-Powered Fitness & Health",
    title: "VITALIS: An AI-Powered Fitness Optimization System for Personalized Performance and Preventive Health Management",
    link: "https://vitalisapp-fitness.vercel.app/",
    source: "https://github.com/vitalisapp/vitalisapp",
    span: "large",
    tech: ["React", "Node.js", "Express", "MYSQL"],
    summary:
    "An AI-powered fitness and wellness platform that helps users achieve their health goals through personalized workout plans, nutrition tracking, real-time activity monitoring, and intelligent health recommendations.",
  features: [
    "AI-powered personalized fitness plans and health recommendations",
    "GPS-based running and jogging tracking with interactive activity maps",
    "Meal logging, calorie monitoring, and nutritional tracking",
    "Fitness progress analytics, goal tracking, and performance insights",
    "Community engagement, real-time messaging, and notifications",
    "Responsive Progressive Web App (PWA) with light and dark themes",
  ],
  alt: "Screenshot of the VITALIS AI-powered fitness and health management dashboard",
    img: ["/img/vitalis/vitalis1.png","/img/vitalis/vitalis2.png","/img/vitalis/vitalis3.png","/img/vitalis/vitalis4.png","/img/vitalis/vitalis5.png"],
  },
  {
  tag: "Inventory Management System",
  title: "Stocklivo",
  link: "",
  source: "",
  span: "large",
  tech: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap"],
  summary:
    "An inventory management system designed to simplify stock monitoring, product organization, and inventory operations, helping businesses maintain accurate stock records and reduce manual work.",
  features: [
    "Product and category management with real-time stock monitoring",
    "Stock-in and stock-out transactions with inventory history",
    "Low-stock alerts and inventory level monitoring",
    "Inventory analytics and reporting for better business decisions",
  ],
  alt: "Screenshot of the Stocklivo inventory management dashboard",
  img: ["/img/stocklivo/stocklivo1.png", "/img/stocklivo/stocklivo2.png"],
},
];
