import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { Mail, MessageCircle, Clock, Building2 } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Contact FIXHUBTECH LIMITED (FixHubTech), CAC Registration Number 10096708, incorporated in the Federal Republic of Nigeria.",
};

export default async function ContactPage() {
    let settingsMap: Record<string, string> = {};
    try {
        const settings = await db.select().from(siteSettings);
        settings.forEach((s) => {
            settingsMap[s.key] = s.value;
        });
    } catch (error) {
        console.error("Failed to fetch contact settings:", error);
    }

    const contactEmail = settingsMap["contact_email"] || "hello@fixhubtech.com";
    const contactWhatsapp = settingsMap["contact_whatsapp"] || "+234 906 099 0946";
    const businessHours = settingsMap["business_hours"] || "Mon – Fri, 9am – 6pm";

    return (
        <div className="pt-16 pb-24 bg-[#f0edff]/60">
            <div className="section-container">
                <SectionReveal>
                    <div className="max-w-3xl mb-14">
                        <div className="eyebrow mb-4">Have a project in mind?</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,66px)] text-[#171622] mb-5">
                            Let&apos;s make your next move count.
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl leading-relaxed">
                            Have a project in mind, need a quote, or want to discuss a custom
                            system? Send us a message and we&apos;ll reply promptly.
                        </p>
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Contact form */}
                    <SectionReveal className="lg:col-span-3">
                        <ContactForm />
                    </SectionReveal>

                    {/* Contact info */}
                    <SectionReveal className="lg:col-span-2" delay={0.12}>
                        <div className="space-y-5">
                            <div className="bg-white border border-[#e1dcf2] rounded-[26px] p-7">
                                <h2 className="font-display text-lg font-bold text-[#171622] mb-5">
                                    Quick Contact
                                </h2>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <span className="w-10 h-10 rounded-xl bg-[#eeebff] flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-4 h-4 text-[#4857f5]" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-[#706e7a]">
                                                Email
                                            </p>
                                            <p className="text-sm font-semibold text-[#171622]">
                                                {contactEmail}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-10 h-10 rounded-xl bg-[#d9f3e8] flex items-center justify-center flex-shrink-0">
                                            <MessageCircle className="w-4 h-4 text-[#249a77]" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-[#706e7a]">
                                                WhatsApp / Phone
                                            </p>
                                            <p className="text-sm font-semibold text-[#171622]">
                                                {contactWhatsapp}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="w-10 h-10 rounded-xl bg-[#ffedbd] flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-4 h-4 text-[#8c6400]" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wider text-[#706e7a]">
                                                Business Hours
                                            </p>
                                            <p className="text-sm font-semibold text-[#171622]">
                                                {businessHours}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white border border-[#e1dcf2] rounded-[26px] p-7">
                                <div className="flex items-start gap-3 mb-3">
                                    <span className="w-10 h-10 rounded-xl bg-[#e9e5ff] flex items-center justify-center flex-shrink-0">
                                        <Building2 className="w-4 h-4 text-[#4857f5]" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#4857f5]">
                                            Operating Entity
                                        </p>
                                        <h3 className="font-display text-lg font-bold text-[#171622]">
                                            FIXHUBTECH LIMITED
                                        </h3>
                                    </div>
                                </div>
                                <p className="text-sm text-[#706e7a] leading-relaxed mb-3">
                                    https://fixhubtech.com (FixHubTech) is owned and operated by{" "}
                                    <strong className="text-[#171622]">FIXHUBTECH LIMITED</strong>.
                                </p>
                                <div className="text-xs text-[#706e7a] space-y-1 pt-3 border-t border-[#e8e2dc]">
                                    <p>
                                        CAC Registration Number:{" "}
                                        <strong className="text-[#171622]">10096708</strong>
                                    </p>
                                    <p>
                                        Incorporated in the{" "}
                                        <strong className="text-[#171622]">
                                            Federal Republic of Nigeria
                                        </strong>
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white border border-[#e1dcf2] rounded-[26px] p-7">
                                <h3 className="font-display text-lg font-bold text-[#171622] mb-2">
                                    Prefer a structured conversation?
                                </h3>
                                <p className="text-sm text-[#706e7a] mb-5">
                                    Book a free 15-minute consultation to discuss your project in detail.
                                </p>
                                <Link href="/consultation" className="btn-secondary w-full !shadow-none">
                                    Book Consultation
                                </Link>
                            </div>

                            <div className="bg-[#1c1a2a] text-white rounded-[26px] p-7">
                                <h3 className="font-display text-lg font-bold text-white mb-2">
                                    Need a formal quote?
                                </h3>
                                <p className="text-sm text-[#c4c1d0] mb-5">
                                    Fill out our detailed quote form and get a tailored proposal within 24 hours.
                                </p>
                                <Link href="/quote" className="btn-primary w-full !shadow-none">
                                    <span>Request a Quote</span>
                                    <span>↗</span>
                                </Link>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </div>
    );
}
