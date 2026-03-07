type ImageFormat = "svg" | "png" | "jpg" | "jpeg" | "webp";
type FontWeight = "thin" | "extralight" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold" | "black";
type BorderStyle = "solid" | "dashed" | "dotted" | "double" | "none";
type TextAlign = "left" | "center" | "right";
type TextTransform = "uppercase" | "lowercase" | "capitalize" | "none";
type TextDecoration = "underline" | "overline" | "line-through" | "none";
type LetterSpacing = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";
type Rounded = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full";
type GradientDirection = "to-t" | "to-tr" | "to-r" | "to-br" | "to-b" | "to-bl" | "to-l" | "to-tl" | "radial";
interface PlaceholderOptions {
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
interface AvatarOptions {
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
interface FreePlaceholderConfig {
    baseUrl: string;
}

declare function avatarUrl(options: AvatarOptions): string;

declare function configure(options: Partial<FreePlaceholderConfig>): void;
declare function getConfig(): FreePlaceholderConfig;

declare function placeholderUrl(options: PlaceholderOptions): string;

/**
 * Generates a tiny inline SVG data URI to use as a placeholder while the real image loads.
 * If a bg color is provided, the SVG will have that background; otherwise it's transparent.
 */
declare function placeholderSvg(width: number, height: number, bg?: string): string;
declare function avatarPlaceholderSvg(size: number, bg?: string): string;

/**
 * CamelCase props for Placeholder components across all frameworks.
 * This is the single source of truth — framework packages extend this interface.
 */
interface PlaceholderComponentProps {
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
interface AvatarComponentProps {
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
declare function toPlaceholderOptions(props: PlaceholderComponentProps): PlaceholderOptions;
/** Convert camelCase component props to the kebab-case AvatarOptions expected by avatarUrl(). */
declare function toAvatarOptions(props: AvatarComponentProps): AvatarOptions;

export { type AvatarComponentProps, type AvatarOptions, type BorderStyle, type FontWeight, type FreePlaceholderConfig, type GradientDirection, type ImageFormat, type LetterSpacing, type PlaceholderComponentProps, type PlaceholderOptions, type Rounded, type TextAlign, type TextDecoration, type TextTransform, avatarPlaceholderSvg, avatarUrl, configure, getConfig, placeholderSvg, placeholderUrl, toAvatarOptions, toPlaceholderOptions };
