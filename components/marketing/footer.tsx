import Link from "next/link";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { Mail, MessageCircle, Twitter, Linkedin, Instagram } from "lucide-react";

const FOOTER_SERVICES = [
    { label: "Business Websites", href: "/services/business-websites" },
    { label: "Website Redesigns", href: "/services/website-redesign" },
    { label: "Restaurant Menus", href: "/services/restaurant-menu-pages" },
    { label: "Salon Booking", href: "/services/salon-booking-pages" },
    { label: "Hospitality Systems", href: "/services/hospitality-systems" },
    { label: "Growth Retainers", href: "/services/growth-retainers" },
];

const FOOTER_COMPANY = [
    { label: "About Us", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Industries", href: "/industries" },
    { label: "Pricing", href: "/pricing" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
];

const FOOTER_LEGAL = [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Client Portal", href: "/sign-in" },
];

export async function Footer() {
    let settingsMap: Record<string, string> = {};
    try {
        const settings = await db.select().from(siteSettings);
        settings.forEach((s) => {
            settingsMap[s.key] = s.value;
        });
    } catch (error) {
        console.error("Failed to fetch footer settings:", error);
    }

    const contactEmail = settingsMap["contact_email"] || "hello@fixhubtech.com";
    const contactWhatsapp = settingsMap["contact_whatsapp"] || "+234 906 099 0946";
    const twitterUrl = settingsMap["social_twitter"] || "https://twitter.com/fixhubtech";
    const linkedinUrl = settingsMap["social_linkedin"] || "https://linkedin.com/company/fixhubtech";
    const instagramUrl = settingsMap["social_instagram"] || "https://instagram.com/fixhubtech";
    const brandLogoUrl = settingsMap["brand_logo"] || "";
    const waDigits = contactWhatsapp.replace(/[^\d]/g, "") || "2349060990946";

    return (
        <footer className="bg-[#171622] text-[#c8c6d2] border-t border-white/10">
            <div className="section-container pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
                            {brandLogoUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={brandLogoUrl}
                                    alt="FixHub Technology"
                                    className="h-9 w-auto object-contain"
                                />
                            ) : null}
                            <strong className="font-display font-bold text-[24px] tracking-[-0.05em] text-white">
                                FixHub<b className="text-[#9295ff]">.</b>
                            </strong>
                        </Link>
                        <p className="text-sm text-[#c8c6d2]/85 leading-relaxed mb-5 max-w-xs">
                            Websites, booking experiences and custom business systems that turn
                            first impressions into real enquiries, bookings and sales.
                        </p>

                        <div className="mb-5 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10 text-xs leading-relaxed space-y-1">
                            <p className="font-bold text-white tracking-wide">
                                FIXHUBTECH LIMITED
                            </p>
                            <p className="text-[#c8c6d2]">
                                CAC Registration Number: <span className="text-white font-semibold">10096708</span>
                            </p>
                            <p className="text-[#c8c6d2]/85">
                                Incorporated in the Federal Republic of Nigeria
                            </p>
                        </div>

                        <div className="space-y-2 mb-6 text-sm">
                            <a
                                href={`mailto:${contactEmail}`}
                                className="flex items-center gap-2 text-[#c8c6d2] hover:text-white transition-colors"
                            >
                                <Mail className="w-4 h-4 text-[#9295ff]" />
                                <span>{contactEmail}</span>
                            </a>
                            <a
                                href={`https://wa.me/${waDigits}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-[#c8c6d2] hover:text-white transition-colors"
                            >
                                <MessageCircle className="w-4 h-4 text-[#ffdf69]" />
                                <span>{contactWhatsapp}</span>
                            </a>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <a
                                href={twitterUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Twitter"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c8c6d2] hover:text-white hover:bg-[#4857f5] transition-colors"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a
                                href={linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c8c6d2] hover:text-white hover:bg-[#4857f5] transition-colors"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-[#c8c6d2] hover:text-white hover:bg-[#4857f5] transition-colors"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-[#ffdf69] mb-4 uppercase tracking-[0.14em]">
                            Services
                        </h4>
                        <ul className="space-y-2.5">
                            {FOOTER_SERVICES.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[#c8c6d2] hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-[#ffdf69] mb-4 uppercase tracking-[0.14em]">
                            Explore
                        </h4>
                        <ul className="space-y-2.5">
                            {FOOTER_COMPANY.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[#c8c6d2] hover:text-white transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-[#ffdf69] mb-4 uppercase tracking-[0.14em]">
                            Start Something
                        </h4>
                        <p className="text-sm text-[#c8c6d2]/85 mb-5 leading-relaxed">
                            Ready for a website or system that works harder for your business?
                        </p>
                        <div className="flex flex-col gap-2.5">
                            <Link
                                href="/quote"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#4857f5] hover:bg-[#3b4ae8] text-white font-bold text-sm transition-colors"
                            >
                                <span>Request a Quote</span>
                                <span>↗</span>
                            </Link>
                            <Link
                                href="/audit"
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-sm transition-colors"
                            >
                                Free Website Audit
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px]">
                    <p className="text-[#c8c6d2]/80">
                        © {new Date().getFullYear()} FIXHUBTECH LIMITED (trading as FixHubTech) · CAC Reg. No. 10096708 · Incorporated in Nigeria.
                    </p>
                    <div className="flex flex-wrap items-center gap-5">
                        {FOOTER_LEGAL.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-[#c8c6d2] hover:text-white transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
