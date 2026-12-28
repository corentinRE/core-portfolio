import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';
import { Container } from '../../../../design-system/layout/container/container';

interface MethodStep {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

@Component({
  selector: 'app-method',
  imports: [Container],
  templateUrl: './method.html',
  styleUrl: './method.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Method {
  readonly steps: readonly MethodStep[] = [
    {
      number: '01',
      title: 'Comprendre',
      description:
        'Échanger sur vos idées, vos objectifs et les besoins réels de vos utilisateurs.',
      outcome: 'Des objectifs et des priorités clarifiés.',
    },
    {
      number: '02',
      title: 'Concevoir',
      description:
        'Imaginer les interfaces, organiser les fonctionnalités et choisir une approche technique adaptée.',
      outcome: 'Une direction cohérente pour le projet.',
    },
    {
      number: '03',
      title: 'Développer',
      description:
        'Donner vie à la solution, avancer progressivement et tester les fonctionnalités.',
      outcome: 'Une solution fonctionnelle et vérifiée.',
    },
    {
      number: '04',
      title: 'Faire évoluer',
      description:
        'Préparer la mise en ligne, recueillir les retours et identifier les améliorations futures.',
      outcome: 'Un projet prêt à évoluer.',
    },
  ];
}