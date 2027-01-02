"use client";

import { Field } from "@/lib/blocks";
import { UploadButton } from "@/lib/uploadthing";

const box = "input-premium w-full";

export function FieldInput({ field, value, onChange }: { field: Field; value: any; onChange: (v: any) => void }) {
    if (field.kind === "list") {
        const list: any[] = Array.isArray(value) ? value : [];
        const move = (i: number, to: number) => {
            if (to < 0 || to >= list.length) return;
            const next = [...list];
            [next[i], next[to]] = [next[to], next[i]];
            onChange(next);
        };
        return (
            <fieldset className="space-y-3">
                <legend className="text-sm font-bold">{field.label}</legend>
                {list.map((item, i) => (
                    <div key={i} className="border border-[#e8e2dc] rounded-xl p-3 space-y-2">
                        {field.fields!.map((f) => <FieldInput key={f.key} field={f} value={item[f.key]} onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...x, [f.key]: v } : x)))} />)}
                        <div className="flex gap-3 text-sm">
                            <button type="button" onClick={() => move(i, i - 1)}>Move up</button>
                            <button type="button" onClick={() => move(i, i + 1)}>Move down</button>
                            <button type="button" className="text-red-700" onClick={() => onChange(list.filter((_, j) => j !== i))}>Remove</button>
                        </div>
                    </div>
                ))}
                <button type="button" className="text-sm font-bold" onClick={() => onChange([...list, {}])}>+ Add</button>
            </fieldset>
        );
    }
    return (
        <label className="block text-sm font-semibold space-y-1">
            <span>{field.label}</span>
            {field.kind === "textarea" ? (
                <textarea className={box} rows={5} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
            ) : field.kind === "select" ? (
                <select className={box} value={value || field.options![0]} onChange={(e) => onChange(e.target.value)}>
                    {field.options!.map((o) => <option key={o}>{o}</option>)}
                </select>
            ) : (
                <input className={box} value={value ?? ""} placeholder={field.kind === "image" ? "Upload below or paste an image link" : ""} onChange={(e) => onChange(e.target.value)} />
            )}
            {field.kind === "image" && (
                <span className="flex items-center gap-3">
                    {value && <img src={value} alt="" className="h-16 w-16 rounded-lg object-cover" />}
                    <UploadButton endpoint="clientUploads" onClientUploadComplete={(res) => res?.[0] && onChange(res[0].url)} onUploadError={(e) => alert(`Upload failed: ${e.message}`)} />
                </span>
            )}
        </label>
    );
}
