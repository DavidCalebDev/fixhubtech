import { currentUser } from "@clerk/nextjs/server";
import { db } from "@/db";
import { users, clients, files, projects } from "@/db/schema";
import { eq, desc, inArray } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { FileCode2, ExternalLink } from "lucide-react";
import Link from "next/link";

export default async function ClientFilesPage() {
    const user = await currentUser();
    if (!user) return null;

    let userFiles: any[] = [];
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
                const clientProjects = await db
                    .select({ id: projects.id })
                    .from(projects)
                    .where(eq(projects.clientId, clientProfile[0].id));
                const projectIds = clientProjects.map((p) => p.id);

                if (projectIds.length > 0) {
                    userFiles = await db
                        .select({
                            id: files.id,
                            fileName: files.fileName,
                            fileUrl: files.fileUrl,
                            fileSize: files.fileSize,
                            fileType: files.fileType,
                            category: files.category,
                            createdAt: files.createdAt,
                            projectName: projects.name,
                        })
                        .from(files)
                        .leftJoin(projects, eq(files.projectId, projects.id))
                        .where(inArray(files.projectId, projectIds))
                        .orderBy(desc(files.createdAt));
                }
            }
        }
    } catch (error) {
        console.error("Client Files DB Error:", error);
        dbError = true;
    }

    const formatBytes = (bytes: number) => {
        if (bytes === 0) return "0 Bytes";
        const k = 1024;
        const sizes = ["Bytes", "KB", "MB", "GB"];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
    };

    return (
        <div className="pb-10">
            <FadeIn>
                <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="eyebrow mb-2">Assets</div>
                        <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                            <span className="w-10 h-10 rounded-[14px] bg-[#d9e8ff] text-[#2855a8] flex items-center justify-center">
                                <FileCode2 className="w-5 h-5" />
                            </span>
                            Project Deliverables &amp; Files
                        </h1>
                        <p className="text-[#706e7a] text-base sm:text-lg">
                            Access and download assets, documents, and final deliverables for your projects.
                        </p>
                    </div>
                    <Link
                        href="/dashboard/files/new"
                        className="btn-primary !py-2.5 !px-5 !text-sm !shadow-none whitespace-nowrap"
                    >
                        Upload File
                    </Link>
                </div>
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#e8e2dc] bg-[#fbf8f3]">
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    File Name
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Project
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Category
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Size
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-[11px] font-bold text-[#706e7a] uppercase tracking-wider text-right">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e2dc]">
                            {userFiles.length > 0 ? (
                                userFiles.map((file) => (
                                    <tr key={file.id} className="hover:bg-[#fbf8f3] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[14px] font-bold text-[#171622] tracking-tight">
                                                {file.fileName}
                                            </p>
                                            <p className="text-[11px] text-[#706e7a]">{file.fileType}</p>
                                        </td>
                                        <td className="px-6 py-4 text-[14px] text-[#171622]">
                                            {file.projectName}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider border text-[#2855a8] bg-[#d9e8ff] border-[#bdd7ff]">
                                                {file.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {formatBytes(file.fileSize)}
                                        </td>
                                        <td className="px-6 py-4 text-[13px] text-[#706e7a]">
                                            {new Date(file.createdAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <a
                                                href={file.fileUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#fbf8f3] border border-[#e8e2dc] hover:border-[#4857f5] text-[#171622] text-[12px] font-bold rounded-full transition-colors"
                                            >
                                                View <ExternalLink className="w-3 h-3 text-[#4857f5]" />
                                            </a>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-[#706e7a] text-sm">
                                        {dbError
                                            ? "Unable to load files."
                                            : "No files have been uploaded to your projects yet."}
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
