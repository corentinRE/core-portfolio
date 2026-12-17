import { TestBed } from '@angular/core/testing';

import { ProjectCard } from './project-card';
import type { PortfolioProject } from './portfolio-project';

describe('ProjectCard', () => {
  const project: PortfolioProject = {
    id: 'kfet',
    title: 'KFet',
    category: 'Projet de groupe',
    description: 'Application de gestion de cafétéria.',
    contribution: "Travail d'équipe.",
    technologies: ['Angular', '.NET', 'SQL Server'],
    visual: 'application',
    visualLabel: 'KFet',
    visualSubtitle: 'Application Full Stack',
  };

  it('should render a project and its technologies', () => {
    const fixture = TestBed.createComponent(ProjectCard);

    // L'input est obligatoire : le définir avant detectChanges
    fixture.componentRef.setInput('project', project);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h3')?.textContent?.trim())
      .toBe('KFet');

    expect(
      element.querySelectorAll('.project-card__technologies li').length
    ).toBe(3);

    expect(element.textContent).toContain('Travail');
  });

  it('should apply the data visual for a BI project', () => {
    const fixture = TestBed.createComponent(ProjectCard);

    fixture.componentRef.setInput('project', {
      ...project,
      visual: 'data',
    });

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;

    expect(
      element.querySelector('.project-card__visual--data')
    ).not.toBeNull();
  });
});