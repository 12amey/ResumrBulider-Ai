import { ResumeData, ATSAnalysis } from '../types/resume';

const TECHNICAL_KEYWORDS = [
  'java', 'spring boot', 'react', 'javascript', 'typescript', 'python',
  'rest api', 'microservices', 'postgresql', 'mysql', 'mongodb',
  'docker', 'kubernetes', 'aws', 'azure', 'git', 'ci/cd',
  'agile', 'scrum', 'tdd', 'design patterns', 'oop',
  'node.js', 'express', 'next.js', 'tailwind', 'html', 'css',
  'graphql', 'redis', 'kafka', 'jenkins', 'terraform'
];

const SOFT_SKILLS = [
  'leadership', 'communication', 'teamwork', 'problem solving',
  'analytical', 'creative', 'adaptable', 'time management',
  'collaboration', 'critical thinking', 'presentation'
];

const REQUIRED_SECTIONS = [
  'profile', 'education', 'projects', 'skills', 'achievements'
];

export function calculateATSScore(resumeData: ResumeData, targetRole?: string): ATSAnalysis {
  let score = 0;
  const feedback: string[] = [];
  const missingKeywords: string[] = [];
  const strengths: string[] = [];
  const improvements: string[] = [];

  const resumeText = JSON.stringify(resumeData).toLowerCase();
  const allSkills = resumeData.skills.map(s => s.name.toLowerCase());

  let keywordMatches = 0;
  const totalKeywords = TECHNICAL_KEYWORDS.length;

  TECHNICAL_KEYWORDS.forEach(keyword => {
    if (resumeText.includes(keyword)) {
      keywordMatches++;
    } else if (keywordMatches < 15) {
      missingKeywords.push(keyword);
    }
  });

  const keywordScore = Math.min(40, (keywordMatches / totalKeywords) * 100 * 0.4);
  score += keywordScore;

  if (keywordMatches > 15) {
    strengths.push('Strong technical keyword coverage');
  } else {
    improvements.push(`Add more relevant keywords (found ${keywordMatches}/${totalKeywords})`);
  }

  const sectionsPresent = REQUIRED_SECTIONS.filter(section => {
    const data = resumeData[section as keyof ResumeData];
    return data && (Array.isArray(data) ? data.length > 0 : Object.keys(data).length > 0);
  });

  const sectionScore = (sectionsPresent.length / REQUIRED_SECTIONS.length) * 20;
  score += sectionScore;

  if (sectionsPresent.length === REQUIRED_SECTIONS.length) {
    strengths.push('All essential sections present');
  } else {
    improvements.push('Add missing sections for completeness');
  }

  if (resumeData.profile.name && resumeData.profile.email && resumeData.profile.phone) {
    score += 10;
    strengths.push('Complete contact information');
  } else {
    improvements.push('Ensure all contact details are provided');
  }

  if (resumeData.projects.length >= 3) {
    score += 10;
    strengths.push(`Strong project portfolio (${resumeData.projects.length} projects)`);
  } else {
    improvements.push('Add more projects to showcase experience');
  }

  if (resumeData.skills.length >= 8) {
    score += 10;
    strengths.push(`Comprehensive skill set (${resumeData.skills.length} skills)`);
  } else {
    improvements.push('Expand your skills section');
  }

  if (resumeData.summary && resumeData.summary.length > 50) {
    score += 5;
    strengths.push('Professional summary included');
  } else {
    improvements.push('Add a compelling professional summary');
  }

  const hasQuantifiableResults = resumeData.projects.some(p =>
    /\d+%|\d+ users|\d+ systems|\d+ applications/i.test(p.description)
  );

  if (hasQuantifiableResults) {
    score += 5;
    strengths.push('Quantifiable achievements mentioned');
  } else {
    improvements.push('Add measurable results and metrics');
  }

  const hasSoftSkills = SOFT_SKILLS.some(skill => resumeText.includes(skill));
  if (hasSoftSkills) {
    score += 5;
  } else {
    improvements.push('Consider adding soft skills');
  }

  const hasLinks = resumeData.profile.linkedin || resumeData.profile.github || resumeData.profile.portfolio;
  if (hasLinks) {
    score += 5;
    strengths.push('Professional links included');
  } else {
    improvements.push('Add LinkedIn or GitHub profile links');
  }

  score = Math.min(100, Math.round(score));

  if (score >= 90) {
    feedback.push('Excellent! Your resume is highly ATS-optimized.');
  } else if (score >= 75) {
    feedback.push('Good! Your resume should pass most ATS systems.');
  } else if (score >= 60) {
    feedback.push('Fair. Consider making improvements for better ATS performance.');
  } else {
    feedback.push('Needs improvement. Focus on adding keywords and completing sections.');
  }

  return {
    score,
    feedback,
    missingKeywords: missingKeywords.slice(0, 10),
    strengths,
    improvements
  };
}

export function getSuggestedKeywords(resumeData: ResumeData, count: number = 5): string[] {
  const resumeText = JSON.stringify(resumeData).toLowerCase();
  const missing = TECHNICAL_KEYWORDS.filter(keyword => !resumeText.includes(keyword));
  return missing.slice(0, count);
}
