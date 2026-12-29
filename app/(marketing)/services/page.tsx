import type { Metadata } from "next";
import Link from "next/link";
import { SectionReveal } from "@/components/shared/motion";
import { Globe, RefreshCw, FileText, Utensils, Scissors, Building, TrendingUp, MapPin, Box } from "lucide-react";
import { db } from "@/db";
import { services, contentSections } from "@/db/schema";
import { eq, asc, and } from "drizzle-orm";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Explore FixHub Technology's premium digital services — business websites, redesigns, landing pages, restaurant menus, salon booking, and hospitality systems.",
};

const ICON_BG_CLASSES = [
    "bg-[#e4e1ff]",
    "bg-[#ffe4ec]",
    "bg-[#d9f3e8]",
    "bg-[#ffedbd]",
];

const FALLBACK_SERVICES = [
    {
        icon: <Globe className="w-6 h-6 text-[#343fce]" />,
        title: "Business Website Design",
        slug: "business-websites",
        description:
            "Custom-built, conversion-optimized websites that make your business look premium and credible from the first visit.",
        features: [
            "Custom design from scratch",
            "Mobile-first responsive layout",
            "SEO-ready structure",
            "Contact forms & lead capture",
            "Fast load times",
        ],
        startingPrice: "$499",
    },
    {
        icon: <RefreshCw className="w-6 h-6 text-[#343fce]" />,
        title: "Website Redesign",
        slug: "website-redesign",
        description:
            "Transform your outdated website into a modern, high-performing digital experience that builds instant trust.",
        features: [
            "Full visual overhaul",
            "Content restructuring",
            "Performance optimization",
            "Modern UI/UX patterns",
            "SEO migration support",
        ],
        startingPrice: "$799",
    },
    {
        icon: <FileText className="w-6 h-6 text-[#343fce]" />,
        title: "Landing Pages",
        slug: "landing-pages",
        description:
            "High-converting landing pages designed to capture leads, promote offers, and drive specific business actions.",
        features: [
            "Conversion-focused design",
            "A/B test ready",
            "Fast deployment",
            "Analytics integration",
            "Mobile optimized",
        ],
        startingPrice: "$299",
    },
    {
        icon: <Utensils className="w-6 h-6 text-[#343fce]" />,
        title: "Restaurant Menu & Order Pages",
        slug: "restaurant-menu-pages",
        description:
            "Beautiful online menus, ordering systems, and table reservations built specifically for the food industry.",
        features: [
            "Digital menu display",
            "Online ordering flow",
            "Reservation system",
            "Photo gallery",
            "Location & hours",
        ],
        startingPrice: "$699",
    },
    {
        icon: <Scissors className="w-6 h-6 text-[#343fce]" />,
        title: "Salon & Spa Booking",
        slug: "salon-booking-pages",
        description:
            "Elegant booking experiences with service menus, pricing displays, and client management for beauty businesses.",
        features: [
            "Service catalog",
            "Online booking system",
            "Staff profiles",
            "Pricing display",
            "Gallery showcase",
        ],
        startingPrice: "$699",
    },
    {
        icon: <Building className="w-6 h-6 text-[#343fce]" />,
        title: "Hospitality & Reservations",
        slug: "hospitality-systems",
        description:
            "Reservation platforms and guest management solutions for hotels, lodges, and hospitality brands.",
        features: [
            "Room/suite showcase",
            "Booking system",
            "Guest management",
            "Photo galleries",
            "Rate calendar",
        ],
        startingPrice: "$999",
    },
    {
        icon: <TrendingUp className="w-6 h-6 text-[#343fce]" />,
        title: "Growth Retainers",
        slug: "growth-retainers",
        description:
            "Ongoing support plans for maintenance, updates, performance monitoring, and continuous improvement.",
        features: [
            "Monthly maintenance",
            "Content updates",
            "Performance monitoring",
            "Security patches",
            "Priority support",
        ],
        startingPrice: "$199/mo",
    },
    {
        icon: <MapPin className="w-6 h-6 text-[#343fce]" />,
        title: "Local Visibility",
        slug: "local-visibility",
        description:
            "Google Business optimization and local SEO services to help you get found by customers in your area.",
        features: [
            "Google Business setup",
            "Local SEO optimization",
            "Review management",
            "Citation building",
            "Analytics tracking",
        ],
        startingPrice: "$299",
    },
];

