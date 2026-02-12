import React from 'react';
import { Zap, Twitter, Instagram, Linkedin, Github, Heart } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 px-4 border-t border-white/10 relative overflow-hidden">
      {/* Footer Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-holo-purple/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20 relative z-10">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-white/10 rounded-xl border border-white/10">
              <Zap className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="text-xl font-heading font-bold tracking-tight">
              ExamHack
            </span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 font-mono">
            Optimizing student performance through advanced learning algorithms
            since 2023.
          </p>
          <div className="flex gap-4">
            {[Twitter, Instagram, Linkedin, Github].map((Icon, i) =>
            <div
              key={i}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/30 text-gray-400 hover:text-white transition-all cursor-pointer group">

                <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </div>
            )}
          </div>
        </div>

        {[
        {
          title: 'Modules',
          items: ['Calculus', 'Physics', 'Chemistry', 'CompSci']
        },
        {
          title: 'Database',
          items: ['Cheat Sheets', 'Archives', 'Blog', 'Metrics']
        },
        {
          title: 'System',
          items: ['About', 'Careers', 'Privacy', 'Contact']
        }].
        map((col, i) =>
        <div key={i}>
            <h4 className="font-bold mb-8 text-sm font-mono text-white uppercase tracking-widest">
              {col.title}
            </h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              {col.items.map((item, j) =>
            <li
              key={j}
              className="hover:text-holo-pink cursor-pointer transition-colors flex items-center gap-2 group">

                  <span className="w-1 h-1 rounded-full bg-gray-700 group-hover:bg-holo-pink transition-colors" />
                  {item}
                </li>
            )}
            </ul>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        <p className="text-gray-600 text-xs font-mono">
          © 2024 EXAMHACK INC. SYSTEM ONLINE.
        </p>
        <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
          <span>CODED WITH</span>
          <Heart className="w-3 h-3 text-holo-pink fill-current animate-pulse" />
          <span>IN THE MATRIX</span>
        </div>
      </div>
    </footer>);

}