import { db } from "@/db";
import { supportTickets, clients } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { LifeBuoy, ArrowRight } from "lucide-react";

export default async function TicketsPage() {
    let allTickets: any[] = [];
    let dbError = false;

    try {
        allTickets = await db
            .select({
                id: supportTickets.id,
                subject: supportTickets.subject,
                priority: supportTickets.priority,
                status: supportTickets.status,
                createdAt: supportTickets.createdAt,
                clientName: clients.companyName,
            })
            .from(supportTickets)
            .leftJoin(clients, eq(supportTickets.clientId, clients.id))
            .orderBy(desc(supportTickets.createdAt));
    } catch (error) {
        console.error("Admin Tickets DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        if (status === "open") return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
        if (status === "in_progress") return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
        if (status === "closed" || status === "resolved")
            return "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]";
        return "text-[#8c6400] bg-[#ffedbd] border-[#f6db8f]";
    };

    return (
        <div className="pb-10 max-w-5xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">Support</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#ffe4ec] text-[#9f1d3a] flex items-center justify-center">
                            <LifeBuoy className="w-5 h-5" />
                        </span>
                        Support Tickets
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Manage issues and support requests from your clients.
                    </p>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch tickets.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="divide-y divide-[#e8e2dc]">
                        {allTickets.length > 0 ? (
                            allTickets.map((ticket) => (
                                <div
                                    key={ticket.id}
                                    className="p-5 hover:bg-[#fbf8f3] transition-colors flex items-center justify-between gap-4"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                                            <h3 className="font-display text-sm font-bold text-[#171622]">
                                                {ticket.subject}
                                            </h3>
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    ticket.status
                                                )}`}
                                            >
                                                {ticket.status?.replace(/_/g, " ")}
                                            </span>
                                            <span
                                                className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border ${
                                                    ticket.priority === "high" || ticket.priority === "urgent"
                                                        ? "text-[#9f1d3a] border-[#ffc8d8] bg-[#ffe4ec]"
                                                        : "text-[#706e7a] border-[#e8e2dc] bg-[#f4f1ed]"
                                                }`}
                                            >
                                                {ticket.priority}
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#706e7a]">
                                            From: {ticket.clientName} •{" "}
                                            {new Date(ticket.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className="text-[#4857f5] flex items-center gap-1 text-sm font-bold">
                                        View <ArrowRight className="w-4 h-4" />
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-[#706e7a] text-sm">No support tickets found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
