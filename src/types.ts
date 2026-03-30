export type ImageFormat = "svg" | "png" | "jpg" | "jpeg" | "webp";

export type FontWeight =
  | "thin"
  | "extralight"
  | "light"
  | "normal"
  | "medium"
  | "semibold"
  | "bold"
  | "extrabold"
  | "black";

export type BorderStyle = "solid" | "dashed" | "dotted" | "double" | "none";

export type TextAlign = "left" | "center" | "right";

export type TextTransform = "uppercase" | "lowercase" | "capitalize" | "none";

export type TextDecoration = "underline" | "overline" | "line-through" | "none";

export type LetterSpacing =
  | "tighter"
  | "tight"
  | "normal"
  | "wide"
  | "wider"
  | "widest";

export type Rounded =
  | "none"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "full";

export type GradientDirection =
  | "to-t"
  | "to-tr"
  | "to-r"
  | "to-br"
  | "to-b"
  | "to-bl"
  | "to-l"
  | "to-tl"
  | "radial";

export interface PlaceholderOptions {
  width: number;
  height: number;
  format?: ImageFormat;
  bg?: string;
  gradient?: GradientDirection;
  from?: string;
  via?: string;
  to?: string;
  "text-color"?: string;
  text?: string;
  "text-size"?: number;
  "text-align"?: TextAlign;
  "text-transform"?: TextTransform;
  "text-decoration"?: TextDecoration;
  "letter-spacing"?: LetterSpacing | string;
  "font-weight"?: FontWeight;
  opacity?: number;
  grayscale?: boolean;
  blur?: number;
  brightness?: number;
  contrast?: number;
  "hue-rotate"?: number;
  invert?: boolean;
  saturate?: number;
  sepia?: boolean;
  border?: number;
  "border-color"?: string;
  "border-style"?: BorderStyle;
  rounded?: Rounded | number;
}

export const DEFAULT_SNIPPET_WIDTH = 1200;
export const DEFAULT_SNIPPET_HEIGHT = 630;

export type SnippetOptions = Omit<PlaceholderOptions, "width" | "height" | "text"> & {
  width?: number;
  height?: number;
  title?: string;
  subtitle?: string;
  cta?: string;
  /** Public HTTPS URL of a raster logo (PNG, JPEG, GIF, or WebP). */
  logo?: string;
};

export interface AvatarOptions {
  name: string;
  size?: number;
  format?: ImageFormat;
  bg?: string;
  gradient?: GradientDirection;
  from?: string;
  via?: string;
  to?: string;
  "text-color"?: string;
  "text-decoration"?: TextDecoration;
  "letter-spacing"?: LetterSpacing | string;
  "font-weight"?: FontWeight;
  opacity?: number;
  grayscale?: boolean;
  blur?: number;
  brightness?: number;
  contrast?: number;
  "hue-rotate"?: number;
  invert?: boolean;
  saturate?: number;
  sepia?: boolean;
  border?: number;
  "border-color"?: string;
  "border-style"?: BorderStyle;
  rounded?: Rounded | number;
}

export interface FreePlaceholderConfig {
  baseUrl: string;
}
