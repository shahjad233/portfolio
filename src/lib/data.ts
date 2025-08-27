import { Github, Linkedin, Mail, Code, Database, Cloud, GitBranch, Braces, Component, Server } from 'lucide-react';

export const profile = {
  name: 'Shahad Rain',
  role: 'A developer passionate about building things for the web.',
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
    description: 'A full-stack MERN e-commerce web app with payments, shopping cart, and an admin dashboard for order management.',
    image: 'https://picsum.photos/seed/ecommerce/600/400',
    imageHint: 'ecommerce online shopping',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
    githubUrl: 'https://github.com/shahjad233/MERN-Ecommerce',
    liveUrl: '#',
  },
  {
    name: 'Blogging Platform',
    description: 'A modern blogging platform built with MERN stack, featuring rich text editor, authentication, and SEO support.',
    image: 'https://img.freepik.com/free-vector/blogging-platforms-concept-illustration_114360-7540.jpg',
    imageHint: 'blogging illustration',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubUrl: '#',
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
