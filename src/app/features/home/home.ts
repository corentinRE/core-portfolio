import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Hero } from './sections/hero/hero';
import { SectionHeading } from 'core-ui';
import { Services } from './sections/services/services';
import { Projects } from './sections/projects/projects';
import { Method } from './sections/method/method';

@Component({
  selector: 'app-home',
  imports: [Hero, SectionHeading, Services, Projects, Method],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}