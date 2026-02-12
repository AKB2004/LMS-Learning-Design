import React from 'react';
import { motion } from 'framer-motion';
import { Download, Star, FileText, ArrowUpRight, Cpu } from 'lucide-react';
const notes = [
{
  id: 1,
  title: 'Calculus II',
  pages: 12,
  downloads: '5.2k',
  rating: 4.9,
  category: 'MATH',
  size: 'col-span-1 md:col-span-2 row-span-2'
},
{
  id: 2,
  title: 'Physics Core',
  pages: 5,
  downloads: '3.1k',
  rating: 4.7,
  category: 'PHYSICS',
  size: 'col-span-1 row-span-1'
},
{
  id: 3,
  title: 'Data Structs',
  pages: 24,
  downloads: '8.5k',
  rating: 5.0,
  category: 'CS',
  size: 'col-span-1 row-span-1'
},
{
  id: 4,
  title: 'Organic Chem',
  pages: 18,
  downloads: '2.8k',
  rating: 4.6,
  category: 'CHEM',
  size: 'col-span-1 md:col-span-2 row-span-1'
}];

export function PopularNotes() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-holo-green font-mono text-sm tracking-widest uppercase">
              // Downloads
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mt-2 chrome-text">
              Popular Files
            </h2>
          </div>
          <button className="px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 text-white font-mono text-sm transition-colors">
            [BROWSE_ARCHIVE]
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {notes.map((note, index) =>
          <motion.div
            key={note.id}
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            whileHover={{
              scale: 1.02
            }}
            className={`relative p-8 rounded-[2rem] glass border border-white/10 ${note.size} flex flex-col justify-between group cursor-pointer overflow-hidden`}>

              {/* Holographic Foil Effect */}
              <div
              className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                backgroundSize: '200% 200%',
                animation: 'shimmer 2s linear infinite'
              }} />


              <div className="relative z-10 flex justify-between items-start">
                <span className="px-2 py-1 rounded border border-white/20 text-[10px] font-mono text-gray-400 tracking-widest bg-black/20">
                  {note.category}
                </span>
                <div className="flex items-center gap-1 text-holo-yellow text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" /> {note.rating}
                </div>
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-holo-pink group-hover:to-holo-blue transition-all">
                  {note.title}
                </h3>
                <div className="flex items-center gap-4 text-gray-500 text-xs font-mono">
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4" /> {note.pages}PGS
                  </span>
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> {note.downloads}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 z-10">
                <div className="p-3 rounded-full bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.5)]">
                  <Download className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}