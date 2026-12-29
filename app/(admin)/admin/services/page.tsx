import Link from "next/link";
import { db } from "@/db";
import { services } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { LayoutGrid, Plus, ArrowRight } from "lucide-react";

export default async function ServicesPage() {
    let allServices: any[] = [];
    let dbError = false;

    try {
        allServices = await db.select().from(services).orderBy(desc(services.createdAt));
    } catch (error) {
        console.error("Admin Services DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CMS</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center">
                                <LayoutGrid className="w-5 h-5" />
                            </span>
                            Services
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage the core services you offer to clients.
                        </p>
                    </div>
                    <Link
                        href="/admin/services/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Service</span>
                    </Link>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch services.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allServices.length > 0 ? (
                        allServices.map((service) => (
                            <div
                                key={service.id}
                                className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 hover:border-[#b7b4ff] transition-colors flex flex-col"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-display text-lg font-bold text-[#171622]">
                                        {service.title}
                                    </h3>
                                    <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                            service.isActive
                                                ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                        }`}
                                    >
                                        {service.isActive ? "Active" : "Hidden"}
                                    </span>
                                </div>
                                <p className="text-sm text-[#706e7a] line-clamp-2 mb-6 flex-1">
                                    {service.shortDescription || "No description provided."}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#e8e2dc]">
                                    <span className="text-sm font-bold text-[#171622]">
                                        {service.startingPrice ? `$${service.startingPrice}+` : "Custom Quote"}
                                    </span>
                                    <Link
                                        href={`/services/${service.slug}`}
                                        className="text-[#4857f5] hover:underline flex items-center gap-1 text-sm font-bold"
                                    >
                                        Preview <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full p-12 text-center border border-[#e8e2dc] rounded-[24px] bg-white">
                            <p className="text-[#706e7a] text-sm">
                                No services found. Create one to display on your marketing site.
                            </p>
                        </div>
                    )}
                </div>
            </SectionReveal>
        </div>
    );
}
