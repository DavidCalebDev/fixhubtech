import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createLead } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Target, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function NewLeadPage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createLead(formData);
        if (result.success) {
            redirect("/admin/leads");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/leads"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <Target className="w-6 h-6 text-[#4857f5]" />
                            Add New Lead
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Manually enter a new prospective client into the system.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="name" className="text-[13px] font-bold text-[#171622]">
                                    Full Name *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    placeholder="John Doe"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="email" className="text-[13px] font-bold text-[#171622]">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    placeholder="john@example.com"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="company" className="text-[13px] font-bold text-[#171622]">
                                    Company Name
                                </label>
                                <input
                                    type="text"
                                    id="company"
                                    name="company"
                                    placeholder="Acme Corp"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="serviceNeeded" className="text-[13px] font-bold text-[#171622]">
                                    Service Needed
                                </label>
                                <input
                                    type="text"
                                    id="serviceNeeded"
                                    name="serviceNeeded"
                                    placeholder="Web Development"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="source" className="text-[13px] font-bold text-[#171622]">
                                Lead Source
                            </label>
                            <select id="source" name="source" className="input-premium">
                                <option value="manual">Manual Entry</option>
                                <option value="referral">Referral</option>
                                <option value="website">Website Form</option>
                                <option value="linkedin">LinkedIn</option>
                            </select>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/leads"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Save Lead</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
