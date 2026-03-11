import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" className="relative pt-32 pb-16 px-6 border-t border-white/5 bg-background overflow-hidden">
            {/* Footer Ambient Glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                                <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
                            </div>
                            <span className="text-2xl font-black text-white tracking-tighter">
                                Revive <span className="text-primary">Software</span>
                            </span>
                        </div>
                        <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                            Architecting the next generation of medical technology through engineering excellence and clinical intelligence.
                        </p>
                        <div className="flex gap-4">
                            {[Linkedin, Twitter, Github].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-primary hover:scale-110 transition-all border border-white/5 shadow-lg active:scale-95">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Ecosystem</h4>
                        <ul className="flex flex-col gap-5 text-gray-500 font-bold">
                            <li><a href="#services" className="hover:text-primary transition-colors flex items-center gap-1 group">Services <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                            <li><a href="#solutions" className="hover:text-primary transition-colors flex items-center gap-1 group">Solutions <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                            <li><a href="#about" className="hover:text-primary transition-colors flex items-center gap-1 group">Our Mission <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                            <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-1 group">Case Studies <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" /></a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Compliance</h4>
                        <ul className="flex flex-col gap-5 text-gray-500 font-bold">
                            <li className="flex items-center gap-2">FDA 21 CFR Part 11</li>
                            <li className="flex items-center gap-2">EU MDR Compliance</li>
                            <li className="flex items-center gap-2">IEC 62304 Standards</li>
                            <li className="flex items-center gap-2">HIPAA Data Security</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Reach Out</h4>
                        <ul className="flex flex-col gap-5 text-gray-500 font-bold">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-primary shrink-0" />
                                <span className="text-sm">Silicon Valley HQ<br />Palo Alto, CA</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary shrink-0" />
                                <span className="text-sm">software@rmt-usa.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary shrink-0" />
                                <span className="text-sm">+1 (555) RM-TECH</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-gray-600 text-sm font-bold order-2 md:order-1">
                        © 2026 Revive Medical Technology Inc. All rights reserved.
                    </p>
                    <div className="flex gap-10 text-gray-600 text-sm font-bold order-1 md:order-2">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
