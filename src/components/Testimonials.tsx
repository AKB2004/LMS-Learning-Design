import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
const testimonials = [
{
  id: 1,
  name: 'Sarah Chen',
  college: 'MIT',
  text: 'System optimized. My calculus grades increased by 40% efficiency.',
  initials: 'SC',
  gradient: 'from-holo-pink to-purple-600'
},
{
  id: 2,
  name: 'Marcus J.',
  college: 'Stanford',
  text: 'The holographic notes are superior to legacy paper formats.',
  initials: 'MJ',
  gradient: 'from-holo-blue to-cyan-600'
},
{
  id: 3,
  name: 'Priya P.',
  college: 'GT',
  text: 'Latency reduced. Learning speed increased. Highly recommend.',
  initials: 'PP',
  gradient: 'from-holo-green to-emerald-600'
},
{
  id: 4,
  name: 'Alex Kim',
  college: 'Berkeley',
  text: 'Thermodynamics finally decoded. The interface is intuitive.',
  initials: 'AK',
  gradient: 'from-holo-purple to-pink-600'
}];

export function Testimonials() {
  return (
    <section className="py-24 px-4 border-y border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-holo-purple font-mono text-sm tracking-widest uppercase">
            // Feedback Loop
          </span>
          <motion.h2
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-4xl md:text-5xl font-heading font-bold text-white mt-2 chrome-text">

            User Data
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, index) =>
          <motion.div
            key={t.id}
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
              y: -5
            }}
            className="relative glass p-8 rounded-3xl border border-white/10 hover:border-white/30 transition-colors">

              <Quote className="absolute top-6 right-6 w-6 h-6 text-white/10 fill-current" />

              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) =>
              <Star
                key={s}
                className="w-3 h-3 text-holo-yellow fill-current" />

              )}
              </div>

              <p className="text-gray-300 mb-8 font-medium leading-relaxed text-sm">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <div
                className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} p-[1px]`}>

                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-xs font-bold text-white">
                    {t.initials}
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-white font-heading text-sm">
                    {t.name}
                  </h4>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                    {t.college}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}