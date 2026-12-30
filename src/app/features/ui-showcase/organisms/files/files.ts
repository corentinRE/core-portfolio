import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiBox, UiStack, UiFileDrop, UiText } from 'core-ui';

@Component({
  selector: 'app-demo-files',
  imports: [UiBox, UiStack, UiFileDrop, UiText],
  templateUrl: './files.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilesDemo {}
