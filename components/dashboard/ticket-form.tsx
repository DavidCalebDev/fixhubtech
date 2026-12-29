"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTicket } from "@/app/actions/tickets";
import { Save } from "lucide-react";

export function TicketForm({ projects }: { projects: { id: string; name: string }[] }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        try {
            await createTicket(
                (formData.get("projectId") as string) || null,
                formData.get("subject") as string,
                formData.get("description") as string,
                formData.get("priority") as string,
                formData.get("category") as string
            );
            router.push("/dashboard/tickets");
            router.refresh();
        } catch (error) {
            alert("Failed to create ticket.");
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    Related Project (Optional)
                </label>
                <select name="projectId" className="input-premium">
                    <option value="">General Support / No Project</option>
                    {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                        Subject
                    </label>
                    <input
                        required
                        type="text"
                        name="subject"
                        placeholder="Brief summary of the issue"
                        className="input-premium"
                    />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                            Category
                        </label>
                        <select name="category" className="input-premium">
                            <option value="Bug Report">Bug Report</option>
                            <option value="Billing">Billing</option>
                            <option value="Feature Request">Feature Request</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                            Priority
                        </label>
                        <select name="priority" className="input-premium">
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-[13px] font-bold mb-1.5 text-[#171622]">
                    Description
                </label>
                <textarea
                    required
                    name="description"
                    rows={5}
                    placeholder="Provide details about your issue..."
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
                    <span>{isSubmitting ? "Submitting..." : "Submit Ticket"}</span>
                </button>
            </div>
        </form>
    );
}
