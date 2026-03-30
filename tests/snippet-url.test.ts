import { describe, it, expect, beforeEach } from "vitest";

import { configure } from "../src/config";
import { snippetUrl } from "../src/snippet-url";

describe("snippetUrl", () => {
  beforeEach(() => {
    configure({ baseUrl: "https://freeplaceholder.com" });
  });

  it("builds default PNG path without width, height, or format query", () => {
    expect(snippetUrl({})).toBe("https://freeplaceholder.com/snippet");
  });

  it("uses /snippet.svg for SVG format", () => {
    expect(snippetUrl({ format: "svg" })).toBe("https://freeplaceholder.com/snippet.svg");
  });

  it("uses dotted extension for raster formats", () => {
    expect(snippetUrl({ format: "webp" })).toBe("https://freeplaceholder.com/snippet.webp");
    expect(snippetUrl({ format: "jpg" })).toBe("https://freeplaceholder.com/snippet.jpg");
    expect(snippetUrl({ format: "jpeg" })).toBe("https://freeplaceholder.com/snippet.jpeg");
  });

  it("omits default dimensions", () => {
    expect(snippetUrl({ width: 1200, height: 630 })).toBe("https://freeplaceholder.com/snippet");
  });

  it("includes non-default dimensions", () => {
    const url = snippetUrl({ width: 800, height: 400 });
    expect(url).toContain("/snippet?");
    expect(url).toContain("width=800");
    expect(url).toContain("height=400");
  });

  it("includes title, subtitle, cta, logo", () => {
    const url = snippetUrl({
      title: "Hi",
      subtitle: "There",
      cta: "Go",
      logo: "https://example.com/x.png",
    });
    expect(url).toContain("title=Hi");
    expect(url).toContain("subtitle=There");
    expect(url).toContain("cta=Go");
    expect(url).toContain("logo=https%3A%2F%2Fexample.com%2Fx.png");
  });

  it("includes styling params like placeholderUrl", () => {
    const url = snippetUrl({ bg: "3b82f6", "text-color": "ffffff", "font-weight": "bold" });
    expect(url).toContain("bg=3b82f6");
    expect(url).toContain("text-color=ffffff");
    expect(url).toContain("font-weight=bold");
  });

  it("respects custom baseUrl", () => {
    configure({ baseUrl: "https://custom.example.com" });
    expect(snippetUrl({ title: "A" })).toBe("https://custom.example.com/snippet?title=A");
  });
});
