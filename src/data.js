import {
  RiFacebookBoxFill,
  RiGithubFill,
  RiLinkedinFill,
} from "@remixicon/react";
import { link } from "motion/react-client";

export const navItems = [
  {
    id: 1,
    label: "Home",
    href: "#home",
  },
  {
    id: 2,
    label: "About me",
    href: "#about",
  },
  {
    id: 3,
    label: "Resume",
    href: "#resume",
  },
  {
    id: 4,
    label: "Projects",
    href: "#projects",
  },
  {
    id: 5,
    label: "Contact",
    href: "#contact",
  },
];

export const heroIcons = [
  {
    id: 1,
    icon: RiLinkedinFill,
  },
  {
    id: 2,
    icon: RiFacebookBoxFill,
  },
  {
    id: 3,
    icon: RiGithubFill,
  },
];

export const aboutItems = [
  {
    id: 1,
    label: "React & Next.js development",
  },
  {
    id: 2,
    label: "TypeScript & JavaScript (ES6+)",
  },
  {
    id: 3,
    label: "Responsive design & CSS frameworks",
  },
  {
    id: 4,
    label: "API integration & state management",
  },
  {
    id: 5,
    label: "Performance optimization",
  },
];

export const ResumeItems = [
  {
    id: 1,
    title: "Experience",
    list: [
      {
        role: "BS Computer Science",
        label: "Student",
        time: "2022-Present",
      },
      {
        label: "STEM",
        role: "Senior HighSchool",
        time: "2020-2022",
      },
      {
        label: "DepEd",
        role: "Junior HighSchool",
        time: "2017-2020",
      },
    ],
  },
  {
    id: 2,
    title: "Education",
    list: [
      {
        label: "Cavite State University - Bacoor",
        role: "BS Computer Science",
        time: "2022 - Present",
      },
    ],
  },
];

export const ProjectsItems = [
  {
    id: 1,
    title: "Child Story",
    src: "/pictures/portfolio-1.png",
    link: "https://jhn-gbrl.github.io/Children-Story-Typography/",
  },
  {
    id: 2,
    title: "Jumbotron",
    src: "/pictures/portfolio-2.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur temporibus asperiores, quia adipisci repellendus",
  },
  {
    id: 3,
    title: "Restaurant-Portal",
    src: "/pictures/portfolio-3.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur temporibus asperiores, quia adipisci repellendus",
  },
  {
    id: 4,
    title: "BootStrap",
    src: "/pictures/portfolio-4.png",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur temporibus asperiores, quia adipisci repellendus",
  },
];

export const contactItems = [
  {
    id: 1,
    label: "Email:",
    link: "perjesjohngabrielcandido@gmail.com",
  },
  {
    id: 2,
    label: "Phone:",
    link: "+63 928 637 6998",
  },
  {
    id: 3,
    label: "Location:",
    link: "Bacoor, Cavite",
  },
];