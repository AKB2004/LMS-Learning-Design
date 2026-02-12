import React from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  Atom,
  Code,
  FlaskConical,
  ArrowUpRight,
  Lock } from
'lucide-react';
const courses = [
{
  id: 1,
  title: 'Engineering Math',
  chapters: 12,
  progress: 45,
  icon: Calculator,
  color: 'text-holo-pink',
  gradient: 'from-holo-pink/20 to-transparent',
  locked: false
},
{
  id: 2,
  title: 'Applied Physics',
  chapters: 8,
  progress: 30,
  icon: Atom,
  color: 'text-holo-blue',
  gradient: 'from-holo-blue/20 to-transparent',
  locked: false
},
{
  id: 3,
  title: 'Computer Science',
  chapters: 15,
  progress: 10,
  icon: Code,
  color: 'text-holo-green',
  gradient: 'from-holo-green/20 to-transparent',
  locked: false
},
{
  id: 4,
  title: 'Organic Chemistry',
  chapters: 10,
  progress: 0,
  icon: FlaskConical,
  color: 'text-holo-purple',
  gradient: 'from-holo-purple/20 to-transparent',
  locked: true
}];

export function FeaturedCourses() {
  return (
    <section id="courses" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-holo-blue font-mono text-sm tracking-widest uppercase">
              // Database
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-black dark:text-white mt-2 chrome-text">
              Featured Modules
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-gray-500 hover:text-white transition-colors font-mono text-sm">
            [VIEW_ALL] <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) =>
          <motion.div
            key={course.id}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            whileHover={{
              y: -10
            }}
            className="group relative bg-white/5 dark:bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-white/10 overflow-hidden">

              {/* Animated Holographic Border */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                className="absolute inset-0 p-[1px] bg-gradient-to-br from-holo-pink via-holo-blue to-holo-green rounded-3xl"
                style={{
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)'
                }} />

              </div>

              {/* Background Gradient Glow */}
              <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${course.gradient} blur-3xl opacity-50`} />


              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-8">
                  <div
                  className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${course.color} shadow-[0_0_15px_rgba(0,0,0,0.2)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-shadow`}>

                    <course.icon className="w-8 h-8" />
                  </div>
                  {course.locked ?
                <Lock className="w-5 h-5 text-gray-600" /> :

                <div className="h-2 w-2 rounded-full bg-holo-green shadow-[0_0_10px_#10b981]" />
                }
                </div>

                <h3 className="text-2xl font-heading font-bold text-black dark:text-white mb-2">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm font-mono mb-6">
                  {course.chapters} UNITS • LOADED
                </p>

                <div className="mt-auto">
                  <div className="flex justify-between text-xs font-mono text-gray-400 mb-2">
                    <span>SYNC</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                    initial={{
                      width: 0
                    }}
                    whileInView={{
                      width: `${course.progress}%`
                    }}
                    transition={{
                      duration: 1,
                      delay: 0.5
                    }}
                    className="h-full rainbow-progress" />

                  </div>

                  <button className="w-full mt-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-sm font-bold text-white transition-colors flex items-center justify-center gap-2 group-hover:border-white/30">
                    ACCESS <span className="text-holo-pink">✦</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}