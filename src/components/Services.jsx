import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Code, Cpu, ShieldCheck, Palette, TestTube } from 'lucide-react';
import Card from './Card';

const services = [
    {
        title: "AI & Machine Learning",
        description: "Custom ML models for predictive analytics, diagnostics, and automation in healthtech.",
        icon: <Cpu className="w-10 h-10 text-primary" />,
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        title: "SaMD Development",
        description: "Expertise in Software as a Medical Device with full regulatory compliance (FDA/MDR).",
        icon: <Activity className="w-10 h-10 text-secondary" />,
        color: "from-indigo-500/20 to-blue-500/20"
    },
    {
        title: "Custom Applications",
        description: "Tailored mobile and web applications designed for complex healthcare workflows.",
        icon: <Code className="w-10 h-10 text-accent" />,
        color: "from-purple-500/20 to-indigo-500/20"
    },
    {
        title: "DevOps for Healthtech",
        description: "Secure, compliant CI/CD pipelines adhering to HIPAA and IEC 62304 standards.",
        icon: <ShieldCheck className="w-10 h-10 text-primary" />,
        color: "from-cyan-500/20 to-blue-500/20"
    },
    {
        title: "UI/UX Design",
        description: "Inclusive, accessible interfaces crafted with human factors engineering best practices.",
        icon: <Palette className="w-10 h-10 text-secondary" />,
        color: "from-blue-500/20 to-purple-500/20"
    },
    {
        title: "Quality Assurance",
        description: "Robust SQA practices with automated testing and rigorous validation protocols.",
        icon: <TestTube className="w-10 h-10 text-accent" />,
        color: "from-purple-500/20 to-cyan-500/20"
    },
];

const Services = () => {
    return (
        <section id="services" className="py-32 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-black tracking-widest uppercase text-xs mb-4"
                    >
                        Capabilities
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black mb-6 text-white"
                    >
                        Our Software <span className="gradient-text">Expertise</span>
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        whileInView={{ opacity: 1, width: 100 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="h-1.5 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-8 w-24"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        Pushing the boundaries of medical technology through cutting-edge software engineering and AI-driven solutions.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col items-start text-left hover:scale-[1.02] transition-transform duration-500">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-8 border border-white/5 shadow-inner shadow-white/10`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-gray-500 leading-relaxed font-medium">
                                    {service.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
