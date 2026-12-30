import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { MemojiAvatar } from "@/components/shared/memoji";
import { Target, Zap, Sparkles, ShieldCheck, Handshake, TrendingUp } from "lucide-react";
import { db } from "@/db";
import { contentSections } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const metadata: Metadata = {
    title: "About",
    description:
        "About FixHubTech, the trading name of FIXHUBTECH LIMITED (CAC Registration Number: 10096708), incorporated in the Federal Republic of Nigeria.",
};

export default async function AboutPage() {
    let dbContent: any[] = [];
    try {
        dbContent = await db
            .select()
            .from(contentSections)
            .where(and(eq(contentSections.page, "about"), eq(contentSections.isActive, true)));
    } catch (e) {
        console.error(e);
    }

    const getContent = (key: string, fallback: { title: string; body: string }) => {
        const section = dbContent.find((s: any) => s.sectionKey === key);
        if (section) {
            return {
                title: section.title || fallback.title,
                body: section.body || fallback.body,
            };
        }
        return fallback;
    };

    const hero = getContent("hero", {
        title: "Small team. Big ideas. Built around your business.",
        body: "FixHub Technology is a digital product and web studio. We help serious businesses launch, redesign, and manage high-converting websites and custom business systems.",
    });

    const mission = getContent("mission", {
        title: "Our Mission",
        body: "To give every business — from local salons and restaurants to growing tech companies — access to premium-quality digital solutions that turn visitors into customers.",
    });

    const approach = getContent("approach", {
        title: "Our Approach",
        body: "We combine structured project management with thoughtful design and engineering. Every project follows clear milestones, transparent communication, and measurable outcomes.",
    });

    return (
        <div className="pt-16 pb-24">
            <div className="section-container">
                {/* Hero */}
                <SectionReveal>
                    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center mb-16">
                        <div>
                            <div className="eyebrow mb-4">About FixHub</div>
                            <h1 className="display-heading font-bold text-[clamp(38px,5vw,62px)] text-[#171622] mb-5">
                                {hero.title}
                            </h1>
                            <p className="text-[17px] text-[#706e7a] leading-relaxed max-w-xl">
                                {hero.body}
                            </p>
                        </div>

                        <div className="bg-[#e9e5ff] rounded-[34px] p-8 flex items-center justify-center gap-4 border border-[#d6d4fa]">
                            <MemojiAvatar variant="josh" className="w-28 h-28" />
                            <MemojiAvatar variant="woman" className="w-24 h-24" />
                            <MemojiAvatar variant="glasses" className="w-24 h-24" />
                        </div>
                    </div>
                </SectionReveal>

                {/* Mission & Approach */}
                <SectionReveal>
                    <div className="bg-white border border-[#e8e2dc] rounded-[28px] p-8 sm:p-12 mb-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                                <div className="eyebrow mb-2">Why we exist</div>
                                <h2 className="font-display text-2xl font-bold text-[#171622] mb-3">
                                    {mission.title}
                                </h2>
                                <p className="text-[#706e7a] leading-relaxed">{mission.body}</p>
                            </div>
                            <div>
                                <div className="eyebrow mb-2">How we work</div>
                                <h2 className="font-display text-2xl font-bold text-[#171622] mb-3">
                                    {approach.title}
                                </h2>
                                <p className="text-[#706e7a] leading-relaxed">{approach.body}</p>
                            </div>
                        </div>
                    </div>
                </SectionReveal>

                {/* Company Identity & Registration */}
                <SectionReveal>
                    <div className="bg-[#1c1a2a] text-white rounded-[28px] p-8 sm:p-12 mb-14">
                        <div className="eyebrow !text-[#ffdf69] mb-2">
                            Corporate Identity
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                            FIXHUBTECH LIMITED
                        </h2>
                        <p className="text-[#c4c1d0] max-w-2xl mb-8 leading-relaxed text-[15px]">
                            FixHubTech (FixHub Technology) is the public brand and trading name of{" "}
                            <strong className="text-white">FIXHUBTECH LIMITED</strong>, which owns and operates{" "}
                            <a
                                href="https://fixhubtech.com"
                                className="text-[#ffdf69] font-semibold underline"
                            >
                                https://fixhubtech.com
                            </a>
                            .
                        </p>

                        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/15">
                                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#c4c1d0] font-bold mb-1">
                                    Legal Business Name
                                </dt>
                                <dd className="text-sm font-bold text-white">
                                    FIXHUBTECH LIMITED
                                </dd>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/15">
                                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#c4c1d0] font-bold mb-1">
                                    CAC Registration Number
                                </dt>
                                <dd className="text-sm font-bold text-[#ffdf69]">
                                    10096708
                                </dd>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/15">
                                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#c4c1d0] font-bold mb-1">
                                    Country of Incorporation
                                </dt>
                                <dd className="text-sm font-bold text-white">
                                    Federal Republic of Nigeria
                                </dd>
                            </div>
                        </dl>
                    </div>
                </SectionReveal>

                {/* Values */}
                <SectionReveal>
                    <div className="mb-16">
                        <div className="text-center mb-10">
                            <div className="eyebrow justify-center mb-2">Core Principles</div>
                            <h2 className="display-heading text-3xl sm:text-4xl font-bold text-[#171622]">
                                What We Stand For
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {[
                                { icon: <Target className="w-6 h-6" />, title: "Clarity", desc: "Clear scope, clear pricing, clear timelines.", bg: "bg-[#e4e1ff]" },
                                { icon: <Zap className="w-6 h-6" />, title: "Speed", desc: "Focused execution with fast, reliable turnaround.", bg: "bg-[#ffedbd]" },
                                { icon: <Sparkles className="w-6 h-6" />, title: "Quality", desc: "Crafted design standards, no shortcuts.", bg: "bg-[#ffe4ec]" },
                                { icon: <ShieldCheck className="w-6 h-6" />, title: "Trust", desc: "Transparent milestones — you always know where you stand.", bg: "bg-[#d9f3e8]" },
                                { icon: <Handshake className="w-6 h-6" />, title: "Partnership", desc: "We're invested in your business results, not just code.", bg: "bg-[#d9e8ff]" },
                                { icon: <TrendingUp className="w-6 h-6" />, title: "Results", desc: "Everything we build is designed to convert and perform.", bg: "bg-[#f9d9c8]" },
                            ].map((value, idx) => (
                                <div key={idx} className="bg-white border border-[#e8e2dc] rounded-[24px] p-6">
                                    <div className={`w-12 h-12 rounded-[15px] ${value.bg} text-[#343fce] flex items-center justify-center mb-4`}>
                                        {value.icon}
                                    </div>
                                    <h3 className="font-display font-bold text-lg text-[#171622] mb-1.5">
                                        {value.title}
                                    </h3>
                                    <p className="text-sm text-[#706e7a]">{value.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </SectionReveal>

                {/* CTA */}
                <SectionReveal>
                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[28px] p-10 sm:p-12 text-center">
                        <h2 className="display-heading text-2xl sm:text-4xl font-bold text-[#171622] mb-3">
                            Ready to Work Together?
                        </h2>
                        <p className="text-[#706e7a] mb-8 max-w-lg mx-auto">
                            Let&apos;s build something great. Start with a conversation — no
                            pressure, no commitment.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/quote" className="btn-primary">
                                <span>Request a Quote</span>
                                <span>↗</span>
                            </Link>
                            <Link href="/consultation" className="btn-secondary">
                                Book Consultation
                            </Link>
                        </div>
                    </div>
                </SectionReveal>
            </div>
        </div>
    );
}
