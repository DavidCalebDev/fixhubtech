"use client";

import { useState, useTransition } from "react";
import { Field } from "@/lib/blocks";
import { FieldInput } from "./fields";

export function RecordForm({ fields, initial, save, remove }: {
    fields: Field[];
    initial: Record<string, any>;
    save: (data: Record<string, any>) => Promise<{ error?: string }>;
    remove?: () => Promise<void>;
}) {
    const [data, setData] = useState(initial);
    const [message, setMessage] = useState("");
    const [pending, start] = useTransition();
    return (
        <form className="space-y-4 max-w-3xl" onSubmit={(e) => {
            e.preventDefault();
            start(async () => {
                const result = await save(data);
                setMessage(result?.error ?? "Saved.");
            });
        }}>
            {fields.map((f) => <FieldInput key={f.key} field={f} value={data[f.key]} onChange={(v) => { setData({ ...data, [f.key]: v }); setMessage(""); }} />)}
            <div className="flex items-center gap-4">
                <button className="btn-primary !py-3" disabled={pending}>Save</button>
                <span role="status" className="text-sm">{message}</span>
                {remove && <button type="button" className="ml-auto text-sm text-red-700" onClick={() => confirm("Delete this for good?") && start(remove)}>Delete</button>}
            </div>
        </form>
    );
}
