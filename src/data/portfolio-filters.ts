import type { Project, ProjectCategory } from "@/types/project";

export type PortfolioFilterId = "all" | "mobile" | "web" | "marketplace";

export type PortfolioFilter = {
  id: PortfolioFilterId;
  label: string;
  categories: ProjectCategory[] | null;
};

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  { id: "all", label: "All Projects", categories: null },
  {
    id: "mobile",
    label: "Mobile Applications",
    categories: ["Mobile App", "Ride Sharing", "Electric Vehicle"],
  },
  {
    id: "web",
    label: "Web Applications",
    categories: ["Healthcare Platform", "Automotive Platform"],
  },
  {
    id: "marketplace",
    label: "Marketplace",
    categories: ["Automotive Platform"],
  },
];

export function projectMatchesFilter(
  project: Project,
  filterId: PortfolioFilterId
): boolean {
  const filter = PORTFOLIO_FILTERS.find((item) => item.id === filterId);
  if (!filter || !filter.categories) return true;
  return filter.categories.includes(project.category);
}

export function getPortfolioFilterCount(
  projects: Project[],
  filterId: PortfolioFilterId
): number {
  return projects.filter((project) => projectMatchesFilter(project, filterId))
    .length;
}

export function getAvailablePortfolioFilters(projects: Project[]): PortfolioFilter[] {
  return PORTFOLIO_FILTERS.filter(
    (filter) => getPortfolioFilterCount(projects, filter.id) > 0
  );
}
