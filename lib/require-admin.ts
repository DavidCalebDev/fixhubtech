import "server-only";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

/** Server actions are public endpoints; the admin layout does not protect them. */
export async function requireAdmin() {
    const user = await currentUser();
    if (user) {
        const [row] = await db.select().from(users).where(eq(users.clerkId, user.id));
        if (row && (row.role === "admin" || row.role === "super_admin")) return row;
    }
    throw new Error("Not authorised");
}
