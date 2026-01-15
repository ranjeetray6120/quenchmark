"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex items-center justify-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/hero-bg.jpg"
                    alt="Quenchmark Background"
                    fill
                    className="object-cover opacity-20 grayscale brightness-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
            </div>

            {/* Large Watermark Logo - Animated */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.03, scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] w-full max-w-6xl pointer-events-none"
            >
                <h2 className="text-[15rem] font-black text-white text-center select-none uppercase tracking-widest">
                    QUENCH MARK
                </h2>
            </motion.div>

            <div className="relative z-10 max-w-7xl mx-auto w-full text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h1 className="text-5xl md:text-8xl font-black leading-[1.1] mb-8 tracking-tighter">
                        Building Powerful <br />
                        <span className="text-gradient">Businesses Under</span> <br />
                        One Group
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-2xl text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed"
                >
                    We deliver innovation in cybersecurity, travel, and stock market research
                    while providing end-to-end ecosystem support for startups.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-wrap justify-center gap-6"
                >
                    <button className="btn-primary text-xl px-12 py-5 rounded-full">
                        Get Started
                    </button>
                    <button className="px-12 py-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all text-xl font-semibold">
                        Learn More
                    </button>
                </motion.div>
            </div>

            {/* Animated Glow Orbs */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
        </section>
    );
};

export default Hero;
