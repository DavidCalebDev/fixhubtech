import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { RecordForm } from "@/components/admin/cms/record-form";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { Field } from "@/lib/blocks";
import { deleteArticle, saveArticle } from "../actions";

export const dynamic = "force-dynamic";

const FIELDS: Field[] = [
    { key: "title", label: "Title" },
    { key: "slug", label: "Web address (optional)" },
    { key: "excerpt", label: "Short summary", kind: "textarea" },
    { key: "coverUrl", label: "Cover image", kind: "image" },
    { key: "body", label: "Article (## heading, - list, **bold**, [link](url), ![image](url))", kind: "textarea" },
    { key: "author", label: "Author" },
    { key: "status", label: "Status", kind: "select", options: ["draft", "published"] },
];

export default async function EditArticle({ params }: { params: { id: string } }) {
    const isNew = params.id === "new";
    const row = isNew ? null : (await db.select().from(articles).where(eq(articles.id, params.id)))[0];
    if (!isNew && !row) notFound();
    return <RecordForm fields={FIELDS} initial={{ ...(row ?? {}) }} save={saveArticle.bind(null, row?.id ?? null)} remove={row ? deleteArticle.bind(null, row.id) : undefined} />;
}
