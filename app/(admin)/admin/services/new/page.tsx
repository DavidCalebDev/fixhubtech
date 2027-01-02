import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createService } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { LayoutGrid, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function NewServicePage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createService(formData);
        if (result.success) {
            redirect("/admin/services");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/services"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <LayoutGrid className="w-6 h-6 text-[#4857f5]" />
                            Add New Service
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Create a new service offering for your website.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="title" className="text-[13px] font-bold text-[#171622]">
                                Service Title *
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                required
                                placeholder="e.g. Full-Stack Web Development"
                                className="input-premium"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                                <label htmlFor="startingPrice" className="text-[13px] font-bold text-[#171622]">
                                    Starting Price (USD)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    id="startingPrice"
                                    name="startingPrice"
                                    placeholder="e.g. 1000.00"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="shortDescription" className="text-[13px] font-bold text-[#171622]">
                                Short Description
                            </label>
                            <textarea
                                id="shortDescription"
                                name="shortDescription"
                                rows={3}
                                placeholder="A brief summary of what this service includes..."
                                className="input-premium resize-y"
                            ></textarea>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/services"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Create Service</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
