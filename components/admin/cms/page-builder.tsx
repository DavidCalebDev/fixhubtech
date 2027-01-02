"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { savePage } from "@/app/(admin)/admin/pages/actions";
import { BLOCK_TYPES, Block } from "@/lib/blocks";
import { FieldInput } from "./fields";

export function PageBuilder({ id, title, slug, initial }: { id: string; title: string; slug: string; initial: Block[] }) {
    const [blocks, setBlocks] = useState<Block[]>(initial);
    const [open, setOpen] = useState<string | null>(null);
    const [dragging, setDragging] = useState<number | null>(null);
    const [dirty, setDirty] = useState(false);
    const [message, setMessage] = useState("");
    const [pending, start] = useTransition();

    useEffect(() => {
        if (!dirty) return;
        const warn = (e: BeforeUnloadEvent) => e.preventDefault();
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [dirty]);

    const change = (next: Block[]) => { setBlocks(next); setDirty(true); setMessage(""); };
    const move = (from: number, to: number) => {
        if (to < 0 || to >= blocks.length || from === to) return;
        const next = [...blocks];
        next.splice(to, 0, ...next.splice(from, 1));
        change(next);
    };
    const add = (type: string) => {
        const block = { id: crypto.randomUUID(), type, data: {} };
        change([...blocks, block]);
        setOpen(block.id);
    };
    const save = (publish: boolean) =>
        start(async () => {
            try {
                const result = await savePage(id, blocks, publish);
                if (!result.ok) return setMessage("Could not save. Check the sections and try again.");
                setDirty(false);
                setMessage(publish ? "Published." : "Draft saved.");
            } catch {
                setMessage("Could not save. Check your connection and sign-in.");
            }
        });

    return (
        <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 sticky top-16 z-20 bg-[#fbf8f3] py-3">
                <h1 className="text-2xl font-bold mr-auto">{title}</h1>
                <span role="status" className="text-sm text-[#706e7a]">{message || (dirty ? "Unsaved changes" : "")}</span>
                <button className="btn-secondary !py-2" disabled={pending} onClick={() => save(false)}>Save draft</button>
                {!dirty && <Link className="text-sm font-bold" href={`/preview/${id}`} target="_blank">Preview</Link>}
                <button className="btn-primary !py-2" disabled={pending} onClick={() => save(true)}>Publish</button>
            </div>
            <p className="text-sm text-[#706e7a]">Drag a section to move it, or use the arrows. Visitors see changes on /{slug === "home" ? "" : slug} only after you publish.</p>
            {blocks.map((block, i) => (
                <div key={block.id} draggable={open !== block.id} onDragStart={() => setDragging(i)} onDragOver={(e) => e.preventDefault()}
                    onDrop={() => { if (dragging !== null) move(dragging, i); setDragging(null); }}
                    className={`bg-white border border-[#e8e2dc] rounded-xl ${block.hidden ? "opacity-60" : ""}`}>
                    <div className="flex flex-wrap items-center gap-3 p-4 text-sm">
                        <button className="font-bold mr-auto text-base text-left" aria-expanded={open === block.id} onClick={() => setOpen(open === block.id ? null : block.id)}>
                            ⠿ {BLOCK_TYPES[block.type]?.label ?? block.type}
                        </button>
                        <button aria-label="Move up" onClick={() => move(i, i - 1)}>↑</button>
                        <button aria-label="Move down" onClick={() => move(i, i + 1)}>↓</button>
                        <button onClick={() => change(blocks.map((b) => (b.id === block.id ? { ...b, hidden: !b.hidden } : b)))}>{block.hidden ? "Show" : "Hide"}</button>
                        <button onClick={() => change([...blocks.slice(0, i + 1), { ...structuredClone(block), id: crypto.randomUUID() }, ...blocks.slice(i + 1)])}>Duplicate</button>
                        <button className="text-red-700" onClick={() => confirm("Delete this section?") && change(blocks.filter((b) => b.id !== block.id))}>Delete</button>
                    </div>
                    {open === block.id && (
                        <div className="border-t border-[#e8e2dc] p-4 space-y-4">
                            {BLOCK_TYPES[block.type]?.fields.map((f) => (
                                <FieldInput key={f.key} field={f} value={block.data[f.key]}
                                    onChange={(v) => change(blocks.map((b) => (b.id === block.id ? { ...b, data: { ...b.data, [f.key]: v } } : b)))} />
                            ))}
                        </div>
                    )}
                </div>
            ))}
            <label className="block text-sm font-bold">Add a section
                <select className="input-premium w-full mt-1" value="" onChange={(e) => e.target.value && add(e.target.value)}>
                    <option value="">Choose…</option>
                    {Object.entries(BLOCK_TYPES).map(([key, t]) => <option key={key} value={key}>{t.label}</option>)}
                </select>
            </label>
        </div>
    );
}
