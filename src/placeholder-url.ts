import { getConfig } from "./config";

import type { PlaceholderOptions } from "./types";

function setIfDefined(params: URLSearchParams, key: string, value: string | number | boolean | undefined, defaultValue?: string | number | boolean) {
  if (value === undefined || value === defaultValue) return;
  params.set(key, String(value));
}

export function placeholderUrl(options: PlaceholderOptions): string {
  const { baseUrl } = getConfig();
  const { width, height, format } = options;

  let path = `/${width}x${height}`;
  if (format && format !== "svg") path += `.${format}`;

  const params = new URLSearchParams();
  setIfDefined(params, "bg", options.bg);
  setIfDefined(params, "gradient", options.gradient);
  setIfDefined(params, "from", options.from);
  setIfDefined(params, "via", options.via);
  setIfDefined(params, "to", options.to);
  setIfDefined(params, "text-color", options["text-color"]);
  setIfDefined(params, "text", options.text);
  if (options["text-size"] !== undefined) params.set("text-size", String(options["text-size"]));
  setIfDefined(params, "text-align", options["text-align"], "center");
  setIfDefined(params, "text-transform", options["text-transform"], "none");
  setIfDefined(params, "text-decoration", options["text-decoration"], "none");
  setIfDefined(params, "letter-spacing", options["letter-spacing"]);
  setIfDefined(params, "font-weight", options["font-weight"]);
  if (options.opacity !== undefined && options.opacity !== 100) params.set("opacity", String(options.opacity));
  if (options.grayscale) params.set("grayscale", "true");
  if (options.blur !== undefined && options.blur > 0) params.set("blur", String(options.blur));
  if (options.brightness !== undefined && options.brightness !== 100) params.set("brightness", String(options.brightness));
  if (options.contrast !== undefined && options.contrast !== 100) params.set("contrast", String(options.contrast));
  if (options["hue-rotate"] !== undefined && options["hue-rotate"] > 0) params.set("hue-rotate", String(options["hue-rotate"]));
  if (options.invert) params.set("invert", "true");
  if (options.saturate !== undefined && options.saturate !== 100) params.set("saturate", String(options.saturate));
  if (options.sepia) params.set("sepia", "true");
  if (options.border !== undefined && options.border > 0) params.set("border", String(options.border));
  setIfDefined(params, "border-color", options["border-color"]);
  setIfDefined(params, "border-style", options["border-style"], "solid");
  if (options.rounded !== undefined && options.rounded !== 0 && options.rounded !== "none") {
    params.set("rounded", String(options.rounded));
  }

  const qs = params.toString();
  return `${baseUrl}${path}${qs ? `?${qs}` : ""}`;
}
