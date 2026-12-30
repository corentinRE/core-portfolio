import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiBox, UiStack, UiDropzone, UiDivider, UiSkeleton } from 'core-ui';

@Component({
  selector: 'app-demo-dropzone',
  imports: [UiBox, UiStack, UiDropzone, UiDivider, UiSkeleton],
  templateUrl: './dropzone.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropzoneDemo {}
