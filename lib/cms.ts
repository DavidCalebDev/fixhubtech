import "server-only";
import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { articles, portfolioItems, products, sitePages } from "@/db/schema";

/** Public reads fall back to defaults so the site still renders without the database. */
async function safe<T>(query: () => Promise<T>, fallback: T): Promise<T> {
    try { return await query(); } catch (error) { console.error("CMS read failed:", error); return fallback; }
}

const SHALIACH = { id: "shaliach", slug: "shaliach", name: "Shaliach", tagline: "Find prospects, manage conversations and track leads.", imageUrl: null as string | null, url: null as string | null, category: "Lead generation", stage: "Live" };

export const getPage = (slug: string) =>
    safe(async () => (await db.select().from(sitePages).where(eq(sitePages.slug, slug)))[0] ?? null, null);

export const getProducts = () =>
    safe(async () => {
        const all = await db.select().from(products).orderBy(asc(products.sortOrder));
        return all.length ? all.filter((p) => p.isPublished) : [SHALIACH];
    }, [SHALIACH]);

export const getArticles = (limit = 50) =>
    safe(() => db.select().from(articles).where(eq(articles.status, "published")).orderBy(desc(articles.publishedAt)).limit(limit), []);

export const getArticle = (slug: string) =>
    safe(async () => (await db.select().from(articles).where(and(eq(articles.slug, slug), eq(articles.status, "published"))))[0] ?? null, null);

const WORK = [
    { title: "House of Jesse", summary: "Room bookings, guest records and admin." },
    { title: "Davora", summary: "AI-powered mobile app." },
    { title: "Ite Nnem", summary: "Digital menu and ordering." },
].map((w) => ({ ...w, slug: "", screenshots: [] as string[] }));

export const getWork = () =>
    safe(async () => {
        const rows = await db.select().from(portfolioItems).where(eq(portfolioItems.status, "published")).orderBy(desc(portfolioItems.createdAt)).limit(3);
        return rows.length ? rows.map((r) => ({ title: r.title, summary: r.summary ?? "", slug: r.slug, screenshots: r.screenshots ?? [] })) : WORK;
    }, WORK);
