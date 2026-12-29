import Link from "next/link";
import { db } from "@/db";
import {
    services,
    portfolioItems,
    contentSections,
    packages,
    faqs,
    siteSettings,
} from "@/db/schema";
import { eq, desc, asc } from "drizzle-orm";
import { MemojiAvatar } from "@/components/shared/memoji";
import { InteractiveHero } from "@/components/marketing/interactive-hero";
import { ProjectPreviewCard } from "@/components/marketing/project-preview-card";
import { QuickBriefForm } from "@/components/marketing/quick-brief-form";
import { SectionReveal, FadeIn } from "@/components/shared/motion";

const FALLBACK_WORK = [
    {
        category: "Hospitality · Booking platform",
        title: "House of Jesse",
        summary: "Room bookings, guest records and a smarter admin workflow.",
        slug: "",
        screenshots: [] as string[],
    },
    {
        category: "AI · Mobile application",
        title: "Davora",
        summary: "An AI-powered mobile experience designed for everyday use.",
        slug: "",
        screenshots: [] as string[],
    },
    {
        category: "Food · Digital menu",
        title: "Ite Nnem",
        summary: "A mobile-friendly menu and customer ordering experience.",
        slug: "",
        screenshots: [] as string[],
    },
];

const FALLBACK_SERVICES = [
    {
        title: "Business websites",
        description: "Premium websites that build trust and bring enquiries.",
        href: "/services/business-websites",
    },
    {
        title: "Booking & ordering",
        description: "Let customers book, order and pay with less hassle.",
        href: "/services/salon-booking-pages",
    },
    {
        title: "Custom business systems",
        description: "Dashboards for bookings, payments, records and teams.",
        href: "/services/hospitality-systems",
    },
    {
        title: "Website redesigns",
        description: "Give an outdated website a fresh, conversion-focused look.",
        href: "/services/website-redesign",
    },
];

const SERVICE_ICON_BACKGROUNDS = [
    "bg-[#e4e1ff]",
    "bg-[#ffe4ec]",
    "bg-[#d9f3e8]",
    "bg-[#ffedbd]",
];

const FALLBACK_PACKAGES = [
    {
        eyebrow: "01 · Starter",
        name: "Launch",
        priceLabel: "Let's scope it",
        description: "For a business that needs a polished online home.",
        features: [
            "One-page premium website",
            "Mobile-first design",
            "WhatsApp enquiry integration",
            "Basic SEO setup",
        ],
        featured: false,
    },
    {
        eyebrow: "02 · Growth",
        name: "Business",
        priceLabel: "Let's scope it",
        description: "For brands ready to attract and convert more customers.",
        features: [
            "Multi-page website",
            "Booking or enquiry forms",
            "Catalog or gallery pages",
            "Analytics & SEO foundations",
        ],
        featured: true,
    },
    {
        eyebrow: "03 · Custom",
        name: "Systems",
        priceLabel: "Let's scope it",
        description: "For teams that need more than a standard website.",
        features: [
            "Custom dashboard",
            "Bookings, payments and records",
            "Workflow automation",
            "Ongoing improvements",
        ],
        featured: false,
    },
];

const FALLBACK_FAQS = [
    {
        question: "How much does a website cost?",
        answer: "It depends on the pages, features and integrations you need. Tell us about the project and we'll provide a clear scope and quote before work begins.",
    },
    {
        question: "How long does a project take?",
        answer: "A focused website can take a few days, while larger platforms and custom systems take longer. We'll agree on a realistic timeline after understanding the scope.",
    },
    {
        question: "Can you redesign my existing website?",
        answer: "Yes. We can review your current site, identify what needs improvement and propose a refreshed design or a deeper rebuild.",
    },
    {
        question: "Can my website accept bookings or orders?",
        answer: "Yes. We can build booking, ordering, enquiry and payment workflows based on the way your business operates.",
    },
    {
        question: "Will my website work on phones?",
        answer: "Yes. We design for mobile, tablet and desktop, and check the experience across screen sizes.",
    },
];

