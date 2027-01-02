import Link from "next/link";
import { getArticles } from "@/lib/cms";

export const revalidate = 60;
export const metadata = { title: "Articles" };

export default async function ArticlesPage() {
    const posts = await getArticles();
    return (
        <div className="fx"><section className="fx-section"><div className="fx-wrap">
            <h1 className="fx-h2">Articles</h1>
            {posts.length === 0 && <p>No articles published yet.</p>}
            <div className="fx-cards">{posts.map((a) => (
                <Link className="fx-card" href={`/articles/${a.slug}`} key={a.id}>
                    {a.coverUrl && <img src={a.coverUrl} alt="" />}
                    <h3>{a.title}</h3><p>{a.excerpt}</p>
                </Link>
            ))}</div>
        </div></section></div>
    );
}
