import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'input[type=file][coreUiDropzone]',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dropzone.html',
  styleUrl: './dropzone.scss',
})
export class UiDropzone {}
