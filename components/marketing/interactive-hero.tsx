"use client";

import React, { useEffect, useRef } from "react";
import { MemojiAvatar } from "@/components/shared/memoji";

export function InteractiveHero() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const hero = heroRef.current;
        if (!hero) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (reduceMotion || !finePointer) return;

        const person = hero.querySelector<HTMLElement>(".hero-person");
        const cards = Array.from(hero.querySelectorAll<HTMLElement>(".float-card"));
        let frame = 0;

        const handlePointerMove = (e: PointerEvent) => {
            const r = hero.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;

            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                hero.style.transform = `rotateX(${-y * 3.5}deg) rotateY(${x * 5}deg)`;
                if (person) {
                    person.style.transform = `translateX(calc(-50% + ${x * 10}px)) translateY(${y * -5}px) translateZ(55px)`;
                }
                cards.forEach((c, i) => {
                    c.style.translate = `${x * (i + 1) * 3}px ${y * (i + 1) * 3}px`;
                });
            });
        };

        const handlePointerLeave = () => {
            cancelAnimationFrame(frame);
            hero.style.transform = "";
            if (person) person.style.transform = "";
            cards.forEach((c) => {
                c.style.translate = "";
            });
        };

        hero.addEventListener("pointermove", handlePointerMove);
        hero.addEventListener("pointerleave", handlePointerLeave);

        return () => {
            cancelAnimationFrame(frame);
            hero.removeEventListener("pointermove", handlePointerMove);
            hero.removeEventListener("pointerleave", handlePointerLeave);
        };
    }, []);

    return (
        <div
            ref={heroRef}
            id="interactiveHero"
            className="hero-art"
            aria-label="Interactive 3D-style founder illustration"
        >
            <div className="float-card one">
                Your next big idea
                <small>Let&apos;s bring it online</small>
            </div>
            <div className="float-card two">
                <span className="text-[#19a77b]">✓</span> More enquiries
                <small>Less friction for customers</small>
            </div>
            <div className="float-card three">
                Made with care
                <small>Designed for real people</small>
            </div>
            <MemojiAvatar
                variant="josh"
                className="hero-person avatar-svg"
                ariaLabel="FixHub founder character"
            />
        </div>
    );
}
