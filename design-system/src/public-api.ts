/** Entrée publique de CoRe UI. Les composants internes importent leurs dépendances directement. */
export type { UiTone } from './lib/foundations/tone';

// Atomes
export {
  Button,
  Button as UiButton,
  type ButtonSize,
  type ButtonVariant,
} from './lib/atoms/button/button';
export { UiAvatar } from './lib/atoms/avatar/avatar';
export { UiBadge } from './lib/atoms/badge/badge';
export { UiCheck } from './lib/atoms/check/check';
export { UiChip } from './lib/atoms/chip/chip';
export { UiDivider } from './lib/atoms/divider/divider';
export { UiDropzone } from './lib/atoms/dropzone/dropzone';
export { UiInput } from './lib/atoms/input/input';
export { UiProgress } from './lib/atoms/progress/progress';
export { UiRange } from './lib/atoms/range/range';
export { UiSelect } from './lib/atoms/select/select';
export { UiSkeleton } from './lib/atoms/skeleton/skeleton';
export { UiSwitch } from './lib/atoms/switch/switch';
export { UiText } from './lib/atoms/text/text';
export { UiTextarea } from './lib/atoms/textarea/textarea';

// Mise en page
export { UiBox } from './lib/layout/box/box';
export { Container } from './lib/layout/container/container';
export { UiGrid } from './lib/layout/grid/grid';
export { UiStack } from './lib/layout/stack/stack';

// Molécules
export { UiCard } from './lib/molecules/card/card';
export { UiDisclosure } from './lib/molecules/disclosure/disclosure';
export { UiDropdown, type UiDropdownOption } from './lib/molecules/dropdown/dropdown';
export { UiField } from './lib/molecules/field/field';
export { UiNotice } from './lib/molecules/notice/notice';
export { UiPagination } from './lib/molecules/pagination/pagination';
export {
  SectionHeading,
  type HeadingAlign,
  type HeadingLevel,
} from './lib/molecules/section-heading/section-heading';
export { UiTabs, UiTab } from './lib/molecules/tabs/tabs';

// Organismes
export { UiDialog } from './lib/organisms/dialog/dialog';
export { UiFileDrop } from './lib/organisms/file-drop/file-drop';

// Compatibilité avec l’entrée historique générée par Angular CLI.
export { CoreUi } from './lib/core-ui';
