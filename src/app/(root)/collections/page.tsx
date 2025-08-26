import React from "react";
import { Card } from "@/components";
import { getAllCollectionsWithImage } from "@/lib/actions/collectionsWithImage";

// You may need to implement getAllCollections or adjust import as per your data fetching logic

const CollectionsPage = async () => {
  const collections = await getAllCollectionsWithImage();

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section aria-labelledby="collections" className="pb-12">
        <h2 id="collections" className="mb-6 text-heading-3 text-dark-900">
          Collections
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.length === 0 ? (
            <div className="rounded-lg border border-light-300 p-8 text-center">
              <p className="text-body text-dark-700">No collections found.</p>
            </div>
          ) : (
            collections.map((col) => (
              <Card
                key={col.id}
                title={col.name}
                subtitle={col.slug}
                imageSrc={col.imageSrc || "/feature.png"}
                // Add more props as needed
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default CollectionsPage;
