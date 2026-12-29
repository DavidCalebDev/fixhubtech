import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { db } from "@/db";
import { packages, contentSections } from "@/db/schema";
import { eq, asc, and } from "drizzle-orm";

export const metadata: Metadata = {
    title: "Pricing",
    description:
        "Transparent pricing for FixHub Technology's premium digital services. Choose from Starter, Growth, Premium, or Custom plans.",
};

const FALLBACK_PLANS = [
    {
        name: "Starter",
        price: "499",
        currencySymbol: "$",
        period: "one-time",
        description: "Perfect for small businesses getting online for the first time.",
        features: [
            "Up to 5 pages",
            "Mobile responsive design",
            "Contact form",
            "Basic SEO setup",
            "1 round of revisions",
            "2-week delivery",
            "30-day support",
        ],
        notIncluded: ["CMS integration", "Analytics setup", "Custom animations"],
        cta: "Get Started",
        highlighted: false,
    },
    {
        name: "Growth",
        price: "1,499",
        currencySymbol: "$",
        period: "one-time",
        description: "For businesses ready to scale their online presence seriously.",
        features: [
            "Up to 10 pages",
            "Custom modern design",
            "CMS integration",
            "Advanced SEO",
            "3 rounds of revisions",
            "Analytics & tracking setup",
            "Social media integration",
            "3-week delivery",
            "60-day support",
        ],
        notIncluded: ["Client portal"],
        cta: "Get Started",
        highlighted: true,
    },
    {
        name: "Premium",
        price: "3,499",
        currencySymbol: "$",
        period: "one-time",
        description: "Full-scale digital solution for serious brands and growing businesses.",
        features: [
            "Unlimited pages",
            "Custom platform build",
            "Client portal access",
            "Payment integration",
            "Booking / order system",
            "Priority support",
            "5 rounds of revisions",
            "Custom animations",
            "4-week delivery",
            "90-day support",
        ],
        notIncluded: [],
        cta: "Get Started",
        highlighted: false,
    },
];

const addOns = [
    { name: "Extra revision round", price: "$49" },
    { name: "Logo design", price: "$199" },
    { name: "Content writing (per page)", price: "$79" },
    { name: "Monthly maintenance", price: "$99/mo" },
    { name: "Rush delivery (–50% time)", price: "+30%" },
    { name: "WhatsApp chat integration", price: "$49" },
];

