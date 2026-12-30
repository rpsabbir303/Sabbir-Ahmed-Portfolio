"use client";

import type { PortfolioFilter, PortfolioFilterId } from "@/data/portfolio-filters";

type PortfolioFiltersProps = {
  filters: Array<PortfolioFilter & { count: number }>;
  activeFilter: PortfolioFilterId;
  onChange: (filterId: PortfolioFilterId) => void;
};

export function PortfolioFilters({
  filters,
  activeFilter,
  onChange,
}: PortfolioFiltersProps) {
  return (
    <div className="portfolio-filters" role="tablist" aria-label="Project categories">
      {filters.map((filter) => {
        const selected = filter.id === activeFilter;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={selected}
            className={selected ? "is-active" : undefined}
            onClick={() => onChange(filter.id)}
          >
            <span>{filter.label}</span>
            <span className="portfolio-filters__count">{filter.count}</span>
          </button>
        );
      })}
    </div>
  );
}
