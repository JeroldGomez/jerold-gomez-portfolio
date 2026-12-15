'use client';

import { useCallback, useState } from "react";
import CircleNavBar from "./components/CircleNavBar";
import LoadingScreen from "./components/LoadingScreen";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


export default function Home() {
  const [introDone, setIntroDone] = useState(false);
  const handleLoadingComplete = useCallback(() => setIntroDone(true), []);

  return (
    <div className="relative">
      <LoadingScreen onComplete={handleLoadingComplete} />
      <CircleNavBar ready={introDone} />
      
      <Hero ready={introDone} />

      <section className="
        w-full 
        max-w-3xl 
        mx-auto 
        px-4 sm:px-6 lg:px-8 
        py-16
        relative z-10
      ">
        <About />
        
        {/* Divider */}
        <div className="my-100"></div>

        <Experience />
        
        {/* Divider */}
        <div className="my-100"></div>

        <Projects />
        
        {/* Divider */}
        <div className="my-100"></div>

        <Contact />

        {/* Add Testimonialsls*/}
      </section>

      <Footer />
    </div>
  );
}