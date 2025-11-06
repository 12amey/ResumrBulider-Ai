import { motion } from 'framer-motion';
import { Lightbulb, Plus } from 'lucide-react';

interface KeywordSuggestionsProps {
  keywords: string[];
  onAddKeyword: (keyword: string) => void;
}

export function KeywordSuggestions({ keywords, onAddKeyword }: KeywordSuggestionsProps) {
  if (keywords.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-slate-800 dark:to-slate-900 rounded-xl p-6 border border-amber-200 dark:border-amber-900"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-amber-500 rounded-lg">
          <Lightbulb className="text-white" size={20} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Boost Your ATS Score
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Add these keywords to improve visibility
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword, idx) => (
          <motion.button
            key={keyword}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onAddKeyword(keyword)}
            className="group flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 rounded-lg hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all shadow-sm"
          >
            <span className="text-sm font-medium capitalize text-slate-700 dark:text-slate-300 group-hover:text-white">
              {keyword}
            </span>
            <Plus
              size={14}
              className="text-amber-500 group-hover:text-white transition-colors"
            />
          </motion.button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 p-3 bg-amber-100 dark:bg-slate-700 rounded-lg"
      >
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong>Pro Tip:</strong> Adding these industry-standard keywords can increase your resume's match rate with job descriptions by up to 40%.
        </p>
      </motion.div>
    </motion.div>
  );
}
