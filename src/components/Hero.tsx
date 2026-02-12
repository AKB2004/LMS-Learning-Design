import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ArrowRight, FileText, Play, Calendar, Sparkles } from 'lucide-react';
export function Hero() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);
  return (
    <section className="relative pt-20 pb-32 px-4 overflow-hidden min-h-[90vh] flex items-center">
      {/* Holographic Orbs Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-holo-purple/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-holo-blue/20 rounded-full blur-[100px] animate-pulse delay-1000" />

        {/* Floating Orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-20 left-[10%] w-32 h-32 rounded-full bg-gradient-to-br from-holo-pink to-holo-purple blur-xl opacity-60" />

        <motion.div
          animate={{
            y: [0, 40, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute bottom-40 right-[10%] w-40 h-40 rounded-full bg-gradient-to-br from-holo-blue to-holo-green blur-xl opacity-60" />

      </div>

      <div className="relative max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border border-white/20 mb-8">

              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-holo-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-holo-green"></span>
              </span>
              <span className="text-sm font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent uppercase tracking-wider">
                System Online v2.0
              </span>
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.1
              }}
              className="text-6xl md:text-8xl font-heading font-bold tracking-tighter mb-6 leading-[0.9]">

              <span className="chrome-text">Future of</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-holo-pink via-holo-purple to-holo-blue animate-pulse">
                Exam Prep
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.2
              }}
              className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">

              Upload your consciousness to the cloud. Learn faster with
              holographic notes and 4-minute neural hacks.
              <span className="text-holo-pink"> 98% sync rate.</span>
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: 0.3
              }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">

              <motion.button
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}
                className="group relative px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-lg overflow-hidden">

                <div className="absolute inset-0 bg-holo-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  Initialize <ArrowRight className="w-5 h-5" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}
                className="px-8 py-4 glass text-black dark:text-white border border-white/20 hover:border-holo-pink/50 rounded-full font-bold text-lg flex items-center gap-2 transition-colors">

                <Sparkles className="w-5 h-5 text-holo-purple" /> Access Data
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - 3D Holographic Card */}
          <div className="w-full max-w-md lg:w-[450px] perspective-1000">
            <motion.div
              style={{
                x,
                y,
                rotateX,
                rotateY,
                z: 100
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                x.set(e.clientX - rect.left - rect.width / 2);
                y.set(e.clientY - rect.top - rect.height / 2);
              }}
              onMouseLeave={() => {
                x.set(0);
                y.set(0);
              }}
              className="relative aspect-[4/5] rounded-[2rem] glass border border-white/20 shadow-[0_0_50px_rgba(139,92,246,0.2)] overflow-hidden cursor-pointer group">

              {/* Holographic Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

              {/* Card Content */}
              <div className="absolute inset-0 bg-black/40 backdrop-blur-xl p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
                    <Calendar className="w-8 h-8 text-holo-blue" />
                  </div>
                  <div className="px-3 py-1 rounded-full border border-holo-green/50 bg-holo-green/10 text-holo-green text-xs font-bold uppercase tracking-widest">
                    Active
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl font-heading font-bold text-white mb-1">
                      Finals.exe
                    </h3>
                    <p className="text-gray-400 font-mono text-sm">
                      Target Date: 12.05.2026
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full w-[75%] rainbow-progress" />
                    </div>
                    <div className="flex justify-between text-xs font-mono text-gray-400">
                      <span>Progress</span>
                      <span>75%</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <Play className="w-6 h-6 text-holo-pink mb-2" />
                      <div className="text-xs text-gray-400">Resume</div>
                      <div className="font-bold text-white">Calculus</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                      <FileText className="w-6 h-6 text-holo-blue mb-2" />
                      <div className="text-xs text-gray-400">New Note</div>
                      <div className="font-bold text-white">Physics</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}