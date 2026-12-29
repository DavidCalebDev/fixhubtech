import Link from "next/link";
import { db } from "@/db";
import { faqs } from "@/db/schema";
import { asc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { HelpCircle, Plus } from "lucide-react";

export default async function FaqsPage() {
    let allFaqs: any[] = [];
    let dbError = false;

    try {
        allFaqs = await db.select().from(faqs).orderBy(asc(faqs.sortOrder));
    } catch (error) {
        console.error("Admin FAQs DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CMS</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#eeebff] text-[#4857f5] flex items-center justify-center">
                                <HelpCircle className="w-5 h-5" />
                            </span>
                            FAQs
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage Frequently Asked Questions.
                        </p>
                    </div>
                    <Link
                        href="/admin/faqs/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add FAQ</span>
                    </Link>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch FAQs.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="divide-y divide-[#e8e2dc]">
                        {allFaqs.length > 0 ? (
                            allFaqs.map((faq) => (
                                <div
                                    key={faq.id}
                                    className="p-5 hover:bg-[#fbf8f3] transition-colors flex items-start justify-between gap-4"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2.5 mb-1.5 flex-wrap">
                                            <h3 className="font-display text-sm font-bold text-[#171622]">
                                                {faq.question}
                                            </h3>
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                    faq.isActive
                                                        ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                        : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                                }`}
                                            >
                                                {faq.isActive ? "Active" : "Hidden"}
                                            </span>
                                        </div>
                                        <p className="text-sm text-[#706e7a] line-clamp-2">
                                            {faq.answer}
                                        </p>
                                    </div>
                                    {faq.category && (
                                        <span className="badge text-[11px]">{faq.category}</span>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-[#706e7a] text-sm">
                                    No FAQs found. Create one to answer common queries.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