export default async function ServicesPage() {
    let dbServices: any[] = [];
    let dbContent: any[] = [];
    try {
        dbServices = await db
            .select()
            .from(services)
            .where(eq(services.isActive, true))
            .orderBy(asc(services.sortOrder));
        dbContent = await db
            .select()
            .from(contentSections)
            .where(and(eq(contentSections.page, "services"), eq(contentSections.isActive, true)));
    } catch (e) {
        console.error("Failed to fetch services", e);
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
        title: "Your idea. Our craft.",
        body: "From brand-new website builds to complete digital overhauls — we design and develop experiences that convert visitors into paying customers.",
    });

    const cta = getContent("cta", {
        title: "Not sure which service you need?",
        body: "Request a free audit and we'll recommend the best solution for your business.",
        ctaText: "Get a Free Audit",
    });

    const displayServices =
        dbServices.length > 0
            ? dbServices.map((s: any) => ({
                  icon: <Box className="w-6 h-6 text-[#343fce]" />,
                  title: s.title,
                  slug: s.slug,
                  description: s.shortDescription || "",
                  features: s.features || [],
                  startingPrice: s.startingPrice ? `$${s.startingPrice}` : "Custom",
              }))
            : FALLBACK_SERVICES;

    return (
        <div className="pt-16 pb-24">
            <div className="section-container">
                {/* Header */}
                <SectionReveal>
                    <div className="max-w-3xl mb-14">
                        <div className="eyebrow mb-4">How we can help</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,68px)] text-[#171622] mb-5">
                            {header.title}
                        </h1>
                        <p className="text-[17px] text-[#706e7a] leading-relaxed max-w-2xl">
                            {header.body}
                        </p>
                    </div>
                </SectionReveal>

                {/* Services grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
                    {displayServices.map((service, idx) => (
                        <SectionReveal key={idx} delay={idx * 0.06}>
                            <Link href={`/services/${service.slug}`} className="group block h-full">
                                <div className="bg-white border border-[#e8e2dc] rounded-[26px] p-7 h-full flex flex-col hover:border-[#b7b4ff] hover:-translate-y-1 transition-all shadow-[0_12px_30px_rgba(36,32,58,0.03)]">
                                    <div className="flex items-start gap-4 mb-5">
                                        <div
                                            className={`w-[58px] h-[58px] rounded-[18px] flex items-center justify-center flex-shrink-0 ${
                                                ICON_BG_CLASSES[idx % ICON_BG_CLASSES.length]
                                            }`}
                                        >
                                            {service.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="font-display text-[22px] font-bold text-[#171622] group-hover:text-[#4857f5] transition-colors mb-1.5">
                                                {service.title}
                                            </h2>
                                            <p className="text-[14px] text-[#706e7a] leading-relaxed">
                                                {service.description}
                                            </p>
                                        </div>
                                    </div>

                                    <ul className="space-y-2 mb-6 flex-1 border-t border-[#e8e2dc] pt-4">
                                        {(service.features || []).map((feature: string, i: number) => (
                                            <li
                                                key={i}
                                                className="flex items-center gap-2.5 text-[14px] text-[#171622]"
                                            >
                                                <span className="text-[#249a77] font-bold">✓</span>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="flex items-center justify-between pt-4 border-t border-[#e8e2dc]">
                                        <span className="text-sm text-[#706e7a]">
                                            From{" "}
                                            <span className="font-display font-bold text-[#171622]">
                                                {service.startingPrice}
                                            </span>
                                        </span>
                                        <span className="text-sm font-bold text-[#4857f5] flex items-center gap-1">
                                            Explore service ↗
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </SectionReveal>
                    ))}
                </div>

                {/* CTA */}
                <SectionReveal>
                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[30px] p-10 sm:p-14 text-center max-w-4xl mx-auto">
                        <div className="eyebrow justify-center mb-3">Free guidance</div>
                        <h2 className="display-heading font-bold text-[clamp(28px,3.8vw,44px)] text-[#171622] mb-4">
                            {cta.title}
                        </h2>
                        <p className="text-[#706e7a] mb-8 max-w-xl mx-auto">{cta.body}</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/audit" className="btn-primary">
                                <span>{cta.ctaText}</span>
                                <span>↗</span>
                            </Link>
                            <Link href="/quote" className="btn-secondary">
                                Request Custom Quote
                            </Link>
                        </div>
                    </div>
                </SectionReveal>
            </div>
        </div>
    );
}
