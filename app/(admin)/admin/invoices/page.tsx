import Link from "next/link";
import { db } from "@/db";
import { invoices, projects, clients } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { BadgeDollarSign, ArrowRight, Search, Plus } from "lucide-react";

export default async function InvoicesPage() {
    let allInvoices: any[] = [];
    let dbError = false;

    try {
        allInvoices = await db
            .select({
                id: invoices.id,
                invoiceNumber: invoices.invoiceNumber,
                amount: invoices.amount,
                currency: invoices.currency,
                status: invoices.status,
                dueDate: invoices.dueDate,
                projectName: projects.name,
                clientName: clients.companyName,
            })
            .from(invoices)
            .leftJoin(projects, eq(invoices.projectId, projects.id))
            .leftJoin(clients, eq(invoices.clientId, clients.id))
            .orderBy(desc(invoices.createdAt));
    } catch (error) {
        console.error("Admin Invoices DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        switch (status.toLowerCase()) {
            case "draft":
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
            case "sent":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "paid":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "overdue":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            case "cancelled":
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">Finance</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9f3e8] text-[#175e48] flex items-center justify-center">
                                <BadgeDollarSign className="w-5 h-5" />
                            </span>
                            Invoices &amp; Billing
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage payments, billing, and financial health.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#706e7a]" />
                            <input
                                type="text"
                                placeholder="Search invoices..."
                                className="pl-9 pr-4 py-2 bg-white border border-[#e5e1eb] rounded-full text-sm focus:outline-none focus:border-[#4857f5] text-[#171622] w-full md:w-64"
                            />
                        </div>
                        <Link
                            href="/admin/invoices/new"
                            className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Create Invoice</span>
                        </Link>
                    </div>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch invoices.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Invoice
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Client
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Amount
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Due Date
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {allInvoices.length > 0 ? (
                                allInvoices.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {inv.invoiceNumber}
                                            </p>
                                            <p className="text-[12px] text-[#706e7a]">
                                                {inv.projectName || "General"}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {inv.clientName || "Unknown"}
                                        </td>
                                        <td className="px-6 py-4 text-[14px] font-bold text-[#171622]">
                                            {inv.currency}{" "}
                                            {Number(inv.amount).toLocaleString(undefined, {
                                                minimumFractionDigits: 2,
                                            })}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    inv.status
                                                )}`}
                                            >
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {new Date(inv.dueDate).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                href={`/admin/invoices/${inv.id}`}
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
                                            ? "Unable to load invoices."
                                            : "No invoices found. Generate an invoice to get paid."}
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
