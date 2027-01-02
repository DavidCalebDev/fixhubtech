import Link from "next/link";
import { QuickBriefForm } from "@/components/marketing/quick-brief-form";
import { Block, safeHref } from "@/lib/blocks";
import { getArticles, getProducts, getWork } from "@/lib/cms";
import { Hero3D } from "./hero-3d";
import { RichText } from "./rich-text";

const initials = (name = "") => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

async function BlockView({ block }: { block: Block }) {
    const d = block.data;
    const shell = (children: React.ReactNode, extra = "") => (
        <section className={`fx-section fx-${d.theme || "light"} ${extra}`}><div className="fx-wrap">{children}</div></section>
    );
    const title = d.heading ? <h2 className="fx-h2 fx-reveal">{d.heading}</h2> : null;

    switch (block.type) {
        case "hero":
            return shell(
                <>
                    <div className="fx-hero">
                        <h1>{d.heading}</h1>
                        <div>
                            <p>{d.text}</p>
                            {d.buttonText && <Link className="fx-btn" href={safeHref(d.buttonLink)}>{d.buttonText}<b>↗</b></Link>}
                        </div>
                    </div>
                    <Hero3D labels={String(d.modules ?? "").split(",").map((s: string) => s.trim()).filter(Boolean)} />
                </>,
            );
        case "platform":
            return (
                <section className="fx-section fx-blue"><div className="fx-wrap">
                    {title}
                    <p className="fx-lead">{d.text}</p>
                    <div className="fx-screen">
                        <div className="fx-panel fx-fly-up">
                            <div className="fx-row"><strong>Risk register</strong><span /><small>Example, sample data</small></div>
                            {[["Payment records don't match", "Finance", "High"], ["Backup not tested", "IT", "Medium"], ["Access not reviewed", "Admin", "Low"]].map((r) => (
                                <div className="fx-row" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><strong>{r[2]}</strong></div>
                            ))}
                        </div>
                        <div className="fx-chip fx-fly-left"><small>Owner assigned</small><strong>Finance team</strong></div>
                        <div className="fx-chip fx-fly-right"><small>Next action</small><strong>Reconcile today</strong></div>
                    </div>
                </div></section>
            );
        case "statement":
            return shell(<p className="fx-statement fx-reveal">{d.text}</p>);
        case "capabilities":
            return shell(<>{title}<div className="fx-grid">{(d.items ?? []).map((c: any, i: number) => <div className="fx-cell fx-reveal" key={i}><h3>{c.title}</h3><p>{c.text}</p></div>)}</div></>);
        case "products": {
            const list = await getProducts();
            if (!list.length) return null;
            return shell(<>{title}<p className="fx-lead">{d.text}</p><div className="fx-cards">{list.map((p) => (
                <article className="fx-card fx-reveal" key={p.id}>
                    {p.imageUrl && <img src={p.imageUrl} alt={`${p.name} screenshot`} />}
                    <small>{[p.category, p.stage].filter(Boolean).join(" · ")}</small>
                    <h3>{p.name}</h3>
                    <p>{p.tagline}</p>
                    {p.url && <a href={safeHref(p.url)}>Visit {p.name} ↗</a>}
                </article>
            ))}</div></>);
        }
        case "work": {
            const work = await getWork();
            return shell(<>{title}<div className="fx-cards">{work.map((w) => (
                <article className="fx-reveal" key={w.title}>
                    {w.screenshots[0] ? <img className="fx-shot" src={w.screenshots[0]} alt={`${w.title} screenshot`} /> : <div className="fx-shot">{w.title}</div>}
                    <h3>{w.slug ? <Link href={`/portfolio/${w.slug}`}>{w.title} ↗</Link> : w.title}</h3>
                    <p>{w.summary}</p>
                </article>
            ))}</div></>);
        }
        case "story":
            return shell(<div className="fx-split">
                <div>{title}<RichText source={d.body} /></div>
                {d.image && <img className="fx-photo" src={d.image} alt={d.heading || "Founders"} />}
            </div>);
        case "founders":
            return shell(<>{title}<div className="fx-cards">{(d.items ?? []).map((p: any, i: number) => (
                <article className="fx-person fx-reveal" key={i}>
                    {p.photo ? <img className="fx-photo" src={p.photo} alt={p.name} /> : <div className="fx-photo fx-initials" aria-hidden="true">{initials(p.name)}</div>}
                    <h3>{p.name}</h3><small>{p.role}</small>
                    <RichText source={p.bio} />
                </article>
            ))}</div></>);
        case "articles": {
            const posts = await getArticles(3);
            if (!posts.length) return null;
            return shell(<>{title}<div className="fx-cards">{posts.map((a) => (
                <Link className="fx-card fx-reveal" href={`/articles/${a.slug}`} key={a.id}>
                    {a.coverUrl && <img src={a.coverUrl} alt="" />}
                    <h3>{a.title}</h3><p>{a.excerpt}</p>
                </Link>
            ))}</div></>);
        }
        case "richtext":
            return shell(<div className={d.align === "center" ? "fx-center" : "fx-narrow"}>{title}<RichText source={d.body} /></div>);
        case "image":
            return d.image ? shell(<img className="fx-wide fx-reveal" src={d.image} alt={d.alt || ""} />) : null;
        case "faq":
            return shell(<>{title}<div className="fx-faq">{(d.items ?? []).map((f: any, i: number) => <details key={i} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></>);
        case "brief":
            return shell(<>{title}<p className="fx-lead">{d.text}</p><div className="fx-form"><QuickBriefForm /></div></>);
        case "cta":
            return shell(<div className="fx-cta">{title}{d.buttonText && <a className="fx-btn fx-btn-light" href={safeHref(d.buttonLink)}>{d.buttonText}<b>↗</b></a>}</div>);
        default:
            return null;
    }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
    return <div className="fx">{blocks.filter((b) => !b.hidden).map((b) => <BlockView key={b.id} block={b} />)}</div>;
}
