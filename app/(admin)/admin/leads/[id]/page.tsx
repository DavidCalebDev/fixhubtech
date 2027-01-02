import { requireAdmin } from "@/lib/require-admin";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    ArrowLeft,
    Building2,
    Mail,
    Phone,
    Globe,
    Calendar,
    Briefcase,
    Target,
} from "lucide-react";
import { updateLeadStatus, convertLeadToClient } from "../actions";

export default async function LeadDetailsPage({ params }: { params: { id: string } }) {
    const leadRecords = await db.select().from(leads).where(eq(leads.id, params.id));
    const lead = leadRecords[0];

    if (!lead) {
        notFound();
    }

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8">
                    <Link
                        href="/admin/leads"
                        className="inline-flex items-center text-[13px] font-semibold text-[#706e7a] hover:text-[#4857f5] transition-colors mb-4 gap-1.5"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Leads
                    </Link>
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                        <div>
                            <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-1">
                                {lead.name}
                            </h1>
                            <p className="text-[#706e7a] text-lg">
                                {lead.company || "Individual Prospect"}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <form
                                action={async (formData: FormData) => {
                                    "use server";
                                    await requireAdmin();
                                    const status = formData.get("status") as string;
                                    if (status) {
                                        await updateLeadStatus(lead.id, status);
                                    }
                                }}
                                className="flex items-center gap-2.5"
                            >
                                <select
                                    name="status"
                                    defaultValue={lead.status}
                                    className="input-premium !py-2 !w-auto"
                                >
                                    <option value="new">New</option>
                                    <option value="contacted">Contacted</option>
                                    <option value="qualified">Qualified</option>
                                    <option value="lost">Lost</option>
                                    <option value="converted">Converted to Client</option>
                                </select>
                                <button
                                    type="submit"
                                    className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none"
                                >
                                    Update Status
                                </button>
                            </form>
                            {lead.status !== "converted" && (
                                <form
                                    action={async () => {
                                        "use server";
                                        await requireAdmin();
                                        await convertLeadToClient(lead.id);
                                    }}
                                >
                                    <button
                                        type="submit"
                                        className="px-5 py-2.5 bg-[#249a77] hover:bg-[#1d8062] text-white font-bold rounded-full text-sm transition-colors flex items-center gap-2"
                                    >
                                        <Briefcase className="w-4 h-4" />
                                        Convert to Client
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <SectionReveal delay={0.1}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 sm:p-8">
                            <h2 className="font-display text-lg font-bold tracking-tight text-[#171622] mb-6 flex items-center gap-2">
                                <Target className="w-5 h-5 text-[#4857f5]" />
                                Project Request Details
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Service Needed
                                    </p>
                                    <p className="text-[15px] text-[#171622] font-semibold">
                                        {lead.serviceNeeded || "Not specified"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Budget Range
                                    </p>
                                    <p className="text-[15px] text-[#171622] font-semibold">
                                        {lead.budgetRange || "Not specified"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Timeline
                                    </p>
                                    <p className="text-[15px] text-[#171622] font-semibold">
                                        {lead.timeline || "Not specified"}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Current Website
                                    </p>
                                    {lead.currentWebsite ? (
                                        <a
                                            href={lead.currentWebsite}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-[15px] text-[#4857f5] hover:underline font-semibold break-all"
                                        >
                                            {lead.currentWebsite}
                                        </a>
                                    ) : (
                                        <p className="text-[15px] text-[#171622] font-semibold">None</p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-2">
                                    Project Summary / Message
                                </p>
                                <div className="p-4 rounded-xl bg-[#fbf8f3] border border-[#e8e2dc]">
                                    <p className="text-[14px] text-[#171622] leading-relaxed whitespace-pre-wrap">
                                        {lead.projectSummary || "No additional details provided."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>
                </div>

                <div className="space-y-6">
                    <SectionReveal delay={0.15}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] p-6">
                            <h3 className="font-display text-sm font-bold tracking-tight text-[#171622] mb-4 border-b border-[#e8e2dc] pb-3">
                                Contact Information
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Mail className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                    <div>
                                        <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                            Email
                                        </p>
                                        <a
                                            href={`mailto:${lead.email}`}
                                            className="text-[14px] font-semibold text-[#171622] hover:text-[#4857f5] transition-colors"
                                        >
                                            {lead.email}
                                        </a>
                                    </div>
                                </div>
                                {lead.phone && (
                                    <div className="flex items-start gap-3">
                                        <Phone className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                        <div>
                                            <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                                Phone
                                            </p>
                                            <a
                                                href={`tel:${lead.phone}`}
                                                className="text-[14px] font-semibold text-[#171622] hover:text-[#4857f5] transition-colors"
                                            >
                                                {lead.phone}
                                            </a>
                                        </div>
                                    </div>
                                )}
                                {lead.company && (
                                    <div className="flex items-start gap-3">
                                        <Building2 className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                        <div>
                                            <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                                Company
                                            </p>
                                            <p className="text-[14px] font-semibold text-[#171622]">
                                                {lead.company}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {lead.industry && (
                                    <div className="flex items-start gap-3">
                                        <Briefcase className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                        <div>
                                            <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                                Industry
                                            </p>
                                            <p className="text-[14px] font-semibold text-[#171622]">
                                                {lead.industry}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.2}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] p-6">
                            <h3 className="font-display text-sm font-bold tracking-tight text-[#171622] mb-4 border-b border-[#e8e2dc] pb-3">
                                Metadata
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <Calendar className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                    <div>
                                        <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                            Received On
                                        </p>
                                        <p className="text-[14px] font-semibold text-[#171622]">
                                            {new Date(lead.createdAt).toLocaleString("en-US", {
                                                dateStyle: "long",
                                                timeStyle: "short",
                                            })}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Globe className="w-4 h-4 text-[#4857f5] mt-0.5" />
                                    <div>
                                        <p className="text-[11px] text-[#706e7a] uppercase tracking-wider font-bold">
                                            Source
                                        </p>
                                        <p className="text-[14px] font-semibold text-[#171622] capitalize">
                                            {lead.source}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </div>
    );
}
