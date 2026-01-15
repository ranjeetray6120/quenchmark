"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const ContactForm = () => {
    return (
        <section id="contact-form" className="py-32 px-6 bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-8">Get In Touch</h2>
                        <p className="text-xl text-white/50 mb-12 max-w-lg leading-relaxed">
                            Have a vision you want to scale? Or just want to learn more about our ventures?
                            Drop us a message and our team will get back to you shortly.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors border border-white/5 group-hover:border-accent/40">
                                    <Mail className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Email Us</p>
                                    <p className="text-xl font-medium">hello@quenchmark.org</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors border border-white/5 group-hover:border-accent/40">
                                    <Phone className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Call Us</p>
                                    <p className="text-xl font-medium">+1 (555) 000-0000</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent/20 transition-colors border border-white/5 group-hover:border-accent/40">
                                    <MapPin className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Visit Us</p>
                                    <p className="text-xl font-medium">Innovation Hub, Silicon Valley, CA</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass-card p-10 md:p-12 relative border-white/10"
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-white/60 ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-white/60 ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all text-white"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-white/60 ml-1">Subject</label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all text-white/60 appearance-none">
                                    <option>General Inquiry</option>
                                    <option>Business Partnership</option>
                                    <option>ParameterX Security</option>
                                    <option>TripSoul Travel</option>
                                    <option>QuantMentor Research</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-white/60 ml-1">Message</label>
                                <textarea
                                    rows="5"
                                    placeholder="How can we help building your vision?"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-all text-white resize-none"
                                ></textarea>
                            </div>

                            <button className="w-full btn-primary py-5 rounded-xl font-black text-xl flex items-center justify-center space-x-3 group">
                                <span>Send Message</span>
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
