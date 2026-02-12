import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, Moon, Sun, Zap, Menu, X, Sparkles } from 'lucide-react';
interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}
export function Header({ darkMode, toggleDarkMode }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = ['Courses', 'Videos', 'Notes', 'Quizzes', 'Blog'];
  return (
    <>
      <motion.header
        initial={{
          y: -100
        }}
        animate={{
          y: 0
        }}
        className="sticky top-4 z-50 mx-4 md:mx-auto max-w-7xl">

        <div className="relative flex items-center justify-between px-6 py-4 glass-light dark:glass backdrop-blur-xl rounded-full shadow-lg border border-white/20 dark:border-white/10 transition-all duration-300 overflow-hidden">
          {/* Animated Border Gradient */}
          <div className="absolute inset-0 rounded-full p-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50 pointer-events-none" />

          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer z-20 group">
            <div className="relative">
              <div className="absolute inset-0 bg-holo-pink blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-2 bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-800 dark:to-black rounded-xl border border-white/20 shadow-inner">
                <Zap className="w-5 h-5 text-black dark:text-white fill-current" />
              </div>
            </div>
            <span className="text-xl font-heading font-bold chrome-text tracking-tight">
              ExamHack
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              className="relative px-5 py-2 rounded-full text-sm font-bold text-gray-600 dark:text-gray-300 overflow-hidden group">

                <span className="relative z-10 group-hover:text-white transition-colors">
                  {item}
                </span>
                <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.a>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 z-20">
            <motion.button
              whileHover={{
                scale: 1.1
              }}
              whileTap={{
                scale: 0.9
              }}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/10 transition-colors">

              <Search className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.1,
                rotate: 180
              }}
              whileTap={{
                scale: 0.9
              }}
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/10 transition-colors">

              {darkMode ?
              <Sun className="w-5 h-5" /> :

              <Moon className="w-5 h-5" />
              }
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold font-heading shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-shadow relative overflow-hidden group">

              <span className="relative z-10 flex items-center gap-2">
                Get Notes <Sparkles className="w-4 h-4" />
              </span>
              <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </motion.button>

            {/* Mobile Menu Toggle */}
            <motion.button
              whileTap={{
                scale: 0.9
              }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-full text-black dark:text-white">

              {isMenuOpen ?
              <X className="w-6 h-6" /> :

              <Menu className="w-6 h-6" />
              }
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            y: -20
          }}
          className="fixed inset-0 z-40 bg-white/90 dark:bg-space-black/90 backdrop-blur-xl pt-24 px-6 lg:hidden">

            <div className="flex flex-col gap-4">
              {navItems.map((item, idx) =>
            <motion.a
              key={item}
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: idx * 0.05
              }}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-heading font-bold text-black dark:text-white py-4 border-b border-gray-200 dark:border-gray-800">

                  {item}
                </motion.a>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}