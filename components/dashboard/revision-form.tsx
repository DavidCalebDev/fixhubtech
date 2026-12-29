"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { requestRevision } from "@/app/actions/revisions";
import { Save } from "lucide-react";

export function RevisionForm({ projects }: { projects: { id: string; name: string }[] }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (projects.length === 0) {
        return (
            <div className="text-[#706e7a] p-4 bg-[#fbf8f3] rounded-xl border border-[#e8e2dc] text-sm">
                You must have an active project to request a revision.
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        try {
            await requestRevision(
                formData.get("projectId") as string,
                formData.get("description") as string
            );
            router.push("/dashboard/revisions");
            router.refresh();
        } catch (error) {
            alert("Failed to request revision.");
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    Select Project
                </label>
                <select required name="projectId" className="input-premium">
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    What needs to be revised?
                </label>
                <textarea
                    required
                    name="description"
                    rows={6}
                    placeholder="Describe exactly what needs changing (e.g. 'Please change the hero image on the home page to the new one I uploaded...')"
                    className="input-premium resize-y"
                ></textarea>
            </div>

            <div className="flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary !py-3 !px-6 !text-sm !shadow-none"
                >
                    <Save className="w-4 h-4" />
                    <span>{isSubmitting ? "Submitting..." : "Submit Revision"}</span>
                </button>
            </div>
        </form>
    );
}
