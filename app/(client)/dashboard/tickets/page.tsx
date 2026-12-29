import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, supportTickets, projects } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { LifeBuoy, ArrowRight, Plus } from "lucide-react";

export default async function ClientTicketsPage() {
    const user = await currentUser();
    if (!user) return null;

    let userTickets: any[] = [];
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
                userTickets = await db
                    .select({
                        id: supportTickets.id,
                        subject: supportTickets.subject,
                        category: supportTickets.category,
                        priority: supportTickets.priority,
                        status: supportTickets.status,
                        createdAt: supportTickets.createdAt,
                        projectName: projects.name,
                    })
                    .from(supportTickets)
                    .leftJoin(projects, eq(supportTickets.projectId, projects.id))
                    .where(eq(supportTickets.clientId, clientProfile[0].id))
                    .orderBy(desc(supportTickets.createdAt));
            }
        }
    } catch (error) {
        console.error("Client Tickets DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        switch (status.toLowerCase()) {
            case "open":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "in progress":
            case "in_progress":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "waiting":
            case "waiting_on_client":
                return "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]";
            case "resolved":
            case "closed":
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
                        <div className="eyebrow mb-2">Support</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9f3e8] text-[#1f7d60] flex items-center justify-center">
                                <LifeBuoy className="w-5 h-5" />
                            </span>
                            Support Tickets
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Get help from our team and track your technical inquiries.
                        </p>
                    </div>
                    <Link
                        href="/dashboard/tickets/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" /> <span>New Ticket</span>
                    </Link>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Subject
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Project
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Priority
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    View
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {userTickets.length > 0 ? (
                                userTickets.map((ticket) => (
                                    <tr key={ticket.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {ticket.subject}
                                            </p>
                                            <p className="text-[12px] text-[#706e7a]">
                                                {ticket.category || "General Support"}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {ticket.projectName || "None"}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[13px] capitalize font-medium text-[#171622]">
                                                {ticket.priority}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    ticket.status
                                                )}`}
                                            >
                                                {ticket.status?.replace(/_/g, " ")}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {new Date(ticket.createdAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                            })}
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
                                    <td colSpan={6} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load support tickets."
                                            : "You haven't opened any support tickets yet."}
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
