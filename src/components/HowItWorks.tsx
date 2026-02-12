import React from 'react';
import { motion } from 'framer-motion';
import { MousePointerClick, PlayCircle, PenTool, Trophy } from 'lucide-react';
const steps = [
{
  id: '01',
  title: 'Select Input',
  desc: 'Choose from 50+ engineering topics',
  icon: MousePointerClick
},
{
  id: '02',
  title: 'Process Data',
  desc: 'Watch 4-min neural hacks',
  icon: PlayCircle
},
{
  id: '03',
  title: 'Execute',
  desc: 'Solve problems with cheat sheets',
  icon: PenTool
},
{
  id: '04',
  title: 'Success',
  desc: 'Achieve maximum grade output',
  icon: Trophy
}];

export function HowItWorks() {
  return (
    <section className="py-24 px-4 overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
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
          className="text-4xl md:text-5xl font-heading font-bold text-white mb-20 chrome-text">

          Algorithm
        </motion.h2>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Rainbow Gradient Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-holo-pink via-holo-blue to-holo-green z-0 opacity-50" />

          {steps.map((step, index) =>
          <motion.div
            key={step.id}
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
              delay: index * 0.2
            }}
            className="relative z-10 flex flex-col items-center group">

              <div className="relative mb-8">
                <div className="w-24 h-24 rounded-full glass flex items-center justify-center border border-white/20 group-hover:border-holo-pink/50 transition-colors shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]">
                  <step.icon className="w-10 h-10 text-white group-hover:text-holo-pink transition-colors" />
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-black border border-white/20 flex items-center justify-center text-xs font-mono font-bold text-white">
                  {step.id}
                </div>
              </div>

              <h3 className="text-xl font-heading font-bold text-white mb-2 group-hover:text-holo-blue transition-colors">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm font-mono max-w-[200px]">
                {step.desc}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}