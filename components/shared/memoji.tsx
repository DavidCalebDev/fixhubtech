"use client";

import React from "react";

export type MemojiVariant = "josh" | "woman" | "glasses";

/**
 * Mounts the shared SVG gradient & symbol definitions for the glossy,
 * friendly Memoji-inspired FixHub characters once at the document root.
 */
export function MemojiSpriteDefs() {
    return (
        <svg
            aria-hidden="true"
            width="0"
            height="0"
            style={{ position: "absolute", left: "-9999px" }}
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <radialGradient id="skinWarm" cx="34%" cy="25%" r="80%">
                    <stop stopColor="#f7c99e" />
                    <stop offset=".58" stopColor="#c98258" />
                    <stop offset="1" stopColor="#945333" />
                </radialGradient>
                <radialGradient id="skinDeep" cx="32%" cy="25%" r="80%">
                    <stop stopColor="#d99a70" />
                    <stop offset=".58" stopColor="#985a3c" />
                    <stop offset="1" stopColor="#633923" />
                </radialGradient>
                <radialGradient id="skinLight" cx="35%" cy="24%" r="80%">
                    <stop stopColor="#ffe0c3" />
                    <stop offset=".62" stopColor="#d99b78" />
                    <stop offset="1" stopColor="#a9684d" />
                </radialGradient>
                <linearGradient id="hairDark" x2="0" y2="1">
                    <stop stopColor="#393044" />
                    <stop offset="1" stopColor="#14121c" />
                </linearGradient>
                <linearGradient id="shirtBlue" x2="1" y2="1">
                    <stop stopColor="#7d86ff" />
                    <stop offset="1" stopColor="#343fce" />
                </linearGradient>
                <linearGradient id="shirtCoral" x2="1" y2="1">
                    <stop stopColor="#ff9c9f" />
                    <stop offset="1" stopColor="#df5e79" />
                </linearGradient>
                <linearGradient id="shirtMint" x2="1" y2="1">
                    <stop stopColor="#83d9bd" />
                    <stop offset="1" stopColor="#329b81" />
                </linearGradient>
                <linearGradient id="hairCurly" x2="0" y2="1">
                    <stop stopColor="#593321" />
                    <stop offset="1" stopColor="#211710" />
                </linearGradient>

                <symbol id="avatar-josh" viewBox="0 0 300 340">
                    <ellipse className="avatar-shadow" cx="150" cy="325" rx="105" ry="12" />
                    <path fill="url(#shirtBlue)" d="M42 340q4-92 67-104h82q63 12 67 104z" />
                    <path fill="#252b9e" d="M112 237q38 34 76 0l20 103H92z" opacity=".35" />
                    <rect x="126" y="202" width="48" height="54" rx="20" fill="url(#skinDeep)" />
                    <ellipse cx="88" cy="150" rx="17" ry="24" fill="url(#skinDeep)" />
                    <ellipse cx="212" cy="150" rx="17" ry="24" fill="url(#skinDeep)" />
                    <path d="M72 115q-8-68 78-76 87 6 78 78l-5 65q-9 61-73 68-66-8-75-68z" fill="url(#skinDeep)" />
                    <path d="M69 133Q49 54 105 30q58-27 110 8 40 28 16 101-10-51-48-67-52 27-110 5z" fill="url(#hairCurly)" />
                    <g fill="#75462d">
                        <circle cx="79" cy="73" r="20" />
                        <circle cx="103" cy="43" r="23" />
                        <circle cx="135" cy="33" r="23" />
                        <circle cx="169" cy="34" r="23" />
                        <circle cx="199" cy="47" r="23" />
                        <circle cx="222" cy="78" r="20" />
                    </g>
                    <g fill="#fff">
                        <ellipse cx="119" cy="147" rx="14" ry="17" />
                        <ellipse cx="181" cy="147" rx="14" ry="17" />
                    </g>
                    <g fill="#302019">
                        <ellipse cx="122" cy="149" rx="7" ry="10" />
                        <ellipse cx="184" cy="149" rx="7" ry="10" />
                    </g>
                    <g fill="#fff">
                        <circle cx="125" cy="144" r="3.5" />
                        <circle cx="187" cy="144" r="3.5" />
                    </g>
                    <path
                        d="M101 125q18-13 34-2M166 123q18-12 34 1"
                        fill="none"
                        stroke="#342018"
                        strokeWidth="7"
                        strokeLinecap="round"
                    />
                    <ellipse cx="102" cy="177" rx="13" ry="7" fill="#e88c7a" opacity=".5" />
                    <ellipse cx="198" cy="177" rx="13" ry="7" fill="#e88c7a" opacity=".5" />
                    <path
                        d="M139 177q11 8 22 0"
                        stroke="#8a4c38"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                    />
                    <path
                        d="M126 196q24 27 48 0-24 12-48 0"
                        fill="#fff"
                        stroke="#713b2b"
                        strokeWidth="3"
                    />
                    <path
                        d="M127 196q23 9 46 0"
                        stroke="#743c2c"
                        strokeWidth="3"
                        fill="none"
                    />
                </symbol>

                <symbol id="avatar-woman" viewBox="0 0 220 250">
                    <ellipse cx="110" cy="240" rx="75" ry="8" fill="#35233b18" />
                    <path d="M25 250q3-68 50-78h70q47 10 50 78z" fill="url(#shirtCoral)" />
                    <rect x="91" y="147" width="38" height="42" rx="15" fill="url(#skinLight)" />
                    <path d="M48 106q-7-68 62-73 67 7 62 78l-4 58q-11 51-58 54-48-4-59-55z" fill="url(#skinLight)" />
                    <g fill="url(#hairCurly)">
                        <circle cx="55" cy="66" r="28" />
                        <circle cx="77" cy="39" r="28" />
                        <circle cx="111" cy="31" r="28" />
                        <circle cx="146" cy="39" r="28" />
                        <circle cx="168" cy="70" r="28" />
                        <circle cx="48" cy="113" r="22" />
                        <circle cx="172" cy="115" r="22" />
                    </g>
                    <g fill="#fff">
                        <ellipse cx="87" cy="119" rx="11" ry="14" />
                        <ellipse cx="137" cy="119" rx="11" ry="14" />
                    </g>
                    <g fill="#34221d">
                        <circle cx="89" cy="120" r="6" />
                        <circle cx="139" cy="120" r="6" />
                    </g>
                    <path
                        d="M73 100q14-9 27-1M126 99q14-9 27 0"
                        stroke="#40251d"
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                    />
                    <ellipse cx="72" cy="145" rx="10" ry="6" fill="#ef8b91" opacity=".55" />
                    <ellipse cx="152" cy="145" rx="10" ry="6" fill="#ef8b91" opacity=".55" />
                    <path
                        d="M91 158q19 22 38 0-19 10-38 0"
                        fill="#fff"
                        stroke="#8f4c49"
                        strokeWidth="2.5"
                    />
                </symbol>

                <symbol id="avatar-glasses" viewBox="0 0 220 250">
                    <ellipse cx="110" cy="240" rx="75" ry="8" fill="#35233b18" />
                    <path d="M25 250q3-68 50-78h70q47 10 50 78z" fill="url(#shirtMint)" />
                    <rect x="91" y="147" width="38" height="42" rx="15" fill="url(#skinWarm)" />
                    <path d="M48 106q-7-68 62-73 67 7 62 78l-4 58q-11 51-58 54-48-4-59-55z" fill="url(#skinWarm)" />
                    <path d="M48 111Q40 35 110 30q76 0 67 83-17-37-56-45-34 25-73 12z" fill="url(#hairDark)" />
                    <g fill="#fff">
                        <ellipse cx="85" cy="119" rx="12" ry="14" />
                        <ellipse cx="137" cy="119" rx="12" ry="14" />
                    </g>
                    <g fill="#302019">
                        <circle cx="87" cy="120" r="6" />
                        <circle cx="139" cy="120" r="6" />
                    </g>
                    <g fill="none" stroke="#343047" strokeWidth="5">
                        <rect x="66" y="103" width="43" height="34" rx="12" />
                        <rect x="113" y="103" width="43" height="34" rx="12" />
                        <path d="M109 116h5" />
                    </g>
                    <path
                        d="M73 96q13-8 25-1M126 95q13-8 25 0"
                        stroke="#33251f"
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                    />
                    <path
                        d="M91 159q19 22 38 0-19 10-38 0"
                        fill="#fff"
                        stroke="#874c34"
                        strokeWidth="2.5"
                    />
                </symbol>
            </defs>
        </svg>
    );
}

export function MemojiAvatar({
    variant,
    className = "w-10 h-10",
    ariaLabel,
}: {
    variant: MemojiVariant;
    className?: string;
    ariaLabel?: string;
}) {
    const viewBox = variant === "josh" ? "0 0 300 340" : "0 0 220 250";
    return (
        <svg
            className={`face ${className}`}
            viewBox={viewBox}
            aria-hidden={!ariaLabel}
            aria-label={ariaLabel}
            role={ariaLabel ? "img" : undefined}
        >
            <use href={`#avatar-${variant}`} />
        </svg>
    );
}
