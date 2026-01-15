"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-[100] bg-background/60 backdrop-blur-xl border-b border-white/10 px-6 py-6"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-3 group">
                    <motion.div
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center bg-accent/10 shadow-[0_0_15px_rgba(0,210,255,0.4)]"
                    >
                        <span className="text-accent text-lg font-black">Q</span>
                    </motion.div>
                    <span className="text-2xl font-black tracking-tighter group-hover:text-accent transition-colors">QUENCHMARK</span>
                </Link>

                <div className="hidden md:flex items-center space-x-12 text-sm font-bold uppercase tracking-widest">
                    <Link href="/" className="text-white/60 hover:text-accent transition-colors relative group">
                        Home
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
                    </Link>
                    <Link href="/#businesses" className="text-white/60 hover:text-accent transition-colors relative group">
                        Businesses
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
                    </Link>
                    <Link href="/about" className="text-white/60 hover:text-accent transition-colors relative group">
                        About
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
                    </Link>
                    <Link href="/#contact-form" className="text-white/60 hover:text-accent transition-colors relative group">
                        Contact
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
                    </Link>
                </div>

                <div className="hidden md:block">
                    <Link href="/#contact-form">
                        <button className="px-6 py-2.5 rounded-full border border-accent text-accent font-bold hover:bg-accent hover:text-background transition-all shadow-[0_0_10px_rgba(0,210,255,0.2)]">
                            Partner Now
                        </button>
                    </Link>
                </div>

                <div className="md:hidden text-accent font-black tracking-widest border border-accent/20 px-4 py-1.5 rounded-lg bg-accent/5">
                    MENU
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
