import { db } from "@/db";
import { files, projects, users } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { FadeIn, SectionReveal } from "@/components/shared/motion";
import { FileIcon, Trash2, Download } from "lucide-react";

export default async function AdminFilesPage() {
    let allFiles: any[] = [];
    let dbError = false;

    try {
        allFiles = await db
            .select({
                file: files,
                project: projects,
                user: users,
            })
            .from(files)
            .leftJoin(projects, eq(files.projectId, projects.id))
            .leftJoin(users, eq(files.uploadedBy, users.id))
            .orderBy(desc(files.createdAt));
    } catch (error) {
        console.error("Admin Files DB Error:", error);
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
        <div className="pb-10 max-w-6xl mx-auto">
            <FadeIn>
                <div className="mb-8">
                    <div className="eyebrow mb-2">Assets</div>
                    <h1 className="font-display text-3xl font-bold tracking-tight text-[#171622] mb-2 flex items-center gap-3">
                        <span className="w-10 h-10 rounded-[14px] bg-[#d9e8ff] text-[#2855a8] flex items-center justify-center">
                            <FileIcon className="w-5 h-5" />
                        </span>
                        File Management
                    </h1>
                    <p className="text-[#706e7a] text-base sm:text-lg">
                        Central repository for all client uploads, project assets, and documents.
                    </p>
                </div>
                {dbError && (
                    <div className="mb-6 p-4 border border-rose-200 bg-rose-50 text-rose-700 rounded-xl text-sm">
                        Database Error: Could not fetch files.
                    </div>
                )}
            </FadeIn>

            <SectionReveal delay={0.1}>
                <div className="bg-white border border-[#e8e2dc] rounded-[24px] overflow-hidden">
                    <div className="divide-y divide-[#e8e2dc]">
                        {allFiles.length > 0 ? (
                            allFiles.map(({ file, project, user }) => (
                                <div
                                    key={file.id}
                                    className="p-5 hover:bg-[#fbf8f3] transition-colors flex items-center justify-between gap-4"
                                >
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-3 mb-1">
                                            <h3 className="font-display text-sm font-bold text-[#171622] truncate max-w-md">
                                                {file.fileName}
                                            </h3>
                                            <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border text-[#4857f5] border-[#d6d4fa] bg-[#eeebff]">
                                                {file.category}
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#706e7a]">
                                            Project:{" "}
                                            <span className="text-[#171622] font-semibold">
                                                {project?.name || "Unknown"}
                                            </span>{" "}
                                            • Size: {formatBytes(file.fileSize)} • Uploaded by:{" "}
                                            {user?.firstName || "System"} on{" "}
                                            {new Date(file.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <a
                                            href={file.fileUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 text-[#706e7a] hover:text-[#4857f5] hover:bg-[#eeebff] rounded-full transition-colors"
                                            title="Download"
                                        >
                                            <Download className="w-4 h-4" />
                                        </a>
                                        <button
                                            className="p-2 text-[#706e7a] hover:text-[#9f1d3a] hover:bg-[#ffe4ec] rounded-full transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-12 text-center">
                                <p className="text-[#706e7a] text-sm">
                                    No files have been uploaded yet.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </SectionReveal>
        </div>
    );
}
