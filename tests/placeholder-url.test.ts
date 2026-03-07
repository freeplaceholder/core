import { describe, it, expect, beforeEach } from "vitest";
import { configure } from "../src/config";
import { placeholderUrl } from "../src/placeholder-url";

describe("placeholderUrl", () => {
  beforeEach(() => {
    configure({ baseUrl: "https://freeplaceholder.com" });
  });

  it("builds a basic URL with width and height", () => {
    expect(placeholderUrl({ width: 600, height: 400 })).toBe(
      "https://freeplaceholder.com/600x400",
    );
  });

  it("omits format extension for svg (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, format: "svg" })).toBe(
      "https://freeplaceholder.com/100x100",
    );
  });

  it("appends format extension for non-svg formats", () => {
    expect(placeholderUrl({ width: 100, height: 100, format: "png" })).toContain("/100x100.png");
    expect(placeholderUrl({ width: 100, height: 100, format: "webp" })).toContain("/100x100.webp");
    expect(placeholderUrl({ width: 100, height: 100, format: "jpg" })).toContain("/100x100.jpg");
    expect(placeholderUrl({ width: 100, height: 100, format: "jpeg" })).toContain("/100x100.jpeg");
  });

  it("adds bg param when provided", () => {
    expect(placeholderUrl({ width: 100, height: 100, bg: "3b82f6" })).toContain("bg=3b82f6");
  });

  it("adds gradient params when provided", () => {
    const url = placeholderUrl({
      width: 100, height: 100,
      gradient: "to-r",
      from: "3b82f6",
      via: "8b5cf6",
      to: "ec4899",
    });
    expect(url).toContain("gradient=to-r");
    expect(url).toContain("from=3b82f6");
    expect(url).toContain("via=8b5cf6");
    expect(url).toContain("to=ec4899");
  });

  it("adds radial gradient", () => {
    const url = placeholderUrl({
      width: 100, height: 100,
      gradient: "radial",
      from: "ff0000",
      to: "0000ff",
    });
    expect(url).toContain("gradient=radial");
    expect(url).not.toContain("via=");
  });

  it("adds text-color param", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-color": "ffffff" })).toContain("text-color=ffffff");
  });

  it("adds text param", () => {
    expect(placeholderUrl({ width: 100, height: 100, text: "Hello" })).toContain("text=Hello");
  });

  it("adds text-size param", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-size": 32 })).toContain("text-size=32");
  });

  it("omits text-align when center (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-align": "center" })).not.toContain("text-align");
  });

  it("adds text-align when not center", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-align": "left" })).toContain("text-align=left");
  });

  it("omits text-transform when none (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-transform": "none" })).not.toContain("text-transform");
  });

  it("adds text-transform when not none", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-transform": "uppercase" })).toContain("text-transform=uppercase");
  });

  it("omits text-decoration when none (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-decoration": "none" })).not.toContain("text-decoration");
  });

  it("adds text-decoration when not none", () => {
    expect(placeholderUrl({ width: 100, height: 100, "text-decoration": "underline" })).toContain("text-decoration=underline");
  });

  it("adds letter-spacing param", () => {
    expect(placeholderUrl({ width: 100, height: 100, "letter-spacing": "wide" })).toContain("letter-spacing=wide");
  });

  it("adds font-weight param", () => {
    expect(placeholderUrl({ width: 100, height: 100, "font-weight": "bold" })).toContain("font-weight=bold");
  });

  it("adds opacity param when not 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, opacity: 80 })).toContain("opacity=80");
  });

  it("omits opacity when 100 (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, opacity: 100 })).not.toContain("opacity");
  });

  it("adds grayscale param when true", () => {
    expect(placeholderUrl({ width: 100, height: 100, grayscale: true })).toContain("grayscale=true");
  });

  it("omits grayscale when false", () => {
    expect(placeholderUrl({ width: 100, height: 100, grayscale: false })).not.toContain("grayscale");
  });

  it("adds blur param when > 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, blur: 5 })).toContain("blur=5");
  });

  it("omits blur when 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, blur: 0 })).not.toContain("blur");
  });

  it("adds brightness when not 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, brightness: 120 })).toContain("brightness=120");
  });

  it("omits brightness when 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, brightness: 100 })).not.toContain("brightness");
  });

  it("adds contrast when not 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, contrast: 80 })).toContain("contrast=80");
  });

  it("omits contrast when 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, contrast: 100 })).not.toContain("contrast");
  });

  it("adds hue-rotate when > 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, "hue-rotate": 90 })).toContain("hue-rotate=90");
  });

  it("omits hue-rotate when 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, "hue-rotate": 0 })).not.toContain("hue-rotate");
  });

  it("adds invert param when true", () => {
    expect(placeholderUrl({ width: 100, height: 100, invert: true })).toContain("invert=true");
  });

  it("omits invert when false", () => {
    expect(placeholderUrl({ width: 100, height: 100, invert: false })).not.toContain("invert");
  });

  it("adds saturate when not 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, saturate: 200 })).toContain("saturate=200");
  });

  it("omits saturate when 100", () => {
    expect(placeholderUrl({ width: 100, height: 100, saturate: 100 })).not.toContain("saturate");
  });

  it("adds sepia when true", () => {
    expect(placeholderUrl({ width: 100, height: 100, sepia: true })).toContain("sepia=true");
  });

  it("omits sepia when false", () => {
    expect(placeholderUrl({ width: 100, height: 100, sepia: false })).not.toContain("sepia");
  });

  it("adds border when > 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, border: 2 })).toContain("border=2");
  });

  it("omits border when 0", () => {
    expect(placeholderUrl({ width: 100, height: 100, border: 0 })).not.toContain("border=");
  });

  it("adds border-color param", () => {
    expect(placeholderUrl({ width: 100, height: 100, "border-color": "ff0000" })).toContain("border-color=ff0000");
  });

  it("omits border-style when solid (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, "border-style": "solid" })).not.toContain("border-style");
  });

  it("adds border-style when not solid", () => {
    expect(placeholderUrl({ width: 100, height: 100, "border-style": "dashed" })).toContain("border-style=dashed");
  });

  it("adds rounded param for named values", () => {
    expect(placeholderUrl({ width: 100, height: 100, rounded: "lg" })).toContain("rounded=lg");
  });

  it("adds rounded param for numeric values", () => {
    expect(placeholderUrl({ width: 100, height: 100, rounded: 8 })).toContain("rounded=8");
  });

  it("omits rounded when 0 (default)", () => {
    expect(placeholderUrl({ width: 100, height: 100, rounded: 0 })).not.toContain("rounded");
  });

  it("omits rounded when 'none'", () => {
    expect(placeholderUrl({ width: 100, height: 100, rounded: "none" })).not.toContain("rounded");
  });

  it("uses custom base URL from configure", () => {
    configure({ baseUrl: "https://custom.example.com" });
    expect(placeholderUrl({ width: 100, height: 100 })).toBe("https://custom.example.com/100x100");
  });

  it("returns no query string when no params set", () => {
    const url = placeholderUrl({ width: 100, height: 100 });
    expect(url).not.toContain("?");
  });
});
