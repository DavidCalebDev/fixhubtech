"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

export function MobileNav({ children }: { children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const drawerContent = (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] md:hidden bg-[#fbf8f3]/95 backdrop-blur-xl flex flex-col"
                >
                    <div className="flex items-center justify-end h-16 px-6 border-b border-[#e8e2dc]">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="w-10 h-10 rounded-full bg-white border border-[#e8e2dc] flex items-center justify-center text-[#171622] hover:bg-[#f0edff] transition-colors"
                            aria-label="Close navigation"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto w-full px-4 py-4">
                        <div className="max-w-md mx-auto w-full pb-12 rounded-2xl overflow-hidden border border-[#e8e2dc] bg-white">
                            {children}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="w-10 h-10 rounded-xl border border-[#e8e2dc] bg-white flex items-center justify-center text-[#171622] hover:bg-[#f0edff] transition-colors md:hidden"
                aria-label="Open menu"
            >
                <Menu className="w-5 h-5" />
            </button>
            {mounted && typeof document !== "undefined"
                ? createPortal(drawerContent, document.body)
                : null}
        </>
    );
}
