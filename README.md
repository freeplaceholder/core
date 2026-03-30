![FreePlaceholder](https://freeplaceholder.com/snippet.png)

# @freeplaceholder/core

Framework-agnostic URL builder and TypeScript types for [FreePlaceholder.com](https://freeplaceholder.com) — the free, open-source placeholder image and avatar service.

## Tailwind-Inspired Parameters

> **All query parameters are named after Tailwind CSS utility classes.** This convention makes the API intuitive for developers familiar with Tailwind. For example, `text-color` maps to Tailwind's text color utilities, `text-size` to font size, `font-weight` to font weight, and so on.

## Installation

```bash
npm install https://github.com/freeplaceholder/core
```

```bash
yarn add https://github.com/freeplaceholder/core
```

```bash
pnpm add https://github.com/freeplaceholder/core
```

## Quick Start

```typescript
import { avatarUrl, placeholderUrl, snippetUrl } from "@freeplaceholder/core";

const imgSrc = placeholderUrl({ width: 600, height: 400 });
// => "https://freeplaceholder.com/600x400"

const avatarSrc = avatarUrl({ name: "John Doe" });
// => "https://freeplaceholder.com/avatar/John%20Doe"

const ogSrc = snippetUrl({ title: "Hello", subtitle: "World", cta: "Learn more" });
// => "https://freeplaceholder.com/snippet?title=Hello&subtitle=World&cta=Learn+more"
```

## API Reference

### `placeholderUrl(options)`

Builds a placeholder image URL.

```typescript
import { placeholderUrl } from "@freeplaceholder/core";

placeholderUrl({
  width: 800,
  height: 600,
  format: "png",
  bg: "3b82f6",
  "text-color": "ffffff",
  text: "Hello World",
  "text-size": 32,
  "font-weight": "semibold",
  opacity: 90,
  grayscale: false,
  border: 2,
  "border-color": "1e40af",
  "border-style": "dashed",
});
// => "https://freeplaceholder.com/800x600.png?bg=3b82f6&text-color=ffffff&text=Hello+World&text-size=32&font-weight=semibold&opacity=90&grayscale=false&border=2&border-color=1e40af"
```

#### `PlaceholderOptions`

| Property       | Type          | Required | Default | Description                                                                 |
| -------------- | ------------- | -------- | ------- | --------------------------------------------------------------------------- |
| `width`        | `number`      | Yes      | —       | Image width in pixels (1–4096)                                              |
| `height`       | `number`      | Yes      | —       | Image height in pixels (1–4096)                                             |
| `format`       | `ImageFormat` | No       | `"svg"` | Output format                                                               |
| `bg`           | `string`      | No       | auto    | Background color — hex without `#`                                          |
| `gradient`     | `GradientDirection` | No  | —       | Gradient direction: to-t, to-tr, to-r, to-br, to-b, to-bl, to-l, to-tl, radial |
| `from`         | `string`      | No       | —       | Gradient start color — hex without `#`                                      |
| `via`          | `string`      | No       | —       | Gradient middle color — hex without `#`                                     |
| `to`           | `string`      | No       | —       | Gradient end color — hex without `#`                                        |
| `text-color`   | `string`      | No       | auto    | Text color — hex without `#`                                                |
| `text`         | `string`      | No       | `"{width}×{height}"` | Overlay text                                                 |
| `text-size`    | `number`      | No       | auto    | Font size in pixels                                                          |
| `font-weight`  | `FontWeight`  | No       | —       | Tailwind font weight: thin, extralight, light, normal, medium, semibold, bold, extrabold, black |
| `opacity`      | `number`      | No       | `100`   | Opacity 0–100                                                               |
| `grayscale`    | `boolean`     | No       | —       | Apply grayscale filter                                                      |
| `border`       | `number`      | No       | `0`     | Border width in pixels                                                      |
| `border-color` | `string`      | No       | —       | Border color — hex without `#`                                              |
| `border-style` | `BorderStyle` | No       | `"solid"` | Border style (solid, dashed, dotted, double, none)                         |
| `text-align`   | `TextAlign`   | No       | —       | Text alignment (left, center, right)                                        |
| `text-transform` | `TextTransform` | No     | —       | Transform: uppercase, lowercase, capitalize, none                           |
| `text-decoration` | `TextDecoration` | No   | —       | Decoration: underline, overline, line-through, none                        |
| `letter-spacing` | `LetterSpacing \| string` | No | —    | Spacing: tighter, tight, normal, wide, wider, widest, or px                 |
| `blur`         | `number`      | No       | —       | Gaussian blur in px (0–100)                                                 |
| `brightness`   | `number`      | No       | —       | Brightness 0–200 (100 = normal)                                             |
| `contrast`     | `number`      | No       | —       | Contrast 0–200 (100 = normal)                                               |
| `hue-rotate`   | `number`      | No       | —       | Hue rotation 0–360 degrees                                                  |
| `invert`       | `boolean`     | No       | —       | Invert colors                                                               |
| `saturate`     | `number`      | No       | —       | Saturation 0–200 (100 = normal)                                              |
| `sepia`        | `boolean`     | No       | —       | Sepia tone filter                                                           |
| `rounded`      | `Rounded \| number` | No  | —       | Border radius: none, sm, md, lg, xl, 2xl, 3xl, full, or px                  |

### `snippetUrl(options)`

Builds a **snippet** (Open Graph–style) image URL. Defaults to **1200×630** and **PNG**; path is `/snippet` or `/snippet.{fmt}` for non-PNG formats. Accepts `title`, `subtitle`, `cta`, and `logo` (public HTTPS URL to a PNG, JPEG, GIF, or WebP), plus the same styling properties as `placeholderUrl` except `text` and required `width`/`height`.

```typescript
import { snippetUrl } from "@freeplaceholder/core";

snippetUrl({
  title: "Ship faster",
  subtitle: "API-first placeholders",
  cta: "Read the docs",
  format: "png",
  bg: "0f172a",
  "text-color": "f8fafc",
});
// => "https://freeplaceholder.com/snippet?title=Ship+faster&subtitle=API-first+placeholders&cta=Read+the+docs&bg=0f172a&text-color=f8fafc"
```

Constants `DEFAULT_SNIPPET_WIDTH` (1200) and `DEFAULT_SNIPPET_HEIGHT` (630) are exported for use in your own layouts.

#### `SnippetOptions`

Extends `PlaceholderOptions` with optional `width` and `height` (defaults above), optional `title`, `subtitle`, `cta`, and `logo`, and **omits** required `width` / `height` / `text` from the base type in favor of those optional fields.

### `avatarUrl(options)`

Builds an avatar image URL.

```typescript
import { avatarUrl } from "@freeplaceholder/core";

avatarUrl({
  name: "Jane Smith",
  size: 64,
  format: "webp",
  bg: "10b981",
  "text-color": "ffffff",
  "font-weight": "medium",
  opacity: 95,
  grayscale: false,
  border: 1,
  "border-color": "059669",
  "border-style": "dotted",
});
// => "https://freeplaceholder.com/avatar/Jane%20Smith.webp?size=64&bg=10b981&text-color=ffffff&font-weight=medium&opacity=95&grayscale=false&border=1&border-color=059669"
```

#### `AvatarOptions`

| Property       | Type          | Required | Default | Description                                                                 |
| -------------- | ------------- | -------- | ------- | --------------------------------------------------------------------------- |
| `name`         | `string`      | Yes      | —       | Name used for initials and color                                            |
| `size`         | `number`      | No       | `128`   | Image size in pixels (1–1024)                                               |
| `format`       | `ImageFormat` | No       | `"svg"` | Output format                                                               |
| `bg`           | `string`      | No       | auto    | Background color — hex without `#`                                          |
| `gradient`     | `GradientDirection` | No  | —       | Gradient direction: to-t, to-tr, to-r, to-br, to-b, to-bl, to-l, to-tl, radial |
| `from`         | `string`      | No       | —       | Gradient start color — hex without `#`                                      |
| `via`          | `string`      | No       | —       | Gradient middle color — hex without `#`                                     |
| `to`           | `string`      | No       | —       | Gradient end color — hex without `#`                                        |
| `text-color`   | `string`      | No       | auto    | Text color — hex without `#`                                                |
| `font-weight`  | `FontWeight`  | No       | —       | Tailwind font weight: thin, extralight, light, normal, medium, semibold, bold, extrabold, black |
| `opacity`      | `number`      | No       | `100`   | Opacity 0–100                                                               |
| `grayscale`    | `boolean`     | No       | —       | Apply grayscale filter                                                      |
| `border`       | `number`      | No       | `0`     | Border width in pixels                                                      |
| `border-color` | `string`      | No       | —       | Border color — hex without `#`                                              |
| `border-style` | `BorderStyle` | No       | `"solid"` | Border style (solid, dashed, dotted, double, none)                         |
| `text-decoration` | `TextDecoration` | No   | —       | Decoration: underline, overline, line-through, none                        |
| `letter-spacing` | `LetterSpacing \| string` | No | —    | Spacing: tighter, tight, normal, wide, wider, widest, or px                 |
| `blur`         | `number`      | No       | —       | Gaussian blur in px (0–100)                                                 |
| `brightness`   | `number`      | No       | —       | Brightness 0–200 (100 = normal)                                             |
| `contrast`     | `number`      | No       | —       | Contrast 0–200 (100 = normal)                                               |
| `hue-rotate`   | `number`      | No       | —       | Hue rotation 0–360 degrees                                                  |
| `invert`       | `boolean`     | No       | —       | Invert colors                                                               |
| `saturate`     | `number`      | No       | —       | Saturation 0–200 (100 = normal)                                              |
| `sepia`        | `boolean`     | No       | —       | Sepia tone filter                                                           |

### `configure(options)`

Override the default base URL. Useful for self-hosted instances.

```typescript
import { configure } from "@freeplaceholder/core";

configure({ baseUrl: "https://my-placeholder.example.com" });
```

#### `FreePlaceholderConfig`

| Property  | Type     | Default                          | Description    |
| --------- | -------- | -------------------------------- | -------------- |
| `baseUrl` | `string` | `"https://freeplaceholder.com"`  | Service base URL |

### `getConfig()`

Returns the current configuration.

```typescript
import { getConfig } from "@freeplaceholder/core";

const config = getConfig();
// => { baseUrl: "https://freeplaceholder.com" }
```

### Types

```typescript
type ImageFormat = "svg" | "png" | "jpg" | "jpeg" | "webp";

type GradientDirection =
  | "to-t" | "to-tr" | "to-r" | "to-br"
  | "to-b" | "to-bl" | "to-l" | "to-tl"
  | "radial";

type FontWeight =
  | "thin"
  | "extralight"
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black";

type BorderStyle = "solid" | "dashed" | "dotted" | "double" | "none";

type TextAlign = "left" | "center" | "right";
type TextTransform = "uppercase" | "lowercase" | "capitalize" | "none";
type TextDecoration = "underline" | "overline" | "line-through" | "none";
type LetterSpacing = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";
type Rounded = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
```

## Documentation

Full API documentation and interactive examples are available at [freeplaceholder.com/docs](https://freeplaceholder.com/docs).

## Support

For issues specific to this package, please [open a GitHub issue](https://github.com/freeplaceholder/core/issues). For general questions or support, contact [support@twentymileswest.com](mailto:support@twentymileswest.com).

## License

[MIT](./LICENSE)