# @dell/clarity-atoms

[![npm](https://img.shields.io/npm/v/@dell/clarity-atoms.svg)](https://www.npmjs.com/package/@dell/clarity-atoms)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](./LICENSE)

A lightweight [Preact](https://preactjs.com/) component library for building
enterprise web UIs, aligned with the [Dell ISG Design System (IDS)](https://ids.dell.com/home).

The library favours **composition** over configuration: it ships ready-to-use
components _and_ the headless hooks/algorithms behind them, so you can build your
own design system on top without piercing into the DOM.

> **Status:** pre-release (`0.x`). The public API may change until `1.0.0`.

## Features

- 🧩 **Composable** — use the components, or drop down to the headless hooks
  (`useDropdown`, `useSelect`, `useCalendar`, `useList`, …).
- 🎨 **Themeable** — a single `setupTheme()` call drives everything through CSS
  variables.
- 📦 **Tree-shakeable** — ESM-only, side-effect free.
- 🔤 **Typed** — ships complete TypeScript declarations.
- 🪶 **Small** — built on Preact, Emotion, Motion and RxJS.

## Installation

```bash
npm install @dell/clarity-atoms
```

`preact` is a **peer dependency** — install it alongside (a single Preact
instance must be shared with your app):

```bash
npm install preact
```

> This is an **ESM-only** package. It is designed to be consumed through a
> bundler (Vite, webpack, Rollup, Parcel) or a modern Node ESM environment.

## Quick start

```tsx
import { render } from 'preact';
import { setupTheme, Button } from '@dell/clarity-atoms';

// Configure the theme once, at app startup.
setupTheme({
  primary: '#0672CB',
  primaryComp: '#FFFFFF',
  border: '#8F9299',
  borderLight: '#C3C5C9',
  disabled: '#9EA2A8',
  disabledLight: '#D6D8DB',
});

function App() {
  return (
    <>
      <Button variant="solid" onClick={() => alert('Clicked')}>Buy now</Button>
      <Button variant="outline">Cancel</Button>
      <Button variant="flat">Learn more</Button>
    </>
  );
}

render(<App />, document.getElementById('root')!);
```

## Components & hooks

Everything is imported from the package root:

```tsx
import { DatePicker, SimpleSelect, Dialog } from '@dell/clarity-atoms';
```

**Components**

| Area    | Exports |
|---------|---------|
| Forms   | `Button`, `Checkbox`, `SVGCheckbox`, `Radio` |
| Date    | `Calendar`, `DatePicker`, `DayPicker`, `MonthPicker`, `YearPicker` |
| Overlay | `Dialog`, `Surface`, `Layer`, `Portal`, `PortalIntoBody` |
| Data    | `SimpleSelect`, `ListItem`, `Divider` |
| Icons   | `SVGIcon`, `icons` |

**Headless hooks** (build your own UI on top)

`useDialog`, `useDropdown`, `useDropdownSurface`, `useSelect`, `useList`,
`useSurface`, `useCalendar`, `useDays`, `useRovingIndex`, `useMediaQuery`

**Utilities**

`setupTheme`, `makeKeyboardHandler`, `prevent`, `setRef`, `useLatestRef`

## Theming

`setupTheme()` injects a set of CSS custom properties (`--ca-*`) that every
component reads from. Call it once during app bootstrap; pass your IDS-aligned
palette:

```ts
import { setupTheme, type Theme } from '@dell/clarity-atoms';

const theme: Theme = {
  primary: '#0672CB',
  primaryComp: '#FFFFFF',
  border: '#8F9299',
  borderLight: '#C3C5C9',
  disabled: '#9EA2A8',
  disabledLight: '#D6D8DB',
};

setupTheme(theme);
```

## Development

```bash
npm install          # install dependencies
npm run dev          # run the documentation site locally
npm run typecheck    # type-check the library
npm run build        # build the publishable library into dist/lib
npm run check:exports # verify package/type resolution (are-the-types-wrong)
npm run build:site   # build the documentation site
```

## License

[Apache-2.0](./LICENSE) © Dell Inc.
