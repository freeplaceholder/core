import type {
  AvatarOptions,
  BorderStyle,
  FontWeight,
  GradientDirection,
  ImageFormat,
  LetterSpacing,
  PlaceholderOptions,
  Rounded,
  TextAlign,
  TextDecoration,
  TextTransform,
} from "./types";

/**
 * CamelCase props for Placeholder components across all frameworks.
 * This is the single source of truth — framework packages extend this interface.
 */
export interface PlaceholderComponentProps {
  width: number;
  height: number;
  format?: ImageFormat;
  bg?: string;
  gradient?: GradientDirection;
  from?: string;
  via?: string;
  to?: string;
  textColor?: string;
  text?: string;
  textSize?: number;
  textAlign?: TextAlign;
  textTransform?: TextTransform;
  textDecoration?: TextDecoration;
  letterSpacing?: LetterSpacing | string;
  fontWeight?: FontWeight;
  opacity?: number;
  grayscale?: boolean;
  blur?: number;
  brightness?: number;
  contrast?: number;
  hueRotate?: number;
  invert?: boolean;
  saturate?: number;
  sepia?: boolean;
  border?: number;
  borderColor?: string;
  borderStyle?: BorderStyle;
  rounded?: Rounded | number;
  lazy?: boolean;
}

/**
 * CamelCase props for Avatar components across all frameworks.
 * This is the single source of truth — framework packages extend this interface.
 */
export interface AvatarComponentProps {
  name: string;
  size?: number;
  format?: ImageFormat;
  bg?: string;
  gradient?: GradientDirection;
  from?: string;
  via?: string;
  to?: string;
  textColor?: string;
  textDecoration?: TextDecoration;
  letterSpacing?: LetterSpacing | string;
  fontWeight?: FontWeight;
  opacity?: number;
  grayscale?: boolean;
  blur?: number;
  brightness?: number;
  contrast?: number;
  hueRotate?: number;
  invert?: boolean;
  saturate?: number;
  sepia?: boolean;
  border?: number;
  borderColor?: string;
  borderStyle?: BorderStyle;
  rounded?: Rounded | number;
  lazy?: boolean;
}

/** Convert camelCase component props to the kebab-case PlaceholderOptions expected by placeholderUrl(). */
export function toPlaceholderOptions(props: PlaceholderComponentProps): PlaceholderOptions {
  return {
    width: props.width,
    height: props.height,
    format: props.format,
    bg: props.bg,
    gradient: props.gradient,
    from: props.from,
    via: props.via,
    to: props.to,
    "text-color": props.textColor,
    text: props.text,
    "text-size": props.textSize,
    "text-align": props.textAlign,
    "text-transform": props.textTransform,
    "text-decoration": props.textDecoration,
    "letter-spacing": props.letterSpacing,
    "font-weight": props.fontWeight,
    opacity: props.opacity,
    grayscale: props.grayscale,
    blur: props.blur,
    brightness: props.brightness,
    contrast: props.contrast,
    "hue-rotate": props.hueRotate,
    invert: props.invert,
    saturate: props.saturate,
    sepia: props.sepia,
    border: props.border,
    "border-color": props.borderColor,
    "border-style": props.borderStyle,
    rounded: props.rounded,
  };
}

/** Convert camelCase component props to the kebab-case AvatarOptions expected by avatarUrl(). */
export function toAvatarOptions(props: AvatarComponentProps): AvatarOptions {
  return {
    name: props.name,
    size: props.size,
    format: props.format,
    bg: props.bg,
    gradient: props.gradient,
    from: props.from,
    via: props.via,
    to: props.to,
    "text-color": props.textColor,
    "text-decoration": props.textDecoration,
    "letter-spacing": props.letterSpacing,
    "font-weight": props.fontWeight,
    opacity: props.opacity,
    grayscale: props.grayscale,
    blur: props.blur,
    brightness: props.brightness,
    contrast: props.contrast,
    "hue-rotate": props.hueRotate,
    invert: props.invert,
    saturate: props.saturate,
    sepia: props.sepia,
    border: props.border,
    "border-color": props.borderColor,
    "border-style": props.borderStyle,
    rounded: props.rounded,
  };
}
