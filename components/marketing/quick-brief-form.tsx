"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function QuickBriefForm({ whatsappNumber = "2349060990946" }: { whatsappNumber?: string }) {
    const [status, setStatus] = useState<"idle" | "submitting" | "saved">("idle");
    const [error, setError] = useState("");

    const cleanWa = whatsappNumber.replace(/[^\d]/g, "") || "2349060990946";

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        const form = e.currentTarget;
        if (!form.reportValidity()) return;

        const d = new FormData(form);
        const name = (d.get("name") as string) || "";
        const email = (d.get("email") as string) || "";
        const business = (d.get("business") as string) || "";
        const type = (d.get("type") as string) || "";
        const details = (d.get("details") as string) || "";

        if (email.trim()) {
            setStatus("submitting");
            try {
                await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name,
                        email,
                        subject: `${type}${business ? ` — ${business}` : ""}`,
                        message: details || `Interested in ${type} for ${business || "my business"}.`,
                    }),
                });
                setStatus("saved");
            } catch {
                setStatus("idle");
            }
        }

        const message = [
            "Hello FixHubTech, I would like to discuss a project.",
            "",
            `Name: ${name}`,
            `Business: ${business || "Not provided"}`,
            email ? `Email: ${email}` : null,
            `Service: ${type}`,
            `Project details: ${details || "I would like to discuss this with you."}`,
        ]
            .filter(Boolean)
            .join("\n");

        window.open(
            `https://wa.me/${cleanWa}?text=${encodeURIComponent(message)}`,
            "_blank",
            "noopener,noreferrer"
        );
    }

    return (
        <form
            id="projectForm"
            onSubmit={handleSubmit}
            className="bg-white border border-[#e1dcf2] rounded-[26px] p-6 sm:p-[30px] grid gap-2.5 shadow-[0_18px_45px_rgba(59,50,114,0.05)]"
        >
            {status === "saved" && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#d9f3e8] text-[#175e48] text-xs font-semibold mb-1">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Brief saved to our inbox &amp; opened in WhatsApp!</span>
                </div>
            )}
            {error && (
                <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs font-medium">
                    {error}
                </div>
            )}

            <label htmlFor="clientName" className="text-[13px] font-bold text-[#171622] mt-1">
                Your name
            </label>
            <input
                id="clientName"
                name="name"
                autoComplete="name"
                placeholder="e.g. Alex"
                required
                className="input-premium"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor="clientBusiness" className="block text-[13px] font-bold text-[#171622] mt-1 mb-1.5">
                        Business or brand
                    </label>
                    <input
                        id="clientBusiness"
                        name="business"
                        placeholder="Your business name"
                        className="input-premium"
                    />
                </div>
                <div>
                    <label htmlFor="clientEmail" className="block text-[13px] font-bold text-[#171622] mt-1 mb-1.5">
                        Email (optional)
                    </label>
                    <input
                        id="clientEmail"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        className="input-premium"
                    />
                </div>
            </div>

            <label htmlFor="projectType" className="text-[13px] font-bold text-[#171622] mt-1">
                What do you need?
            </label>
            <select id="projectType" name="type" required className="input-premium">
                <option value="">Choose a service</option>
                <option>Business website</option>
                <option>Website redesign</option>
                <option>Booking or ordering platform</option>
                <option>Custom business system</option>
                <option>Mobile app or digital product</option>
                <option>Something else</option>
            </select>

            <label htmlFor="projectDetails" className="text-[13px] font-bold text-[#171622] mt-1">
                A little about your project
            </label>
            <textarea
                id="projectDetails"
                name="details"
                rows={4}
                placeholder="What are you trying to build or improve?"
                className="input-premium resize-y"
            />

            <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-primary w-full mt-2.5 !shadow-none"
            >
                {status === "submitting" ? (
                    <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Preparing brief...</span>
                    </>
                ) : (
                    <>
                        <span>Send project brief on WhatsApp</span>
                        <span>↗</span>
                    </>
                )}
            </button>

            <small className="text-[#706e7a] text-[11px] leading-[1.5] text-center mt-1">
                Prepares a WhatsApp brief instantly (and logs your inquiry if email is provided).
            </small>
        </form>
    );
}
