"use client";

import { useMemo, useState } from "react";
import { liveProductGroups, liveProducts } from "@/data/products";
import { ProjectThumbnailMedia } from "@/components/portfolio/ProjectThumbnail";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { shouldShowStoreBadges } from "@/lib/project-store-links";
import type { LiveProductGroup } from "@/types/project";

type FilterId = "all" | LiveProductGroup;

export function LiveProductShowcase() {
  const [filter, setFilter] = useState<FilterId>("all");

  const products = useMemo(() => {
    if (filter === "all") return liveProducts;
    return liveProducts.filter((product) => product.group === filter);
  }, [filter]);

  return (
    <div>
      <div className="resume-product-filters" role="tablist" aria-label="Product categories">
        {liveProductGroups.map((group) => {
          const selected = filter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`resume-product-filter${selected ? " resume-product-filter--active" : ""}`}
              onClick={() => setFilter(group.id)}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      <div className="resume-featured-grid resume-product-grid">
        {products.map((product) => {
          const href = product.href?.trim();
          return (
            <article key={product.id} className="resume-featured-card">
              <div className="resume-featured-card__media">
                <ProjectThumbnailMedia
                  project={{
                    thumbnail: product.thumbnail,
                    title: product.name,
                    accent: product.accent,
                    category: product.group === "mobile" ? "Mobile App" : "Web App",
                    slug: product.id,
                    dribbbleUrl: href,
                  }}
                  sizes="(max-width:768px) 100vw, 50vw"
                  showOverlay={false}
                />
              </div>
              <div className="resume-featured-card__body">
                <p className="resume-featured-card__category">
                  {product.category} · {product.platform}
                </p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-featured-card__link"
                  >
                    View Product
                  </a>
                ) : null}
                {shouldShowStoreBadges({
                  category: product.group === "mobile" ? "Mobile App" : "Web App",
                  appStoreUrl: product.appStoreUrl,
                  playStoreUrl: product.playStoreUrl,
                }) && (product.appStoreUrl || product.playStoreUrl) ? (
                  <div className="resume-product-stores">
                    <StoreBadges
                      appStoreUrl={product.appStoreUrl}
                      playStoreUrl={product.playStoreUrl}
                    />
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
