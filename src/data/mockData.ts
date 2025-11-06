import { ResumeData } from '../types/resume';

export const mockResumeData: ResumeData = {
  profile: {
    name: 'Amey Deshmane',
    title: 'Computer Engineering Student & Full Stack Developer',
    email: 'amey.deshmane@example.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, India',
    linkedin: 'linkedin.com/in/ameydeshmane',
    github: 'github.com/ameydeshmane',
    portfolio: 'ameydeshmane.dev'
  },
  education: [
    {
      id: '1',
      degree: 'Bachelor of Engineering in Computer Engineering',
      institution: 'University of Mumbai',
      duration: '2021 - 2025',
      grade: '8.5 CGPA'
    },
    {
      id: '2',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Mumbai College',
      duration: '2019 - 2021',
      grade: '92%'
    }
  ],
  projects: [
    {
      id: '1',
      title: '3D Resume Builder with ATS Analyzer',
      description: 'Developed an AI-powered resume builder featuring 3D visualizations, real-time ATS scoring, and intelligent keyword recommendations. Implemented advanced React Three Fiber animations and Spring Boot microservices architecture.',
      technologies: ['React', 'Three.js', 'Spring Boot', 'PostgreSQL', 'Framer Motion'],
      duration: 'Oct 2024 - Present',
      highlights: [
        'Achieved 95% ATS compatibility score',
        'Reduced resume creation time by 60%',
        'Implemented real-time AI suggestions'
      ]
    },
    {
      id: '2',
      title: 'E-Commerce Microservices Platform',
      description: 'Built a scalable microservices-based e-commerce platform handling 10,000+ concurrent users. Implemented service discovery, API gateway, and distributed transaction management using Spring Boot and Docker.',
      technologies: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'Docker', 'Kubernetes'],
      duration: 'Jun 2024 - Sep 2024',
      highlights: [
        'Handled 10,000+ concurrent users',
        'Reduced API response time by 40%',
        'Implemented circuit breaker patterns'
      ]
    },
    {
      id: '3',
      title: 'AI-Powered Task Management System',
      description: 'Created an intelligent task management application with ML-based priority prediction and automated scheduling. Integrated natural language processing for task creation and smart notifications.',
      technologies: ['React', 'Node.js', 'Python', 'TensorFlow', 'MongoDB'],
      duration: 'Feb 2024 - May 2024',
      highlights: [
        'ML model with 87% accuracy',
        'Automated 70% of scheduling tasks',
        'Improved productivity by 45%'
      ]
    },
    {
      id: '4',
      title: 'Real-Time Collaboration Platform',
      description: 'Developed a WebSocket-based collaboration platform for remote teams featuring live code editing, video conferencing, and shared whiteboards. Optimized for low-latency communication.',
      technologies: ['TypeScript', 'WebSockets', 'WebRTC', 'Redis', 'PostgreSQL'],
      duration: 'Oct 2023 - Jan 2024',
      highlights: [
        'Sub-100ms message latency',
        'Supported 50+ simultaneous connections',
        'Implemented CRDT for conflict resolution'
      ]
    }
  ],
  skills: [
    { id: '1', name: 'Java', proficiency: 90, category: 'technical' },
    { id: '2', name: 'Spring Boot', proficiency: 85, category: 'technical' },
    { id: '3', name: 'React', proficiency: 88, category: 'technical' },
    { id: '4', name: 'TypeScript', proficiency: 82, category: 'technical' },
    { id: '5', name: 'REST APIs', proficiency: 90, category: 'technical' },
    { id: '6', name: 'Microservices', proficiency: 80, category: 'technical' },
    { id: '7', name: 'PostgreSQL', proficiency: 85, category: 'technical' },
    { id: '8', name: 'Docker', proficiency: 75, category: 'technical' },
    { id: '9', name: 'Kubernetes', proficiency: 70, category: 'technical' },
    { id: '10', name: 'AWS', proficiency: 72, category: 'technical' },
    { id: '11', name: 'Git', proficiency: 88, category: 'technical' },
    { id: '12', name: 'CI/CD', proficiency: 78, category: 'technical' },
    { id: '13', name: 'Leadership', proficiency: 85, category: 'soft' },
    { id: '14', name: 'Problem Solving', proficiency: 90, category: 'soft' },
    { id: '15', name: 'Communication', proficiency: 82, category: 'soft' }
  ],
  achievements: [
    {
      id: '1',
      title: 'Smart India Hackathon Finalist',
      description: 'Led a team of 6 to develop an AI-based traffic management system, reaching national finals among 10,000+ teams.',
      date: 'Aug 2024'
    },
    {
      id: '2',
      title: 'Open Source Contributor',
      description: 'Contributed 50+ pull requests to popular open-source projects including React, Spring Boot, and Apache Kafka.',
      date: 'Ongoing'
    },
    {
      id: '3',
      title: 'Technical Blog Author',
      description: 'Published 25+ technical articles on microservices architecture and system design, reaching 100,000+ readers.',
      date: '2023 - Present'
    },
    {
      id: '4',
      title: 'University Coding Competition Winner',
      description: 'Secured 1st place in inter-college coding competition with 200+ participants, solving complex algorithmic challenges.',
      date: 'Mar 2024'
    }
  ]
};
