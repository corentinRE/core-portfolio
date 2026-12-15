import { Component } from '@angular/core';
import { Button } from '../../design-system/atoms/button/button';
import { SectionHeading } from '../../design-system/molecules/section-heading/section-heading';

@Component({
  imports: [Button, SectionHeading],
  selector: 'app-ui-showcase',
  styleUrl: './ui-showcase.scss',
  templateUrl: './ui-showcase.html',
})
export class UiShowcase {}
