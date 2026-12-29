import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { leads, projects, invoices, supportTickets, payments, clients } from "@/db/schema";
import { eq, ne, sum, sql } from "drizzle-orm";
import { MemojiAvatar } from "@/components/shared/memoji";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    Target,
    FolderKanban,
    BadgeDollarSign,
    AlertCircle,
    LifeBuoy,
    TrendingUp,
    ArrowRight,
    Plus,
    FileEdit,
} from "lucide-react";

export default async function AdminDashboard() {
    const user = await currentUser();
    if (!user) return null;

    let kpis: any[] = [];
    let recentLeads: any[] = [];
    let activeProjectsList: any[] = [];
    let dbError = false;

    try {
        const [allLeadsResult] = await db.select({ count: sql<number>`count(*)` }).from(leads);
        const [allClientsResult] = await db.select({ count: sql<number>`count(*)` }).from(clients);
        const totalLeads = Number(allLeadsResult?.count || 0);
        const totalClients = Number(allClientsResult?.count || 0);
        const conversionRate = totalLeads > 0 ? Math.round((totalClients / totalLeads) * 100) : 0;

        const newLeads = await db.select().from(leads).where(eq(leads.status, "new"));

        const activeProjects = await db
            .select({
                project: projects,
                client: clients,
            })
            .from(projects)
            .leftJoin(clients, eq(projects.clientId, clients.id))
            .where(ne(projects.status, "completed"));

        const overdueInvoices = await db.select().from(invoices).where(eq(invoices.status, "overdue"));
        const openTickets = await db
            .select()
            .from(supportTickets)
            .where(eq(supportTickets.status, "open"));

        const [rev] = await db
            .select({ total: sum(payments.amount) })
            .from(payments)
            .where(eq(payments.status, "successful"));
        const totalRevenue = rev?.total ? `$${Number(rev.total).toLocaleString()}` : "$0";

        kpis = [
            {
                label: "New Leads",
                value: newLeads.length.toString(),
                change: "Across all sources",
                iconBg: "bg-[#e4e1ff] text-[#343fce]",
                icon: Target,
            },
            {
                label: "Active Projects",
                value: activeProjects.length.toString(),
                change: "Awaiting delivery",
                iconBg: "bg-[#d9e8ff] text-[#2855a8]",
                icon: FolderKanban,
            },
            {
                label: "Revenue (MTD)",
                value: totalRevenue,
                change: "Updated live",
                iconBg: "bg-[#d9f3e8] text-[#175e48]",
                icon: BadgeDollarSign,
            },
            {
                label: "Overdue Invoices",
                value: overdueInvoices.length.toString(),
                change: "Follow up required",
                iconBg: "bg-[#ffedbd] text-[#8c6400]",
                icon: AlertCircle,
            },
            {
                label: "Open Tickets",
                value: openTickets.length.toString(),
                change: "Support needed",
                iconBg: "bg-[#ffe4ec] text-[#9f1d3a]",
                icon: LifeBuoy,
            },
            {
                label: "Conversion Rate",
                value: `${conversionRate}%`,
                change: "Leads to Clients",
                iconBg: "bg-[#f0edff] text-[#4857f5]",
                icon: TrendingUp,
            },
        ];

        recentLeads = newLeads.slice(0, 4).map((l) => ({
            id: l.id,
            name: l.name,
            company: l.company || "Direct",
            service: l.serviceNeeded || "Inquiry",
            status: l.status,
            statusColor: "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]",
            time: "Recently",
        }));

        activeProjectsList = activeProjects.slice(0, 3).map(({ project, client }) => ({
            id: project.id,
            name: project.name,
            client: client?.companyName || client?.contactName || "Unknown Client",
            progress:
                project.status === "completed" || project.status === "complete"
                    ? 100
                    : project.status === "in-progress" || project.status === "in_progress"
                    ? 50
                    : 15,
            status: project.status,
        }));
    } catch (error) {
        console.error("Admin Dashboard DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        const s = status?.toLowerCase() || "";
        if (s.includes("progress")) return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
        if (s.includes("review")) return "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]";
        return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
    };

    return (
        <div className="pb-10">
            {/* Header */}
            <FadeIn>
                <div className="mb-8 bg-[#1c1a2a] text-white rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                        <div className="eyebrow !text-[#ffdf69] mb-2">Command Center</div>
                        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1.5">
                            Admin Command, {user.firstName || "Admin"}
                        </h1>
                        <p className="text-[#c4c1d0] text-base sm:text-lg">
                            Global overview of platform operations and business analytics.
                        </p>
                        {dbError && (
                            <div className="mt-4 p-4 border border-rose-400/30 bg-rose-500/10 text-rose-200 rounded-xl text-sm">
                                Database Error: Could not connect to the database. Ensure schema is pushed.
                            </div>
                        )}
                    </div>
                    <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        <MemojiAvatar variant="josh" className="w-16 h-16" />
                    </div>
                </div>
            </FadeIn>

            {/* KPI Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {kpis.map((kpi, idx) => {
                    const Icon = kpi.icon;
                    return (
                        <SectionReveal key={idx} delay={idx * 0.04}>
                            <div className="p-5 bg-white border border-[#e8e2dc] rounded-[22px] h-full flex flex-col hover:border-[#b7b4ff] transition-colors">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${kpi.iconBg}`}>
                                    <Icon className="w-4 h-4" />
                                </div>
                                <div className="mt-auto">
                                    <p className="font-display text-2xl font-bold text-[#171622] mb-1 tracking-tight">
                                        {kpi.value}
                                    </p>
                                    <p className="text-[11px] font-bold text-[#171622] tracking-wide uppercase mb-0.5">
                                        {kpi.label}
                                    </p>
                                    <p className="text-[11px] text-[#706e7a]">{kpi.change}</p>
                                </div>
                            </div>
                        </SectionReveal>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Leads */}
                <SectionReveal delay={0.15}>
                    <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden h-full">
                        <div className="p-5 border-b border-[#e8e2dc] flex items-center justify-between">
                            <h2 className="font-display text-lg font-bold tracking-tight text-[#171622]">
                                Incoming Leads
                            </h2>
                            <Link
                                href="/admin/leads"
                                className="text-[13px] font-bold text-[#4857f5] hover:underline flex items-center gap-1"
                            >
                                View Pipeline <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <div className="divide-y divide-[#e8e2dc]">
                            {recentLeads.length > 0 ? (
                                recentLeads.map((lead, idx) => (
                                    <Link
                                        key={idx}
                                        href={`/admin/leads/${lead.id}`}
                                        className="p-4 hover:bg-[#fbf8f3] transition-colors flex items-center justify-between gap-4"
                                    >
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
                                                    <span className="text-[#706e7a] ml-2 font-normal">
                                                        from {lead.company}
                                                    </span>
                                                </p>
                                                <p className="text-[12px] text-[#706e7a]">
                                                    Inquiry: {lead.service}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right flex flex-col items-end gap-1">
                                            <div
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${lead.statusColor}`}
                                            >
                                                {lead.status}
                                            </div>
                                            <p className="text-[10px] text-[#706e7a]">{lead.time}</p>
                                        </div>
                                    </Link>
                                ))
                            ) : (
                                <div className="p-10 text-center text-[#706e7a] text-sm">
                                    No new leads.
                                </div>
                            )}
                        </div>
                    </div>
                </SectionReveal>

                {/* Active Projects */}
                <SectionReveal delay={0.2}>
                    <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden h-full">
                        <div className="p-5 border-b border-[#e8e2dc] flex items-center justify-between">
                            <h2 className="font-display text-lg font-bold tracking-tight text-[#171622]">
                                Active Deliverables
                            </h2>
                            <Link
                                href="/admin/projects"
                                className="text-[13px] font-bold text-[#4857f5] hover:underline flex items-center gap-1"
                            >
                                All Projects <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <div className="divide-y divide-[#e8e2dc]">
                            {activeProjectsList.length > 0 ? (
                                activeProjectsList.map((project, idx) => (
                                    <Link
                                        key={idx}
                                        href={`/admin/projects/${project.id}`}
                                        className="block p-5 hover:bg-[#fbf8f3] transition-colors"
                                    >
                                        <div className="flex items-center justify-between mb-3">
                                            <div>
                                                <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                    {project.name}
                                                </p>
                                                <p className="text-[12px] text-[#706e7a]">
                                                    Client: {project.client}
                                                </p>
                                            </div>
                                            <div
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    project.status
                                                )}`}
                                            >
                                                {project.status}
                                            </div>
                                        </div>
                                        <div className="w-full h-2 bg-[#e8e2dc] rounded-full overflow-hidden mb-2">
                                            <div
                                                className="h-full bg-[#4857f5] rounded-full"
                                                style={{ width: `${project.progress}%` }}
                                            />
                                        </div>
                                        <p className="text-[11px] font-bold text-[#4857f5]">
                                            {project.progress}% completed
                                        </p>
                                    </Link>
                                ))
                            ) : (
                                <div className="p-10 text-center text-[#706e7a] text-sm">
                                    No active projects.
                                </div>
                            )}
                        </div>
                    </div>
                </SectionReveal>
            </div>

            {/* Quick Administrator Actions */}
            <SectionReveal delay={0.25}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                    {[
                        { label: "New Lead", href: "/admin/leads/new", icon: Plus, bg: "bg-[#e4e1ff] text-[#343fce]" },
                        { label: "New Project", href: "/admin/projects/new", icon: FolderKanban, bg: "bg-[#d9e8ff] text-[#2855a8]" },
                        { label: "Issue Invoice", href: "/admin/invoices/new", icon: BadgeDollarSign, bg: "bg-[#d9f3e8] text-[#175e48]" },
                        { label: "Edit Site Content", href: "/admin/content", icon: FileEdit, bg: "bg-[#ffedbd] text-[#8c6400]" },
                    ].map((action, idx) => {
                        const Icon = action.icon;
                        return (
                            <Link key={idx} href={action.href} className="group block">
                                <div className="bg-white border border-[#e8e2dc] rounded-[22px] p-5 text-center flex flex-col items-center justify-center hover:border-[#b7b4ff] hover:-translate-y-0.5 transition-all">
                                    <div
                                        className={`w-11 h-11 rounded-[14px] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform ${action.bg}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <p className="text-[13px] font-bold text-[#171622] tracking-tight">
                                        {action.label}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </SectionReveal>
        </div>
    );
}
