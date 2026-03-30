"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  DEFAULT_SNIPPET_HEIGHT: () => DEFAULT_SNIPPET_HEIGHT,
  DEFAULT_SNIPPET_WIDTH: () => DEFAULT_SNIPPET_WIDTH,
  avatarPlaceholderSvg: () => avatarPlaceholderSvg,
  avatarUrl: () => avatarUrl,
  configure: () => configure,
  getConfig: () => getConfig,
  placeholderSvg: () => placeholderSvg,
  placeholderUrl: () => placeholderUrl,
  snippetUrl: () => snippetUrl,
  toAvatarOptions: () => toAvatarOptions,
  toPlaceholderOptions: () => toPlaceholderOptions
});
module.exports = __toCommonJS(index_exports);

// src/config.ts
var config = {
  baseUrl: "https://freeplaceholder.com"
};
function configure(options) {
  if (options.baseUrl !== void 0) {
    config.baseUrl = options.baseUrl.replace(/\/+$/, "");
  }
}
function getConfig() {
  return { ...config };
}

// src/avatar-url.ts
function setIfDefined(params, key, value, defaultValue) {
  if (value === void 0 || value === defaultValue) return;
  params.set(key, String(value));
}
function avatarUrl(options) {
  const { baseUrl } = getConfig();
  const { name, size, format } = options;
  const encodedName = encodeURIComponent(name);
  let path = `/avatar/${encodedName}`;
  if (format && format !== "svg") path += `.${format}`;
  const params = new URLSearchParams();
  if (size !== void 0 && size !== 128) params.set("size", String(size));
  setIfDefined(params, "bg", options.bg);
  setIfDefined(params, "gradient", options.gradient);
  setIfDefined(params, "from", options.from);
  setIfDefined(params, "via", options.via);
  setIfDefined(params, "to", options.to);
  setIfDefined(params, "text-color", options["text-color"]);
  setIfDefined(params, "text-decoration", options["text-decoration"], "none");
  setIfDefined(params, "letter-spacing", options["letter-spacing"]);
  setIfDefined(params, "font-weight", options["font-weight"]);
  if (options.opacity !== void 0 && options.opacity !== 100) params.set("opacity", String(options.opacity));
  if (options.grayscale) params.set("grayscale", "true");
  if (options.blur !== void 0 && options.blur > 0) params.set("blur", String(options.blur));
  if (options.brightness !== void 0 && options.brightness !== 100) params.set("brightness", String(options.brightness));
  if (options.contrast !== void 0 && options.contrast !== 100) params.set("contrast", String(options.contrast));
  if (options["hue-rotate"] !== void 0 && options["hue-rotate"] > 0) params.set("hue-rotate", String(options["hue-rotate"]));
  if (options.invert) params.set("invert", "true");
  if (options.saturate !== void 0 && options.saturate !== 100) params.set("saturate", String(options.saturate));
  if (options.sepia) params.set("sepia", "true");
  if (options.border !== void 0 && options.border > 0) params.set("border", String(options.border));
  setIfDefined(params, "border-color", options["border-color"]);
  setIfDefined(params, "border-style", options["border-style"], "solid");
  if (options.rounded !== void 0 && options.rounded !== 0 && options.rounded !== "none") {
    params.set("rounded", String(options.rounded));
  }
  const qs = params.toString();
  return `${baseUrl}${path}${qs ? `?${qs}` : ""}`;
}

// src/placeholder-url.ts
function setIfDefined2(params, key, value, defaultValue) {
  if (value === void 0 || value === defaultValue) return;
  params.set(key, String(value));
}
function placeholderUrl(options) {
  const { baseUrl } = getConfig();
  const { width, height, format } = options;
  let path = `/${width}x${height}`;
  if (format && format !== "svg") path += `.${format}`;
  const params = new URLSearchParams();
  setIfDefined2(params, "bg", options.bg);
  setIfDefined2(params, "gradient", options.gradient);
  setIfDefined2(params, "from", options.from);
  setIfDefined2(params, "via", options.via);
  setIfDefined2(params, "to", options.to);
  setIfDefined2(params, "text-color", options["text-color"]);
  setIfDefined2(params, "text", options.text);
  if (options["text-size"] !== void 0) params.set("text-size", String(options["text-size"]));
  setIfDefined2(params, "text-align", options["text-align"], "center");
  setIfDefined2(params, "text-transform", options["text-transform"], "none");
  setIfDefined2(params, "text-decoration", options["text-decoration"], "none");
  setIfDefined2(params, "letter-spacing", options["letter-spacing"]);
  setIfDefined2(params, "font-weight", options["font-weight"]);
  if (options.opacity !== void 0 && options.opacity !== 100) params.set("opacity", String(options.opacity));
  if (options.grayscale) params.set("grayscale", "true");
  if (options.blur !== void 0 && options.blur > 0) params.set("blur", String(options.blur));
  if (options.brightness !== void 0 && options.brightness !== 100) params.set("brightness", String(options.brightness));
  if (options.contrast !== void 0 && options.contrast !== 100) params.set("contrast", String(options.contrast));
  if (options["hue-rotate"] !== void 0 && options["hue-rotate"] > 0) params.set("hue-rotate", String(options["hue-rotate"]));
  if (options.invert) params.set("invert", "true");
  if (options.saturate !== void 0 && options.saturate !== 100) params.set("saturate", String(options.saturate));
  if (options.sepia) params.set("sepia", "true");
  if (options.border !== void 0 && options.border > 0) params.set("border", String(options.border));
  setIfDefined2(params, "border-color", options["border-color"]);
  setIfDefined2(params, "border-style", options["border-style"], "solid");
  if (options.rounded !== void 0 && options.rounded !== 0 && options.rounded !== "none") {
    params.set("rounded", String(options.rounded));
  }
  const qs = params.toString();
  return `${baseUrl}${path}${qs ? `?${qs}` : ""}`;
}

