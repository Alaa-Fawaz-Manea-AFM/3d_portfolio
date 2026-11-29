import {
  web,
  css,
  html,
  nest,
  mysql,
  react,
  redux,
  nextjs,
  mobile,
  Nodejs,
  prisma,
  creator,
  MongoDb,
  express,
  postgres,
  Mongoose,
  firebase,
  Foode,
  sequelize,
  javascript,
  TypeScript,
  tailwindcss,
  Home_Netflix,
  Center_Masr_img,
  Home_e_commerce,
  Home_social_Media,
  projectHoobank_img,
  git,
  webSocket,
  expo,
  redis,
  awsS3,
  zustand,
  railway,
  docker,
  vercel,
  cloudinary,
  github,
  framerMotion,
} from "@/public/assets";
import { StaticImageData } from "next/image";

export const navLinks = [
  {
    id: "#about",
    title: "About",
  },
  {
    id: "#work",
    title: "Work",
  },
  {
    id: "#contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Web & Mobile",
    icon: web,
    desc: "End-to-end web and mobile applications built with Next.js, React, Node.js, NestJS, and TypeScript.",
  },
  {
    title: "Backend & API Architecture",
    icon: web,
    desc: "Clean, reliable APIs, authentication, and server systems engineered with NestJS, Express, and Node.js.",
  },
  {
    title: "Database & Query Performance",
    icon: creator,
    desc: "Structured relational and NoSQL databases with PostgreSQL and Prisma ORM focused on speed and scale.",
  },
  {
    title: "Mobile & UI Engineering",
    icon: mobile,
    desc: "Responsive web interfaces and mobile experiences built with clean components and Tailwind CSS.",
  },
];

const skills = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "Prisma ORM",
  "PostgreSQL",
  "WebSockets",
  "TailwindCSS",
  "Redux Toolkit",
];

type TechCategory =
  | "frontend"
  | "mobile"
  | "backend"
  | "databases"
  | "realtime"
  | "tools";

interface TechnologyItem {
  name: string;
  icon: string | StaticImageData;
  category: TechCategory;
}

const technologies: TechnologyItem[] = [
  { name: "HTML5", icon: html, category: "frontend" },
  { name: "CSS3", icon: css, category: "frontend" },
  { name: "JavaScript", icon: javascript, category: "frontend" },
  { name: "TypeScript", icon: TypeScript, category: "frontend" },
  { name: "React", icon: react, category: "frontend" },
  { name: "Next.js", icon: nextjs, category: "frontend" },
  { name: "Redux Toolkit", icon: redux, category: "frontend" },
  { name: "Zustand", icon: zustand, category: "frontend" },
  { name: "Tailwind CSS", icon: tailwindcss, category: "frontend" },
  { name: "Framer Motion", icon: framerMotion, category: "frontend" },

  { name: "React Native", icon: react, category: "mobile" },
  { name: "Expo", icon: expo, category: "mobile" },

  { name: "Node.js", icon: Nodejs, category: "backend" },
  { name: "Express.js", icon: express, category: "backend" },
  { name: "NestJS", icon: nest, category: "backend" },

  { name: "PostgreSQL", icon: postgres, category: "databases" },
  { name: "MongoDB", icon: MongoDb, category: "databases" },
  { name: "MySQL", icon: mysql, category: "databases" },
  { name: "Firebase", icon: firebase, category: "databases" },
  { name: "Redis", icon: redis, category: "databases" },
  { name: "Prisma ORM", icon: prisma, category: "databases" },
  { name: "Sequelize", icon: sequelize, category: "databases" },
  { name: "Mongoose", icon: Mongoose, category: "databases" },

  { name: "WebSockets / Socket.io", icon: webSocket, category: "realtime" },

  { name: "Git", icon: git, category: "tools" },
  { name: "GitHub", icon: github, category: "tools" },
  { name: "Docker", icon: docker, category: "tools" },
  { name: "AWS S3", icon: awsS3, category: "tools" },
  { name: "Cloudinary", icon: cloudinary, category: "tools" },
  { name: "Vercel", icon: vercel, category: "tools" },
  { name: "Railway", icon: railway, category: "tools" },
];

