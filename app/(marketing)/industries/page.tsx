import Link from "next/link";
import { FadeIn } from "@/components/shared/motion";
import { Building2, ShoppingBag, HeartPulse, GraduationCap, Plane, Wallet } from "lucide-react";

export const metadata = {
    title: "Industries We Serve",
    description: "Tailored digital solutions across various business sectors.",
};

const ICON_BGS = [
    "bg-[#e4e1ff]",
    "bg-[#ffe4ec]",
    "bg-[#d9f3e8]",
    "bg-[#ffedbd]",
    "bg-[#d9e8ff]",
    "bg-[#f9d9c8]",
];

const industries = [
    { name: "E-Commerce & Retail", icon: ShoppingBag, desc: "High-converting storefronts and inventory systems." },
    { name: "Healthcare & Tech", icon: HeartPulse, desc: "Secure portals, intake workflows, and patient management." },
    { name: "Finance & Fintech", icon: Wallet, desc: "Transaction platforms, billing systems, and dashboards." },
    { name: "Real Estate", icon: Building2, desc: "Property listings, virtual tour hubs, and agent CRMs." },
    { name: "Education", icon: GraduationCap, desc: "E-learning platforms, bookings, and student portals." },
    { name: "Travel & Hospitality", icon: Plane, desc: "Room booking engines, menus, and guest managers." },
];

export default function IndustriesPage() {
    return (
        <div className="pt-16 pb-24">
            <div className="section-container">
                <FadeIn>
                    <div className="max-w-3xl mb-14">
                        <div className="eyebrow mb-4">Sectors we partner with</div>
                        <h1 className="display-heading font-bold text-[clamp(40px,5.5vw,68px)] text-[#171622] mb-5">
                            Industries We Serve
                        </h1>
                        <p className="text-[17px] text-[#706e7a] max-w-2xl leading-relaxed">
                            We bring practical product and engineering thinking to solve the real
                            operational challenges of your sector.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                        {industries.map((industry, i) => (
                            <div
                                key={i}
                                className="bg-white border border-[#e8e2dc] rounded-[26px] p-7 hover:border-[#b7b4ff] hover:-translate-y-1 transition-all group"
                            >
                                <div
                                    className={`w-14 h-14 rounded-[18px] flex items-center justify-center mb-5 text-[#343fce] ${
                                        ICON_BGS[i % ICON_BGS.length]
                                    }`}
                                >
                                    <industry.icon className="w-6 h-6" />
                                </div>
                                <h2 className="font-display text-[21px] font-bold text-[#171622] mb-2">
                                    {industry.name}
                                </h2>
                                <p className="text-sm text-[#706e7a] leading-relaxed">
                                    {industry.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-[#f0edff] border border-[#e1dcf2] rounded-[28px] p-10 text-center">
                        <h2 className="display-heading text-2xl sm:text-3xl font-bold text-[#171622] mb-3">
                            Building in a different industry?
                        </h2>
                        <p className="text-[#706e7a] mb-7 max-w-lg mx-auto">
                            Every system we craft is tailored around how your customers buy and how your team works.
                        </p>
                        <Link href="/quote" className="btn-primary">
                            <span>Tell us about your business</span>
                            <span>↗</span>
                        </Link>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
