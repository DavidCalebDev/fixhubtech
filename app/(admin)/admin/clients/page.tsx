import Link from "next/link";
import { db } from "@/db";
import { clients } from "@/db/schema";
import { desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { Users, ArrowRight, Search, Plus } from "lucide-react";

export default async function ClientsPage() {
    let allClients: any[] = [];
    let dbError = false;

    try {
        allClients = await db.select().from(clients).orderBy(desc(clients.createdAt));
    } catch (error) {
        console.error("Admin Clients DB Error:", error);
        dbError = true;
    }

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">CRM</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9e8ff] text-[#2855a8] flex items-center justify-center">
                                <Users className="w-5 h-5" />
                            </span>
                            Client Management
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage all onboarded clients and their primary contacts.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#706e7a]" />
                            <input
                                type="text"
                                placeholder="Search clients..."
                                className="pl-9 pr-4 py-2 bg-white border border-[#e5e1eb] rounded-full text-sm focus:outline-none focus:border-[#4857f5] text-[#171622] w-full md:w-64"
                            />
                        </div>
                        <Link
                            href="/admin/clients/new"
                            className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Add Client</span>
                        </Link>
                    </div>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch clients.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Company
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Contact Person
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Email
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {allClients.length > 0 ? (
                                allClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {client.companyName}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {client.contactName}
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#706e7a]">
                                            {client.email}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                    client.isActive
                                                        ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                        : "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]"
                                                }`}
                                            >
                                                {client.isActive ? "Active" : "Inactive"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#eeebff] text-[#706e7a] hover:text-[#4857f5] transition-colors">
                                                <ArrowRight className="w-4 h-4" />
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load clients."
                                            : "No clients found. Add a client to start creating projects."}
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
