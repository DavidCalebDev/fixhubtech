import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, projectRevisions, projects } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { PenTool, Plus } from "lucide-react";
import Link from "next/link";

export default async function ClientRevisionsPage() {
    const user = await currentUser();
    if (!user) return null;

    let userRevisions: any[] = [];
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
                userRevisions = await db
                    .select({
                        id: projectRevisions.id,
                        description: projectRevisions.description,
                        status: projectRevisions.status,
                        createdAt: projectRevisions.createdAt,
                        projectName: projects.name,
                    })
                    .from(projectRevisions)
                    .leftJoin(projects, eq(projectRevisions.projectId, projects.id))
                    .where(eq(projectRevisions.clientId, clientProfile[0].id))
                    .orderBy(desc(projectRevisions.createdAt));
            }
        }
    } catch (error) {
        console.error("Client Revisions DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        switch (status.toLowerCase()) {
            case "submitted":
                return "text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]";
            case "in progress":
            case "in_progress":
                return "text-[#4857f5] bg-[#eeebff] border-[#d6d4fa]";
            case "completed":
            case "delivered":
                return "text-[#175e48] bg-[#d9f3e8] border-[#bcebdc]";
            case "rejected":
                return "text-[#9f1d3a] bg-[#ffe4ec] border-[#ffc8d8]";
            default:
                return "text-[#706e7a] bg-[#f4f1ed] border-[#e8e2dc]";
        }
    };

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">Feedback</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#ffe4ec] text-[#9f1d3a] flex items-center justify-center">
                                <PenTool className="w-5 h-5" />
                            </span>
                            Project Revisions
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Request changes and track revision history for your deliverables.
                        </p>
                    </div>
                    <Link
                        href="/dashboard/revisions/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" /> <span>Request Revision</span>
                    </Link>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider w-1/2">
                                    Request Description
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Project
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Date Submitted
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {userRevisions.length > 0 ? (
                                userRevisions.map((rev) => (
                                    <tr key={rev.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] text-[#171622] leading-relaxed line-clamp-2">
                                                {rev.description}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] font-medium text-[#171622]">
                                            {rev.projectName}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    rev.status
                                                )}`}
                                            >
                                                {rev.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {new Date(rev.createdAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load revisions."
                                            : "You haven't requested any revisions yet."}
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
