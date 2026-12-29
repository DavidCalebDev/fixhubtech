import Link from "next/link";
import { db } from "@/db";
import { projects, clients } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { FolderKanban, ArrowRight, Search, Plus } from "lucide-react";

export default async function ProjectsPage() {
    let allProjects: any[] = [];
    let dbError = false;

    try {
        allProjects = await db
            .select({
                id: projects.id,
                name: projects.name,
                status: projects.status,
                serviceType: projects.serviceType,
                paymentStatus: projects.paymentStatus,
                dueDate: projects.dueDate,
                clientName: clients.companyName,
            })
            .from(projects)
            .leftJoin(clients, eq(projects.clientId, clients.id))
            .orderBy(desc(projects.createdAt));
    } catch (error) {
        console.error("Admin Projects DB Error:", error);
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
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">Operations</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9e8ff] text-[#2855a8] flex items-center justify-center">
                                <FolderKanban className="w-5 h-5" />
                            </span>
                            Active Projects
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Manage deliverables and track project milestones.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#706e7a]" />
                            <input
                                type="text"
                                placeholder="Search projects..."
                                className="pl-9 pr-4 py-2 bg-white border border-[#e5e1eb] rounded-full text-sm focus:outline-none focus:border-[#4857f5] text-[#171622] w-full md:w-64"
                            />
                        </div>
                        <Link
                            href="/admin/projects/new"
                            className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                        >
                            <Plus className="w-4 h-4" />
                            <span>New Project</span>
                        </Link>
                    </div>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch projects.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Project Name
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Client
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Service
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Due Date
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {allProjects.length > 0 ? (
                                allProjects.map((project) => (
                                    <tr key={project.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {project.name}
                                            </p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {project.clientName || "Unknown Client"}
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#706e7a]">
                                            {project.serviceType || "Custom"}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border ${getStatusTheme(
                                                    project.status
                                                )}`}
                                            >
                                                {project.status?.replace(/_/g, " ")}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {project.dueDate
                                                ? new Date(project.dueDate).toLocaleDateString("en-US", {
                                                      month: "short",
                                                      day: "numeric",
                                                      year: "numeric",
                                                  })
                                                : "Not set"}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Link
                                                href={`/admin/projects/${project.id}`}
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#eeebff] text-[#706e7a] hover:text-[#4857f5] transition-colors"
                                            >
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load projects."
                                            : "No projects found. Create a new project to get started."}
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
