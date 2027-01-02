import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createPortfolioItem } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Image as ImageIcon, ArrowLeft, CheckCircle2 } from "lucide-react";
import { ImageUpload } from "@/components/admin/image-upload";

export default function NewPortfolioPage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createPortfolioItem(formData);
        if (result.success) {
            redirect("/admin/portfolio");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/portfolio"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <ImageIcon className="w-6 h-6 text-[#4857f5]" />
                            Add Portfolio Item
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Create a new case study to showcase your work.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="title" className="text-[13px] font-bold text-[#171622]">
                                    Project Title *
                                </label>
                                <input
                                    type="text"
                                    id="title"
                                    name="title"
                                    required
                                    placeholder="e.g. Acme Website Redesign"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="clientName" className="text-[13px] font-bold text-[#171622]">
                                    Client Name
                                </label>
                                <input
                                    type="text"
                                    id="clientName"
                                    name="clientName"
                                    placeholder="e.g. Acme Corp"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="slug" className="text-[13px] font-bold text-[#171622]">
                                URL Slug
                            </label>
                            <input
                                type="text"
                                id="slug"
                                name="slug"
                                placeholder="Leave blank to auto-generate"
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="summary" className="text-[13px] font-bold text-[#171622]">
                                Summary
                            </label>
                            <textarea
                                id="summary"
                                name="summary"
                                rows={4}
                                placeholder="A brief summary of the project..."
                                className="input-premium resize-y"
                            ></textarea>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[13px] font-bold text-[#171622]">
                                Project Image
                            </label>
                            <ImageUpload />
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/portfolio"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save Item</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
