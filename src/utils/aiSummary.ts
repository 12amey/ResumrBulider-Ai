import { ResumeData } from '../types/resume';

export function generateAISummary(resumeData: ResumeData): string {
  const { profile, skills, projects, education, achievements } = resumeData;

  const topSkills = skills
    .filter(s => s.category === 'technical')
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, 5)
    .map(s => s.name);

  const degree = education.length > 0 ? education[0].degree : 'Computer Science';
  const projectCount = projects.length;
  const achievementCount = achievements.length;

  const skillsText = topSkills.length > 0
    ? topSkills.slice(0, -1).join(', ') + (topSkills.length > 1 ? ` and ${topSkills[topSkills.length - 1]}` : topSkills[0])
    : 'software development';

  const templates = [
    `${profile.name} is a ${profile.title || 'Software Engineer'} with expertise in ${skillsText}. Currently pursuing ${degree}, ${profile.name.split(' ')[0]} has developed ${projectCount} significant projects showcasing proficiency in full-stack development and modern technologies. With ${achievementCount} notable achievements and a strong foundation in software engineering principles, ${profile.name.split(' ')[0]} brings innovative solutions and technical excellence to every challenge.`,

    `Dedicated ${profile.title || 'Software Engineer'} specializing in ${skillsText}. ${profile.name} combines academic excellence in ${degree} with hands-on experience across ${projectCount} diverse projects. Known for delivering high-quality solutions and maintaining best practices in code quality and architecture. Proven track record with ${achievementCount} recognized achievements in technical innovation and problem-solving.`,

    `${profile.name} – ${degree} student and ${profile.title || 'Software Engineer'} with deep expertise in ${skillsText}. Demonstrated excellence through ${projectCount} comprehensive projects spanning backend development, system design, and modern web technologies. Recognized for ${achievementCount} significant achievements and commitment to continuous learning and technical growth.`
  ];

  const selectedTemplate = templates[Math.floor(Math.random() * templates.length)];

  return selectedTemplate;
}

export function generateProjectSummary(project: { title: string; description: string; technologies: string[] }): string {
  const techStack = project.technologies.join(', ');
  return `${project.title}: ${project.description} Built using ${techStack}, demonstrating proficiency in modern development practices and scalable architecture.`;
}

export function generateSkillInsight(skills: { name: string; proficiency: number; category: string }[]): string {
  const technical = skills.filter(s => s.category === 'technical');
  const avgProficiency = technical.reduce((sum, s) => sum + s.proficiency, 0) / technical.length;

  if (avgProficiency >= 80) {
    return 'Expert-level proficiency across core technologies with advanced implementation capabilities.';
  } else if (avgProficiency >= 60) {
    return 'Strong technical foundation with practical experience in multiple domains.';
  } else {
    return 'Growing skill set with solid fundamentals and eagerness to learn.';
  }
}
