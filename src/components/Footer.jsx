const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 px-6 border-t border-white/5 bg-background/50 relative z-10">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-white/40 text-sm">
                    © {currentYear} Quenchmark Group. Empowering Innovation.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
