import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createTestimonial } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { MessageSquareQuote, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function NewTestimonialPage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createTestimonial(formData);
        if (result.success) {
            redirect("/admin/testimonials");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/testimonials"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <MessageSquareQuote className="w-6 h-6 text-[#4857f5]" />
                            Add Testimonial
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Publish a new client review to your website.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="clientName" className="text-[13px] font-bold text-[#171622]">
                                    Client Name *
                                </label>
                                <input
                                    type="text"
                                    id="clientName"
                                    name="clientName"
                                    required
                                    placeholder="e.g. Jane Doe"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="clientCompany" className="text-[13px] font-bold text-[#171622]">
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    id="clientCompany"
                                    name="clientCompany"
                                    placeholder="e.g. Acme Corp"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="rating" className="text-[13px] font-bold text-[#171622]">
                                Rating (1-5) *
                            </label>
                            <input
                                type="number"
                                id="rating"
                                name="rating"
                                min="1"
                                max="5"
                                defaultValue="5"
                                required
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="content" className="text-[13px] font-bold text-[#171622]">
                                Review Content *
                            </label>
                            <textarea
                                id="content"
                                name="content"
                                required
                                rows={4}
                                placeholder="What did the client say?"
                                className="input-premium resize-y"
                            ></textarea>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/testimonials"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save Testimonial</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
