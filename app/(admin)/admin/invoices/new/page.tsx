import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { db } from "@/db";
import { clients, projects } from "@/db/schema";
import { redirect } from "next/navigation";
import { createInvoice } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default async function NewInvoicePage() {
    let allClients: any[] = [];
    let allProjects: any[] = [];

    try {
        allClients = await db
            .select({
                id: clients.id,
                companyName: clients.companyName,
            })
            .from(clients);

        allProjects = await db
            .select({
                id: projects.id,
                name: projects.name,
                clientId: projects.clientId,
            })
            .from(projects);
    } catch (error) {
        console.error("Failed to fetch dependencies for new invoice:", error);
    }

    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createInvoice(formData);
        if (result.success) {
            redirect("/admin/invoices");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/invoices"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622]">
                            Create New Invoice
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Generate a draft invoice for a project.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="invoiceNumber" className="text-[13px] font-bold text-[#171622]">
                                    Invoice Number
                                </label>
                                <input
                                    type="text"
                                    id="invoiceNumber"
                                    name="invoiceNumber"
                                    required
                                    defaultValue={`INV-${Math.floor(1000 + Math.random() * 9000)}`}
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="amount" className="text-[13px] font-bold text-[#171622]">
                                    Amount (USD)
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    id="amount"
                                    name="amount"
                                    required
                                    placeholder="0.00"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="clientId" className="text-[13px] font-bold text-[#171622]">
                                    Select Client
                                </label>
                                <select id="clientId" name="clientId" required defaultValue="" className="input-premium">
                                    <option value="" disabled>
                                        Select a client...
                                    </option>
                                    {allClients.map((client) => (
                                        <option key={client.id} value={client.id}>
                                            {client.companyName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="projectId" className="text-[13px] font-bold text-[#171622]">
                                    Select Project
                                </label>
                                <select id="projectId" name="projectId" required defaultValue="" className="input-premium">
                                    <option value="" disabled>
                                        Select a project...
                                    </option>
                                    {allProjects.map((project) => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="dueDate" className="text-[13px] font-bold text-[#171622]">
                                Due Date
                            </label>
                            <input
                                type="date"
                                id="dueDate"
                                name="dueDate"
                                required
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="notes" className="text-[13px] font-bold text-[#171622]">
                                Notes / Description
                            </label>
                            <textarea
                                id="notes"
                                name="notes"
                                rows={3}
                                placeholder="Details about this invoice..."
                                className="input-premium resize-y"
                            ></textarea>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/invoices"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Create Invoice</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
