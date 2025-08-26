import { db } from "@/lib/db";
import { collections } from "@/lib/db/schema";
import { asc } from "drizzle-orm";

export async function getAllCollections() {
  // Adjust fields as needed for your UI
  return db.select().from(collections).orderBy(asc(collections.createdAt));
}
