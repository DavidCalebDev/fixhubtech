import { Fragment } from "react";
import { safeHref } from "@/lib/blocks";

function inline(line: string) {
    return line.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) return <a key={i} href={safeHref(link[2])}>{link[1]}</a>;
        if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
        return <Fragment key={i}>{part}</Fragment>;
    });
}

/** Small, safe subset of Markdown: ## headings, - lists, **bold**, [links](url), ![images](url). */
export function RichText({ source }: { source?: string }) {
    const chunks = (source ?? "").replace(/\r/g, "").split(/\n{2,}/).filter((c) => c.trim());
    return (
        <div className="fx-prose">
            {chunks.map((chunk, i) => {
                const img = chunk.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
                if (img) return <img key={i} src={safeHref(img[2])} alt={img[1]} />;
                if (chunk.startsWith("### ")) return <h3 key={i}>{chunk.slice(4)}</h3>;
                if (chunk.startsWith("## ")) return <h2 key={i}>{chunk.slice(3)}</h2>;
                const lines = chunk.split("\n");
                if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.slice(2))}</li>)}</ul>;
                return <p key={i}>{lines.map((l, j) => <Fragment key={j}>{j > 0 && <br />}{inline(l)}</Fragment>)}</p>;
            })}
        </div>
    );
}
