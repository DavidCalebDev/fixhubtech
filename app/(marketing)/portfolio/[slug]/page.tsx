import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, CheckCircle2, ExternalLink, Monitor } from "lucide-react";
import { db } from "@/db";
import { portfolioItems } from "@/db/schema";
import { eq } from "drizzle-orm";

const FALLBACK_PORTFOLIO_DATA: Record<
    string,
    {
        title: string;
        industry: string;
        summary: string;
        challenge: string;
        solution: string;
        results: string[];
        services: string[];
        screenshots?: string[];
        liveUrl?: string;
    }
> = {
    "bella-salon": {
        title: "Bella Salon & Spa",
        industry: "Beauty & Wellness",
        summary:
            "A complete digital transformation for a premium salon — online booking, service catalog, and client management.",
        challenge:
            "Bella Salon was relying on phone bookings and walk-ins, missing 40% of potential clients who searched online. Their old website was outdated and not mobile-friendly.",
        solution:
            "We designed a stunning, mobile-first booking platform with real-time availability, a full service catalog with pricing, and automated confirmation emails. The brand was elevated with premium visuals and a cohesive color palette.",
        results: [
            "65% increase in online bookings",
            "40% reduction in no-shows via reminders",
            "3x more Google reviews within 2 months",
            "Mobile traffic up 120%",
        ],
        services: ["Salon Booking Platform", "Brand Design"],
    },
    "the-golden-fork": {
        title: "The Golden Fork",
        industry: "Food & Beverage",
        summary:
            "Digital menu and ordering system that increased online orders by 150% in the first quarter.",
        challenge:
            "The Golden Fork was losing revenue to delivery apps charging 30% commission. They needed their own online ordering system that was fast, beautiful, and easy to manage.",
        solution:
            "We built a custom ordering platform with a visual menu, real-time order tracking, and WhatsApp notifications. The system integrated directly with their kitchen workflow.",
        results: [
            "150% increase in direct online orders",
            "Eliminated 30% delivery app commission",
            "Average order value up 22%",
            "5-star Google rating maintained",
        ],
        services: ["Restaurant Menu Page", "Online Ordering"],
    },
    "horizon-suites": {
        title: "Horizon Suites",
        industry: "Hospitality",
        summary:
            "Luxury hotel website with integrated room booking, photo galleries, and guest experience pages.",
        challenge:
            "Horizon Suites had a generic template website that didn't reflect their luxury brand. Booking was handled through third-party OTAs, costing them significant commission fees.",
        solution:
            "We created a premium hotel website with immersive photo galleries, virtual room tours, a direct booking engine, and a concierge contact system. The design matched their 5-star positioning.",
        results: [
            "35% increase in direct bookings",
            "Reduced OTA dependency by 50%",
            "Guest inquiry rate up 80%",
            "Average stay duration increased 1.2 nights",
        ],
        services: ["Hotel Website", "Reservation System"],
    },
    "urbanfit-gym": {
        title: "UrbanFit Gym",
        industry: "Health & Fitness",
        summary:
            "Modern gym website with class schedules, membership plans, and a member login portal.",
        challenge:
            "UrbanFit had no digital presence beyond social media. Members had no way to check schedules, sign up for classes, or manage their memberships online.",
        solution:
            "We built a dynamic website with real-time class schedules, online membership sign-up, trainer profiles, and a member portal for tracking attendance and payments.",
        results: [
            "200+ new member sign-ups in month one",
            "Class booking efficiency up 70%",
            "Member retention improved 25%",
            "Staff time saved on admin tasks",
        ],
        services: ["Business Website", "Membership Portal"],
    },
    "novatech-solutions": {
        title: "NovaTech Solutions",
        industry: "Technology",
        summary:
            "Complete website overhaul for a B2B tech company — modern design, case studies, and client portal.",
        challenge:
            "NovaTech's website looked dated and didn't convey the sophistication of their enterprise solutions. Lead conversion from the website was under 1%.",
        solution:
            "We redesigned their entire web presence with a focus on trust signals: case studies, client logos, ROI metrics, and a clean service architecture. Added a client portal for project tracking.",
        results: [
            "Lead conversion rate up to 4.2%",
            "Average time on site increased 3x",
            "Enterprise inquiries doubled",
            "Client portal reduced support emails by 60%",
        ],
        services: ["Website Redesign", "Client Dashboard"],
    },
    "green-meadows": {
        title: "Green Meadows Realty",
        industry: "Real Estate",
        summary:
            "Real estate website with property listings, search filters, virtual tours, and agent profiles.",
        challenge:
            "Green Meadows was posting listings only on third-party platforms, missing the opportunity to build their own brand and capture buyer data directly.",
        solution:
            "We built a custom property listing platform with advanced search filters, virtual tour embeds, saved searches, and agent profiles. Integrated with their CRM for lead management.",
        results: [
            "300% more direct buyer inquiries",
            "Agent productivity up 40%",
            "Brand recognition improved significantly",
            "Listing page engagement up 5x",
        ],
        services: ["Property Website", "Listing Platform"],
    },
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    try {
        const dbPortfolio = await db
            .select()
            .from(portfolioItems)
            .where(eq(portfolioItems.slug, params.slug))
            .limit(1);
        if (dbPortfolio.length > 0) {
            return {
                title: `${dbPortfolio[0].title} — Case Study`,
                description: (dbPortfolio[0].summary || "").slice(0, 160),
            };
        }
    } catch (e) {}

    const project = FALLBACK_PORTFOLIO_DATA[params.slug];
    if (!project) return { title: "Project Not Found" };
    return {
        title: `${project.title} — Case Study`,
        description: project.summary.slice(0, 160),
    };
}

