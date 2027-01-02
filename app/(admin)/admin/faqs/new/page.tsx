import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createFaq } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { HelpCircle, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function NewFaqPage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createFaq(formData);
        if (result.success) {
            redirect("/admin/faqs");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/faqs"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <HelpCircle className="w-6 h-6 text-[#4857f5]" />
                            Add FAQ
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Add a new frequently asked question.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="question" className="text-[13px] font-bold text-[#171622]">
                                Question *
                            </label>
                            <input
                                type="text"
                                id="question"
                                name="question"
                                required
                                placeholder="e.g. How long does a project take?"
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="category" className="text-[13px] font-bold text-[#171622]">
                                Category
                            </label>
                            <input
                                type="text"
                                id="category"
                                name="category"
                                placeholder="e.g. General, Pricing, Process"
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="answer" className="text-[13px] font-bold text-[#171622]">
                                Answer *
                            </label>
                            <textarea
                                id="answer"
                                name="answer"
                                required
                                rows={4}
                                placeholder="The detailed answer to the question..."
                                className="input-premium resize-y"
                            ></textarea>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/faqs"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save FAQ</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
