import Link from "next/link";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, projects } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { FolderKanban, ArrowRight } from "lucide-react";

export default async function ClientProjectsPage() {
    const user = await currentUser();
    if (!user) return null;

    let userProjects: any[] = [];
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
                userProjects = await db
                    .select()
                    .from(projects)
                    .where(eq(projects.clientId, clientProfile[0].id))
                    .orderBy(desc(projects.createdAt));
            }
        }
    } catch (error) {
        console.error("Client Projects DB Error:", error);
        dbError = true;
    }

    const getStatusTheme = (status: string) => {
        switch (status.toLowerCase()) {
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
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">Workspace</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#e4e1ff] text-[#343fce] flex items-center justify-center">
                            <FolderKanban className="w-5 h-5" />
                        </span>
                        My Projects
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Track the progress of your ongoing and completed projects.
                    </p>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch your projects. Please try again later.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {userProjects.length > 0 ? (
                        userProjects.map((project) => (
                            <div
                                key={project.id}
                                className="bg-white rounded-[24px] p-6 flex flex-col h-full border border-[#e8e2dc] hover:border-[#b7b4ff] transition-all group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-display text-lg font-bold text-[#171622] tracking-tight line-clamp-2">
                                        {project.name}
                                    </h3>
                                    <span
                                        className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border whitespace-nowrap ml-3 ${getStatusTheme(
                                            project.status
                                        )}`}
                                    >
                                        {project.status?.replace(/_/g, " ")}
                                    </span>
                                </div>

                                <div className="space-y-3 mb-6 flex-grow">
                                    <div>
                                        <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                            Service Type
                                        </p>
                                        <p className="text-[14px] font-medium text-[#171622]">
                                            {project.serviceType || "Custom Project"}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                            Started
                                        </p>
                                        <p className="text-[14px] font-medium text-[#171622]">
                                            {new Date(project.createdAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    {project.dueDate && (
                                        <div>
                                            <p className="text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                                Est. Delivery
                                            </p>
                                            <p className="text-[14px] font-medium text-[#171622]">
                                                {new Date(project.dueDate).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <Link
                                    href={`/dashboard/projects/${project.id}`}
                                    className="w-full py-2.5 rounded-full bg-[#fbf8f3] border border-[#e8e2dc] hover:bg-[#4857f5] hover:border-[#4857f5] hover:text-white text-[13px] font-bold text-[#171622] text-center transition-colors flex items-center justify-center gap-2"
                                >
                                    View Details <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full bg-white rounded-[26px] p-12 text-center border border-dashed border-[#d6d4fa]">
                            <FolderKanban className="w-12 h-12 text-[#4857f5]/40 mx-auto mb-4" />
                            <h3 className="font-display text-lg font-bold text-[#171622] mb-2">
                                No projects found
                            </h3>
                            <p className="text-[#706e7a] text-sm max-w-md mx-auto">
                                You don&apos;t have any active projects right now. If you recently
                                requested a service, we&apos;ll set up your project board soon.
                            </p>
                        </div>
                    )}
                </div>
            </SectionReveal>
        </div>
    );
}
