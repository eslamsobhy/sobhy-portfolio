import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WhereAmINow from "@/components/WhereAmINow";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
// import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import NowBot from "@/components/NowBot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <WhereAmINow />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        {/* <Testimonials /> */}
        <Contact />
      </main>
      <Footer />
      <NowBot />
    </>
  );
}
