import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RichText } from "@/components/site/rich-text";
import { getArticle } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const a = await getArticle(params.slug);
    return a ? { title: a.title, description: a.excerpt ?? undefined } : {};
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
    const a = await getArticle(params.slug);
    if (!a) notFound();
    return (
        <div className="fx"><article className="fx-section"><div className="fx-wrap"><div className="fx-narrow" style={{ margin: "0 auto" }}>
            <h1 className="fx-h2">{a.title}</h1>
            <p className="fx-lead">{[a.author, a.publishedAt?.toLocaleDateString("en-GB", { dateStyle: "long" })].filter(Boolean).join(" · ")}</p>
            {a.coverUrl && <img src={a.coverUrl} alt="" style={{ marginBottom: 28 }} />}
            <RichText source={a.body} />
        </div></div></article></div>
    );
}
