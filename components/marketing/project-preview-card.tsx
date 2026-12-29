"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { MemojiAvatar, MemojiVariant } from "@/components/shared/memoji";

const VISUAL_THEMES = [
    {
        bg: "bg-[#f9d9c8]",
        bar: "#d58b5d",
        pill: "#4857f5",
        rotate: "-3deg",
        face: "woman" as MemojiVariant,
        style: "lines",
    },
    {
        bg: "bg-[#d9e8ff]",
        bar: "#777bff",
        pill: "#4857f5",
        rotate: "3deg",
        face: "glasses" as MemojiVariant,
        style: "cards",
    },
    {
        bg: "bg-[#d7f0e5]",
        bar: "#54aa8b",
        pill: "#55b795",
        rotate: "-2deg",
        face: "woman" as MemojiVariant,
        style: "menu",
    },
    {
        bg: "bg-[#e9e5ff]",
        bar: "#4857f5",
        pill: "#4857f5",
        rotate: "2deg",
        face: "josh" as MemojiVariant,
        style: "lines",
    },
];

export interface ProjectPreviewProps {
    title: string;
    category: string;
    summary: string;
    slug?: string;
    screenshots?: string[];
    index: number;
}

export function ProjectPreviewCard({
    title,
    category,
    summary,
    slug,
    screenshots,
    index,
}: ProjectPreviewProps) {
    const cardRef = useRef<HTMLElement>(null);
    const theme = VISUAL_THEMES[index % VISUAL_THEMES.length];
    const href = slug ? `/portfolio/${slug}` : "/portfolio";
    const coverImage = screenshots && screenshots.length > 0 ? screenshots[0] : null;

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (reduceMotion || !finePointer) return;

        const visual = card.querySelector<HTMLElement>(".project-visual");
        if (!visual) return;

        const onMove = (e: PointerEvent) => {
            const r = visual.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            visual.style.transform = `perspective(800px) rotateX(${-y * 3}deg) rotateY(${x * 4}deg)`;
        };

        const onLeave = () => {
            visual.style.transform = "";
        };

        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        return () => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (
        <article ref={cardRef} className="project-card group">
            <Link href={href} className="flex flex-col h-full">
                <div className={`project-visual ${theme.bg}`}>
                    <div
                        className="mock-window"
                        style={{ transform: `translateZ(28px) rotate(${theme.rotate})` }}
                    >
                        <div className="h-[17px] bg-[#f4f1ed] flex items-center gap-1 px-2.5">
                            <i className="w-[5px] h-[5px] rounded-full bg-[#c6c1bd] block" />
                            <i className="w-[5px] h-[5px] rounded-full bg-[#c6c1bd] block" />
                            <i className="w-[5px] h-[5px] rounded-full bg-[#c6c1bd] block" />
                        </div>

                        {coverImage ? (
                            <div className="w-full h-[calc(100%-17px)] overflow-hidden bg-white">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={coverImage}
                                    alt={title}
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                        ) : theme.style === "cards" ? (
                            <div className="p-3.5">
                                <div
                                    className="h-[5px] rounded-lg mb-2"
                                    style={{ width: "30%", background: theme.bar }}
                                />
                                <div className="h-[15px] rounded-lg bg-[#29263a] w-[72%] mb-2" />
                                <div className="flex gap-2 mt-3">
                                    <div className="h-[45px] flex-1 bg-[#e8e8ff] rounded-md" />
                                    <div className="h-[45px] flex-1 bg-[#d6e4ff] rounded-md" />
                                </div>
                            </div>
                        ) : (
                            <div className="p-3.5">
                                <div
                                    className="h-[5px] rounded-lg mb-2"
                                    style={{
                                        width: theme.style === "menu" ? "30%" : "38%",
                                        background: theme.bar,
                                    }}
                                />
                                <div className="h-[15px] rounded-lg bg-[#29263a] w-[85%] mb-2" />
                                <div
                                    className="h-[7px] rounded-lg bg-[#e9e6e3] my-1.5"
                                    style={{ width: theme.style === "menu" ? "90%" : "65%" }}
                                />
                                <div
                                    className="w-[60px] h-[16px] rounded-full mt-3"
                                    style={{ background: theme.pill }}
                                />
                            </div>
                        )}
                    </div>
                    <MemojiAvatar variant={theme.face} className="project-face" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-[#4857f5] font-bold">
                        <span className="w-[7px] h-[7px] rounded-full bg-current opacity-65" />
                        <span>{category}</span>
                    </div>
                    <h3 className="font-display font-bold text-[23px] tracking-[-0.03em] text-[#171622] my-1.5">
                        {title}
                    </h3>
                    <p className="text-[14px] text-[#706e7a] m-0 flex-1 leading-relaxed">
                        {summary}
                    </p>
                    <span className="inline-flex items-center self-start mt-4 text-[#4857f5] group-hover:text-[#2527a8] text-[12px] font-bold tracking-[0.01em] transition-colors">
                        Explore this type of project ↗
                    </span>
                </div>
            </Link>
        </article>
    );
}
