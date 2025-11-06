import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';
import { ResumeData } from '../types/resume';

interface ResumePreviewProps {
  resumeData: ResumeData;
}

export function ResumePreview({ resumeData }: ResumePreviewProps) {
  const { profile, education, projects, skills, achievements, summary } = resumeData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden"
    >
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mb-2"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-blue-100 mb-4"
        >
          {profile.title}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-4 text-sm"
        >
          <div className="flex items-center gap-2">
            <Mail size={16} />
            <span>{profile.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>{profile.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{profile.location}</span>
          </div>
        </motion.div>
        {(profile.linkedin || profile.github || profile.portfolio) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4 text-sm mt-3"
          >
            {profile.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin size={16} />
                <span>{profile.linkedin}</span>
              </div>
            )}
            {profile.github && (
              <div className="flex items-center gap-2">
                <Github size={16} />
                <span>{profile.github}</span>
              </div>
            )}
            {profile.portfolio && (
              <div className="flex items-center gap-2">
                <Globe size={16} />
                <span>{profile.portfolio}</span>
              </div>
            )}
          </motion.div>
        )}
      </div>

      <div className="p-8 space-y-6">
        {summary && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 border-b-2 border-blue-500 pb-2">
              Professional Summary
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{summary}</p>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 border-b-2 border-blue-500 pb-2">
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{edu.degree}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 dark:text-slate-500">{edu.duration}</p>
                    {edu.grade && (
                      <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{edu.grade}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 border-b-2 border-blue-500 pb-2">
            Projects
          </h2>
          <div className="space-y-5">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 + idx * 0.1 }}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                  <span className="text-sm text-slate-500 dark:text-slate-500">{project.duration}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm mb-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {project.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 border-b-2 border-blue-500 pb-2">
            Skills
          </h2>
          <div className="space-y-3">
            {skills.filter(s => s.category === 'technical').map((skill, idx) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 1.2 + idx * 0.05 }}
                className="flex items-center gap-3"
              >
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-32">
                  {skill.name}
                </span>
                <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.proficiency}%` }}
                    transition={{ delay: 1.2 + idx * 0.05, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                  />
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-500 w-12 text-right">
                  {skill.proficiency}%
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 border-b-2 border-blue-500 pb-2">
            Achievements
          </h2>
          <div className="space-y-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + idx * 0.1 }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{achievement.title}</h3>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{achievement.description}</p>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-500">{achievement.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
