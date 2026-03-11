import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[800px] h-[500px] bg-primary/20 blur-[150px] rounded-full opacity-50" />
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -z-10 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full" />

            <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-primary text-xs font-bold mb-10 uppercase tracking-[0.2em]"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    Next-Gen HealthTech
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-6xl md:text-8xl font-black mb-8 leading-[1.05] tracking-tight text-white"
                >
                    Engineering the <br />
                    <span className="gradient-text">Future of Medicine.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-gray-400 text-lg md:text-xl max-w-3xl mb-14 leading-relaxed font-medium"
                >
                    We architect the digital intelligence behind breakthrough medical devices,
                    combining rigorous clinical standards with cutting-edge software innovation.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-6 items-center"
                >
                    <button className="px-10 py-5 rounded-2xl bg-white text-background font-black hover:scale-105 transition-all flex items-center gap-3 group shadow-2xl shadow-white/10">
                        View Solutions
                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-10 py-5 rounded-2xl glass border border-white/10 text-white font-bold hover:bg-white/5 transition-all flex items-center gap-3 group active:scale-95">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                            <Play size={14} className="fill-white" />
                        </div>
                        Watch Showreel
                    </button>
                </motion.div>
            </div>

            {/* Hero Visual Divider/Sub-grid */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 text-center opacity-40 border-t border-white/5 pt-12 w-full max-w-4xl"
            >
                <div>
                    <div className="text-2xl font-bold text-white mb-1">99.9%</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Reliability</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-white mb-1">ISO</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Certified</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-white mb-1">10+</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">Platforms</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-white mb-1">AI</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">First</div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
