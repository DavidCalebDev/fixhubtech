import Link from "next/link";
import { db } from "@/db";
import { invoices, projects, clients } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, BadgeDollarSign, Calendar, FolderKanban, FileText } from "lucide-react";

export default async function InvoiceDetailsPage({ params }: { params: { id: string } }) {
    const invoiceId = params.id;

    let invoiceDetails: any = null;
    try {
        const [result] = await db
            .select({
                id: invoices.id,
                invoiceNumber: invoices.invoiceNumber,
                amount: invoices.amount,
                currency: invoices.currency,
                status: invoices.status,
                dueDate: invoices.dueDate,
                createdAt: invoices.createdAt,
                notes: invoices.notes,
                paymentLink: invoices.paymentLink,
                projectName: projects.name,
                clientName: clients.companyName,
                clientEmail: clients.email,
            })
            .from(invoices)
            .leftJoin(projects, eq(invoices.projectId, projects.id))
            .leftJoin(clients, eq(invoices.clientId, clients.id))
            .where(eq(invoices.id, invoiceId));

        invoiceDetails = result;
    } catch (error) {
        console.error("Failed to fetch invoice details:", error);
    }

    if (!invoiceDetails) {
        notFound();
    }

    const getStatusTheme = (status: string) => {
        switch (status?.toLowerCase()) {
            case "draft":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "sent":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "paid":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "overdue":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10 max-w-4xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/invoices"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622]">
                                Invoice {invoiceDetails.invoiceNumber}
                            </h1>
                            <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                    invoiceDetails.status
                                )}`}
                            >
                                {invoiceDetails.status}
                            </span>
                        </div>
                        <p className="text-[#706e7a] text-sm flex items-center gap-2">
                            <FileText className="w-4 h-4 text-[#4857f5]" />
                            Created on {new Date(invoiceDetails.createdAt).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <SectionReveal delay={0.1}>
                    <div className="bg-white p-6 border border-[#e8e2dc] rounded-[24px] h-full flex flex-col justify-center">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 rounded-[16px] bg-[#d9f3e8] text-[#175e48] flex items-center justify-center">
                                <BadgeDollarSign className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#706e7a] uppercase tracking-wider mb-0.5">
                                    Total Amount
                                </p>
                                <p className="text-3xl font-display font-bold text-[#171622]">
                                    {new Intl.NumberFormat("en-US", {
                                        style: "currency",
                                        currency: invoiceDetails.currency,
                                    }).format(invoiceDetails.amount)}
                                </p>
                            </div>
                        </div>
                        {invoiceDetails.paymentLink && (
                            <div className="mt-4 pt-4 border-t border-[#e8e2dc]">
                                <p className="text-xs font-bold text-[#706e7a] mb-1">Payment Link</p>
                                <a
                                    href={invoiceDetails.paymentLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-[#4857f5] hover:underline break-all font-medium"
                                >
                                    {invoiceDetails.paymentLink}
                                </a>
                            </div>
                        )}
                    </div>
                </SectionReveal>

                <SectionReveal delay={0.15}>
                    <div className="bg-white p-6 border border-[#e8e2dc] rounded-[24px] h-full space-y-4 flex flex-col justify-center">
                        <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-[#4857f5]" />
                            <div>
                                <p className="text-xs font-bold text-[#706e7a] uppercase tracking-wider mb-0.5">
                                    Due Date
                                </p>
                                <p className="text-sm font-semibold text-[#171622]">
                                    {new Date(invoiceDetails.dueDate).toLocaleDateString("en-US", {
                                        month: "long",
                                        day: "numeric",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 pt-3 border-t border-[#e8e2dc]">
                            <FolderKanban className="w-5 h-5 text-[#4857f5]" />
                            <div>
                                <p className="text-xs font-bold text-[#706e7a] uppercase tracking-wider mb-0.5">
                                    Associated Project
                                </p>
                                <p className="text-sm font-semibold text-[#171622]">
                                    {invoiceDetails.projectName || "None"}
                                </p>
                            </div>
                        </div>
                    </div>
                </SectionReveal>
            </div>

            <SectionReveal delay={0.2}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                        <h2 className="font-display text-sm font-bold text-[#171622]">
                            Client Details
                        </h2>
                    </div>
                    <div className="p-6 flex flex-col md:flex-row gap-8">
                        <div>
                            <p className="text-xs font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                Company / Name
                            </p>
                            <p className="text-sm font-semibold text-[#171622]">
                                {invoiceDetails.clientName}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                Email
                            </p>
                            <p className="text-sm font-semibold text-[#171622]">
                                {invoiceDetails.clientEmail}
                            </p>
                        </div>
                    </div>
                </div>
            </SectionReveal>

            {invoiceDetails.notes && (
                <SectionReveal delay={0.25}>
                    <div className="mt-6 bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                        <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                            <h2 className="font-display text-sm font-bold text-[#171622]">Notes</h2>
                        </div>
                        <div className="p-6">
                            <p className="text-sm text-[#171622] whitespace-pre-wrap leading-relaxed">
                                {invoiceDetails.notes}
                            </p>
                        </div>
                    </div>
                </SectionReveal>
            )}
        </div>
    );
}
