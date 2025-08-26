import { db } from "@/lib/db";
import { collections, productCollections, productImages } from "@/lib/db/schema";
import { asc, eq, and } from "drizzle-orm";

export async function getAllCollectionsWithImage() {
  // Get all collections
  const allCollections = await db.select().from(collections).orderBy(asc(collections.createdAt));

  // For each collection, get the first product and its primary image
  const results = [];
  for (const col of allCollections) {
    // Find a product in this collection
    const prodCol = await db.select().from(productCollections).where(eq(productCollections.collectionId, col.id)).limit(1);
    let imageSrc = null;
    if (prodCol.length > 0) {
      const prodId = prodCol[0].productId;
      const img = await db.select().from(productImages).where(and(eq(productImages.productId, prodId), eq(productImages.isPrimary, true))).limit(1);
      if (img.length > 0) imageSrc = img[0].url;
    }
    results.push({ ...col, imageSrc });
  }
  return results;
}