export async function generateStaticParams() {
    return Object.keys(FALLBACK_PORTFOLIO_DATA).map((slug) => ({ slug }));
}

export default async function PortfolioDetailPage({ params }: { params: { slug: string } }) {
    let project: any = null;

    try {
        const dbPortfolio = await db
            .select()
            .from(portfolioItems)
            .where(eq(portfolioItems.slug, params.slug))
            .limit(1);
        if (dbPortfolio.length > 0) {
            const p = dbPortfolio[0];
            project = {
                title: p.title,
                industry: p.industry || "General",
                summary: p.summary || "",
                challenge: p.challenge || "Not provided.",
                solution: p.solution || "Not provided.",
                results: p.servicesDelivered || [],
                services: p.servicesDelivered || [],
                screenshots: p.screenshots || [],
                liveUrl: p.liveUrl || "",
            };
        }
    } catch (e) {
        console.error(e);
    }

    if (!project) {
        project = FALLBACK_PORTFOLIO_DATA[params.slug];
    }

    if (!project) notFound();

    const cover = project.screenshots && project.screenshots.length > 0 ? project.screenshots[0] : null;

    return (
        <div className="pt-14 pb-24">
            <div className="section-container max-w-4xl">
                <SectionReveal>
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#706e7a] hover:text-[#4857f5] transition-colors mb-8"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Portfolio
                    </Link>

                    <div className="mb-10">
                        <div className="eyebrow mb-3">{project.industry}</div>
                        <h1 className="display-heading font-bold text-[clamp(36px,5vw,60px)] text-[#171622] mb-5">
                            {project.title}
                        </h1>
                        <p className="text-[17px] text-[#706e7a] leading-relaxed max-w-3xl">
                            {project.summary}
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5 mt-6">
                            {(project.services || []).map((s: string, i: number) => (
                                <span key={i} className="badge">
                                    {s}
                                </span>
                            ))}
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4857f5] hover:underline ml-2"
                                >
                                    Visit Live Site <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            )}
                        </div>
                    </div>
                </SectionReveal>

                {/* Project Preview Visual */}
                <SectionReveal delay={0.1}>
                    <div className="aspect-[16/9] bg-[#e9e5ff] rounded-[28px] overflow-hidden relative mb-12 border border-[#d6d4fa] flex items-center justify-center">
                        {cover ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={cover} alt={project.title} className="w-full h-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center gap-3 text-[#4857f5]/50">
                                <Monitor className="w-16 h-16" />
                                <span className="text-xs font-bold uppercase tracking-widest text-[#4857f5]">
                                    Case Study Showcase
                                </span>
                            </div>
                        )}
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <SectionReveal>
                        <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-8 h-full">
                            <div className="eyebrow mb-2">01 · Context</div>
                            <h2 className="font-display text-xl font-bold text-[#171622] mb-3">
                                The Challenge
                            </h2>
                            <p className="text-sm text-[#706e7a] leading-relaxed">{project.challenge}</p>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.08}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-8 h-full">
                            <div className="eyebrow mb-2">02 · Execution</div>
                            <h2 className="font-display text-xl font-bold text-[#171622] mb-3">
                                Our Solution
                            </h2>
                            <p className="text-sm text-[#706e7a] leading-relaxed">{project.solution}</p>
                        </div>
                    </SectionReveal>
                </div>

                <SectionReveal>
                    <div className="bg-[#1c1a2a] text-white rounded-[26px] p-8 sm:p-10 mb-12">
                        <div className="eyebrow !text-[#ffdf69] mb-2">03 · Impact</div>
                        <h2 className="font-display text-2xl font-bold text-white mb-6">Results</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {(project.results || []).map((result: string, i: number) => (
                                <div key={i} className="flex items-start gap-3 text-sm text-[#c4c1d0]">
                                    <CheckCircle2 className="w-4 h-4 text-[#ffdf69] mt-0.5 flex-shrink-0" />
                                    <span>{result}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </SectionReveal>

                <SectionReveal>
                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[26px] p-10 text-center">
                        <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[#171622] mb-3">
                            Want similar results?
                        </h2>
                        <p className="text-[#706e7a] mb-8 max-w-lg mx-auto">
                            Let&apos;s build something that works just as hard as you do.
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
