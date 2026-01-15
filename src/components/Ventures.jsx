"use client";
import { motion } from "framer-motion";
import { Shield, Plane, TrendingUp } from "lucide-react";

const ventures = [
    {
        title: "ParameterX",
        description: "Advanced cybersecurity solutions to protect organizations from modern digital threats and data breaches.",
        icon: <Shield className="w-10 h-10 text-accent" />,
        color: "from-blue-500/20 to-cyan-500/20"
    },
    {
        title: "TripSoul",
        description: "Curated travel packages and seamless experiences designed for comfort, adventure, and reliability.",
        icon: <Plane className="w-10 h-10 text-accent" />,
        color: "from-purple-500/20 to-blue-500/20"
    },
    {
        title: "QuantMentor",
        description: "Data-driven stock market research and insights to support smarter, more profitable investment decisions.",
        icon: <TrendingUp className="w-10 h-10 text-accent" />,
        color: "from-green-500/20 to-cyan-500/20"
    },
];

const Ventures = () => {
    return (
        <section id="businesses" className="py-32 px-6 bg-background relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Our Ventures
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="h-1.5 bg-accent mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ventures.map((venture, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className={`glass-card p-12 flex flex-col h-full group bg-gradient-to-br ${venture.color} border-white/5`}
                        >
                            <div className="mb-8 p-4 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform duration-500">
                                {venture.icon}
                            </div>
                            <h3 className="text-3xl font-bold mb-6 text-white group-hover:text-accent transition-colors">
                                {venture.title}
                            </h3>
                            <p className="text-lg text-white/50 leading-relaxed flex-grow">
                                {venture.description}
                            </p>
                            <div className="mt-8 flex items-center text-accent font-semibold group-hover:gap-2 transition-all">
                                <span>Explore Venture</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Ventures;