// src/placeholder-svg.ts
function placeholderSvg(width, height, bg) {
  const fill = bg ? `#${bg}` : "transparent";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="${fill}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
function avatarPlaceholderSvg(size, bg) {
  return placeholderSvg(size, size, bg);
}

// src/types.ts
var DEFAULT_SNIPPET_WIDTH = 1200;
var DEFAULT_SNIPPET_HEIGHT = 630;

// src/snippet-url.ts
function setIfDefined3(params, key, value, defaultValue) {
  if (value === void 0 || value === defaultValue) return;
  params.set(key, String(value));
}
function setSnippetTextParam(params, key, value) {
  if (value === void 0 || value === "") return;
  params.set(key, value);
}
function snippetPath(format) {
  if (format === "png") return "/snippet";
  return `/snippet.${format === "jpeg" ? "jpeg" : format}`;
}
function snippetUrl(options) {
  const { baseUrl } = getConfig();
  const format = options.format ?? "png";
  const path = snippetPath(format);
  const params = new URLSearchParams();
  if (options.width !== void 0 && options.width !== DEFAULT_SNIPPET_WIDTH) {
    params.set("width", String(options.width));
  }
  if (options.height !== void 0 && options.height !== DEFAULT_SNIPPET_HEIGHT) {
    params.set("height", String(options.height));
  }
  setSnippetTextParam(params, "title", options.title);
  setSnippetTextParam(params, "subtitle", options.subtitle);
  setSnippetTextParam(params, "cta", options.cta);
  setSnippetTextParam(params, "logo", options.logo);
  setIfDefined3(params, "bg", options.bg);
  setIfDefined3(params, "gradient", options.gradient);
  setIfDefined3(params, "from", options.from);
  setIfDefined3(params, "via", options.via);
  setIfDefined3(params, "to", options.to);
  setIfDefined3(params, "text-color", options["text-color"]);
  if (options["text-size"] !== void 0) params.set("text-size", String(options["text-size"]));
  setIfDefined3(params, "text-align", options["text-align"], "center");
  setIfDefined3(params, "text-transform", options["text-transform"], "none");
  setIfDefined3(params, "text-decoration", options["text-decoration"], "none");
  setIfDefined3(params, "letter-spacing", options["letter-spacing"]);
  setIfDefined3(params, "font-weight", options["font-weight"]);
  if (options.opacity !== void 0 && options.opacity !== 100) params.set("opacity", String(options.opacity));
  if (options.grayscale) params.set("grayscale", "true");
  if (options.blur !== void 0 && options.blur > 0) params.set("blur", String(options.blur));
  if (options.brightness !== void 0 && options.brightness !== 100) params.set("brightness", String(options.brightness));
  if (options.contrast !== void 0 && options.contrast !== 100) params.set("contrast", String(options.contrast));
  if (options["hue-rotate"] !== void 0 && options["hue-rotate"] > 0) params.set("hue-rotate", String(options["hue-rotate"]));
  if (options.invert) params.set("invert", "true");
  if (options.saturate !== void 0 && options.saturate !== 100) params.set("saturate", String(options.saturate));
  if (options.sepia) params.set("sepia", "true");
  if (options.border !== void 0 && options.border > 0) params.set("border", String(options.border));
  setIfDefined3(params, "border-color", options["border-color"]);
  setIfDefined3(params, "border-style", options["border-style"], "solid");
  if (options.rounded !== void 0 && options.rounded !== 0 && options.rounded !== "none") {
    params.set("rounded", String(options.rounded));
  }
  const qs = params.toString();
  return `${baseUrl}${path}${qs ? `?${qs}` : ""}`;
}

// src/props.ts
function toPlaceholderOptions(props) {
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
    rounded: props.rounded
  };
}
function toAvatarOptions(props) {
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
    rounded: props.rounded
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_SNIPPET_HEIGHT,
  DEFAULT_SNIPPET_WIDTH,
  avatarPlaceholderSvg,
  avatarUrl,
  configure,
  getConfig,
  placeholderSvg,
  placeholderUrl,
  snippetUrl,
  toAvatarOptions,
  toPlaceholderOptions
});
