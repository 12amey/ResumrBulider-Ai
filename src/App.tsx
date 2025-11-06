import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Download, Eye, Settings } from 'lucide-react';
import { ResumeData, Theme, ATSAnalysis } from './types/resume';
import { mockResumeData } from './data/mockData';
import { calculateATSScore, getSuggestedKeywords } from './utils/atsAnalyzer';
import { generateAISummary } from './utils/aiSummary';
import { Resume3D } from './components/Resume3D';
import { SkillVisualization3D } from './components/SkillVisualization3D';
import { ATSScoreDisplay } from './components/ATSScoreDisplay';
import { ResumeEditor } from './components/ResumeEditor';
import { ResumePreview } from './components/ResumePreview';
import { KeywordSuggestions } from './components/KeywordSuggestions';
import { ThemeToggle } from './components/ThemeToggle';
import { ParticleBackground } from './components/ParticleBackground';

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(mockResumeData);
  const [atsAnalysis, setAtsAnalysis] = useState<ATSAnalysis>(calculateATSScore(mockResumeData));
  const [suggestedKeywords, setSuggestedKeywords] = useState<string[]>([]);
  const [theme, setTheme] = useState<Theme>('dark');
  const [showPreview, setShowPreview] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const analysis = calculateATSScore(resumeData);
    setAtsAnalysis(analysis);
    setSuggestedKeywords(getSuggestedKeywords(resumeData, 5));

    if (analysis.score >= 90 && !showConfetti) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [resumeData]);

  const handleResumeUpdate = (data: ResumeData) => {
    setResumeData(data);
  };

  const handleGenerateSummary = () => {
    const summary = generateAISummary(resumeData);
    setResumeData({ ...resumeData, summary });
  };

  const handleAddKeyword = (keyword: string) => {
    const newSkill = {
      id: Date.now().toString(),
      name: keyword,
      proficiency: 70,
      category: 'technical' as const
    };
    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, newSkill]
    });
  };

  const handleDownloadPDF = () => {
    alert('PDF export functionality would be implemented here using libraries like jsPDF or react-pdf');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-500">
      <ParticleBackground />

      {showConfetti && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
        >
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: '50vw',
                y: '50vh',
                scale: 0
              }}
              animate={{
                x: `${Math.random() * 100}vw`,
                y: `${Math.random() * 100}vh`,
                scale: Math.random() + 0.5,
                rotate: Math.random() * 360
              }}
              transition={{
                duration: 2,
                ease: 'easeOut'
              }}
              className="absolute w-3 h-3 rounded-full"
              style={{
                backgroundColor: ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444'][Math.floor(Math.random() * 4)]
              }}
            />
          ))}
        </motion.div>
      )}

      <div className="container mx-auto px-4 py-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <Sparkles className="text-blue-600 dark:text-blue-400" size={40} />
              </motion.div>
              <div>
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
                  AI Resume Builder
                </h1>
                <p className="text-slate-600 dark:text-slate-400">
                  with 3D Visualization & ATS Analyzer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ThemeToggle theme={theme} onToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')} />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
              >
                <Eye size={18} />
                {showPreview ? 'Edit' : 'Preview'}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
              >
                <Download size={18} />
                Export PDF
              </motion.button>
            </div>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Resume3D />
            </motion.div>

            <AnimatePresence mode="wait">
              {showPreview ? (
                <ResumePreview key="preview" resumeData={resumeData} />
              ) : (
                <ResumeEditor
                  key="editor"
                  resumeData={resumeData}
                  onUpdate={handleResumeUpdate}
                  onGenerateSummary={handleGenerateSummary}
                />
              )}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <SkillVisualization3D skills={resumeData.skills} />
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <ATSScoreDisplay analysis={atsAnalysis} />
            </motion.div>

            {suggestedKeywords.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <KeywordSuggestions
                  keywords={suggestedKeywords}
                  onAddKeyword={handleAddKeyword}
                />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 rounded-xl p-6 border border-blue-200 dark:border-blue-900"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-600 rounded-lg">
                  <Settings className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Quick Stats
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Total Skills</span>
                  <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                    {resumeData.skills.length}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Projects</span>
                  <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {resumeData.projects.length}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Achievements</span>
                  <span className="text-lg font-bold text-green-600 dark:text-green-400">
                    {resumeData.achievements.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-center text-slate-600 dark:text-slate-400 text-sm"
        >
          <p>AI-Driven 3D Resume Builder with ATS Analyzer</p>
          <p className="mt-1">Built with React, Three.js, Framer Motion & TypeScript</p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
