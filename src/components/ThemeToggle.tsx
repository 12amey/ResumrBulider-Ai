import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { Theme } from '../types/resume';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onToggle}
      className="relative w-16 h-8 bg-slate-700 dark:bg-slate-600 rounded-full p-1 transition-colors"
    >
      <motion.div
        animate={{
          x: theme === 'dark' ? 32 : 0
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
      >
        {theme === 'light' ? (
          <Sun size={14} className="text-yellow-500" />
        ) : (
          <Moon size={14} className="text-slate-700" />
        )}
      </motion.div>
    </motion.button>
  );
}
