import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, Eye, ChevronLeft, ChevronRight, Disc } from 'lucide-react';
const videos = [
{
  id: 1,
  title: 'Laplace Transform',
  duration: '04:50',
  views: '12K',
  category: 'MATH',
  image: 'bg-gradient-to-br from-gray-900 to-gray-800'
},
{
  id: 2,
  title: 'Thermodynamics',
  duration: '06:20',
  views: '8.5K',
  category: 'PHYSICS',
  image: 'bg-gradient-to-br from-gray-900 to-gray-800'
},
{
  id: 3,
  title: 'Big O Notation',
  duration: '03:45',
  views: '25K',
  category: 'CS',
  image: 'bg-gradient-to-br from-gray-900 to-gray-800'
},
{
  id: 4,
  title: 'Chemical Balance',
  duration: '05:10',
  views: '15K',
  category: 'CHEM',
  image: 'bg-gradient-to-br from-gray-900 to-gray-800'
}];

export function TrendingVideos() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -340 : 340;
      current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  return (
    <section className="py-24 px-4 border-y border-white/5 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-holo-pink font-mono text-sm tracking-widest uppercase">
              // Stream
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mt-2 chrome-text">
              Trending Feeds
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white">

              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white">

              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto pb-8 gap-6 snap-x mandatory hide-scrollbar">

          {videos.map((video, index) =>
          <motion.div
            key={video.id}
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            className="min-w-[300px] md:min-w-[340px] group cursor-pointer">

              <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-white/10">
                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-holo-pink/20 via-transparent to-holo-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />

                {/* Thumbnail Placeholder */}
                <div
                className={`absolute inset-0 ${video.image} group-hover:scale-105 transition-transform duration-700`} />


                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-16 h-16 rounded-full glass flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <Play className="w-6 h-6 text-white fill-white" />
                  </div>
                </div>

                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 backdrop-blur rounded text-xs font-mono text-white border border-white/10">
                  {video.duration}
                </div>
              </div>

              <div className="flex items-start justify-between mb-2">
                <span className="px-2 py-0.5 rounded border border-white/20 text-[10px] font-mono text-gray-400 tracking-widest">
                  {video.category}
                </span>
                <div className="flex items-center gap-1 text-gray-500 text-xs font-mono">
                  <Eye className="w-3 h-3" /> {video.views}
                </div>
              </div>

              <h3 className="text-xl font-heading font-bold text-white group-hover:text-holo-blue transition-colors">
                {video.title}
              </h3>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}