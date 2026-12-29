import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, projects, invoices, supportTickets } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { redirect } from "next/navigation";
import { MemojiAvatar } from "@/components/shared/memoji";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import {
    FolderKanban,
    CreditCard,
    MessageSquare,
    LifeBuoy,
    UploadCloud,
    ArrowRight,
    CircleDotDashed,
} from "lucide-react";

export default async function ClientDashboard() {
    const user = await currentUser();
    if (!user) return null;

    let activeProjectsCount = 0;
    let pendingInvoicesCount = 0;
    let openTicketsCount = 0;
    let recentProjectsList: any[] = [];
    let dbError = false;
    let redirectUrl = "";

    try {
        let [dbUser] = await db.select().from(users).where(eq(users.clerkId, user.id));

        // SYNC ON LOGIN: If Clerk webhook failed and user isn't in DB, create them now
        if (!dbUser) {
            console.log("User missing from DB, creating fallback record...");
            const newUser = await db
                .insert(users)
                .values({
                    clerkId: user.id,
                    email: user.emailAddresses[0]?.emailAddress || "",
                    firstName: user.firstName || "",
                    lastName: user.lastName || "",
                    avatar: user.imageUrl || "",
                    role: "super_admin",
                    isActive: true,
                })
                .returning();

            dbUser = newUser[0];
        }

        if (dbUser) {
            if (dbUser.role === "admin" || dbUser.role === "super_admin") {
                redirectUrl = "/admin/dashboard";
            } else {
                const [client] = await db
                    .select()
                    .from(clients)
                    .where(eq(clients.userId, dbUser.id));

                if (client) {
                    const clientProjects = await db
                        .select()
                        .from(projects)
                        .where(eq(projects.clientId, client.id));
                    activeProjectsCount = clientProjects.length;

                    const clientInvoices = await db
                        .select()
                        .from(invoices)
                        .where(
                            and(eq(invoices.clientId, client.id), eq(invoices.status, "draft"))
                        );
                    pendingInvoicesCount = clientInvoices.length;

                    const tickets = await db
                        .select()
                        .from(supportTickets)
                        .where(
                            and(eq(supportTickets.clientId, client.id), eq(supportTickets.status, "open"))
                        );
                    openTicketsCount = tickets.length;

                    recentProjectsList = clientProjects.slice(0, 3).map((p) => ({
                        id: p.id,
                        name: p.name,
                        status: p.status,
                        statusIcon: CircleDotDashed,
                        statusColor: "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]",
                        milestone: "Ongoing",
                        dueDate: p.dueDate ? new Date(p.dueDate).toLocaleDateString() : "TBD",
                        progress: p.status === "completed" || p.status === "complete" ? 100 : 50,
                    }));
                }
            }
        }
    } catch (error) {
        console.error("Dashboard DB Error:", error);
        dbError = true;
    }

    if (redirectUrl) {
        redirect(redirectUrl);
    }

    const stats = [
        {
            label: "Active Projects",
            value: activeProjectsCount.toString(),
            change: activeProjectsCount > 0 ? "All on track" : "No active projects",
            iconBg: "bg-[#e4e1ff] text-[#343fce]",
            icon: FolderKanban,
        },
        {
            label: "Pending Invoices",
            value: pendingInvoicesCount.toString(),
            change: pendingInvoicesCount > 0 ? "Action required" : "All paid up",
            iconBg: "bg-[#ffedbd] text-[#8c6400]",
            icon: CreditCard,
        },
        {
            label: "Unread Messages",
            value: "0",
            change: "Up to date",
            iconBg: "bg-[#d9e8ff] text-[#2855a8]",
            icon: MessageSquare,
        },
        {
            label: "Open Tickets",
            value: openTicketsCount.toString(),
            change: openTicketsCount > 0 ? "Support team is on it" : "Everything is resolved",
            iconBg: "bg-[#d9f3e8] text-[#1f7d60]",
            icon: LifeBuoy,
        },
    ];

    return (
        <div className="pb-10">
            {/* Header */}
            <FadeIn>
                <div className="mb-8 bg-[#f0edff] border border-[#e1dcf2] rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                        <div className="eyebrow mb-2">Client Workspace</div>
                        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171622] mb-1.5">
                            Welcome back, {user.firstName || "Client"}
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Here&apos;s an overview of your active operations and pending tasks.
                        </p>
                        {dbError && (
                            <div className="mt-4 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                                There was an error connecting to the database. Make sure your DATABASE_URL is set and the database schema is pushed.
                            </div>
                        )}
                    </div>
                    <div className="w-20 h-20 rounded-full bg-white border border-[#d6d4fa] flex items-center justify-center flex-shrink-0 overflow-hidden shadow-sm">
                        <MemojiAvatar variant="josh" className="w-16 h-16" />
                    </div>
                </div>
            </FadeIn>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <SectionReveal key={idx} delay={idx * 0.06}>
                            <div className="bg-white border border-[#e8e2dc] rounded-[24px] p-6 hover:border-[#b7b4ff] transition-colors h-full">
                                <div className="flex items-start justify-between mb-4">
                                    <div
                                        className={`w-11 h-11 rounded-[14px] flex items-center justify-center ${stat.iconBg}`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                </div>
                                <p className="font-display text-4xl font-bold text-[#171622] mb-1 tracking-tight">
                                    {stat.value}
                                </p>
                                <p className="text-[13px] font-bold text-[#171622] mb-0.5">
                                    {stat.label}
                                </p>
                                <p className="text-[12px] text-[#706e7a]">{stat.change}</p>
                            </div>
                        </SectionReveal>
                    );
                })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Projects Column */}
                <div className="lg:col-span-2">
                    <SectionReveal delay={0.2}>
                        <div className="bg-white border border-[#e8e2dc] rounded-[26px] overflow-hidden">
                            <div className="p-6 border-b border-[#e8e2dc] flex items-center justify-between">
                                <h2 className="font-display text-lg font-bold tracking-tight text-[#171622]">
                                    Active Projects
                                </h2>
                                <Link
                                    href="/dashboard/projects"
                                    className="text-[13px] font-bold text-[#4857f5] hover:underline flex items-center gap-1"
                                >
                                    View Timeline <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>

                            <div className="divide-y divide-[#e8e2dc]">
                                {recentProjectsList.length > 0 ? (
                                    recentProjectsList.map((project, idx) => {
                                        const StatusIcon = project.statusIcon;
                                        return (
                                            <Link
                                                key={idx}
                                                href={`/dashboard/projects/${project.id}`}
                                                className="block p-6 hover:bg-[#fbf8f3] transition-colors"
                                            >
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-11 h-11 rounded-[14px] bg-[#eeebff] flex items-center justify-center">
                                                            <FolderKanban className="w-5 h-5 text-[#4857f5]" />
                                                        </div>
                                                        <div>
                                                            <p className="text-[15px] font-bold text-[#171622] tracking-tight">
                                                                {project.name}
                                                            </p>
                                                            <p className="text-[13px] text-[#706e7a]">
                                                                Due {project.dueDate}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={`px-3 py-1 rounded-full border flex items-center gap-1.5 w-fit ${project.statusColor}`}
                                                    >
                                                        <StatusIcon className="w-3.5 h-3.5" />
                                                        <span className="text-[11px] font-bold uppercase tracking-wider">
                                                            {project.status?.replace(/_/g, " ")}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="bg-[#fbf8f3] rounded-xl p-4 border border-[#e8e2dc]">
                                                    <div className="flex justify-between items-center mb-2">
                                                        <span className="text-[12px] text-[#706e7a]">
                                                            Next Milestone:{" "}
                                                            <span className="text-[#171622] font-semibold">
                                                                {project.milestone}
                                                            </span>
                                                        </span>
                                                        <span className="text-[12px] font-bold text-[#4857f5]">
                                                            {project.progress}%
                                                        </span>
                                                    </div>
                                                    <div className="h-2 w-full bg-[#e8e2dc] rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-[#4857f5] rounded-full"
                                                            style={{ width: `${project.progress}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </Link>
                                        );
                                    })
                                ) : (
                                    <div className="p-10 text-center text-[#706e7a] text-sm">
                                        No active projects at the moment.
                                    </div>
                                )}
                            </div>
                        </div>
                    </SectionReveal>
                </div>

                {/* Quick Actions Column */}
                <div className="space-y-4">
                    <SectionReveal delay={0.25}>
                        <h3 className="text-[11px] font-bold tracking-[0.14em] text-[#706e7a] uppercase mb-3 px-1">
                            Quick Actions
                        </h3>

                        <Link href="/dashboard/files" className="block mb-3.5">
                            <div className="bg-white border border-[#e8e2dc] rounded-[22px] p-5 flex items-center gap-4 group hover:border-[#b7b4ff] transition-all">
                                <div className="w-11 h-11 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center group-hover:scale-105 transition-transform">
                                    <UploadCloud className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[14px] font-bold text-[#171622]">
                                        Upload Files
                                    </h4>
                                    <p className="text-[12px] text-[#706e7a]">
                                        Share project assets securely
                                    </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#706e7a] group-hover:text-[#4857f5] group-hover:translate-x-1 transition-all" />
                            </div>
                        </Link>

                        <Link href="/dashboard/invoices" className="block mb-3.5">
                            <div className="bg-white border border-[#e8e2dc] rounded-[22px] p-5 flex items-center gap-4 group hover:border-[#b7b4ff] transition-all">
                                <div className="w-11 h-11 rounded-[14px] bg-[#ffedbd] text-[#8c6400] flex items-center justify-center group-hover:scale-105 transition-transform">
                                    <CreditCard className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[14px] font-bold text-[#171622]">
                                        Pay Invoice
                                    </h4>
                                    <p className="text-[12px] text-[#706e7a]">
                                        Settle outstanding balances
                                    </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#706e7a] group-hover:text-[#4857f5] group-hover:translate-x-1 transition-all" />
                            </div>
                        </Link>

                        <Link href="/dashboard/tickets/new" className="block">
                            <div className="bg-white border border-[#e8e2dc] rounded-[22px] p-5 flex items-center gap-4 group hover:border-[#b7b4ff] transition-all">
                                <div className="w-11 h-11 rounded-[14px] bg-[#d9f3e8] text-[#1f7d60] flex items-center justify-center group-hover:scale-105 transition-transform">
                                    <LifeBuoy className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-[14px] font-bold text-[#171622]">
                                        Support Ticket
                                    </h4>
                                    <p className="text-[12px] text-[#706e7a]">
                                        Get help from the team
                                    </p>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#706e7a] group-hover:text-[#4857f5] group-hover:translate-x-1 transition-all" />
                            </div>
                        </Link>
                    </SectionReveal>
                </div>
            </div>
        </div>
    );
}
