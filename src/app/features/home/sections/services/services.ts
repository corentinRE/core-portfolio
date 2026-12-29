import {
  ChangeDetectionStrategy,
  Component,
} from '@angular/core';

import { SectionHeading } from 'core-ui';
import { ServiceCard } from './service-card/service-card';
import { Container } from 'core-ui';

@Component({
  selector: 'app-services',
  imports: [SectionHeading, ServiceCard, Container],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {}