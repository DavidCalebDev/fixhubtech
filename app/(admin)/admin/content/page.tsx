import Link from "next/link";
import { db } from "@/db";
import { contentSections } from "@/db/schema";
import { asc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { FileEdit, ArrowRight, Globe } from "lucide-react";

export default async function ContentManagementPage() {
    let sections: any[] = [];
    let dbError = false;

    try {
        sections = await db
            .select()
            .from(contentSections)
            .orderBy(asc(contentSections.page), asc(contentSections.sortOrder));

        const seedData = [
            {
                page: "home",
                sectionKey: "hero",
                title: "We make your business look impossible to ignore.",
                body: "Websites, booking experiences and custom business systems that turn first impressions into real enquiries, bookings and sales.",
                ctaText: "Get a free quote",
                ctaLink: "/quote",
                isActive: true,
            },
            {
                page: "home",
                sectionKey: "services",
                title: "Your idea. Our craft.",
                body: "Everything you need to make your business easier to find, trust and buy from.",
                isActive: true,
            },
            {
                page: "home",
                sectionKey: "process",
                title: "A simple path from idea to launch.",
                body: "You stay in the loop at every stage. Clear communication, clear scope, quality work.",
                isActive: true,
            },
            {
                page: "home",
                sectionKey: "portfolio",
                title: "Work that does the talking.",
                body: "From hospitality platforms to AI products, we build digital experiences that solve practical business problems.",
                isActive: true,
            },
            {
                page: "home",
                sectionKey: "cta",
                title: "Your business deserves a better digital experience.",
                body: "Tell us what you're building. We'll help you figure out the next step.",
                ctaText: "Start a project brief",
                ctaLink: "/quote",
                isActive: true,
            },
            {
                page: "pricing",
                sectionKey: "header",
                title: "The right fit for your next move.",
                body: "No hidden fees. No long contracts. Choose a package and we'll build something great.",
                isActive: true,
            },
            {
                page: "pricing",
                sectionKey: "custom_plan",
                title: "Need Something Custom?",
                body: "Enterprise builds, multi-platform projects, and complex systems. Let's design a plan that fits.",
                ctaText: "Request Custom Quote",
                ctaLink: "/quote",
                isActive: true,
            },
            {
                page: "services",
                sectionKey: "header",
                title: "Your idea. Our craft.",
                body: "From brand-new website builds to complete digital overhauls — we design and develop experiences that convert visitors into paying customers.",
                isActive: true,
            },
            {
                page: "services",
                sectionKey: "cta",
                title: "Not sure which service you need?",
                body: "Request a free audit and we'll recommend the best solution for your business.",
                ctaText: "Get a Free Audit",
                ctaLink: "/audit",
                isActive: true,
            },
            {
                page: "portfolio",
                sectionKey: "header",
                title: "Work that does the talking.",
                body: "Every project is built to convert, designed to impress, and delivered on time. Here's a sample of our work.",
                isActive: true,
            },
        ];

        const existingKeys = new Set(sections.map((s) => `${s.page}-${s.sectionKey}`));
        const missingSeeds = seedData.filter((s) => !existingKeys.has(`${s.page}-${s.sectionKey}`));

        if (missingSeeds.length > 0) {
            const newSections = await db.insert(contentSections).values(missingSeeds).returning();
            sections = [...sections, ...newSections];
        }
    } catch (error) {
        console.error("Admin Content DB Error:", error);
        dbError = true;
    }

    const groupedSections = sections.reduce((acc, section) => {
        if (!acc[section.page]) {
            acc[section.page] = [];
        }
        acc[section.page].push(section);
        return acc;
    }, {} as Record<string, any[]>);

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">CMS</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#ffedbd] text-[#8c6400] flex items-center justify-center">
                            <FileEdit className="w-5 h-5" />
                        </span>
                        Content Management
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Edit the text, headings, and call-to-actions across your public website.
                    </p>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch content sections.
                    </div>
                )}
            </FadeIn>

            <div className="space-y-6">
                {Object.entries(groupedSections).map(([pageName, pageSections]: [string, any], idx: number) => (
                    <SectionReveal key={pageName} delay={idx * 0.08}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                            <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3] flex items-center gap-3">
                                <Globe className="w-4 h-4 text-[#4857f5]" />
                                <h2 className="text-xs font-bold text-[#171622] uppercase tracking-[0.14em]">
                                    {pageName} Page
                                </h2>
                            </div>
                            <div className="divide-y divide-[#e8e2dc]">
                                {pageSections.map((section: any) => (
                                    <div
                                        key={section.id}
                                        className="p-5 hover:bg-[#fbf8f3] transition-colors flex items-center justify-between gap-4"
                                    >
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-[#171622] tracking-tight mb-1">
                                                Section: {section.sectionKey}
                                            </p>
                                            <p className="text-xs text-[#706e7a] truncate">
                                                {section.title || section.body || "No content written yet."}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                    section.isActive
                                                        ? "text-[#175e48] border-[#bcebdc] bg-[#d9f3e8]"
                                                        : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                                }`}
                                            >
                                                {section.isActive ? "Live" : "Hidden"}
                                            </span>
                                            <Link
                                                href={`/admin/content/${section.id}`}
                                                className="px-3.5 py-1.5 bg-[#fbf8f3] hover:bg-[#eeebff] border border-[#e8e2dc] hover:border-[#d6d4fa] rounded-full text-xs font-bold text-[#171622] hover:text-[#4857f5] transition-colors flex items-center gap-1.5"
                                            >
                                                Edit <ArrowRight className="w-3 h-3" />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SectionReveal>
                ))}

                {Object.keys(groupedSections).length === 0 && !dbError && (
                    <div className="p-12 text-center border border-[#e8e2dc] rounded-[24px] bg-white">
                        <p className="text-[#706e7a] text-sm">
                            No content sections defined in the database.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
