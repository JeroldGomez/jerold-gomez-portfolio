'use client';

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LoadingScreen = () => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [isVisible, setIsVisible] = useState(true);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (prefersReducedMotion) {
            setProgress(100);
            const timer = setTimeout(() => setIsVisible(false), 180);
            return () => clearTimeout(timer);
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const duration = 900;
        const start = performance.now();
        let rafId: number;
        let finishTimer: ReturnType<typeof setTimeout> | undefined;

        const tick = (now: number) => {
            const elapsed = now - start;
            const ratio = Math.min(elapsed / duration, 1);
            // Smooth easeOutCubic curve
            const eased = 1 - Math.pow(1 - ratio, 3);
            setProgress(Math.round(eased * 100));

            if (ratio < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                finishTimer = setTimeout(() => {
                    setIsVisible(false);
                }, 140);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(rafId);
            if (finishTimer) clearTimeout(finishTimer);
            document.body.style.overflow = previousOverflow;
        };
    }, [prefersReducedMotion]);

    useEffect(() => {
        if (!isVisible) {
            document.body.style.overflow = "";
        }
    }, [isVisible]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    role="status"
                    aria-label="Loading portfolio"
                    initial={{ opacity: 1 }}
                    exit={
                        prefersReducedMotion
                            ? { opacity: 0, transition: { duration: 0.2 } }
                            : {
                                  opacity: 0,
                                  y: -16,
                                  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
                              }
                    }
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] px-6"
                >
                    <div className="w-full max-w-xs flex flex-col gap-5">
                        <motion.div
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-baseline justify-between gap-4"
                        >
                            <span className="text-lg font-semibold tracking-tight text-white font-[family-name:var(--font-geist-sans)]">
                                Jerold Gomez
                            </span>
                            <span className="text-xs font-[family-name:var(--font-geist-mono)] text-[#929DA7] tabular-nums">
                                {String(progress).padStart(3, "0")}%
                            </span>
                        </motion.div>

                        {/* Minimal hairline loading bar */}
                        <div className="h-px w-full bg-neutral-800 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-cyan-400/80 via-sky-300 to-white transition-[width] duration-75 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <motion.p
                            initial={prefersReducedMotion ? false : { opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.4, delay: 0.12 }}
                            className="text-xs text-[#929DA7] font-[family-name:var(--font-geist-mono)]"
                        >
                            Turning data into{" "}
                            <span className="font-[family-name:var(--font-playfair-display)] italic text-white">
                                meaningful stories
                            </span>
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
