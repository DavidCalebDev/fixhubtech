"use client";

import { useState } from "react";
import { UploadDropzone } from "@/lib/uploadthing";
import { saveFileRecord } from "@/app/actions/files";
import { useRouter } from "next/navigation";

export function UploadForm({ projects }: { projects: { id: string; name: string }[] }) {
    const router = useRouter();
    const [projectId, setProjectId] = useState(projects[0]?.id || "");
    const [category, setCategory] = useState("reference");
    const [, setIsUploading] = useState(false);

    if (projects.length === 0) {
        return (
            <div className="text-[#706e7a] p-4 bg-[#fbf8f3] rounded-xl border border-[#e8e2dc] text-sm">
                You must have an active project to upload files.
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    Select Project
                </label>
                <select
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className="input-premium"
                >
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    File Category
                </label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="input-premium"
                >
                    <option value="reference">Reference / Inspiration</option>
                    <option value="brand_asset">Brand Asset (Logo, Colors)</option>
                    <option value="document">Document (Brief, Copy)</option>
                    <option value="deliverable">Deliverable</option>
                </select>
            </div>

            <div className="mt-6 border border-[#e8e2dc] rounded-2xl bg-[#fbf8f3] p-3">
                <UploadDropzone
                    endpoint="clientUploads"
                    onUploadBegin={() => setIsUploading(true)}
                    onClientUploadComplete={async (res) => {
                        if (res && res.length > 0) {
                            const file = res[0];
                            await saveFileRecord({
                                projectId,
                                fileName: file.name,
                                fileUrl: file.url,
                                fileSize: file.size,
                                fileType: file.type || "unknown",
                                category,
                            });
                            router.push("/dashboard/files");
                        }
                        setIsUploading(false);
                    }}
                    onUploadError={(error: Error) => {
                        alert(`Upload failed: ${error.message}`);
                        setIsUploading(false);
                    }}
                    appearance={{
                        container:
                            "border-[#d6d4fa] bg-[#eeebff]/50 hover:bg-[#eeebff] transition-colors py-8 rounded-xl",
                        label: "text-[#4857f5] hover:text-[#3b4ae8] font-bold",
                        allowedContent: "text-[#706e7a] mt-2 text-xs",
                        button:
                            "bg-[#4857f5] text-white mt-4 rounded-full px-5 py-2 text-xs font-bold ut-uploading:bg-[#4857f5]/60",
                    }}
                />
            </div>
        </div>
    );
}
