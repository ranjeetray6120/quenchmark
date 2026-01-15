"use client";
import { motion } from "framer-motion";

const CTA = () => {
    return (
        <section id="contact" className="py-32 px-6 relative overflow-hidden">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass-card p-20 text-center border-accent/40 bg-accent/5 backdrop-blur-2xl relative overflow-hidden group shadow-2xl shadow-accent/10"
                >
                    {/* Animated decorative glow inside */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.1, 0.2, 0.1]
                        }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-1/2 -left-1/2 w-full h-full bg-accent/20 rounded-full blur-[100px] pointer-events-none"
                    />

                    <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10 leading-tight">
                        Ready to Scale <br className="md:hidden" /> Your Vision?
                    </h2>
                    <p className="text-xl md:text-2xl text-white/50 mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
                        Join the Quenchmark ecosystem today and transform your business into a digital powerhouse.
                    </p>
                    <div className="relative z-10">
                        <button className="bg-white text-background px-14 py-5 rounded-full font-black text-xl hover:bg-accent hover:text-white transition-all duration-500 transform hover:scale-110 shadow-2xl hover:shadow-accent/40">
                            Contact Us
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
