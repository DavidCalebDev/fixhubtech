import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, projectMessages, projects } from "@/db/schema";
import { eq, desc, inArray } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { MessageSquare } from "lucide-react";
import { MessageInput } from "@/components/dashboard/message-input";

export default async function ClientMessagesPage() {
    const user = await currentUser();
    if (!user) return null;

    let userMessages: any[] = [];
    let availableProjects: { id: string; name: string }[] = [];

    try {
        const dbUser = await db.select().from(users).where(eq(users.clerkId, user.id)).limit(1);
        if (dbUser.length > 0) {
            const clientProfile = await db
                .select()
                .from(clients)
                .where(eq(clients.userId, dbUser[0].id))
                .limit(1);
            if (clientProfile.length > 0) {
                availableProjects = await db
                    .select({ id: projects.id, name: projects.name })
                    .from(projects)
                    .where(eq(projects.clientId, clientProfile[0].id));
                const projectIds = availableProjects.map((p) => p.id);

                if (projectIds.length > 0) {
                    userMessages = await db
                        .select({
                            id: projectMessages.id,
                            content: projectMessages.content,
                            isRead: projectMessages.isRead,
                            createdAt: projectMessages.createdAt,
                            senderName: users.firstName,
                            projectName: projects.name,
                        })
                        .from(projectMessages)
                        .leftJoin(projects, eq(projectMessages.projectId, projects.id))
                        .leftJoin(users, eq(projectMessages.senderId, users.id))
                        .where(inArray(projectMessages.projectId, projectIds))
                        .orderBy(desc(projectMessages.createdAt));
                }
            }
        }
    } catch (error) {
        console.error("Client Messages DB Error:", error);
    }

    return (
        <div className="pb-10 h-[80vh] flex flex-col">
            <FadeIn>
                <div className="mb-6">
                    <div className="eyebrow mb-2">Communications</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center">
                            <MessageSquare className="w-5 h-5" />
                        </span>
                        Project Communications
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Chat directly with the team working on your projects.
                    </p>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1} className="flex-1 min-h-0">
                <div className="bg-white border border-[#e8e2dc] rounded-[26px] h-full flex flex-col overflow-hidden">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {userMessages.length > 0 ? (
                            userMessages.map((msg) => {
                                const isMe = msg.senderName === user.firstName;
                                return (
                                    <div
                                        key={msg.id}
                                        className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                                    >
                                        <div className="flex items-baseline gap-2 mb-1">
                                            <span className="text-[12px] font-bold text-[#171622]">
                                                {msg.senderName || "FixHub Team"}
                                            </span>
                                            <span className="text-[10px] text-[#706e7a]">
                                                {new Date(msg.createdAt).toLocaleTimeString("en-US", {
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })}
                                            </span>
                                        </div>
                                        <div
                                            className={`max-w-[80%] rounded-2xl px-5 py-3 ${
                                                isMe
                                                    ? "bg-[#4857f5] text-white rounded-tr-sm"
                                                    : "bg-[#fbf8f3] text-[#171622] border border-[#e8e2dc] rounded-tl-sm"
                                            }`}
                                        >
                                            <p className="text-[14px] whitespace-pre-wrap">{msg.content}</p>
                                        </div>
                                        <span className="text-[10px] text-[#706e7a] mt-1 px-1">
                                            Project: {msg.projectName}
                                        </span>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center">
                                <MessageSquare className="w-12 h-12 text-[#d6d4fa] mb-4" />
                                <p className="text-[#706e7a] text-sm">No messages found.</p>
                            </div>
                        )}
                    </div>

                    <div className="p-4 bg-[#fbf8f3] border-t border-[#e8e2dc]">
                        <MessageInput projects={availableProjects} />
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
