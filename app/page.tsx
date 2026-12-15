import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import HowIWork from "@/components/HowIWork";
import Lab from "@/components/Lab";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top" className="mx-auto max-w-[1160px] px-8">
        <Hero />
        <SelectedWork />
        <HowIWork />
        <Lab />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