function ServiceIconSvg({ index }: { index: number }) {
    const mod = index % 4;
    if (mod === 0) {
        return (
            <svg viewBox="0 0 24 24" className="w-[27px] h-[27px] fill-none stroke-[#343fce] stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8M12 17v4M7 8h10M7 12h6" />
            </svg>
        );
    }
    if (mod === 1) {
        return (
            <svg viewBox="0 0 24 24" className="w-[27px] h-[27px] fill-none stroke-[#343fce] stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h7" />
            </svg>
        );
    }
    if (mod === 2) {
        return (
            <svg viewBox="0 0 24 24" className="w-[27px] h-[27px] fill-none stroke-[#343fce] stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 8h8M8 12h5M8 16h8" />
                <circle cx="17" cy="12" r="1" />
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 24 24" className="w-[27px] h-[27px] fill-none stroke-[#343fce] stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h4L20 8l-4-4L4 16v4Z" />
            <path d="m14.5 5.5 4 4M4 20l5-1-4-4-1 5Z" />
        </svg>
    );
}

function renderHeroHeadline(title?: string | null) {
    if (!title || title === "Build a Stronger Digital Presence.") {
        return (
            <>
                We make your business look{" "}
                <em className="not-italic text-[#4857f5]">impossible</em> to ignore.
            </>
        );
    }

    const words = title.trim().split(/\s+/);
    if (words.length <= 2) {
        return <>{title}</>;
    }
    const lastWord = words.pop();
    return (
        <>
            {words.join(" ")}{" "}
            <em className="not-italic text-[#4857f5]">{lastWord}</em>
        </>
    );
}

export default async function HomePage() {
    let sections: any[] = [];
    let dbPortfolio: any[] = [];
    let dbServices: any[] = [];
    let dbPackages: any[] = [];
    let dbFaqs: any[] = [];
    let settingsMap: Record<string, string> = {};

    try {
        const [
            sectionsRes,
            portfolioRes,
            servicesRes,
            packagesRes,
            faqsRes,
            settingsRes,
        ] = await Promise.all([
            db.select().from(contentSections).where(eq(contentSections.page, "home")),
            db
                .select()
                .from(portfolioItems)
                .where(eq(portfolioItems.status, "published"))
                .orderBy(desc(portfolioItems.createdAt))
                .limit(3),
            db
                .select()
                .from(services)
                .where(eq(services.isActive, true))
                .orderBy(asc(services.sortOrder))
                .limit(4),
            db
                .select()
                .from(packages)
                .where(eq(packages.isActive, true))
                .orderBy(asc(packages.sortOrder))
                .limit(3),
            db
                .select()
                .from(faqs)
                .where(eq(faqs.isActive, true))
                .orderBy(asc(faqs.sortOrder))
                .limit(5),
            db.select().from(siteSettings),
        ]);

        sections = sectionsRes;
        dbPortfolio = portfolioRes;
        dbServices = servicesRes;
        dbPackages = packagesRes;
        dbFaqs = faqsRes;
        settingsRes.forEach((s) => {
            settingsMap[s.key] = s.value;
        });
    } catch (e) {
        console.error("HomePage DB Fetch Error:", e);
    }

    const getSection = (key: string) =>
        sections.find((s: any) => s.sectionKey === key);

    const heroData = getSection("hero");
    const portfolioData = getSection("portfolio");
    const servicesData = getSection("services");
    const processData = getSection("process");
    const ctaData = getSection("cta");

    const contactWhatsapp = settingsMap["contact_whatsapp"] || "+234 906 099 0946";
    const waDigits = contactWhatsapp.replace(/[^\d]/g, "") || "2349060990946";

    const workCards =
        dbPortfolio.length > 0
            ? dbPortfolio.map((p: any) => ({
                  category: p.industry || "Case Study",
                  title: p.title,
                  summary:
                      p.summary ||
                      "Custom digital platform engineered for clarity, speed, and conversion.",
                  slug: p.slug,
                  screenshots: p.screenshots || [],
              }))
            : FALLBACK_WORK;

    const serviceCards =
        dbServices.length > 0
            ? dbServices.map((s: any) => ({
                  title: s.title,
                  description: s.shortDescription || "",
                  href: `/services/${s.slug}`,
              }))
            : FALLBACK_SERVICES;

    const packageCards =
        dbPackages.length > 0
            ? dbPackages.map((p: any, idx: number) => ({
                  eyebrow: `0${idx + 1} · ${p.isPopular ? "Growth" : idx === 0 ? "Starter" : "Custom"}`,
                  name: p.name,
                  priceLabel: `${p.currency === "NGN" ? "₦" : "$"}${Number(p.price).toLocaleString()}`,
                  description: p.description || "",
                  features: (p.deliverables || []).slice(0, 4),
                  featured: Boolean(p.isPopular),
              }))
            : FALLBACK_PACKAGES;

    const faqItems =
        dbFaqs.length > 0
            ? dbFaqs.map((f: any) => ({
                  question: f.question,
                  answer: f.answer,
              }))
            : FALLBACK_FAQS;

    return (
        <div className="w-full overflow-x-clip">
            {/* HERO SECTION */}
            <section className="py-[54px] md:py-[78px] pb-[60px] md:pb-[90px]">
                <div className="section-container grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] items-center gap-[45px]">
                    <FadeIn>
                        <div>
                            <div className="eyebrow">Your digital growth partner</div>
                            <h1 className="display-heading font-bold text-[clamp(44px,6.4vw,82px)] text-[#171622] my-[22px]">
                                {renderHeroHeadline(heroData?.title)}
                            </h1>
                            <p className="text-[16px] md:text-[18px] text-[#706e7a] max-w-[530px] mb-7 leading-[1.6]">
                                {heroData?.body ||
                                    heroData?.subtitle ||
                                    "Websites, booking experiences and custom business systems that turn first impressions into real enquiries, bookings and sales."}
                            </p>

                            <div className="flex flex-wrap gap-[15px]">
                                <Link
                                    href={heroData?.ctaLink || "/quote"}
                                    className="btn-primary"
                                >
                                    <span>{heroData?.ctaText || "Get a free quote"}</span>
                                    <span>↗</span>
                                </Link>
                                <a href="#work" className="btn-secondary">
                                    <span>Explore our work</span>
                                    <span>↓</span>
                                </a>
                            </div>

                            <div className="flex items-center gap-[13px] mt-[34px] text-[#706e7a] text-[13px]">
                                <div className="flex pl-1.5">
                                    <MemojiAvatar
                                        variant="josh"
                                        className="w-8 h-8 -ml-[7px] rounded-full border-2 border-[#fbf8f3] bg-[#e9e5ff]"
                                    />
                                    <MemojiAvatar
                                        variant="woman"
                                        className="w-8 h-8 -ml-[7px] rounded-full border-2 border-[#fbf8f3] bg-[#ffe4ec]"
                                    />
                                    <MemojiAvatar
                                        variant="glasses"
                                        className="w-8 h-8 -ml-[7px] rounded-full border-2 border-[#fbf8f3] bg-[#d9f3e8]"
                                    />
                                </div>
                                <span>
                                    Small team. Big ideas. Built around your business.
                                </span>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.15}>
                        <InteractiveHero />
                    </FadeIn>
                </div>
            </section>

            {/* SELECTED WORK SECTION */}
            <section id="work" className="py-[65px] md:py-[90px]">
                <div className="section-container">
                    <SectionReveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[38px]">
                            <div>
                                <div className="eyebrow">A few things we&apos;ve built</div>
                                <h2 className="display-heading font-bold text-[clamp(34px,4.5vw,58px)] text-[#171622] mt-[13px]">
                                    {portfolioData?.title || "Work that does the talking."}
                                </h2>
                            </div>
                            <div className="max-w-[390px]">
                                <p className="text-[#706e7a] m-0 text-[15px]">
                                    {portfolioData?.body ||
                                        "From hospitality platforms to AI products, we build digital experiences that solve practical business problems."}
                                </p>
                                <Link
                                    href="/portfolio"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4857f5] hover:underline mt-2.5"
                                >
                                    View full portfolio ↗
                                </Link>
                            </div>
                        </div>
                    </SectionReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px] items-stretch">
                        {workCards.map((item, idx) => (
                            <SectionReveal key={idx} delay={idx * 0.08}>
                                <ProjectPreviewCard
                                    index={idx}
                                    category={item.category}
                                    title={item.title}
                                    summary={item.summary}
                                    slug={item.slug}
                                    screenshots={item.screenshots}
                                />
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY FIXHUB SECTION */}
            <section className="py-[65px] md:py-[90px] bg-[#f0edff]">
                <div className="section-container grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-[35px] lg:gap-[70px] items-center">
                    <SectionReveal>
                        <div>
                            <div className="eyebrow">A better way to build</div>
                            <h2 className="display-heading font-bold text-[clamp(36px,4.6vw,60px)] text-[#171622] mt-[15px] mb-5">
                                Good design is only the beginning.
                            </h2>
                            <p className="text-[#706e7a] max-w-[420px]">
                                We bring design, development and practical business thinking
                                together — so your website does more than look good.
                            </p>
                            <Link
                                href="/quote"
                                className="inline-flex items-center gap-3 text-[#4857f5] font-bold mt-[18px] hover:underline"
                            >
                                <span>Tell us what you need</span>
                                <span>↗</span>
                            </Link>
                        </div>
                    </SectionReveal>

                    <div className="grid gap-[14px]">
                        {[
                            {
                                title: "Designed around your customers",
                                desc: "Clear journeys that help visitors understand your offer and take the next step.",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-[25px] h-[25px] fill-none stroke-[#454fd8] stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 5h16v11H4zM8 20h8M12 16v4M7 9h10M7 12h6" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Built for real operations",
                                desc: "Booking flows, ordering, dashboards and workflows that fit how your business runs.",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-[25px] h-[25px] fill-none stroke-[#454fd8] stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
                                    </svg>
                                ),
                            },
                            {
                                title: "Support beyond launch",
                                desc: "Room to improve, refine and add features as your business grows.",
                                icon: (
                                    <svg viewBox="0 0 24 24" className="w-[25px] h-[25px] fill-none stroke-[#454fd8] stroke-[1.7]" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8m0-12.8-2.8 2.8m-7.2 7.2-2.8 2.8" />
                                    </svg>
                                ),
                            },
                        ].map((point, idx) => (
                            <SectionReveal key={idx} delay={idx * 0.08}>
                                <article className="flex gap-[18px] p-[22px] bg-white border border-[#e4defa] rounded-[22px]">
                                    <span className="w-[52px] h-[52px] flex-[0_0_52px] rounded-[16px] bg-[#eeebff] grid place-items-center">
                                        {point.icon}
                                    </span>
                                    <div>
                                        <h3 className="font-display font-bold text-[19px] text-[#171622] m-0 mb-1">
                                            {point.title}
                                        </h3>
                                        <p className="text-[14px] text-[#706e7a] m-0">
                                            {point.desc}
                                        </p>
                                    </div>
                                </article>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION */}
            <section
                id="services"
                className="py-[65px] md:py-[90px] bg-white border-y border-[#e8e2dc]"
            >
                <div className="section-container">
                    <SectionReveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[38px]">
                            <div>
                                <div className="eyebrow">How we can help</div>
                                <h2 className="display-heading font-bold text-[clamp(34px,4.5vw,58px)] text-[#171622] mt-[13px]">
                                    {servicesData?.title || "Your idea. Our craft."}
                                </h2>
                            </div>
                            <div className="max-w-[390px]">
                                <p className="text-[#706e7a] m-0 text-[15px]">
                                    {servicesData?.body ||
                                        "Everything you need to make your business easier to find, trust and buy from."}
                                </p>
                                <Link
                                    href="/services"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4857f5] hover:underline mt-2.5"
                                >
                                    Explore all services ↗
                                </Link>
                            </div>
                        </div>
                    </SectionReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {serviceCards.map((service, idx) => (
                            <SectionReveal key={idx} delay={idx * 0.06}>
                                <Link
                                    href={service.href}
                                    className="flex items-center gap-[18px] p-[22px] border border-[#e8e2dc] rounded-[22px] bg-[#fbf8f3] hover:border-[#b7b4ff] hover:-translate-y-[3px] transition-all"
                                >
                                    <div
                                        className={`w-[58px] h-[58px] flex-[0_0_58px] rounded-[18px] grid place-items-center ${
                                            SERVICE_ICON_BACKGROUNDS[
                                                idx % SERVICE_ICON_BACKGROUNDS.length
                                            ]
                                        }`}
                                    >
                                        <ServiceIconSvg index={idx} />
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold text-[20px] text-[#171622] m-0 mb-[3px]">
                                            {service.title}
                                        </h3>
                                        <p className="text-[14px] text-[#706e7a] m-0">
                                            {service.description}
                                        </p>
                                    </div>
                                    <span className="ml-auto text-[23px] text-[#4857f5]">↗</span>
                                </Link>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS SECTION */}
            <section
                id="process"
                className="py-[65px] md:py-[90px] bg-[#1c1a2a] text-white relative overflow-hidden"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-[260px] h-[260px] border border-white/[0.07] rounded-full -right-[100px] -top-[100px]"
                />
                <div className="section-container relative z-10">
                    <SectionReveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[38px]">
                            <div>
                                <div className="eyebrow !text-[#ffdf69]">
                                    No guesswork. No drama.
                                </div>
                                <h2 className="display-heading font-bold text-[clamp(34px,4.5vw,58px)] text-white mt-[13px]">
                                    {processData?.title || "A simple path from idea to launch."}
                                </h2>
                            </div>
                            <p className="text-[#c4c1d0] max-w-[390px] m-0 text-[15px]">
                                {processData?.body ||
                                    "You stay in the loop at every stage. Clear communication, clear scope, quality work."}
                            </p>
                        </div>
                    </SectionReveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        {[
                            {
                                num: "01",
                                title: "Tell us your idea",
                                desc: "Share your business, goals and what you need to improve.",
                                faces: ["josh"] as const,
                            },
                            {
                                num: "02",
                                title: "See a direction",
                                desc: "We map out the right approach and show you a demo where suitable.",
                                faces: ["woman"] as const,
                            },
                            {
                                num: "03",
                                title: "We build together",
                                desc: "We develop, refine and keep you updated through your client portal.",
                                faces: ["glasses", "josh"] as const,
                            },
                            {
                                num: "04",
                                title: "Launch & grow",
                                desc: "Your project goes live, with support for the next steps.",
                                faces: ["woman", "glasses"] as const,
                            },
                        ].map((step, idx) => (
                            <SectionReveal key={idx} delay={idx * 0.08}>
                                <div className="p-6 border border-white/15 rounded-[22px] bg-white/[0.04] h-full flex flex-col">
                                    <div className="font-display font-bold text-[38px] text-[#ffdf69] leading-none">
                                        {step.num}
                                    </div>
                                    <h3 className="font-display font-bold text-[19px] text-white mt-2.5 mb-1.5">
                                        {step.title}
                                    </h3>
                                    <p className="text-[#c4c1d0] text-[14px] m-0 flex-1">
                                        {step.desc}
                                    </p>
                                    <div className="flex items-center mt-[18px]">
                                        {step.faces.map((face, fIdx) => (
                                            <MemojiAvatar
                                                key={fIdx}
                                                variant={face}
                                                className="w-[42px] h-[42px] -mr-[9px] rounded-full border-2 border-[#1c1a2a] bg-white/10"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* PRICING PACKAGES SECTION */}
            <section id="pricing" className="py-[65px] md:py-[90px]">
                <div className="section-container">
                    <SectionReveal>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-[38px]">
                            <div>
                                <div className="eyebrow">Straightforward packages</div>
                                <h2 className="display-heading font-bold text-[clamp(34px,4.5vw,58px)] text-[#171622] mt-[13px]">
                                    The right fit for your next move.
                                </h2>
                            </div>
                            <div className="max-w-[390px]">
                                <p className="text-[#706e7a] m-0 text-[15px]">
                                    Every project is different. These are starting points — tell
                                    us what you need for an exact quote.
                                </p>
                                <Link
                                    href="/pricing"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4857f5] hover:underline mt-2.5"
                                >
                                    Compare all packages &amp; add-ons ↗
                                </Link>
                            </div>
                        </div>
                    </SectionReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[18px] items-stretch">
                        {packageCards.map((pkg, idx) => (
                            <SectionReveal key={idx} delay={idx * 0.08}>
                                <div
                                    className={`relative rounded-[26px] p-7 h-full flex flex-col overflow-hidden ${
                                        pkg.featured
                                            ? "bg-[#e9e7ff] border-2 border-[#4857f5] lg:-translate-y-[7px]"
                                            : "bg-white border border-[#e8e2dc]"
                                    }`}
                                >
                                    {pkg.featured && (
                                        <span className="absolute right-[17px] top-[17px] bg-[#ffdf69] text-[#171622] px-2.5 py-[5px] rounded-full text-[10px] font-extrabold uppercase tracking-[0.08em]">
                                            Most requested
                                        </span>
                                    )}
                                    <div className="eyebrow">{pkg.eyebrow}</div>
                                    <h3 className="font-display font-bold text-[23px] text-[#171622] my-2">
                                        {pkg.name}
                                    </h3>
                                    <div className="font-display font-bold text-[36px] tracking-[-0.06em] text-[#171622] my-[15px]">
                                        {pkg.priceLabel}
                                    </div>
                                    <p className="text-[#706e7a] text-[14px] min-h-[42px] m-0">
                                        {pkg.description}
                                    </p>

                                    <ul className="p-0 list-none my-[22px] flex-1">
                                        {pkg.features.map((feat: string, fIdx: number) => (
                                            <li
                                                key={fIdx}
                                                className="py-[9px] border-t border-[#e8e2dc] text-[14px] text-[#171622] flex items-start gap-2.5"
                                            >
                                                <span className="text-[#249a77] font-bold">✓</span>
                                                <span>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        href="/quote"
                                        className={
                                            pkg.featured
                                                ? "btn-primary w-full !shadow-none"
                                                : "btn-dark w-full !shadow-none"
                                        }
                                    >
                                        <span>Get a quote</span>
                                        <span>↗</span>
                                    </Link>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ SECTION */}
            <section className="py-[65px] md:py-[90px] bg-white border-t border-[#e8e2dc]">
                <div className="section-container grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-[35px] lg:gap-[65px]">
                    <SectionReveal>
                        <div>
                            <div className="eyebrow">A few helpful answers</div>
                            <h2 className="display-heading font-bold text-[clamp(34px,4.5vw,58px)] text-[#171622] my-3.5">
                                Before we get started.
                            </h2>
                            <p className="text-[#706e7a] max-w-[390px] m-0">
                                A little clarity up front makes every project smoother.
                            </p>
                            <div className="mt-9 p-5 rounded-[20px] bg-[#fbf8f3] grid gap-1 text-[14px]">
                                <strong className="text-[#171622]">Still have a question?</strong>
                                <span className="text-[#706e7a]">
                                    Send us a message and we&apos;ll talk it through.
                                </span>
                                <div className="flex flex-wrap gap-4 mt-2">
                                    <a
                                        href={`https://wa.me/${waDigits}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[#4857f5] font-bold hover:underline"
                                    >
                                        Chat on WhatsApp ↗
                                    </a>
                                    <Link
                                        href="/faq"
                                        className="text-[#171622] font-bold hover:text-[#4857f5]"
                                    >
                                        All FAQs →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.1}>
                        <div className="divide-y divide-[#e8e2dc] border-y border-[#e8e2dc]">
                            {faqItems.map((faq, idx) => (
                                <details key={idx} className="py-5 group">
                                    <summary className="font-display font-semibold text-[16px] sm:text-[18px] text-[#171622] cursor-pointer list-none flex items-center justify-between gap-4">
                                        <span>{faq.question}</span>
                                        <span className="text-[24px] font-normal text-[#4857f5] leading-none group-open:hidden">
                                            +
                                        </span>
                                        <span className="text-[24px] font-normal text-[#4857f5] leading-none hidden group-open:inline">
                                            −
                                        </span>
                                    </summary>
                                    <p className="text-[#706e7a] text-[14px] max-w-[620px] mt-3 mr-7 mb-0 leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* PROJECT BRIEF / CONTACT SECTION */}
            <section id="contact" className="py-[65px] md:py-[90px] bg-[#f0edff]">
                <div className="section-container grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-[35px] lg:gap-[65px] items-start">
                    <SectionReveal>
                        <div>
                            <div className="eyebrow">Have a project in mind?</div>
                            <h2 className="display-heading font-bold text-[clamp(38px,5vw,64px)] text-[#171622] mt-[15px] mb-5">
                                Let&apos;s make your next move count.
                            </h2>
                            <p className="text-[#706e7a] max-w-[430px]">
                                Give us a few details. We&apos;ll open a WhatsApp message with
                                your brief so we can discuss the right solution — or you can
                                submit a full scope on our{" "}
                                <Link href="/quote" className="text-[#4857f5] font-semibold underline">
                                    quote page
                                </Link>
                                .
                            </p>

                            <div className="flex gap-[13px] items-center mt-9">
                                <span className="w-12 h-12 rounded-[15px] bg-[#4857f5] text-white grid place-items-center font-display font-bold text-[22px]">
                                    F.
                                </span>
                                <div className="grid leading-[1.4]">
                                    <strong className="text-[#171622]">FixHub Technology</strong>
                                    <span className="text-[12px] text-[#706e7a]">
                                        Websites · Business systems · Digital products
                                    </span>
                                </div>
                            </div>

                            <a
                                href={`https://wa.me/${waDigits}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-[#4857f5] font-bold mt-[18px] hover:underline"
                            >
                                WhatsApp: {contactWhatsapp} ↗
                            </a>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.1}>
                        <QuickBriefForm whatsappNumber={contactWhatsapp} />
                    </SectionReveal>
                </div>
            </section>

            {/* FINAL CTA GRADIENT BAND */}
            <section
                className="py-[65px] md:py-[82px] text-white overflow-hidden"
                style={{
                    background: "linear-gradient(120deg, #4b57f4, #7669f7)",
                }}
            >
                <div className="section-container grid grid-cols-1 md:grid-cols-[1fr_240px] lg:grid-cols-[1fr_270px] items-center gap-[35px]">
                    <SectionReveal>
                        <div>
                            <div className="eyebrow !text-[#ffdf69]">
                                Let&apos;s make something great
                            </div>
                            <h2 className="display-heading font-bold text-[clamp(36px,5.5vw,68px)] text-white max-w-[740px] mt-[15px] mb-[25px]">
                                {ctaData?.title ||
                                    "Your business deserves a better digital experience."}
                            </h2>
                            <p className="text-[#e2e2ff] m-0 mb-[25px] max-w-xl text-[17px]">
                                {ctaData?.body ||
                                    "Tell us what you're building. We'll help you figure out the next step."}
                            </p>
                            <div className="flex flex-wrap gap-3.5">
                                <Link
                                    href={ctaData?.ctaLink || "/quote"}
                                    className="btn-secondary"
                                >
                                    <span>{ctaData?.ctaText || "Start a project brief"}</span>
                                    <span>↗</span>
                                </Link>
                                <a
                                    href={`https://wa.me/${waDigits}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-[15px] transition-colors"
                                >
                                    Chat on WhatsApp ↗
                                </a>
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.15}>
                        <MemojiAvatar
                            variant="josh"
                            className="w-[165px] md:w-[240px] justify-self-end md:justify-self-center drop-shadow-[0_18px_20px_rgba(36,32,120,0.33)]"
                        />
                    </SectionReveal>
                </div>
            </section>
        </div>
    );
}
