import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export const metadata: Metadata = {
    title: "FAQ",
    description:
        "Frequently asked questions about FixHub Technology's services, pricing, process, and platform.",
};

const FALLBACK_FAQ_CATEGORIES = [
    {
        title: "General",
        questions: [
            {
                q: "What does FixHub Technology do?",
                a: "FixHub Technology designs and builds premium websites, redesigns, booking platforms, and digital systems for businesses. We help you look serious online and convert visitors into customers.",
            },
            {
                q: "Who is FixHub for?",
                a: "We work with small-to-medium businesses, restaurants, salons, hotels, service companies, and any brand that wants a premium, conversion-focused online presence.",
            },
            {
                q: "Where is FixHub located?",
                a: "We are based in Lagos and work with clients globally. Our team operates remotely, serving businesses anywhere in the world.",
            },
        ],
    },
    {
        title: "Pricing & Packages",
        questions: [
            {
                q: "How much does a website cost?",
                a: "Our packages start from $499 for a Starter site. Most businesses choose our Growth package at $1,499. Custom projects are priced based on scope — request a quote for details.",
            },
            {
                q: "Are there any hidden fees?",
                a: "No. We provide transparent pricing upfront. You'll know exactly what you're paying for before any work begins.",
            },
            {
                q: "Do you offer payment plans?",
                a: "Yes, we can arrange milestone-based payments for larger projects. Typically 50% upfront and 50% on completion.",
            },
        ],
    },
    {
        title: "Process & Delivery",
        questions: [
            {
                q: "How long does a project take?",
                a: "Most projects are delivered within 2–4 weeks depending on complexity. We'll give you a clear timeline at the start.",
            },
            {
                q: "What if I need changes after delivery?",
                a: "Every package includes revision rounds. Additional revisions can be purchased as add-ons. We want you to be 100% happy with the result.",
            },
            {
                q: "Do you provide hosting?",
                a: "We can deploy your project on Vercel, Netlify, or any hosting provider of your choice. We'll guide you through the setup.",
            },
        ],
    },
    {
        title: "Support",
        questions: [
            {
                q: "How do I communicate during a project?",
                a: "You'll have access to our client portal where you can track progress, upload files, request revisions, and message our team directly.",
            },
            {
                q: "Do you offer ongoing support?",
                a: "Yes, we offer monthly maintenance plans starting from $99/month. This includes content updates, performance monitoring, and priority support.",
            },
        ],
    },
];

export default async function FAQPage() {
    let dbFaqs: any[] = [];
    try {
        dbFaqs = await db.select().from(faqs).where(eq(faqs.isActive, true)).orderBy(asc(faqs.sortOrder));
    } catch (e) {
        console.error(e);
    }

    let displayCategories = FALLBACK_FAQ_CATEGORIES;

    if (dbFaqs.length > 0) {
        const grouped: Record<string, { q: string; a: string }[]> = {};
        dbFaqs.forEach((f: any) => {
            const cat = f.category || "General";
            if (!grouped[cat]) grouped[cat] = [];
            grouped[cat].push({ q: f.question, a: f.answer });
        });
        displayCategories = Object.keys(grouped).map((title) => ({
            title,
            questions: grouped[title],
        }));
    }

    return (
        <div className="pt-16 pb-24">
            <div className="section-container max-w-4xl">
                <SectionReveal>
                    <div className="mb-14">
                        <div className="eyebrow mb-4">A few helpful answers</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,64px)] text-[#171622] mb-4">
                            Before we get started.
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl">
                            Everything you need to know about working with FixHub Technology.
                        </p>
                    </div>
                </SectionReveal>

                <div className="space-y-12 mb-16">
                    {displayCategories.map((category: any, catIdx: number) => (
                        <SectionReveal key={catIdx} delay={catIdx * 0.08}>
                            <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-6 sm:p-8">
                                <h2 className="font-display text-xl font-bold text-[#171622] mb-4 flex items-center gap-3">
                                    <span className="w-8 h-8 rounded-full bg-[#eeebff] text-[#4857f5] flex items-center justify-center text-xs font-bold">
                                        {catIdx + 1}
                                    </span>
                                    {category.title}
                                </h2>
                                <div className="divide-y divide-[#e8e2dc] border-t border-[#e8e2dc]">
                                    {(category.questions || []).map((faq: any, qIdx: number) => (
                                        <details key={qIdx} className="py-5 group">
                                            <summary className="cursor-pointer flex items-center justify-between gap-4 font-display text-[17px] font-semibold text-[#171622] list-none">
                                                <span>{faq.q}</span>
                                                <span className="text-2xl text-[#4857f5] font-normal group-open:hidden">
                                                    +
                                                </span>
                                                <span className="text-2xl text-[#4857f5] font-normal hidden group-open:inline">
                                                    −
                                                </span>
                                            </summary>
                                            <p className="mt-3 text-sm text-[#706e7a] leading-relaxed max-w-2xl">
                                                {faq.a}
                                            </p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </SectionReveal>
                    ))}
                </div>

                <SectionReveal>
                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[26px] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                        <div>
                            <h3 className="font-display text-xl font-bold text-[#171622] mb-1">
                                Still have a question?
                            </h3>
                            <p className="text-sm text-[#706e7a]">
                                Send us a message and we&apos;ll talk it through.
                            </p>
                        </div>
                        <Link href="/contact" className="btn-primary !shadow-none whitespace-nowrap">
                            <span>Contact Us</span>
                            <span>↗</span>
                        </Link>
                    </div>
                </SectionReveal>
            </div>
        </div>
    );
}
