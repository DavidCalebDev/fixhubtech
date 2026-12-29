import Link from "next/link";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { MessageSquareQuote, Plus } from "lucide-react";

export default async function TestimonialsPage() {
    let allTestimonials: any[] = [];
    let dbError = false;

    try {
        allTestimonials = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    } catch (error) {
        console.error("Admin Testimonials DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CMS</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#ffe4ec] text-[#9f1d3a] flex items-center justify-center">
                                <MessageSquareQuote className="w-5 h-5" />
                            </span>
                            Testimonials
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage client reviews and testimonials displayed on your site.
                        </p>
                    </div>
                    <Link
                        href="/admin/testimonials/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Testimonial</span>
                    </Link>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch testimonials.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {allTestimonials.length > 0 ? (
                        allTestimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 hover:border-[#b7b4ff] transition-colors flex flex-col"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-display text-lg font-bold text-[#171622]">
                                            {testimonial.clientName}
                                        </h3>
                                        <p className="text-sm font-semibold text-[#4857f5]">
                                            {testimonial.clientCompany}
                                        </p>
                                    </div>
                                    <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                            testimonial.isActive
                                                ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                        }`}
                                    >
                                        {testimonial.isActive ? "Active" : "Hidden"}
                                    </span>
                                </div>
                                <p className="text-sm text-[#706e7a] italic mb-6 flex-1 leading-relaxed">
                                    &ldquo;{testimonial.content}&rdquo;
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#e8e2dc]">
                                    <span className="text-sm font-bold text-[#d49600] flex items-center">
                                        {"★".repeat(testimonial.rating)}
                                        {"☆".repeat(5 - testimonial.rating)}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full p-12 text-center border border-[#e8e2dc] rounded-[24px] bg-white">
                            <p className="text-[#706e7a] text-sm">
                                No testimonials found. Add a review to show social proof.
                            </p>
                        </div>
                    )}
                </div>
            </SectionReveal>
        </div>
    );
}