const projects = [
  {
    name: "Center Masr",
    description: [
      "Graduation project: full-stack educational management platform connecting centers, teachers, and students.",
      "Role-based access control supporting multi-role workflows across centers, instructors, and learners.",
      "Bi-directional real-time messaging powered by WebSockets.",
      "Relational PostgreSQL schema with Prisma ORM and targeted database indexing.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "cyan-text-gradient" },
      { name: "NestJS", color: "purple-text-gradient" },
      { name: "WebSockets", color: "green-text-gradient" },
      { name: "PostgreSQL & Prisma", color: "pink-text-gradient" },
    ],
    image: Center_Masr_img,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/center_masr_Full_Stack_Graduation",
    source_web_link: "https://center-masr-full-stack-graduation-n.vercel.app/",
  },
  {
    name: "Social Media Platform",
    description: [
      "Full-stack social networking web application with dynamic feeds, user interactions, and live updates.",
      "JWT-based authentication and authorization flows with NestJS backend services.",
      "Relational data modeling for users, posts, and connections using Prisma ORM and PostgreSQL.",
      "Responsive UI built with Next.js and Tailwind CSS.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "cyan-text-gradient" },
      { name: "NestJS", color: "purple-text-gradient" },
      { name: "PostgreSQL & Prisma", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
    ],
    image: Home_social_Media,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/social-media-Full-Stack",
    source_web_link: "https://social-media-full-stack-fzzf.vercel.app/",
  },
  {
    name: "Foodie",
    description: [
      "Full-stack bilingual food ordering web application with Arabic and English localization and automatic RTL/LTR layout support via next-intl.",
      "Dynamic food menu browsing, category filtering, shopping cart management, and COD / Online checkout flows.",
      "Server-side order and discount calculations with an Admin Dashboard for product and category CRUD operations and Cloudinary media.",
      "Responsive interface built with Next.js, TypeScript, and Tailwind CSS.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "cyan-text-gradient" },
      { name: "next-intl", color: "purple-text-gradient" },
      { name: "Cloudinary", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
    ],
    image: Foode,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/Food-Full-Stack",
    source_web_link: "https://food-full-stack-wczv.vercel.app/en",
  },
  {
    name: "E-Commerce Platform",
    description: [
      "Full-stack e-commerce web application covering catalog browsing, filtering, cart, and order flows.",
      "Dynamic product filtering and structured REST APIs backed by NestJS.",
      "Relational schema and query handling via Prisma ORM and PostgreSQL.",
      "Responsive storefront built with Next.js and Tailwind CSS.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "cyan-text-gradient" },
      { name: "NestJS", color: "purple-text-gradient" },
      { name: "PostgreSQL & Prisma", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
    ],
    image: Home_e_commerce,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/e-commerce-Full-Stack",
    source_web_link: "https://e-commerce-full-stack-o9lx.vercel.app/",
  },
  {
    name: "Netflix Streaming Clone",
    description: [
      "Video streaming web interface with category browsing, media sections, and user watchlist views.",
      "Structured backend endpoints and PostgreSQL persistence via Prisma ORM.",
      "Responsive layout across desktop, tablet, and mobile viewports.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "NestJS", color: "purple-text-gradient" },
      { name: "PostgreSQL & Prisma", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "pink-text-gradient" },
    ],
    image: Home_Netflix,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/Net-Flix-Clone-Full-Stack",
    source_web_link: "https://net-flix-clone-full-stack-ink8.vercel.app/",
  },
  {
    name: "HooBank Landing Portal",
    description: [
      "Modern fintech landing page featuring structured sections, feature highlights, and responsive layouts.",
      "Modular UI components with consistent spacing, typography, and visual hierarchy.",
      "Built with Next.js, TypeScript, and Tailwind CSS.",
    ],
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "TypeScript", color: "green-text-gradient" },
      { name: "Tailwind CSS", color: "purple-text-gradient" },
    ],
    image: projectHoobank_img,
    source_github_link:
      "https://github.com/Alaa-Fawaz-Manea-AFM/projectHoobank",
    source_web_link: "https://project-hoobank-gamma.vercel.app/",
  },
];

export { services, technologies, projects, skills };
