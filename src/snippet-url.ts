import { getConfig } from "./config";
import { DEFAULT_SNIPPET_HEIGHT, DEFAULT_SNIPPET_WIDTH } from "./types";

import type { SnippetOptions } from "./types";

function setIfDefined(params: URLSearchParams, key: string, value: string | number | boolean | undefined, defaultValue?: string | number | boolean) {
  if (value === undefined || value === defaultValue) return;
  params.set(key, String(value));
}

function setSnippetTextParam(params: URLSearchParams, key: string, value: string | undefined) {
  if (value === undefined || value === "") return;
  params.set(key, value);
}

function snippetPath(format: string): string {
  if (format === "png") return "/snippet";
  return `/snippet.${format === "jpeg" ? "jpeg" : format}`;
}

export function snippetUrl(options: SnippetOptions): string {
  const { baseUrl } = getConfig();
  const format = options.format ?? "png";
  const path = snippetPath(format);

  const params = new URLSearchParams();
  if (options.width !== undefined && options.width !== DEFAULT_SNIPPET_WIDTH) {
    params.set("width", String(options.width));
  }
  if (options.height !== undefined && options.height !== DEFAULT_SNIPPET_HEIGHT) {
    params.set("height", String(options.height));
  }

  setSnippetTextParam(params, "title", options.title);
  setSnippetTextParam(params, "subtitle", options.subtitle);
  setSnippetTextParam(params, "cta", options.cta);
  setSnippetTextParam(params, "logo", options.logo);

  setIfDefined(params, "bg", options.bg);
  setIfDefined(params, "gradient", options.gradient);
  setIfDefined(params, "from", options.from);
  setIfDefined(params, "via", options.via);
  setIfDefined(params, "to", options.to);
  setIfDefined(params, "text-color", options["text-color"]);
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
