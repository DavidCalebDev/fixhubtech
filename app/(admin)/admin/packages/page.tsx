import Link from "next/link";
import { db } from "@/db";
import { packages } from "@/db/schema";
import { asc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Package, Plus, ArrowRight } from "lucide-react";

export default async function PackagesPage() {
    let allPackages: any[] = [];
    let dbError = false;

    try {
        allPackages = await db.select().from(packages).orderBy(asc(packages.sortOrder));
    } catch (error) {
        console.error("Admin Packages DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CMS</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#ffedbd] text-[#8c6400] flex items-center justify-center">
                                <Package className="w-5 h-5" />
                            </span>
                            Pricing Packages
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage the tiered pricing packages shown on your site.
                        </p>
                    </div>
                    <Link
                        href="/admin/packages/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Package</span>
                    </Link>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch packages.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {allPackages.length > 0 ? (
                        allPackages.map((pkg) => (
                            <div
                                key={pkg.id}
                                className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 hover:border-[#b7b4ff] transition-colors flex flex-col"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-display text-xl font-bold text-[#171622]">
                                        {pkg.name}
                                    </h3>
                                    <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                            pkg.isActive
                                                ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                        }`}
                                    >
                                        {pkg.isActive ? "Active" : "Hidden"}
                                    </span>
                                </div>
                                <div className="mb-3">
                                    <span className="font-display text-2xl font-bold text-[#171622]">
                                        ${pkg.price}
                                    </span>
                                    <span className="text-sm text-[#706e7a] ml-1">{pkg.currency}</span>
                                </div>
                                <p className="text-sm text-[#706e7a] line-clamp-3 mb-6 flex-1">
                                    {pkg.description || "No description provided."}
                                </p>
                                <div className="flex items-center justify-end mt-auto pt-4 border-t border-[#e8e2dc]">
                                    <Link
                                        href="/pricing"
                                        className="text-[#4857f5] hover:underline flex items-center gap-1 text-sm font-bold"
                                    >
                                        View Live <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full p-12 text-center border border-[#e8e2dc] rounded-[24px] bg-white">
                            <p className="text-[#706e7a] text-sm">
                                No pricing packages found. Create one to display on your pricing page.
                            </p>
                        </div>
                    )}
                </div>
            </SectionReveal>
        </div>
    );
}
