import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Users, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function NewClientPage() {
    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createClient(formData);
        if (result.success) {
            redirect("/admin/clients");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/clients"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                            <Users className="w-6 h-6 text-[#4857f5]" />
                            Add New Client
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Manually enter a new client to start creating projects for them.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="companyName" className="text-[13px] font-bold text-[#171622]">
                                    Company Name *
                                </label>
                                <input
                                    type="text"
                                    id="companyName"
                                    name="companyName"
                                    required
                                    placeholder="Acme Corp"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="contactName" className="text-[13px] font-bold text-[#171622]">
                                    Primary Contact Person *
                                </label>
                                <input
                                    type="text"
                                    id="contactName"
                                    name="contactName"
                                    required
                                    placeholder="Jane Doe"
                                    className="input-premium"
                                />
                            </div>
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
                                placeholder="jane@example.com"
                                className="input-premium"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="phone" className="text-[13px] font-bold text-[#171622]">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="+234 900 000 0000"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="country" className="text-[13px] font-bold text-[#171622]">
                                    Country / Region
                                </label>
                                <input
                                    type="text"
                                    id="country"
                                    name="country"
                                    placeholder="Nigeria"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/clients"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Add Client</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
