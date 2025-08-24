import { Github, Linkedin, Mail, Code, Database, Cloud, GitBranch, Braces, Component, Server } from 'lucide-react';

export const profile = {
  name: 'Shahad Rain',
  role: 'MERN Stack | Java | Python Fresher',
  resumeUrl: '/ShahadRain_Resume.pdf',
  social: {
    email: 'mailto:shahad.rain@example.com',
    linkedin: 'https://www.linkedin.com/in/shahadrain-placeholder',
    github: 'https://github.com/shahadrain-placeholder',
  },
} as const;

export const about = {
  bio: "I'm a passionate and aspiring software developer, fresh out of my studies, with a keen interest in building beautiful and functional web applications. My expertise lies in the MERN stack, but I'm also proficient in Java and Python. I love tackling challenges, exploring new technologies, and I have a growing fascination with backend systems and cloud infrastructure. I'm eager to apply my skills to real-world projects and contribute to a dynamic team.",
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
    description: 'A full-featured e-commerce website with product listings, shopping cart, user authentication, and a payment gateway integration.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'e-commerce website',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'],
    githubUrl: 'https://github.com/shahadrain-placeholder/ecommerce',
    liveUrl: '#',
  },
  {
    name: 'Task Management App',
    description: 'A Kanban-style task management application that allows users to create, organize, and track their tasks through different stages.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'task management',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    githubUrl: 'https://github.com/shahadrain-placeholder/task-manager',
    liveUrl: '#',
  },
  {
    name: 'Blogging Platform',
    description: 'A CMS-style blogging platform where users can write, edit, and publish their articles. Includes features like comments and categories.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'blogging platform',
    techStack: ['Python', 'Django', 'PostgreSQL', 'HTML/CSS'],
    githubUrl: 'https://github.com/shahadrain-placeholder/blog-platform',
    liveUrl: '#',
  },
  {
    name: 'Weather App',
    description: 'A simple and clean weather application that provides real-time weather data for any location using a third-party API.',
    image: 'https://placehold.co/600x400.png',
    imageHint: 'weather app',
    techStack: ['Java', 'Spring Boot', 'Thymeleaf', 'REST API'],
    githubUrl: 'https://github.com/shahadrain-placeholder/weather-app',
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
