import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Hero } from './sections/hero/hero';
import { SectionHeading } from '../../design-system/molecules/section-heading/section-heading';
import { Services } from './sections/services/services';
import { Projects } from './sections/projects/projects';

@Component({
  selector: 'app-home',
  imports: [Hero, SectionHeading, Services, Projects],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}