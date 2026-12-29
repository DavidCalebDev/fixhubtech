import Link from "next/link";
import { db } from "@/db";
import { projects, clients, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    ArrowLeft,
    FolderKanban,
    Calendar,
    BadgeDollarSign,
    UserCircle2,
    Activity,
} from "lucide-react";

export default async function ProjectDetailsPage({ params }: { params: { id: string } }) {
    const projectId = params.id;

    let projectDetails: any = null;
    try {
        const [result] = await db
            .select({
                id: projects.id,
                name: projects.name,
                status: projects.status,
                serviceType: projects.serviceType,
                scopeSummary: projects.scopeSummary,
                paymentStatus: projects.paymentStatus,
                dueDate: projects.dueDate,
                createdAt: projects.createdAt,
                clientName: clients.companyName,
                clientContact: clients.contactName,
                clientEmail: clients.email,
                assigneeFirstName: users.firstName,
                assigneeLastName: users.lastName,
            })
            .from(projects)
            .leftJoin(clients, eq(projects.clientId, clients.id))
            .leftJoin(users, eq(projects.assignedTo, users.id))
            .where(eq(projects.id, projectId));

        projectDetails = result;
    } catch (error) {
        console.error("Failed to fetch project details:", error);
    }

    if (!projectDetails) {
        notFound();
    }

    const getStatusTheme = (status: string) => {
        switch (status?.toLowerCase()) {
            case "onboarding":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "in progress":
            case "in_progress":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "review":
            case "client_review":
                return "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]";
            case "completed":
            case "complete":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "on hold":
            case "on_hold":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/admin/projects"
                            className="p-2.5 bg-white border border-[#e8e2dc] rounded-full hover:border-[#4857f5] transition-colors text-[#706e7a] hover:text-[#171622]"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="font-display text-2xl font-bold tracking-tight text-[#171622]">
                                    {projectDetails.name}
                                </h1>
                                <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                        projectDetails.status
                                    )}`}
                                >
                                    {projectDetails.status?.replace(/_/g, " ")}
                                </span>
                            </div>
                            <p className="text-[#706e7a] text-sm flex items-center gap-2">
                                <FolderKanban className="w-4 h-4 text-[#4857f5]" />
                                Project Reference: {projectDetails.id.split("-")[0]}
                            </p>
                        </div>
                    </div>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <SectionReveal delay={0.1}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                            <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <h2 className="font-display text-sm font-bold text-[#171622] flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-[#4857f5]" />
                                    Project Overview
                                </h2>
                            </div>
                            <div className="p-6">
                                <h3 className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-2">
                                    Scope Summary
                                </h3>
                                <p className="text-sm text-[#171622] whitespace-pre-wrap leading-relaxed">
                                    {projectDetails.scopeSummary || "No scope summary provided yet."}
                                </p>
                            </div>
                        </div>
                    </SectionReveal>
                </div>

                <div className="space-y-6">
                    <SectionReveal delay={0.15}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                            <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <h2 className="font-display text-sm font-bold text-[#171622] flex items-center gap-2">
                                    <UserCircle2 className="w-4 h-4 text-[#4857f5]" />
                                    Client Details
                                </h2>
                            </div>
                            <div className="p-5 space-y-4">
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Company
                                    </p>
                                    <p className="text-sm font-semibold text-[#171622]">
                                        {projectDetails.clientName}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Contact Person
                                    </p>
                                    <p className="text-sm text-[#171622]">
                                        {projectDetails.clientContact}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Email
                                    </p>
                                    <p className="text-sm text-[#171622]">
                                        {projectDetails.clientEmail}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.2}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                            <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <h2 className="font-display text-sm font-bold text-[#171622] flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-[#4857f5]" />
                                    Key Dates
                                </h2>
                            </div>
                            <div className="p-5 space-y-4">
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Created At
                                    </p>
                                    <p className="text-sm text-[#171622]">
                                        {new Date(projectDetails.createdAt).toLocaleDateString("en-US", {
                                            month: "long",
                                            day: "numeric",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Target Due Date
                                    </p>
                                    <p className="text-sm font-bold text-[#4857f5]">
                                        {projectDetails.dueDate
                                            ? new Date(projectDetails.dueDate).toLocaleDateString("en-US", {
                                                  month: "long",
                                                  day: "numeric",
                                                  year: "numeric",
                                              })
                                            : "TBD"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.25}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                            <div className="p-5 border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <h2 className="font-display text-sm font-bold text-[#171622] flex items-center gap-2">
                                    <BadgeDollarSign className="w-4 h-4 text-[#4857f5]" />
                                    Financials
                                </h2>
                            </div>
                            <div className="p-5">
                                <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                    Payment Status
                                </p>
                                <span
                                    className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border inline-block ${
                                        projectDetails.paymentStatus === "paid"
                                            ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                            : projectDetails.paymentStatus === "pending"
                                            ? "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]"
                                            : "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]"
                                    }`}
                                >
                                    {projectDetails.paymentStatus}
                                </span>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </div>
    );
}
