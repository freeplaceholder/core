/**
 * Generates a tiny inline SVG data URI to use as a placeholder while the real image loads.
 * If a bg color is provided, the SVG will have that background; otherwise it's transparent.
 */
export function placeholderSvg(width: number, height: number, bg?: string): string {
  const fill = bg ? `#${bg}` : "transparent";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${fill}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function avatarPlaceholderSvg(size: number, bg?: string): string {
  return placeholderSvg(size, size, bg);
}
