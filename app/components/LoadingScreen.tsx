'use client';

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createNoise3D } from "simplex-noise";

interface LoadingScreenProps {
    onComplete?: () => void;
}

const CHARACTER_SET = ".,:;-+=08#&$%@";
const CELL_SIZE = 16;
const MOBILE_CELL_SIZE = 24;
const FONT_SIZE = 16;
const NOISE_ZOOM = 0.045;
const MAX_PIXEL_RATIO = 1.5;

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const [isVisible, setIsVisible] = useState(true);
    const [isDissolving, setIsDissolving] = useState(false);
    const [progress, setProgress] = useState(0);

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const noise3DRef = useRef(createNoise3D());
    const hasCompletedRef = useRef(false);
    const dissolveStartRef = useRef<number | null>(null);

    useEffect(() => {
        const notifyComplete = () => {
            if (!hasCompletedRef.current) {
                hasCompletedRef.current = true;
                onComplete?.();
            }
        };

        if (prefersReducedMotion) {
            setProgress(100);
            const timer = setTimeout(() => {
                setIsVisible(false);
                notifyComplete();
            }, 180);
            return () => clearTimeout(timer);
        }

        const canvas = canvasRef.current;
        if (!canvas) {
            setIsVisible(false);
            notifyComplete();
            return;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) {
            setIsVisible(false);
            notifyComplete();
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const mobileViewport = window.matchMedia("(max-width: 767px)");
        let pixelRatio = 1;

        const resizeCanvas = () => {
            pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
            canvas.width = Math.round(window.innerWidth * pixelRatio);
            canvas.height = Math.round(window.innerHeight * pixelRatio);
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        };

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const loadDuration = 820;
        const pauseBeforeDissolve = 120;
        const dissolveDuration = 780;
        const startTime = performance.now();

        let rafId: number;
        let phase: "loading" | "pause" | "dissolving" | "done" = "loading";
        let pauseStart = 0;

        const drawFrame = (now: number) => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const cellSize = mobileViewport.matches ? MOBILE_CELL_SIZE : CELL_SIZE;
            const cols = Math.ceil(width / cellSize);
            const rows = Math.ceil(height / cellSize);
            const timeSec = now / 1000;

            let dissolveProgress = 0;

            if (phase === "loading") {
                const ratio = Math.min((now - startTime) / loadDuration, 1);
                const eased = 1 - Math.pow(1 - ratio, 3);
                setProgress(Math.round(eased * 100));
                if (ratio >= 1) {
                    phase = "pause";
                    pauseStart = now;
                }
            } else if (phase === "pause") {
                if (now - pauseStart >= pauseBeforeDissolve) {
                    phase = "dissolving";
                    dissolveStartRef.current = now;
                    setIsDissolving(true);
                }
            } else if (phase === "dissolving") {
                const dStart = dissolveStartRef.current ?? now;
                const raw = Math.min((now - dStart) / dissolveDuration, 1);
                // Smooth cubic in-out curve for the ASCII wave reveal
                dissolveProgress =
                    raw < 0.5
                        ? 4 * raw * raw * raw
                        : 1 - Math.pow(-2 * raw + 2, 3) / 2;

                if (raw >= 0.22) {
                    notifyComplete();
                }
                if (raw >= 1) {
                    phase = "done";
                    setIsVisible(false);
                    return;
                }
            }

            ctx.clearRect(0, 0, width, height);
            ctx.font = `${FONT_SIZE}px monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const centerX = cols / 2;
            const centerY = rows / 2;
            const maxDist = Math.hypot(centerX, centerY) || 1;

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * cellSize;
                    const y = j * cellSize;
                    const noiseVal =
                        (noise3DRef.current(
                            i * NOISE_ZOOM,
                            j * NOISE_ZOOM,
                            timeSec * 0.25
                        ) +
                            1) /
                        2;

                    const distRatio = Math.hypot(i - centerX, j - centerY) / maxDist;
                    // Center opens organically into the Hero while outer cells dissolve in ASCII waves
                    const threshold = noiseVal * 0.68 + distRatio * 0.32;

                    if (phase !== "dissolving") {
                        // Solid #0a0a0a backdrop with ambient blue ASCII field during loading
                        ctx.fillStyle = "#0a0a0a";
                        ctx.fillRect(x, y, cellSize + 0.5, cellSize + 0.5);

                        const charIndex = Math.min(
                            Math.floor(noiseVal * CHARACTER_SET.length),
                            CHARACTER_SET.length - 1
                        );
                        const alpha = Math.pow(noiseVal, 2) * 0.55;
                        ctx.fillStyle = `rgba(0, 119, 182, ${alpha.toFixed(3)})`;
                        ctx.fillText(
                            CHARACTER_SET[charIndex],
                            x + cellSize / 2,
                            y + cellSize / 2
                        );
                    } else {
                        const scaledCutoff = dissolveProgress * 1.12;
                        const delta = threshold - scaledCutoff;

                        if (delta > 0) {
                            // Unrevealed cell: solid #0a0a0a mask + ASCII character
                            ctx.fillStyle = "#0a0a0a";
                            ctx.fillRect(x, y, cellSize + 0.5, cellSize + 0.5);

                            const isWaveEdge = delta < 0.14;
                            const charIndex = isWaveEdge
                                ? Math.min(
                                      CHARACTER_SET.length - 1,
                                      Math.floor(
                                          (0.6 + noiseVal * 0.4) * CHARACTER_SET.length
                                      )
                                  )
                                : Math.min(
                                      Math.floor(noiseVal * CHARACTER_SET.length),
                                      CHARACTER_SET.length - 1
                                  );

                            ctx.fillStyle = isWaveEdge
                                ? `rgba(56, 189, 248, ${(0.85 * (1 - delta / 0.14) + 0.25).toFixed(3)})`
                                : `rgba(0, 119, 182, ${(Math.pow(noiseVal, 2) * 0.65).toFixed(3)})`;

                            ctx.fillText(
                                CHARACTER_SET[charIndex],
                                x + cellSize / 2,
                                y + cellSize / 2
                            );
                        } else if (delta > -0.1) {
                            // Trailing bright ASCII echo over already-revealed Hero space
                            const echoAlpha = (1 - Math.abs(delta) / 0.1) * 0.55;
                            const charIndex = Math.floor(
                                noiseVal * (CHARACTER_SET.length - 1)
                            );
                            ctx.fillStyle = `rgba(0, 119, 182, ${echoAlpha.toFixed(3)})`;
                            ctx.fillText(
                                CHARACTER_SET[charIndex],
                                x + cellSize / 2,
                                y + cellSize / 2
                            );
                        }
                    }
                }
            }

            rafId = requestAnimationFrame(drawFrame);
        };

        rafId = requestAnimationFrame(drawFrame);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("resize", resizeCanvas);
            document.body.style.overflow = previousOverflow;
        };
    }, [prefersReducedMotion, onComplete]);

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
                    exit={{ opacity: 0, transition: { duration: 0.18 } }}
                    className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 ${
                        isDissolving ? "pointer-events-none" : ""
                    }`}
                >
                    <canvas
                        ref={canvasRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 block"
                    />

                    <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={
                            isDissolving
                                ? {
                                      opacity: 0,
                                      scale: 0.98,
                                      transition: { duration: 0.22, ease: "easeOut" },
                                  }
                                : {
                                      opacity: 1,
                                      y: 0,
                                      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                                  }
                        }
                        className="relative z-10 w-full max-w-xs flex flex-col gap-5 rounded-xl border border-white/10 bg-[#0a0a0a]/85 px-6 py-5 backdrop-blur-md"
                    >
                        <div className="flex items-baseline justify-between gap-4">
                            <span className="text-lg font-semibold tracking-tight text-white font-[family-name:var(--font-geist-sans)]">
                                Jerold Gomez
                            </span>
                            <span className="text-xs font-[family-name:var(--font-geist-mono)] text-[#929DA7] tabular-nums">
                                {String(progress).padStart(3, "0")}%
                            </span>
                        </div>

                        <div className="h-px w-full bg-neutral-800 overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-cyan-400/80 via-sky-300 to-white transition-[width] duration-75 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <p className="text-xs text-[#929DA7] font-[family-name:var(--font-geist-mono)]">
                            Turning data into{" "}
                            <span className="font-[family-name:var(--font-playfair-display)] italic text-white">
                                meaningful stories
                            </span>
                        </p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
