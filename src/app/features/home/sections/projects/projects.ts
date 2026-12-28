import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { SectionHeading } from '../../../../design-system/molecules/section-heading/section-heading';
import { ProjectCard } from './project-card/project-card';
import { Container } from '../../../../design-system/layout/container/container';
import type { PortfolioProject } from './project-card/portfolio-project';

@Component({
  selector: 'app-projects',
  imports: [SectionHeading, ProjectCard, Container],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly projects: readonly PortfolioProject[] = [
    {
      id: 'kfet',
      title: 'KFet',
      category: 'Projet étudiant · Travail de groupe',
      description:
        'Application de gestion de cafétéria : commandes, comptes, événements et notifications.',
      contribution:
        "Contribution à plusieurs parties de l'application, au sein d'une équipe.",
      technologies: ['Angular', '.NET', 'SQL Server'],
      visual: 'application',
      visualLabel: 'KFet',
      visualSubtitle: 'Application Full Stack',
    },
    {
      id: 'bizzreport',
      title: 'BizzReport',
      category: "Stage · Projet de fin d'études",
      description:
        'Centralisation de données métiers dans un Data Warehouse pour produire des rapports de suivi.',
      contribution:
        "Travail sur l'intégration des données, leur modélisation et la restitution Power BI.",
      technologies: ['SQL Server', 'SSIS', 'Power BI'],
      visual: 'data',
      visualLabel: 'BizzReport',
      visualSubtitle: 'Business Intelligence',
    },
    {
      id: 'weather-dashboard',
      title: 'Weather Dashboard',
      category: "Projet personnel d'apprentissage",
      description:
        "Tableau de bord météo utilisant une API externe, développé avec Angular.",
      contribution:
        "Projet réalisé à partir d'un tutoriel, avec adaptations et personnalisation.",
      technologies: ['Angular', 'TypeScript', 'API'],
      visual: 'learning',
      visualLabel: 'Weather UI',
      visualSubtitle: 'Apprentissage & API',
    },
  ];
}