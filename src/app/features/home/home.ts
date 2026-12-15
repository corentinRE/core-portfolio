import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { Hero } from './sections/hero/hero';
import { SectionHeading } from '../../design-system/molecules/section-heading/section-heading';

@Component({
  selector: 'app-home',
  imports: [Hero, SectionHeading],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}