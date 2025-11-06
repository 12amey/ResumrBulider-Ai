import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, BookOpen, Briefcase, Award, Sparkles, Eye } from 'lucide-react';
import { ResumeData, Skill, Project } from '../types/resume';

interface ResumeEditorProps {
  resumeData: ResumeData;
  onUpdate: (data: ResumeData) => void;
  onGenerateSummary: () => void;
}

export function ResumeEditor({ resumeData, onUpdate, onGenerateSummary }: ResumeEditorProps) {
  const [activeSection, setActiveSection] = useState<'profile' | 'education' | 'projects' | 'skills' | 'achievements'>('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'education', label: 'Education', icon: BookOpen },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Sparkles },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  const updateProfile = (field: string, value: string) => {
    onUpdate({
      ...resumeData,
      profile: { ...resumeData.profile, [field]: value }
    });
  };

  const updateSkill = (id: string, field: string, value: string | number) => {
    const updatedSkills = resumeData.skills.map(skill =>
      skill.id === id ? { ...skill, [field]: value } : skill
    );
    onUpdate({ ...resumeData, skills: updatedSkills });
  };

  const addSkill = () => {
    const newSkill: Skill = {
      id: Date.now().toString(),
      name: 'New Skill',
      proficiency: 50,
      category: 'technical'
    };
    onUpdate({ ...resumeData, skills: [...resumeData.skills, newSkill] });
  };

  const updateProject = (id: string, field: string, value: string | string[]) => {
    const updatedProjects = resumeData.projects.map(project =>
      project.id === id ? { ...project, [field]: value } : project
    );
    onUpdate({ ...resumeData, projects: updatedProjects });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
      <div className="flex border-b border-slate-200 dark:border-slate-700">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 transition-all ${
                activeSection === section.id
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm font-medium hidden sm:inline">{section.label}</span>
            </button>
          );
        })}
      </div>

      <div className="p-6 max-h-[600px] overflow-y-auto">
        <AnimatePresence mode="wait">
          {activeSection === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={resumeData.profile.name}
                  onChange={(e) => updateProfile('name', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={resumeData.profile.title}
                  onChange={(e) => updateProfile('title', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={resumeData.profile.email}
                    onChange={(e) => updateProfile('email', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={resumeData.profile.phone}
                    onChange={(e) => updateProfile('phone', e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={resumeData.profile.location}
                  onChange={(e) => updateProfile('location', e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={onGenerateSummary}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all"
              >
                <Sparkles size={18} />
                Generate AI Summary
              </button>
            </motion.div>
          )}

          {activeSection === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {resumeData.skills.slice(0, 6).map((skill) => (
                <div key={skill.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg space-y-3">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={skill.name}
                      onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    />
                    <select
                      value={skill.category}
                      onChange={(e) => updateSkill(skill.id, 'category', e.target.value)}
                      className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="technical">Technical</option>
                      <option value="soft">Soft</option>
                      <option value="language">Language</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={skill.proficiency}
                      onChange={(e) => updateSkill(skill.id, 'proficiency', parseInt(e.target.value))}
                      className="flex-1"
                    />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-12">
                      {skill.proficiency}%
                    </span>
                  </div>
                </div>
              ))}
              <button
                onClick={addSkill}
                className="w-full py-2 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg text-slate-600 dark:text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-colors"
              >
                + Add Skill
              </button>
            </motion.div>
          )}

          {activeSection === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {resumeData.projects.slice(0, 2).map((project) => (
                <div key={project.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg space-y-3">
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500"
                    placeholder="Project Title"
                  />
                  <textarea
                    value={project.description}
                    onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="Project Description"
                  />
                  <input
                    type="text"
                    value={project.technologies.join(', ')}
                    onChange={(e) => updateProject(project.id, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500"
                    placeholder="Technologies (comma separated)"
                  />
                </div>
              ))}
            </motion.div>
          )}

          {activeSection === 'education' && (
            <motion.div
              key="education"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {resumeData.education.map((edu) => (
                <div key={edu.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={edu.degree}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={edu.duration}
                        className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                        readOnly
                      />
                      <input
                        type="text"
                        value={edu.grade || ''}
                        className="w-24 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeSection === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {resumeData.achievements.map((achievement) => (
                <div key={achievement.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Award className="text-yellow-500 mt-1 flex-shrink-0" size={20} />
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-white">{achievement.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{achievement.description}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">{achievement.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
