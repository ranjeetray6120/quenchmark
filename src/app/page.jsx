import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ventures from "@/components/Ventures";
import CTA from "@/components/CTA";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="relative min-h-screen">
            <Navbar />
            <Hero />
            <Ventures />
            <CTA />
            <ContactForm />
            <Footer />
        </main>
    );
}
