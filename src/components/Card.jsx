import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = "" }) => {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`glass glass-glow rounded-2xl p-6 relative overflow-hidden group ${className}`}
        >
            {/* Background Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
};

export default Card;
