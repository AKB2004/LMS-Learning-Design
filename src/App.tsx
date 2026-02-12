import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCourses } from './components/FeaturedCourses';
import { TrendingVideos } from './components/TrendingVideos';
import { PopularNotes } from './components/PopularNotes';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { EmailCapture } from './components/EmailCapture';
import { Footer } from './components/Footer';
export function App() {
  const [darkMode, setDarkMode] = useState(true);
  useEffect(() => {
    // Force dark mode by default for the space aesthetic
    document.documentElement.classList.add('dark');
  }, []);
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${darkMode ? 'dark' : ''}`}>

      <div className="min-h-screen bg-[#fafafa] dark:bg-space-black font-sans selection:bg-holo-pink selection:text-white overflow-x-hidden">
        {/* Global holographic grain/noise overlay could go here */}

        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        <main className="relative z-10 space-y-0">
          <Hero />
          <FeaturedCourses />
          <TrendingVideos />
          <PopularNotes />
          <HowItWorks />
          <Testimonials />
          <EmailCapture />
        </main>

        <Footer />
      </div>
    </div>);

}