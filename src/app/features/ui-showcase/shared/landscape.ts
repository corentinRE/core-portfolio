import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-demo-landscape',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './landscape.html',
  styles: [':host,svg{display:block;width:100%}svg{height:auto}'],
})
export class Landscape {
  protected readonly firs = Array.from({ length: 65 }, (_, i) => {
    const x = i * 13 - 10;
    const y = 316 - (x < 400 ? (400 - x) * 0.17 : (x - 400) * 0.23) + Math.cos(i * 0.52) * 6;
    const scale =
      (0.13 + (0.5 + 0.5 * Math.sin(i * 9.41)) * 0.56) * (0.4 + Math.abs(x - 370) / 425);
    return 'translate(' + x + ' ' + y + ') scale(' + scale + ')';
  });
}
