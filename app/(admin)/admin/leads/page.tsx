import Link from "next/link";
import { db } from "@/db";
import { leads } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Target, ArrowRight, Search, Plus } from "lucide-react";

export default async function LeadsPage() {
    let allLeads: any[] = [];
    let dbError = false;

    try {
        allLeads = await db.select().from(leads).orderBy(desc(leads.createdAt));
    } catch (error) {
        console.error("Admin Leads DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        switch (status.toLowerCase()) {
            case "new":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "contacted":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "qualified":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "lost":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            case "converted":
                return "text-[#51349f] bg-[#f0edff] border-[#d6d4fa]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">Sales Pipeline</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center">
                                <Target className="w-5 h-5" />
                            </span>
                            Lead Pipeline
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage incoming inquiries and convert prospects to clients.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#706e7a]" />
                            <input
                                type="text"
                                placeholder="Search leads..."
                                className="pl-9 pr-4 py-2 bg-white border border-[#e5e1eb] rounded-full text-sm focus:outline-none focus:border-[#4857f5] text-[#171622] w-full md:w-64"
                            />
                        </div>
                        <Link
                            href="/admin/leads/new"
                            className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add Lead</span>
                        </Link>
                    </div>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch leads.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Prospect
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Service Needed
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Budget
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {allLeads.length > 0 ? (
                                allLeads.map((lead) => (
                                    <tr key={lead.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-[#eeebff] border border-[#d6d4fa] flex items-center justify-center text-xs font-bold text-[#4857f5]">
                                                    {String(lead.name)
                                                        .split(" ")
                                                        .map((n: string) => n[0])
                                                        .join("")}
                                                </div>
                                                <div>
                                                    <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                        {lead.name}
                                                    </p>
                                                    <p className="text-[12px] text-[#706e7a]">
                                                        {lead.company || lead.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {lead.serviceNeeded || "General"}
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {lead.budgetRange || "N/A"}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    lead.status
                                                )}`}
                                            >
                                                {lead.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {new Date(lead.createdAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                href={`/admin/leads/${lead.id}`}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#eeebff] text-[#706e7a] hover:text-[#4857f5] transition-colors"
                                            >
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load leads."
                                            : "No leads found. When prospects fill out the quote form, they will appear here."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </SectionReveal>
        </div>
    );
}
