'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRightIcon } from "@heroicons/react/20/solid";
import { motion } from "framer-motion";

interface ExperienceItemProps {
    index?: number;
    date: string;
    startDate: string;
    endDate: string | null;
    inclusive?: boolean;
    logo: string;
    alt: string;
    role: string;
    company: string;
    companyLink?: string;
    description: string;
    location: string;
    locationType: "office" | "remote";
    skills?: string[];
    isCurrent?: boolean;
    liteMotion?: boolean;
}

function formatDuration(
    startDate: string,
    endDate: string | null,
    inclusive: boolean,
    nowYear: number,
    nowMonth: number
): string {
    const [startYear, startMonth] = startDate.split("-").map(Number);
    let endYear = nowYear;
    let endMonth = nowMonth;

    if (endDate) {
        const [parsedYear, parsedMonth] = endDate.split("-").map(Number);
        endYear = parsedYear;
        endMonth = parsedMonth;
    }

    let totalMonths = (endYear - startYear) * 12 + (endMonth - startMonth);
    if (inclusive) {
        totalMonths += 1;
    }
    if (totalMonths < 1) {
        totalMonths = 1;
    }

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts: string[] = [];

    if (years > 0) {
        parts.push(`${years} ${years === 1 ? "year" : "years"}`);
    }
    if (months > 0) {
        parts.push(`${months} ${months === 1 ? "month" : "months"}`);
    }

    return parts.join(" ");
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({
    index = 0,
    date,
    startDate,
    endDate,
    inclusive = false,
    logo,
    alt,
    role,
    company,
    companyLink,
    description,
    location,
    locationType,
    skills = [],
    isCurrent = false,
    liteMotion = false,
}) => {
    const [nowParts, setNowParts] = useState<{ year: number; month: number } | null>(null);

    useEffect(() => {
        const now = new Date();
        setNowParts({
            year: now.getFullYear(),
            month: now.getMonth() + 1,
        });
    }, []);

    const durationLabel =
        endDate || nowParts
            ? formatDuration(
                  startDate,
                  endDate,
                  inclusive,
                  nowParts?.year ?? 2026,
                  nowParts?.month ?? 12
              )
            : null;

    const highlights = description
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

    const workModeLabel = locationType === "remote" ? "Remote" : "On-site";

    const companyLabel = companyLink ? (
        <a
            href={companyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group/company inline-flex items-center gap-1 text-[#c4c4c4] hover:text-white transition-colors duration-200"
        >
            <span>{company}</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover/company:translate-x-0.5 group-hover/company:-translate-y-0.5" />
        </a>
    ) : (
        <span className="text-[#c4c4c4]">{company}</span>
    );

    const rowContent = (
        <article className="group/exp grid grid-cols-1 md:grid-cols-[12.5rem_minmax(0,1fr)] gap-4 md:gap-8 py-7 sm:py-8 transition-colors duration-200">
            {/* Left metadata rail */}
            <div className="flex flex-col gap-1.5 md:pt-1">
                <time
                    className={`text-xs font-[family-name:var(--font-geist-mono)] tabular-nums tracking-tight ${
                        isCurrent ? "text-white font-medium" : "text-[#929DA7]"
                    }`}
                >
                    {date}
                </time>
                {durationLabel && (
                    <span className="text-[11px] font-[family-name:var(--font-geist-mono)] tabular-nums text-[#c4c4c4]/80">
                        {durationLabel}
                    </span>
                )}
                <p className="text-xs leading-relaxed text-[#929DA7]/85 font-[family-name:var(--font-geist-sans)]">
                    <span>{workModeLabel}</span>
                    <span className="mx-1.5 text-neutral-600" aria-hidden="true">·</span>
                    <span>{location}</span>
                </p>
            </div>

            {/* Right role & impact column */}
            <div className="min-w-0 flex flex-col">
                <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-neutral-900/90 border border-white/10 flex items-center justify-center p-1.5 transition-colors duration-200 group-hover/exp:border-white/20">
                        <Image
                            src={logo}
                            alt={alt}
                            width={26}
                            height={26}
                            className="object-contain"
                        />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-white leading-snug font-[family-name:var(--font-geist-sans)]">
                            {role}
                        </h3>
                        <p className="mt-0.5 text-sm font-[family-name:var(--font-geist-sans)] flex flex-wrap items-center gap-x-2">
                            {companyLabel}
                            {isCurrent && (
                                <>
                                    <span className="text-neutral-600" aria-hidden="true">·</span>
                                    <span className="text-xs font-[family-name:var(--font-geist-mono)] text-cyan-300/90">
                                        Current role
                                    </span>
                                </>
                            )}
                        </p>
                    </div>
                </div>

                {highlights.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#929DA7] font-[family-name:var(--font-geist-sans)]">
                        {highlights.map((item) => (
                            <li
                                key={item}
                                className="grid grid-cols-[12px_1fr] gap-2.5"
                            >
                                <span className="text-neutral-600 select-none" aria-hidden="true">—</span>
                                <span className="group-hover/exp:text-[#b4bec7] transition-colors duration-200">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}

                {skills.length > 0 && (
                    <p className="mt-4 pt-3 border-t border-neutral-800/70 text-xs leading-relaxed font-[family-name:var(--font-geist-mono)] text-[#c4c4c4]/85">
                        {skills.map((skill, skillIndex) => (
                            <span key={skill}>
                                <span className="text-[#d4d4d4]">{skill}</span>
                                {skillIndex < skills.length - 1 && (
                                    <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
                                )}
                            </span>
                        ))}
                    </p>
                )}
            </div>
        </article>
    );

    return (
        <li className="border-t border-neutral-800/80">
            {liteMotion ? (
                rowContent
            ) : (
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: 0.12 + index * 0.12, ease: "easeOut" }}
                >
                    {rowContent}
                </motion.div>
            )}
        </li>
    );
};

export default ExperienceItem;
