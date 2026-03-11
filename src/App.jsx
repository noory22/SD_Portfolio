import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Footer from './components/Footer';
import InteractiveBackground from './components/InteractiveBackground';
import { motion } from 'framer-motion';

function App() {
  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-primary/30 font-sans">
      {/* Background System */}
      <InteractiveBackground />

      {/* Navigation */}
      <Navbar />

      {/* Content Layer */}
      <div className="relative z-10 w-full">
        <Hero />

        {/* Mission Section - Elevated Polish */}
        <section id="about" className="py-32 px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mb-12"
            />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-10 text-white tracking-tight"
            >
              Our <span className="text-gray-500">Mission</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-xl md:text-2xl font-medium leading-[1.6]"
            >
              At Revive Medical Technology, we bridge the critical gap between hardware and software.
              Our mission is to develop digital solutions that aren't just functional—they are
              <span className="text-white"> life-saving</span>, driven by rigorous regulatory precision
              and visionary engineering.
            </motion.p>
          </div>
        </section>

        <Services />

        <Footer />
      </div>
    </main>
  );
}

export default App;
