import { requireAdmin } from "@/lib/require-admin";
import Link from "next/link";
import { db } from "@/db";
import { clients } from "@/db/schema";
import { redirect } from "next/navigation";
import { createProject } from "../actions";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default async function NewProjectPage() {
    let allClients: any[] = [];

    try {
        allClients = await db
            .select({
                id: clients.id,
                companyName: clients.companyName,
                contactName: clients.contactName,
            })
            .from(clients);
    } catch (error) {
        console.error("Failed to fetch clients for new project:", error);
    }

    async function handleSubmit(formData: FormData) {
        "use server";
        await requireAdmin();
        const result = await createProject(formData);
        if (result.success) {
            redirect("/admin/projects");
        }
    }

    return (
        <div className="pb-10 max-w-3xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center gap-4">
                    <Link
                        href="/admin/projects"
                        className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622]">
                            Create New Project
                        </h1>
                        <p className="text-[#706e7a] text-sm">
                            Setup a new deliverable and assign it to a client.
                        </p>
                    </div>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white p-6 sm:p-8 border border-[#e8e2dc] rounded-[26px]">
                    <form action={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="text-[13px] font-bold text-[#171622]">
                                Project Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                placeholder="e.g. Website Redesign"
                                className="input-premium"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label htmlFor="clientId" className="text-[13px] font-bold text-[#171622]">
                                Assign Client
                            </label>
                            <select id="clientId" name="clientId" required defaultValue="" className="input-premium">
                                <option value="" disabled>
                                    Select a client...
                                </option>
                                {allClients.map((client) => (
                                    <option key={client.id} value={client.id}>
                                        {client.companyName} ({client.contactName})
                                    </option>
                                ))}
                            </select>
                            {allClients.length === 0 && (
                                <p className="text-xs text-[#8c6400] mt-1">
                                    No clients found. You need to create a client first.
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label htmlFor="serviceType" className="text-[13px] font-bold text-[#171622]">
                                    Service Type
                                </label>
                                <input
                                    type="text"
                                    id="serviceType"
                                    name="serviceType"
                                    placeholder="e.g. Web Development"
                                    className="input-premium"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label htmlFor="dueDate" className="text-[13px] font-bold text-[#171622]">
                                    Target Due Date
                                </label>
                                <input
                                    type="date"
                                    id="dueDate"
                                    name="dueDate"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        <div className="pt-4 border-t border-[#e8e2dc] flex justify-end gap-3">
                            <Link
                                href="/admin/projects"
                                className="px-5 py-2.5 text-sm font-semibold text-[#706e7a] hover:text-[#171622] transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
                            >
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Create Project</span>
                            </button>
                        </div>
                    </form>
                </div>
            </SectionReveal>
        </div>
    );
}
