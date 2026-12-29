import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { users, clients, projects, invoices, files, supportTickets } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { ArrowLeft, FolderKanban, CreditCard, FileText, LifeBuoy, Clock, Calendar } from "lucide-react";

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
    const user = await currentUser();
    if (!user) return null;

    let project: any = null;
    let projectInvoices: any[] = [];
    let projectFiles: any[] = [];
    let projectTickets: any[] = [];
    let dbError = false;

    try {
        const dbUser = await db.select().from(users).where(eq(users.clerkId, user.id)).limit(1);
        if (dbUser.length === 0) return notFound();

        const clientProfile = await db
            .select()
            .from(clients)
            .where(eq(clients.userId, dbUser[0].id))
            .limit(1);
        if (clientProfile.length === 0) return notFound();

        const projectResult = await db
            .select()
            .from(projects)
            .where(and(eq(projects.id, params.id), eq(projects.clientId, clientProfile[0].id)))
            .limit(1);

        if (projectResult.length === 0) return notFound();
        project = projectResult[0];

        projectInvoices = await db
            .select()
            .from(invoices)
            .where(eq(invoices.projectId, params.id))
            .orderBy(desc(invoices.createdAt));

        projectFiles = await db
            .select()
            .from(files)
            .where(eq(files.projectId, params.id))
            .orderBy(desc(files.createdAt));

        projectTickets = await db
            .select()
            .from(supportTickets)
            .where(eq(supportTickets.projectId, params.id))
            .orderBy(desc(supportTickets.createdAt));
    } catch (error) {
        console.error("Project Detail DB Error:", error);
        dbError = true;
    }

    if (!project && !dbError) return notFound();

    const getStatusTheme = (status: string) => {
        switch (status?.toLowerCase()) {
            case "onboarding":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "in_progress":
            case "in progress":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "client_review":
            case "review":
                return "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]";
            case "complete":
            case "completed":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "on_hold":
            case "on hold":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    const getInvoiceStatusTheme = (status: string) => {
        switch (status?.toLowerCase()) {
            case "paid":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "sent":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "overdue":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10">
            <FadeIn>
                <Link
                    href="/dashboard/projects"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#706e7a] hover:text-[#4857f5] transition-colors mb-6"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Projects
                </Link>

                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not load all project data.
                    </div>
                )}

                {project && (
                    <>
                        <div className="mb-8">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                                <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] flex items-center gap-3">
                                    <span className="w-10 h-10 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center">
                                        <FolderKanban className="w-5 h-5" />
                                    </span>
                                    {project.name}
                                </h1>
                                <span
                                    className={`px-3 py-1.5 rounded-full text-xs uppercase font-bold tracking-wider border whitespace-nowrap ${getStatusTheme(
                                        project.status
                                    )}`}
                                >
                                    {project.status?.replace(/_/g, " ")}
                                </span>
                            </div>
                            {(project.scopeSummary || project.description) && (
                                <p className="text-[#706e7a] text-base max-w-3xl">
                                    {project.scopeSummary || project.description}
                                </p>
                            )}
                        </div>

                        <SectionReveal delay={0.1}>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                                <div className="bg-white rounded-[20px] p-4 border border-[#e8e2dc]">
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                        <Calendar className="w-3 h-3" /> Started
                                    </p>
                                    <p className="text-sm text-[#171622] font-bold">
                                        {new Date(project.createdAt).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                                {project.dueDate && (
                                    <div className="bg-white rounded-[20px] p-4 border border-[#e8e2dc]">
                                        <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                            <Clock className="w-3 h-3" /> Due
                                        </p>
                                        <p className="text-sm text-[#171622] font-bold">
                                            {new Date(project.dueDate).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                )}
                                <div className="bg-white rounded-[20px] p-4 border border-[#e8e2dc]">
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Service
                                    </p>
                                    <p className="text-sm text-[#171622] font-bold">
                                        {project.serviceType || "Custom"}
                                    </p>
                                </div>
                                <div className="bg-white rounded-[20px] p-4 border border-[#e8e2dc]">
                                    <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider mb-1">
                                        Files
                                    </p>
                                    <p className="text-sm text-[#171622] font-bold">
                                        {projectFiles.length} uploaded
                                    </p>
                                </div>
                            </div>
                        </SectionReveal>

                        {/* Invoices */}
                        <SectionReveal delay={0.15}>
                            <div className="mb-10">
                                <h2 className="font-display text-lg font-bold text-[#171622] mb-4 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-[#4857f5]" /> Invoices
                                </h2>
                                {projectInvoices.length > 0 ? (
                                    <div className="space-y-3">
                                        {projectInvoices.map((inv) => (
                                            <div
                                                key={inv.id}
                                                className="bg-white rounded-[20px] p-4 border border-[#e8e2dc] flex items-center justify-between"
                                            >
                                                <div>
                                                    <p className="text-sm text-[#171622] font-bold">
                                                        {inv.currency} {Number(inv.amount).toLocaleString()}
                                                    </p>
                                                    <p className="text-xs text-[#706e7a]">
                                                        Due {new Date(inv.dueDate).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getInvoiceStatusTheme(
                                                        inv.status
                                                    )}`}
                                                >
                                                    {inv.status}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-[#706e7a]">No invoices yet.</p>
                                )}
                            </div>
                        </SectionReveal>

                        {/* Files */}
                        <SectionReveal delay={0.2}>
                            <div className="mb-10">
                                <h2 className="font-display text-lg font-bold text-[#171622] mb-4 flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-[#4857f5]" /> Project Files
                                </h2>
                                {projectFiles.length > 0 ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {projectFiles.map((file) => (
                                            <a
                                                key={file.id}
                                                href={file.fileUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="bg-white rounded-[20px] p-4 border border-[#e8e2dc] hover:border-[#b7b4ff] transition-colors"
                                            >
                                                <p className="text-sm text-[#171622] font-bold truncate">
                                                    {file.fileName}
                                                </p>
                                                <p className="text-xs text-[#706e7a] mt-1">
                                                    {file.fileType} · {(file.fileSize / 1024).toFixed(0)} KB
                                                </p>
                                            </a>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-[#706e7a]">No files uploaded yet.</p>
                                )}
                            </div>
                        </SectionReveal>

                        {/* Support Tickets */}
                        <SectionReveal delay={0.25}>
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="font-display text-lg font-bold text-[#171622] flex items-center gap-2">
                                        <LifeBuoy className="w-5 h-5 text-[#4857f5]" /> Support Tickets
                                    </h2>
                                    <Link
                                        href="/dashboard/tickets/new"
                                        className="text-xs font-bold text-[#4857f5] hover:underline"
                                    >
                                        + New Ticket
                                    </Link>
                                </div>
                                {projectTickets.length > 0 ? (
                                    <div className="space-y-3">
                                        {projectTickets.map((ticket) => (
                                            <div
                                                key={ticket.id}
                                                className="bg-white rounded-[20px] p-4 border border-[#e8e2dc] flex items-center justify-between"
                                            >
                                                <div>
                                                    <p className="text-sm text-[#171622] font-bold">
                                                        {ticket.subject}
                                                    </p>
                                                    <p className="text-xs text-[#706e7a] mt-1">
                                                        {ticket.category} ·{" "}
                                                        {new Date(ticket.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <span
                                                    className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                        ticket.status === "resolved" ||
                                                        ticket.status === "closed"
                                                            ? "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]"
                                                            : "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]"
                                                    }`}
                                                >
                                                    {ticket.status?.replace(/_/g, " ")}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-[#706e7a]">
                                        No support tickets for this project.
                                    </p>
                                )}
                            </div>
                        </SectionReveal>
                    </>
                )}
            </FadeIn>
        </div>
    );
}
