import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { RecordForm } from "@/components/admin/cms/record-form";
import { db } from "@/db";
import { products } from "@/db/schema";
import { Field } from "@/lib/blocks";
import { deleteProduct, saveProduct } from "../actions";

export const dynamic = "force-dynamic";

const FIELDS: Field[] = [
    { key: "name", label: "Name" },
    { key: "tagline", label: "What it does", kind: "textarea" },
    { key: "category", label: "Category (for example Fintech)" },
    { key: "stage", label: "Stage", kind: "select", options: ["In development", "Live"] },
    { key: "url", label: "Website link" },
    { key: "imageUrl", label: "Screenshot", kind: "image" },
    { key: "sortOrder", label: "Order (lowest first)" },
    { key: "visibility", label: "Visibility", kind: "select", options: ["hidden", "published"] },
];

export default async function EditProduct({ params }: { params: { id: string } }) {
    const isNew = params.id === "new";
    const row = isNew ? null : (await db.select().from(products).where(eq(products.id, params.id)))[0];
    if (!isNew && !row) notFound();
    return <RecordForm fields={FIELDS} initial={{ ...(row ?? {}), visibility: row?.isPublished ? "published" : "hidden" }} save={saveProduct.bind(null, row?.id ?? null)} remove={row ? deleteProduct.bind(null, row.id) : undefined} />;
}
