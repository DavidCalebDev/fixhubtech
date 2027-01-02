import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { db } from "@/db";
import { contentSections } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import { updateContentSection } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default async function EditContentPage({ params }: { params: { id: string } }) {
    const sectionId = params.id;

    let sectionData: any = null;
    try {
        const [result] = await db
            .select()
            .from(contentSections)
            .where(eq(contentSections.id, sectionId));

        sectionData = result;
    } catch (error) {
        console.error("Failed to fetch content section:", error);
    }

    if (!sectionData) {
        notFound();
    }

    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await updateContentSection(sectionId, formData);
        if (result.success) {
            redirect("/admin/content");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/content"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622]">
                            Edit Content: {sectionData.sectionKey}
                        </h1>
                        <p className="text-[#4857f5] text-xs font-bold uppercase tracking-wider mt-1">
                            Page: {sectionData.page}
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="title" className="text-[13px] font-bold text-[#171622]">
                                Heading / Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                defaultValue={sectionData.title || ""}
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="subtitle" className="text-[13px] font-bold text-[#171622]">
                                Subtitle
                            </label>
                            <input
                                type="text"
                                id="subtitle"
                                name="subtitle"
                                defaultValue={sectionData.subtitle || ""}
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="body" className="text-[13px] font-bold text-[#171622]">
                                Main Body Text
                            </label>
                            <textarea
                                id="body"
                                name="body"
                                rows={6}
                                defaultValue={sectionData.body || ""}
                                className="input-premium resize-y"
                            ></textarea>
                            <p className="text-xs text-[#706e7a] mt-1">
                                Accepts basic text. Formatting depends on where it is displayed on the site.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                            <div className="space-y-1.5">
                                <label htmlFor="ctaText" className="text-[13px] font-bold text-[#171622]">
                                    Button Text
                                </label>
                                <input
                                    type="text"
                                    id="ctaText"
                                    name="ctaText"
                                    defaultValue={sectionData.ctaText || ""}
                                    placeholder="e.g. Learn More"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="ctaLink" className="text-[13px] font-bold text-[#171622]">
                                    Button Link
                                </label>
                                <input
                                    type="text"
                                    id="ctaLink"
                                    name="ctaLink"
                                    defaultValue={sectionData.ctaLink || ""}
                                    placeholder="e.g. /contact"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-4 border-t border-[#e8e2dc]">
                            <input
                                type="checkbox"
                                id="isActive"
                                name="isActive"
                                defaultChecked={sectionData.isActive}
                                className="w-4 h-4 rounded border-[#e5e1eb] text-[#4857f5] focus:ring-[#4857f5]"
                            />
                            <label htmlFor="isActive" className="text-sm font-semibold text-[#171622]">
                                Make this section live on the website
                            </label>
                        </div>

                        <div className="pt-4 flex justify-end gap-3">
                            <Link
                                href="/admin/content"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save Content</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
