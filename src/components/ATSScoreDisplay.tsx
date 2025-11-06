import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, TrendingUp, Lightbulb } from 'lucide-react';
import { ATSAnalysis } from '../types/resume';

interface ATSScoreDisplayProps {
  analysis: ATSAnalysis;
}

export function ATSScoreDisplay({ analysis }: ATSScoreDisplayProps) {
  const { score, feedback, strengths, improvements, missingKeywords } = analysis;

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = () => {
    if (score >= 90) return '#22c55e';
    if (score >= 75) return '#3b82f6';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreLabel = () => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Work';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 shadow-2xl"
    >
      <div className="flex items-start gap-8">
        <div className="relative">
          <svg width="160" height="160" className="transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r="45"
              stroke="#1e293b"
              strokeWidth="10"
              fill="none"
            />
            <motion.circle
              cx="80"
              cy="80"
              r="45"
              stroke={getScoreColor()}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
              style={{
                strokeDasharray: circumference,
                filter: `drop-shadow(0 0 8px ${getScoreColor()})`
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-white">{score}</div>
              <div className="text-sm text-slate-400">/ 100</div>
              <div
                className="text-xs font-semibold mt-1"
                style={{ color: getScoreColor() }}
              >
                {getScoreLabel()}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">ATS Score Analysis</h3>
            <p className="text-slate-400">{feedback[0]}</p>
          </div>

          {strengths.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="text-green-500" size={20} />
                <h4 className="text-sm font-semibold text-green-500">Strengths</h4>
              </div>
              <ul className="space-y-1 ml-7">
                {strengths.slice(0, 3).map((strength, idx) => (
                  <li key={idx} className="text-sm text-slate-300">
                    {strength}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {improvements.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-blue-500" size={20} />
                <h4 className="text-sm font-semibold text-blue-500">Improvements</h4>
              </div>
              <ul className="space-y-1 ml-7">
                {improvements.slice(0, 3).map((improvement, idx) => (
                  <li key={idx} className="text-sm text-slate-300">
                    {improvement}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </div>

      {missingKeywords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 p-4 bg-slate-800 rounded-lg"
        >
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="text-yellow-500" size={20} />
            <h4 className="text-sm font-semibold text-yellow-500">Suggested Keywords</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((keyword, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
                className="px-3 py-1 bg-slate-700 text-slate-300 text-xs rounded-full hover:bg-slate-600 transition-colors cursor-pointer"
              >
                {keyword}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
