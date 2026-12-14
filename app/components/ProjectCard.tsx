'use client';

import Image from "next/image";
import { ArrowUpRightIcon, CodeBracketIcon } from "@heroicons/react/20/solid";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import type { ProjectCategory } from "../data/projects";

interface ProjectCardProps {
    index: number;
    total: number;
    title: string;
    category: ProjectCategory;
    imageUrl: string;
    description: string;
    technologies: string[];
    liveLink?: string | null;
    githubLink?: string | null;
    reducedMotion?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    index,
    total,
    title,
    category,
    imageUrl,
    description,
    technologies,
    liveLink,
    githubLink,
    reducedMotion = false,
}) => {
    const paragraphs = description
        .split('\n\n')
        .map((p) => p.trim())
        .filter(Boolean);

    const formattedIndex = String(index + 1).padStart(2, '0');
    const formattedTotal = String(total).padStart(2, '0');

    const cardBody = (
        <article className="group/proj relative overflow-hidden rounded-xl border border-neutral-800/90 bg-neutral-900/70 backdrop-blur-md transition-colors duration-200 hover:border-neutral-700/90">
            <div className="grid grid-cols-1 md:grid-cols-[15rem_minmax(0,1fr)] gap-6 md:gap-7 p-5 sm:p-6">
                {/* Left preview & metadata */}
                <div className="flex flex-col gap-3">
                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="relative aspect-[16/10] md:aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-neutral-950/70"
                    >
                        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <Image
                            src={imageUrl}
                            alt={`Preview of ${title}`}
                            fill
                            sizes="(max-width: 768px) 100vw, 240px"
                            className="object-cover transition-transform duration-500 ease-out group-hover/proj:scale-[1.04]"
                        />
                    </motion.div>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center justify-between text-xs font-[family-name:var(--font-geist-mono)] text-[#929DA7] tabular-nums"
                    >
                        <span>
                            <span className="text-white">{formattedIndex}</span>
                            <span className="mx-1 text-neutral-600">/</span>
                            <span>{formattedTotal}</span>
                        </span>
                        <span className="text-cyan-300/90">{category}</span>
                    </motion.div>
                </div>

                {/* Right details with staggered micro-reveals */}
                <div className="min-w-0 flex flex-col">
                    <motion.h3
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                        className="text-lg sm:text-xl font-semibold text-white leading-snug font-[family-name:var(--font-geist-sans)]"
                    >
                        {title}
                    </motion.h3>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.34, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 flex-grow space-y-3 text-sm leading-relaxed text-[#929DA7] font-[family-name:var(--font-geist-sans)]"
                    >
                        {paragraphs.map((paragraph, pIndex) => (
                            <p key={pIndex}>{paragraph}</p>
                        ))}
                    </motion.div>

                    <motion.p
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.32, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-5 pt-3 border-t border-neutral-800/80 text-xs leading-relaxed font-[family-name:var(--font-geist-mono)] text-[#c4c4c4]/85"
                    >
                        {technologies.map((tech, techIndex) => (
                            <span key={tech}>
                                <span className="text-[#d4d4d4]">{tech.trim()}</span>
                                {techIndex < technologies.length - 1 && (
                                    <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                                )}
                            </span>
                        ))}
                    </motion.p>

                    {(liveLink || githubLink) && (
                        <motion.div
                            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-4 flex flex-wrap items-center gap-5"
                        >
                            {liveLink && (
                                <a
                                    href={liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/link inline-flex items-center gap-1.5 text-xs font-medium font-[family-name:var(--font-geist-mono)] text-white hover:text-cyan-300 transition-colors duration-200"
                                >
                                    <span>Live Demo</span>
                                    <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                </a>
                            )}
                            {githubLink && (
                                <a
                                    href={githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/link inline-flex items-center gap-1.5 text-xs font-medium font-[family-name:var(--font-geist-mono)] text-white hover:text-cyan-300 transition-colors duration-200"
                                >
                                    <CodeBracketIcon className="w-3.5 h-3.5 opacity-75" />
                                    <span>Source Code</span>
                                    <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                                </a>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </article>
    );

    if (reducedMotion) {
        return cardBody;
    }

    return (
        <Tilt
            className="overflow-hidden rounded-xl"
            perspective={1200}
            glareEnable={true}
            glareMaxOpacity={0.06}
            glarePosition="all"
            scale={1.008}
            tiltMaxAngleX={2.5}
            tiltMaxAngleY={2.5}
            transitionSpeed={900}
        >
            {cardBody}
        </Tilt>
    );
};

export default ProjectCard;