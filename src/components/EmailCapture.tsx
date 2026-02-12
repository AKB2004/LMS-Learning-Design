import React from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
export function EmailCapture() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          className="relative overflow-hidden rounded-[3rem] p-8 md:p-20 text-center border border-white/20">

          {/* Holographic Background */}
          <div className="absolute inset-0 bg-holo-gradient opacity-20" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />

          {/* Animated Glows */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-holo-pink/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-holo-blue/30 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-white text-xs font-mono mb-8">
              <span className="w-2 h-2 rounded-full bg-holo-green animate-pulse" />
              SYSTEM_READY
            </div>

            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 tracking-tight chrome-text">
              Join the Future
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto">
              Initialize your learning sequence. Get weekly neural hacks
              delivered to your inbox.
            </p>

            <form
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              onSubmit={(e) => e.preventDefault()}>

              <input
                type="email"
                placeholder="ENTER_EMAIL_ADDRESS"
                className="flex-1 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-holo-pink/50 font-mono text-sm backdrop-blur-sm" />

              <motion.button
                whileHover={{
                  scale: 1.05
                }}
                whileTap={{
                  scale: 0.95
                }}
                className="px-8 py-4 bg-white text-black rounded-full font-bold text-sm font-mono flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">

                CONNECT <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>);

}