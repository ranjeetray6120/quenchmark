"use client";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Target, Rocket } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="relative min-h-screen">
            <Navbar />

            <section className="pt-40 pb-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-20"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-8">About <span className="text-gradient">Quenchmark</span></h1>
                        <p className="text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
                            We are a multi-industry holding group dedicated to fostering innovation and excellence across technology, travel, and finance.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="glass-card p-10 text-center"
                        >
                            <Users className="w-12 h-12 text-accent mx-auto mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Our Team</h3>
                            <p className="text-white/50">Expert leads in cybersecurity, travel planning, and quantitative analysis.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-10 text-center"
                        >
                            <Target className="w-12 h-12 text-accent mx-auto mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-white/50">To bridge the gap between complex technology and everyday user experience.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="glass-card p-10 text-center"
                        >
                            <Rocket className="w-12 h-12 text-accent mx-auto mb-6" />
                            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-white/50">Scaling powerful businesses that define the future of their respective industries.</p>
                        </motion.div>
                    </div>

                    <div className="glass-card p-12 mb-20">
                        <h2 className="text-3xl font-bold mb-8">Our Story</h2>
                        <div className="space-y-6 text-white/60 leading-relaxed text-lg">
                            <p>
                                Founded with a vision to integrate diverse business verticals under a single cohesive strategy, Quenchmark has grown from a specialized cybersecurity firm into a multi-faceted group.
                            </p>
                            <p>
                                Today, we manage high-growth ventures like ParameterX, TripSoul, and QuantMentor, each pushing the boundaries of what's possible in their sectors. Our approach is rooted in data, security, and human-centric design.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
