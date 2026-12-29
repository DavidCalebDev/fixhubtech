"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar({ logoUrl }: { logoUrl?: string }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            {/* Top announcement strip from Memoji Experience */}
            <div className="bg-[#171622] text-white text-center py-2.5 px-3.5 text-xs font-semibold tracking-[0.03em]">
                Good ideas deserve great websites.{" "}
                <span className="text-[#ffdf69]">
                    Now booking new projects · Lagos &amp; worldwide
                </span>
            </div>

            <header className="sticky top-0 z-30 bg-[#fbf8f3]/90 backdrop-blur-md border-b border-[#e8e2dc]">
                <div className="section-container h-[78px] max-sm:h-[68px] flex items-center justify-between gap-5 relative">
                    {/* Brand */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 group"
                        aria-label="FixHub Technology home"
                    >
                        {logoUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={logoUrl}
                                alt="FixHub Technology"
                                className="h-9 w-auto object-contain transition-transform group-hover:scale-105"
                            />
                        ) : null}
                        <span className="font-display font-bold text-[25px] tracking-[-0.07em] text-[#171622] leading-none">
                            FixHub<b className="text-[#4857f5]">.</b>
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <nav
                        aria-label="Primary navigation"
                        className="hidden lg:flex items-center gap-7 text-[14px] font-semibold text-[#171622]"
                    >
                        {NAV_LINKS.filter((l) => l.href !== "/").map((link) => {
                            const isActive =
                                pathname === link.href || pathname.startsWith(`${link.href}/`);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`transition-colors hover:text-[#4857f5] ${
                                        isActive ? "text-[#4857f5]" : "text-[#171622]"
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                        <Link
                            href="/sign-in"
                            className="transition-colors hover:text-[#4857f5] text-[#706e7a]"
                        >
                            Client Portal
                        </Link>
                        <Link
                            href="/quote"
                            className="inline-flex items-center justify-center gap-2 px-[18px] py-[11px] rounded-full bg-[#4857f5] text-white font-bold text-[14px] hover:bg-[#3b4ae8] transition-colors"
                        >
                            <span>Let&apos;s talk</span>
                            <span>↗</span>
                        </Link>
                    </nav>

                    {/* Mobile Actions */}
                    <div className="flex lg:hidden items-center gap-2.5">
                        <Link
                            href="/quote"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#4857f5] text-white font-bold text-xs"
                        >
                            <span>Let&apos;s talk</span>
                            <span>↗</span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            aria-label={isMobileOpen ? "Close navigation" : "Open navigation"}
                            aria-expanded={isMobileOpen}
                            aria-controls="siteMobileNav"
                            className="border border-[#e8e2dc] bg-white rounded-[13px] w-[44px] h-[42px] p-[11px] flex flex-col justify-center gap-[5px] cursor-pointer"
                        >
                            <span
                                className={`block h-[2px] bg-[#171622] rounded-sm transition-transform ${
                                    isMobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
                                }`}
                            />
                            <span
                                className={`block h-[2px] bg-[#171622] rounded-sm transition-transform ${
                                    isMobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
                                }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {isMobileOpen && (
                    <div
                        id="siteMobileNav"
                        className="lg:hidden absolute left-0 right-0 top-[68px] sm:top-[78px] bg-[#fbf8f3] border-b border-x border-[#e8e2dc] rounded-b-[18px] p-4 shadow-[0_18px_35px_rgba(23,22,34,0.1)] flex flex-col gap-1 z-40"
                    >
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileOpen(false)}
                                className="block px-2.5 py-2.5 text-[15px] font-semibold text-[#171622] hover:text-[#4857f5] rounded-xl"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="h-px bg-[#e8e2dc] my-2" />
                        <div className="flex flex-col gap-2 pt-1">
                            <Link
                                href="/sign-in"
                                onClick={() => setIsMobileOpen(false)}
                                className="btn-secondary !py-3 !text-sm w-full"
                            >
                                Client Portal Sign In
                            </Link>
                            <Link
                                href="/quote"
                                onClick={() => setIsMobileOpen(false)}
                                className="btn-primary !py-3 !text-sm w-full !shadow-none"
                            >
                                <span>Start a Project</span>
                                <span>↗</span>
                            </Link>
                        </div>
                    </div>
                )}
            </header>
        </>
    );
}
