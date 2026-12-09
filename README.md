# @muddy/ui

Vice-Dark React Aria + Tailwind CSS v4 UI component library inspired by **Grand Figma Kit VI**.

## Installation

Install directly from GitHub with Bun:

```bash
bun add @muddy/ui@github:Busik-dev/muddy-ui#v0.1.0
```

## Setup in a Vite + Tailwind CSS v4 App

1. Load **Barlow** and **Barlow Condensed** in your app's `index.html`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>
```

2. Import the theme tokens and register the package source in your main CSS file:

```css
@import "tailwindcss";
@import "@muddy/ui/styles.css";
@source "../node_modules/@muddy/ui/src";
```

3. Use the components:

```tsx
import { Button, Card, ProgressBar, Switch, Tabs } from '@muddy/ui';
```

## Local Development

```bash
bun install
bun run dev        # Open interactive component showcase
bun run check      # Biome lint & format check
bun run typecheck  # TypeScript check
```
