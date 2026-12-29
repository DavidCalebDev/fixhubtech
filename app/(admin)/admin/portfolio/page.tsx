import Link from "next/link";
import { db } from "@/db";
import { portfolioItems } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Image as ImageIcon, Plus, ArrowRight } from "lucide-react";

export default async function PortfolioPage() {
    let allItems: any[] = [];
    let dbError = false;

    try {
        allItems = await db.select().from(portfolioItems).orderBy(desc(portfolioItems.createdAt));
    } catch (error) {
        console.error("Admin Portfolio DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CMS</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9f3e8] text-[#175e48] flex items-center justify-center">
                                <ImageIcon className="w-5 h-5" />
                            </span>
                            Portfolio
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage your case studies and previous work.
                        </p>
                    </div>
                    <Link
                        href="/admin/portfolio/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Item</span>
                    </Link>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch portfolio items.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {allItems.length > 0 ? (
                        allItems.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 hover:border-[#b7b4ff] transition-colors flex flex-col"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-display text-lg font-bold text-[#171622]">
                                        {item.title}
                                    </h3>
                                    <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                            item.status === "published"
                                                ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                        }`}
                                    >
                                        {item.status}
                                    </span>
                                </div>
                                <p className="text-sm font-semibold text-[#4857f5] mb-3">
                                    {item.clientName || "Unknown Client"}
                                </p>
                                <p className="text-sm text-[#706e7a] line-clamp-2 mb-6 flex-1">
                                    {item.summary || "No summary provided."}
                                </p>
                                <div className="flex items-center justify-end mt-auto pt-4 border-t border-[#e8e2dc]">
                                    <Link
                                        href={`/admin/portfolio/${item.id}`}
                                        className="text-[#4857f5] hover:underline flex items-center gap-1 text-sm font-bold"
                                    >
                                        Edit <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full p-12 text-center border border-[#e8e2dc] rounded-[24px] bg-white">
                            <p className="text-[#706e7a] text-sm">
                                No portfolio items found. Create one to display your work.
                            </p>
                        </div>
                    )}
                </div>
            </SectionReveal>
        </div>
    );
}
