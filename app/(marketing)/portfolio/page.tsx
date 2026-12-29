import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { ProjectPreviewCard } from "@/components/marketing/project-preview-card";
import { db } from "@/db";
import { portfolioItems, contentSections } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export const metadata: Metadata = {
    title: "Portfolio",
    description:
        "See our latest work. FixHub Technology creates premium websites, booking platforms, and digital solutions for businesses worldwide.",
};

const FALLBACK_PORTFOLIO = [
    {
        title: "Bella Salon & Spa",
        slug: "bella-salon",
        industry: "Beauty & Wellness",
        services: ["Salon Booking Platform", "Brand Design"],
        summary:
            "A complete digital transformation for a premium salon — online booking, service catalog, and client management.",
        screenshots: [] as string[],
        isFeatured: true,
    },
    {
        title: "The Golden Fork",
        slug: "the-golden-fork",
        industry: "Food & Beverage",
        services: ["Restaurant Menu Page", "Online Ordering"],
        summary:
            "Digital menu and ordering system that increased online orders by 150% in the first quarter.",
        screenshots: [] as string[],
        isFeatured: true,
    },
    {
        title: "Horizon Suites",
        slug: "horizon-suites",
        industry: "Hospitality",
        services: ["Hotel Website", "Reservation System"],
        summary:
            "Luxury hotel website with integrated room booking, photo galleries, and guest experience pages.",
        screenshots: [] as string[],
        isFeatured: true,
    },
    {
        title: "UrbanFit Gym",
        slug: "urbanfit-gym",
        industry: "Health & Fitness",
        services: ["Business Website", "Membership Portal"],
        summary:
            "Modern gym website with class schedules, membership plans, and a member login portal.",
        screenshots: [] as string[],
        isFeatured: false,
    },
    {
        title: "NovaTech Solutions",
        slug: "novatech-solutions",
        industry: "Technology",
        services: ["Website Redesign", "Client Dashboard"],
        summary:
            "Complete website overhaul for a B2B tech company — modern design, case studies, and client portal.",
        screenshots: [] as string[],
        isFeatured: false,
    },
    {
        title: "Green Meadows Realty",
        slug: "green-meadows",
        industry: "Real Estate",
        services: ["Property Website", "Listing Platform"],
        summary:
            "Real estate website with property listings, search filters, virtual tours, and agent profiles.",
        screenshots: [] as string[],
        isFeatured: false,
    },
];

export default async function PortfolioPage() {
    let dbPortfolio: any[] = [];
    let dbContent: any[] = [];
    try {
        dbPortfolio = await db
            .select()
            .from(portfolioItems)
            .where(eq(portfolioItems.status, "published"))
            .orderBy(desc(portfolioItems.createdAt));
        dbContent = await db
            .select()
            .from(contentSections)
            .where(and(eq(contentSections.page, "portfolio"), eq(contentSections.isActive, true)));
    } catch (e) {
        console.error(e);
    }

    const getContent = (key: string, fallback: { title: string; body: string; ctaText?: string }) => {
        const section = dbContent.find((s: any) => s.sectionKey === key);
        if (section) {
            return {
                title: section.title || fallback.title,
                body: section.body || fallback.body,
                ctaText: section.ctaText || fallback.ctaText,
            };
        }
        return fallback;
    };

    const header = getContent("header", {
        title: "Work that does the talking.",
        body: "Every project is built to convert, designed to impress, and delivered on time. Here's a sample of our work.",
    });

    const displayItems =
        dbPortfolio.length > 0
            ? dbPortfolio.map((p: any) => ({
                  title: p.title,
                  slug: p.slug,
                  industry: p.industry || "General",
                  services: p.servicesDelivered || [],
                  summary: p.summary || "",
                  screenshots: p.screenshots || [],
                  isFeatured: p.isFeatured || false,
              }))
            : FALLBACK_PORTFOLIO;

    return (
        <div className="pt-16 pb-24">
            <div className="section-container">
                <SectionReveal>
                    <div className="max-w-3xl mb-14">
                        <div className="eyebrow mb-4">Selected Work</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,68px)] text-[#171622] mb-5">
                            {header.title}
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl leading-relaxed">
                            {header.body}
                        </p>
                    </div>
                </SectionReveal>

                {/* Portfolio grid using Memoji ProjectPreviewCard */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {displayItems.map((item, idx) => (
                        <SectionReveal key={idx} delay={idx * 0.06}>
                            <ProjectPreviewCard
                                index={idx}
                                title={item.title}
                                category={item.industry}
                                summary={item.summary}
                                slug={item.slug}
                                screenshots={item.screenshots}
                            />
                        </SectionReveal>
                    ))}
                </div>

                {/* CTA */}
                <SectionReveal>
                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[30px] p-10 sm:p-14 text-center max-w-3xl mx-auto">
                        <h2 className="display-heading font-bold text-[clamp(28px,3.5vw,42px)] text-[#171622] mb-3">
                            Want your business featured here?
                        </h2>
                        <p className="text-[#706e7a] mb-7">
                            Tell us what you&apos;re building and we&apos;ll help map out the next step.
                        </p>
                        <Link href="/quote" className="btn-primary">
                            <span>Start Your Project</span>
                            <span>↗</span>
                        </Link>
                    </div>
                </SectionReveal>
            </div>
        </div>
    );
}
