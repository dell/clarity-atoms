/**
 * clarity-atoms — public API surface.
 *
 * This barrel is the single entry point consumed when the library is
 * published to NPM (see `module`/`exports` in package.json). Everything a
 * consumer is meant to use — components, hooks, composition primitives,
 * theming and types — is re-exported here.
 *
 * Conventions:
 *  - Value exports (components/hooks/functions/constants) use `export { ... }`.
 *  - Type-only exports use `export type { ... }` — REQUIRED because the build
 *    runs with `isolatedModules: true`; a value-style re-export of a type
 *    breaks the Babel/tsc isolated-module build.
 *  - Internal helpers (styling `css` constants, DialogContext, animation /
 *    position / DOM utilities, dropdown positioning `strategy`, DatePickerHead)
 *    are intentionally NOT re-exported to keep the public surface focused.
 */

/* ------------------------------------------------------------------ *
 * Form controls
 * ------------------------------------------------------------------ */

export { Button } from './Button';
export type { ButtonProps, ButtonVariant, ButtonType } from './Button';

export { Checkbox, SVGCheckbox } from './Checkbox';
export type { CheckboxProps, SVGCheckboxProps } from './Checkbox';

export { Radio } from './Radio';
export type { RadioProps, RadioNode, RadioGroupProp } from './Radio';

export { TextField } from './TextField';
export type { TextFieldProps } from './TextField';

export { Textarea } from './Textarea';
export type { TextareaProps } from './Textarea';

export { Switch } from './Switch';
export type { SwitchProps } from './Switch';

export { Spinner } from './Spinner';
export type { SpinnerProps, SpinnerSize } from './Spinner';

export { Tooltip } from './Tooltip';
export type { TooltipProps, TooltipPlacement } from './Tooltip';

/* ------------------------------------------------------------------ *
 * Date & time
 * ------------------------------------------------------------------ */

export { Calendar } from './DateTime/Calendar';
export type { CalendarProps } from './DateTime/Calendar';

export { DatePicker } from './DateTime/DatePicker';
export type { DatePickerProps } from './DateTime/DatePicker';

export { DayPicker } from './DateTime/DayPicker';
export type { DayPickerProps, DayPickerRef } from './DateTime/DayPicker';

export { MonthPicker } from './DateTime/MonthPicker';
export type { MonthPickerProps } from './DateTime/MonthPicker';

export { YearPicker } from './DateTime/YearPicker';
export type { YearPickerProps } from './DateTime/YearPicker';

// Calendar algorithms — expose the reusable hooks + month labels so consumers
// can build custom date UIs (per the library's composition goal).
export { useCalendar, useDays, months } from './DateTime/useCalendar';
export type {
  YearMonth,
  DayInfo,
  MonthInfo,
  YearInfo,
  UseCalendarProps,
  UseCalendarState,
  UseDaysProps,
} from './DateTime/useCalendar';

export { useRovingIndex } from './DateTime/useRoving';
export type { RovingIndex, RovingIndexOptions } from './DateTime/useRoving';

/* ------------------------------------------------------------------ *
 * Overlays — Dialog
 * ------------------------------------------------------------------ */

export { Dialog } from './Dialog/Dialog';
export type { DialogProps } from './Dialog/Dialog';

export { useDialog } from './Dialog/dialogHook';
export type { DialogStrategy } from './Dialog/dialogHook';

/* ------------------------------------------------------------------ *
 * Dropdown (headless hooks)
 * ------------------------------------------------------------------ */

export { useDropdown } from './Dropdown/useDropdown';
export type { UseDropdownProps, UseDropdownHook } from './Dropdown/useDropdown';

export { useDropdownSurface } from './Dropdown/useDropdownSurface';
export type { UseSurfaceHookProps } from './Dropdown/useDropdownSurface';

/* ------------------------------------------------------------------ *
 * List
 * ------------------------------------------------------------------ */

export { ListItem, Divider } from './List/ListItem';
export type { ListItemProps } from './List/ListItem';

export { useList } from './List/useList';
// NOTE: `useList` also exports an interface named `ListItem`, which collides
// with the `ListItem` COMPONENT above. It is re-exported here as `ListItemBase`
// to keep both reachable without shadowing the component.
export type {
  ListItem as ListItemBase,
  ListValue,
  UseListProps,
  UseList,
} from './List/useList';

/* ------------------------------------------------------------------ *
 * Select
 * ------------------------------------------------------------------ */

export { SimpleSelect } from './Select/SimpleSelect';
export type { SimpleSelectProps, SelectListItem } from './Select/SimpleSelect';

export { useSelect } from './Select/useSelect';
export type { UseSelectProps, UseSelectHook } from './Select/useSelect';

/* ------------------------------------------------------------------ *
 * Surface system
 * ------------------------------------------------------------------ */

export { Surface, useSurface } from './surface/Surface';
export type { SurfaceProps, UseSurfaceHook } from './surface/Surface';

export { Layer } from './surface/Layer';
export type { LayerProps } from './surface/Layer';

/* ------------------------------------------------------------------ *
 * Portals
 * ------------------------------------------------------------------ */

export { Portal } from './portal/Portal';
export type { PortalProps } from './portal/Portal';

export { PortalIntoBody } from './portal/PortalIntoBody';
export type { PortalIntoBodyProps } from './portal/PortalIntoBody';

/* ------------------------------------------------------------------ *
 * Icons
 * ------------------------------------------------------------------ */

export { SVGIcon } from './icons/SVGIcon';
export type { SVGIconProps, IconType } from './icons/SVGIcon';

// The built-in icon registry, exposed as a namespace: `icons.close`, etc.
export * as icons from './icons/icons';

/* ------------------------------------------------------------------ *
 * Theming
 * ------------------------------------------------------------------ */

export { setupTheme } from './Theme';
export type { Theme } from './Theme';

// Default palette constants (the current Clarity defaults). Useful as seed
// values when building a theme.
export { primary, border, borderSecondary } from './color';

/* ------------------------------------------------------------------ *
 * Composition primitives & utility hooks
 * ------------------------------------------------------------------ */

export { useMediaQuery } from './hooks';

export { setRef, useLatestRef } from './helper/preact';

export { makeKeyboardHandler, prevent } from './util/keyboard';
export type { KeyboardHandlerProps } from './util/keyboard';
