'use client';

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowLeftIcon,
    ArrowRightIcon,
    ArrowUpRightIcon,
} from "@heroicons/react/20/solid";
import ProjectCard from "./ProjectCard";
import { projectsData, type ProjectCategory } from "../data/projects";

type FilterOption = "All" | ProjectCategory;

const filterOptions: FilterOption[] = ["All", "NLP & AI", "Data & BI", "Engineering"];

const cardDeckVariants = {
    enter: (direction: number) => ({
        opacity: 0,
        x: direction >= 0 ? 56 : -56,
        scale: 0.97,
        rotateY: direction >= 0 ? 4 : -4,
    }),
    center: {
        opacity: 1,
        x: 0,
        scale: 1,
        rotateY: 0,
    },
    exit: (direction: number) => ({
        opacity: 0,
        x: direction >= 0 ? -56 : 56,
        scale: 0.97,
        rotateY: direction >= 0 ? -4 : 4,
    }),
};

const Projects = () => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    const filteredProjects =
        selectedCategory === "All"
            ? projectsData
            : projectsData.filter((project) => project.category === selectedCategory);

    const safeIndex = activeIndex < filteredProjects.length ? activeIndex : 0;
    const currentProject = filteredProjects[safeIndex];
    const nextProject =
        filteredProjects[(safeIndex + 1) % filteredProjects.length];

    const handleCategoryChange = (option: FilterOption) => {
        if (option === selectedCategory) return;
        setDirection(1);
        setSelectedCategory(option);
        setActiveIndex(0);
    };

    const goToPrev = () => {
        if (filteredProjects.length <= 1) return;
        setDirection(-1);
        setActiveIndex((prev) =>
            prev === 0 ? filteredProjects.length - 1 : prev - 1
        );
    };

    const goToNext = () => {
        if (filteredProjects.length <= 1) return;
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
    };

    const goToIndex = (index: number) => {
        if (index === safeIndex) return;
        setDirection(index > safeIndex ? 1 : -1);
        setActiveIndex(index);
    };

    return (
        <section id="projects" className="flex flex-col">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 sm:mb-8 gap-2 md:gap-0"
            >
                <h2 className="text-[#fff] text-2xl font-semibold font-[family-name:var(--font-geist-sans)]">
                    <span className="text-[13px] font-light font-[family-name:var(--font-geist-mono)] mr-2 opacity-70">
                        03.
                    </span>
                    What I&apos;ve Built
                </h2>
                <a
                    href="https://github.com/JeroldGomez"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group transition-all duration-200 text-[#fff] hover:text-[#929DA7] font-extralight text-[13px] font-[family-name:var(--font-geist-mono)]"
                >
                    View More on Github
                    <ArrowUpRightIcon className="w-4 h-4 ml-1 inline-block opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
            </motion.div>

            {/* Filter tabs + sliding layoutId numbered index bar */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800/80 pt-5 pb-5"
            >
                <div
                    role="tablist"
                    aria-label="Filter projects by category"
                    className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-neutral-800 bg-neutral-900/60 p-1"
                >
                    {filterOptions.map((option) => {
                        const isActive = selectedCategory === option;
                        return (
                            <button
                                key={option}
                                role="tab"
                                aria-selected={isActive}
                                type="button"
                                onClick={() => handleCategoryChange(option)}
                                className={`relative cursor-pointer whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-[family-name:var(--font-geist-mono)] transition-colors duration-150 ${
                                    isActive
                                        ? "text-white font-medium"
                                        : "text-[#929DA7] hover:text-white"
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="projectFilterHighlight"
                                        transition={{
                                            type: "spring",
                                            stiffness: 420,
                                            damping: 34,
                                        }}
                                        className="absolute inset-0 rounded-md border border-white/15 bg-white/10"
                                    />
                                )}
                                <span className="relative z-10">{option}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Clickable project index selector with sliding highlight */}
                <div className="flex items-center gap-1" role="group" aria-label="Select project">
                    {filteredProjects.map((project, index) => {
                        const isActive = index === safeIndex;
                        return (
                            <button
                                key={project.title}
                                type="button"
                                onClick={() => goToIndex(index)}
                                aria-label={`Show project ${index + 1}: ${project.title}`}
                                aria-current={isActive ? "true" : undefined}
                                className={`relative cursor-pointer h-7 min-w-7 px-2 rounded-md text-[11px] font-[family-name:var(--font-geist-mono)] tabular-nums transition-colors duration-150 ${
                                    isActive
                                        ? "text-black font-semibold"
                                        : "text-[#929DA7] hover:text-white"
                                }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="projectIndexHighlight"
                                        transition={{
                                            type: "spring",
                                            stiffness: 440,
                                            damping: 32,
                                        }}
                                        className="absolute inset-0 rounded-md bg-white"
                                    />
                                )}
                                <span className="relative z-10">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </motion.div>

            {/* Interactive Card Deck Showcase */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
                className="relative"
            >
                {/* Layered depth deck peek behind active card */}
                {filteredProjects.length > 1 && (
                    <>
                        <motion.div
                            aria-hidden="true"
                            key={`deck-back-2-${safeIndex}`}
                            initial={prefersReducedMotion ? false : { opacity: 0.25, y: 10, scale: 0.96 }}
                            animate={{ opacity: 0.35, y: 12, scale: 0.965 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="pointer-events-none absolute inset-x-4 bottom-0 top-3 rounded-xl border border-neutral-800/60 bg-neutral-900/30"
                        />
                        <motion.div
                            aria-hidden="true"
                            key={`deck-back-1-${safeIndex}`}
                            initial={prefersReducedMotion ? false : { opacity: 0.4, y: 5, scale: 0.98 }}
                            animate={{ opacity: 0.55, y: 6, scale: 0.985 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="pointer-events-none absolute inset-x-2 bottom-0 top-1.5 rounded-xl border border-neutral-800/80 bg-neutral-900/45"
                        />
                    </>
                )}

                <div style={{ perspective: "1200px" }} className="relative z-10 overflow-hidden rounded-xl">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={`${selectedCategory}-${currentProject.title}`}
                            custom={direction}
                            variants={
                                prefersReducedMotion
                                    ? {
                                          enter: { opacity: 0 },
                                          center: { opacity: 1 },
                                          exit: { opacity: 0 },
                                      }
                                    : cardDeckVariants
                            }
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 30,
                                opacity: { duration: 0.2 },
                            }}
                        >
                            <ProjectCard
                                index={safeIndex}
                                total={filteredProjects.length}
                                title={currentProject.title}
                                category={currentProject.category}
                                imageUrl={currentProject.imageUrl}
                                description={currentProject.description}
                                technologies={currentProject.technologies}
                                liveLink={currentProject.liveLink}
                                githubLink={currentProject.githubLink}
                                reducedMotion={prefersReducedMotion}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Prev / Next Navigation Footer */}
                {filteredProjects.length > 1 && (
                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                        <div className="flex items-center gap-2">
                            <motion.button
                                whileHover={prefersReducedMotion ? undefined : { x: -2 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                                type="button"
                                onClick={goToPrev}
                                aria-label="Previous project"
                                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/60 px-3.5 py-2 text-xs font-[family-name:var(--font-geist-mono)] text-[#d4d4d4] transition-colors duration-150 hover:border-neutral-700 hover:bg-neutral-800/80 hover:text-white"
                            >
                                <ArrowLeftIcon className="w-3.5 h-3.5" />
                                <span>Previous</span>
                            </motion.button>
                            <motion.button
                                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                                type="button"
                                onClick={goToNext}
                                aria-label="Next project"
                                className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold font-[family-name:var(--font-geist-mono)] text-black transition-colors duration-150 hover:bg-[#d4d4d4]"
                            >
                                <span>Next Project</span>
                                <ArrowRightIcon className="w-3.5 h-3.5" />
                            </motion.button>
                        </div>

                        <motion.button
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                            type="button"
                            onClick={goToNext}
                            className="cursor-pointer group inline-flex items-center gap-2 text-left text-xs font-[family-name:var(--font-geist-mono)] text-[#929DA7] hover:text-white transition-colors min-w-0"
                        >
                            <span className="shrink-0 text-neutral-500">Up next:</span>
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={nextProject.title}
                                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                                    transition={{ duration: 0.18, ease: "easeOut" }}
                                    className="truncate text-[#d4d4d4] group-hover:text-white"
                                >
                                    {nextProject.title}
                                </motion.span>
                            </AnimatePresence>
                            <ArrowRightIcon className="w-3.5 h-3.5 shrink-0 opacity-70 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </motion.button>
                    </div>
                )}
            </motion.div>
        </section>
    );
};

export default Projects;
