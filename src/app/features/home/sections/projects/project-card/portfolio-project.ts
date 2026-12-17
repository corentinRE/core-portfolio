export type ProjectVisual = 'application' | 'data' | 'learning';

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  contribution: string;
  technologies: readonly string[];
  visual: ProjectVisual;
  visualLabel: string;
  visualSubtitle: string;
}