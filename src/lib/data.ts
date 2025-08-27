import { Github, Linkedin, Mail, Code, Database, Cloud, GitBranch, Braces, Component, Server } from 'lucide-react';

export const profile = {
  name: 'Shahad Rain',
  role: 'MERN Stack | Java | Python Developer',
  resumeUrl: '/ShahadRain_Resume.pdf',
  social: {
    email: 'mailto:shahjadra233@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shahjad-rain-developer',
    github: 'https://github.com/shahjad233',
  },
} as const;

export const about = {
  bio: "I'm a passionate and aspiring software developer with a keen interest in building beautiful and functional web applications. My expertise lies in the MERN stack, but I'm also proficient in Java and Python. I love tackling challenges, exploring new technologies, and I have a growing fascination with backend systems and cloud infrastructure. I'm eager to apply my skills to real-world projects and contribute to a dynamic team.",
} as const;

export const skills = [
  { name: 'React', icon: Component },
  { name: 'Node.js', icon: Server },
  { name: 'Express.js', icon: Braces },
  { name: 'MongoDB', icon: Database },
  { name: 'Java', icon: Code },
  { name: 'Python', icon: Code },
  { name: 'SQL', icon: Database },
  { name: 'AWS', icon: Cloud },
  { name: 'Git', icon: GitBranch },
] as const;

export const projects = [
  {
    name: 'E-commerce Platform',
    description: 'A full-stack MERN e-commerce web app with payments, cart, and admin dashboard.',
    image: 'https://img.freepik.com/free-vector/abstract-background-with-squares_23-2148995948.jpg',
    imageHint: 'e-commerce devices',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
    githubUrl: 'https://github.com/shahjad233/MERN-Ecommerce',
    liveUrl: 'https://s-cart-sand.vercel.app/',
  },
  {
    name: 'Blogging Platform',
    description: 'A CMS-style blogging platform where users can write, edit, and publish their articles. Includes features like comments and categories.',
    image: 'https://img.freepik.com/free-psd/3d-illustration-human-avatar-profile_23-2150671157.jpg',
    imageHint: 'blogging platform',
    techStack: ['Python', 'Django', 'PostgreSQL', 'HTML/CSS'],
    githubUrl: 'https://github.com/shahjad233/Django-Blog',
    liveUrl: '#',
  },
] as const;

export const taglineGenInput = {
  name: profile.name,
  role: profile.role,
  skills: skills.map(skill => skill.name),
  projects: projects.map(p => ({
    name: p.name,
    description: p.description,
    techStack: p.techStack
  }))
};
