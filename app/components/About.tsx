'use client';

import Image from "next/image";
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";

const focusAreas = [
  "Data Science",
  "Natural Language Processing",
  "OpenAI",
  "Firebase",
  "Node.js",
];

const About = () => {
  return (
    <section id="about" className="flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 sm:mb-8 gap-2 md:gap-0"
      >
        <h2 className="text-2xl font-semibold font-[family-name:var(--font-geist-sans)] text-[#fff]">
          <span className="text-[13px] font-light font-[family-name:var(--font-geist-mono)] mr-2 opacity-70">
            01.
          </span>
          A Bit About Me
        </h2>
        <a
          href="https://www.linkedin.com/in/jeroldgomez/"
          target="_blank"
          rel="noopener noreferrer"
          className="group transition-all duration-200 text-[#fff] hover:text-[#929DA7] font-extralight text-[13px] font-[family-name:var(--font-geist-mono)]"
        >
          More About me
          <ArrowUpRightIcon className="w-4 h-4 ml-1 inline-block opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </motion.div>

      <div className="border-t border-neutral-800/80 pt-7 sm:pt-8 grid grid-cols-1 md:grid-cols-[12.5rem_minmax(0,1fr)] gap-7 md:gap-8 items-start">
        {/* Left portrait & caption rail */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
          className="w-full max-w-[220px] md:max-w-none flex flex-col gap-3"
        >
          <Tilt
            className="overflow-hidden rounded-xl border border-white/10 bg-neutral-900/60"
            perspective={1000}
            glareEnable={true}
            glareMaxOpacity={0.08}
            glarePosition="all"
            scale={1.015}
            tiltMaxAngleX={4}
            tiltMaxAngleY={4}
            transitionSpeed={1000}
          >
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                className="object-cover w-full h-full block"
                src="/jerold.jpeg"
                alt="Portrait of Jerold Gomez"
                width={320}
                height={320}
                priority
              />
            </div>
          </Tilt>

          <p className="text-xs leading-relaxed text-[#929DA7] font-[family-name:var(--font-geist-mono)]">
            <span className="text-[#d4d4d4]">Computer Science</span>
            <span className="mx-1.5 text-neutral-600" aria-hidden="true">·</span>
            <span>Data &amp; AI</span>
          </p>
        </motion.div>

        {/* Right editorial bio column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
          className="min-w-0 flex flex-col"
        >
          <p className="font-[family-name:var(--font-geist-sans)] text-base sm:text-lg font-medium text-white leading-relaxed">
            I am a{" "}
            <span className="font-normal font-[family-name:var(--font-playfair-display)] italic text-white">
              Computer Science{" "}
            </span>
            graduate specializing in data science and AI. I enjoy working on projects that combine intelligent technologies and practical applications to improve user experiences and streamline processes.
          </p>

          <div className="mt-4 space-y-4 font-[family-name:var(--font-geist-sans)] text-sm sm:text-[15px] text-[#929DA7] leading-relaxed">
            <p>
              Currently, I am exploring the field of artificial intelligence more deeply through my thesis project, the development of an{" "}
              <span className="font-normal text-white font-[family-name:var(--font-playfair-display)] italic">
                AI-powered chatbot{" "}
              </span>
              that assists students with general inquiries at our institution. This project involves tools such as OpenAI, Firebase, and Node.js, and has strengthened my skills in natural language processing, chatbot development, and cloud integration.
            </p>
            <p>
              Outside of academics, I&apos;m constantly learning new technologies, experimenting with innovative solutions, and looking for ways to apply my knowledge to{" "}
              <span className="font-normal font-[family-name:var(--font-playfair-display)] italic text-white">
                create meaningful impact{" "}
              </span>
              through tech.
            </p>
          </div>

          <p className="mt-6 pt-3.5 border-t border-neutral-800/70 text-xs leading-relaxed font-[family-name:var(--font-geist-mono)] text-[#c4c4c4]/85">
            {focusAreas.map((area, index) => (
              <span key={area}>
                <span className="text-[#d4d4d4]">{area}</span>
                {index < focusAreas.length - 1 && (
                  <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;