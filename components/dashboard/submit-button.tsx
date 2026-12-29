"use client";
import { useFormStatus } from "react-dom";
import { Save } from "lucide-react";

export function SubmitButton({ label = "Save Changes" }: { label?: string }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={pending}
            className="btn-primary !py-2.5 !px-6 !text-sm !shadow-none"
        >
            <Save className="w-4 h-4" />
            <span>{pending ? "Saving..." : label}</span>
        </button>
    );
}