export default async function PricingPage() {
    let dbPackages: any[] = [];
    let dbContent: any[] = [];
    try {
        dbPackages = await db
            .select()
            .from(packages)
            .where(eq(packages.isActive, true))
            .orderBy(asc(packages.sortOrder));
        dbContent = await db
            .select()
            .from(contentSections)
            .where(and(eq(contentSections.page, "pricing"), eq(contentSections.isActive, true)));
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
        title: "The right fit for your next move.",
        body: "No hidden fees. No long contracts. Choose a package and we'll build something great.",
    });

    const customPlan = getContent("custom_plan", {
        title: "Need Something Custom?",
        body: "Enterprise builds, multi-platform projects, and complex systems. Let's design a plan that fits.",
        ctaText: "Request Custom Quote",
    });

    const displayPlans =
        dbPackages.length > 0
            ? dbPackages.map((p: any) => ({
                  name: p.name,
                  price: Number(p.price).toLocaleString(),
                  currencySymbol: p.currency === "NGN" ? "₦" : "$",
                  period: p.isStartingFrom ? "starting at" : "one-time",
                  description: p.description || "",
                  features: p.deliverables || [],
                  notIncluded: [],
                  cta: "Get Started",
                  highlighted: p.isPopular || false,
              }))
            : FALLBACK_PLANS;

    return (
        <div className="pt-16 pb-24">
            <div className="section-container">
                <SectionReveal>
                    <div className="max-w-3xl mb-14">
                        <div className="eyebrow mb-4">Straightforward packages</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,68px)] text-[#171622] mb-5">
                            {header.title}
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl leading-relaxed">
                            {header.body}
                        </p>
                    </div>
                </SectionReveal>

                {/* Plans */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-20 items-stretch">
                    {displayPlans.map((plan, idx) => (
                        <SectionReveal key={idx} delay={idx * 0.08}>
                            <div
                                className={`relative rounded-[26px] p-7 h-full flex flex-col ${
                                    plan.highlighted
                                        ? "bg-[#e9e7ff] border-2 border-[#4857f5] lg:-translate-y-2"
                                        : "bg-white border border-[#e8e2dc]"
                                }`}
                            >
                                {plan.highlighted && (
                                    <span className="absolute right-4 top-4 bg-[#ffdf69] text-[#171622] px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.08em]">
                                        Most Popular
                                    </span>
                                )}
                                <div className="eyebrow">0{idx + 1} · Package</div>
                                <h2 className="font-display text-[24px] font-bold text-[#171622] my-2">
                                    {plan.name}
                                </h2>
                                <div className="my-3">
                                    <span className="text-xs font-semibold text-[#706e7a] mr-1">
                                        {plan.period === "starting at" ? "From" : ""}
                                    </span>
                                    <span className="font-display text-[40px] font-bold tracking-[-0.05em] text-[#171622]">
                                        {plan.currencySymbol}
                                        {plan.price}
                                    </span>
                                </div>
                                <p className="text-sm text-[#706e7a] mb-6 leading-relaxed min-h-[42px]">
                                    {plan.description}
                                </p>

                                <div className="flex-1">
                                    <p className="text-[11px] font-bold text-[#171622] uppercase tracking-[0.12em] mb-2">
                                        What&apos;s included
                                    </p>
                                    <ul className="mb-6">
                                        {(plan.features || []).map((feature: string, i: number) => (
                                            <li
                                                key={i}
                                                className="py-2.5 border-t border-[#e8e2dc] flex items-start gap-2.5 text-sm text-[#171622]"
                                            >
                                                <span className="text-[#249a77] font-bold">✓</span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    {plan.notIncluded.length > 0 && (
                                        <ul className="mb-6">
                                            {(plan.notIncluded || []).map((item: string, i: number) => (
                                                <li
                                                    key={i}
                                                    className="py-2 flex items-center gap-2.5 text-sm text-[#706e7a]/70"
                                                >
                                                    <span>✕</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                <Link
                                    href="/quote"
                                    className={`w-full mt-2 !shadow-none ${
                                        plan.highlighted ? "btn-primary" : "btn-dark"
                                    }`}
                                >
                                    <span>{plan.cta}</span>
                                    <span>↗</span>
                                </Link>
                            </div>
                        </SectionReveal>
                    ))}
                </div>

                {/* Custom plan */}
                <SectionReveal>
                    <div className="bg-[#1c1a2a] text-white rounded-[30px] p-10 sm:p-12 text-center max-w-4xl mx-auto mb-20">
                        <div className="eyebrow !text-[#ffdf69] justify-center mb-3">
                            Tailored Scope
                        </div>
                        <h2 className="display-heading text-3xl font-bold text-white mb-3">
                            {customPlan.title}
                        </h2>
                        <p className="text-[#c4c1d0] mb-7 max-w-xl mx-auto">{customPlan.body}</p>
                        <Link href="/quote" className="btn-secondary">
                            <span>{customPlan.ctaText}</span>
                            <span>↗</span>
                        </Link>
                    </div>
                </SectionReveal>

                {/* Add-ons */}
                <SectionReveal>
                    <div className="max-w-3xl mx-auto">
                        <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[#171622] mb-7 text-center">
                            Optional Add-ons
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {addOns.map((addon, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white border border-[#e8e2dc] rounded-[20px] p-5 flex items-center justify-between"
                                >
                                    <span className="text-sm font-medium text-[#171622]">
                                        {addon.name}
                                    </span>
                                    <span className="text-sm font-bold text-[#4857f5]">
                                        {addon.price}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </SectionReveal>
            </div>
        </div>
    );
}
