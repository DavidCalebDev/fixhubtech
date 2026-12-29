import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, invoices, projects } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { CreditCard, ExternalLink, Download } from "lucide-react";

export default async function ClientInvoicesPage() {
    const user = await currentUser();
    if (!user) return null;

    let userInvoices: any[] = [];
    let dbError = false;

    try {
        const dbUser = await db.select().from(users).where(eq(users.clerkId, user.id)).limit(1);
        if (dbUser.length > 0) {
            const clientProfile = await db
                .select()
                .from(clients)
                .where(eq(clients.userId, dbUser[0].id))
                .limit(1);
            if (clientProfile.length > 0) {
                userInvoices = await db
                    .select({
                        id: invoices.id,
                        invoiceNumber: invoices.invoiceNumber,
                        amount: invoices.amount,
                        currency: invoices.currency,
                        status: invoices.status,
                        dueDate: invoices.dueDate,
                        paymentLink: invoices.paymentLink,
                        projectName: projects.name,
                    })
                    .from(invoices)
                    .leftJoin(projects, eq(invoices.projectId, projects.id))
                    .where(eq(invoices.clientId, clientProfile[0].id))
                    .orderBy(desc(invoices.createdAt));
            }
        }
    } catch (error) {
        console.error("Client Invoices DB Error:", error);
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
                <div className="mb-8">
                    <div className="eyebrow mb-2">Billing</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#ffedbd] text-[#8c6400] flex items-center justify-center">
                            <CreditCard className="w-5 h-5" />
                        </span>
                        Invoices
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Manage your billing, view payment history, and settle outstanding balances.
                    </p>
                </div>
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
                                    Project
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
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {userInvoices.length > 0 ? (
                                userInvoices.map((inv) => (
                                    <tr key={inv.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {inv.invoiceNumber}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {inv.projectName || "General"}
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
                                            {inv.status.toLowerCase() !== "paid" && inv.paymentLink ? (
                                                <a
                                                    href={inv.paymentLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#4857f5] hover:bg-[#3b4ae8] text-white text-[12px] font-bold rounded-full transition-colors"
                                                >
                                                    Pay Now <ExternalLink className="w-3 h-3" />
                                                </a>
                                            ) : (
                                                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#fbf8f3] border border-[#e8e2dc] text-[#706e7a] text-[12px] font-semibold rounded-full">
                                                    Download <Download className="w-3 h-3" />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load invoices."
                                            : "You have no invoices at the moment."}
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
