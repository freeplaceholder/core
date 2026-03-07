import { describe, it, expect, beforeEach } from "vitest";
import { configure } from "../src/config";
import { avatarUrl } from "../src/avatar-url";

describe("avatarUrl", () => {
  beforeEach(() => {
    configure({ baseUrl: "https://freeplaceholder.com" });
  });

  it("builds a basic avatar URL with name", () => {
    expect(avatarUrl({ name: "John Doe" })).toBe(
      "https://freeplaceholder.com/avatar/John%20Doe",
    );
  });

  it("URL-encodes special characters in name", () => {
    expect(avatarUrl({ name: "Ángel García" })).toContain("/avatar/%C3%81ngel%20Garc%C3%ADa");
  });

  it("omits format extension for svg (default)", () => {
    expect(avatarUrl({ name: "Test", format: "svg" })).not.toContain(".svg");
  });

  it("appends format extension for non-svg formats", () => {
    expect(avatarUrl({ name: "Test", format: "png" })).toContain("/avatar/Test.png");
    expect(avatarUrl({ name: "Test", format: "webp" })).toContain("/avatar/Test.webp");
  });

  it("omits size when 128 (default)", () => {
    expect(avatarUrl({ name: "Test", size: 128 })).not.toContain("size=");
  });

  it("adds size when not 128", () => {
    expect(avatarUrl({ name: "Test", size: 64 })).toContain("size=64");
  });

  it("adds bg param when provided", () => {
    expect(avatarUrl({ name: "Test", bg: "10b981" })).toContain("bg=10b981");
  });

  it("adds gradient params when provided", () => {
    const url = avatarUrl({
      name: "Test",
      gradient: "to-b",
      from: "ff0000",
      via: "ffff00",
      to: "00ff00",
    });
    expect(url).toContain("gradient=to-b");
    expect(url).toContain("from=ff0000");
    expect(url).toContain("via=ffff00");
    expect(url).toContain("to=00ff00");
  });

  it("adds radial gradient without via", () => {
    const url = avatarUrl({
      name: "Test",
      gradient: "radial",
      from: "ff0000",
      to: "0000ff",
    });
    expect(url).toContain("gradient=radial");
    expect(url).not.toContain("via=");
  });

  it("adds text-color param", () => {
    expect(avatarUrl({ name: "Test", "text-color": "ffffff" })).toContain("text-color=ffffff");
  });

  it("omits text-decoration when none (default)", () => {
    expect(avatarUrl({ name: "Test", "text-decoration": "none" })).not.toContain("text-decoration");
  });

  it("adds text-decoration when not none", () => {
    expect(avatarUrl({ name: "Test", "text-decoration": "underline" })).toContain("text-decoration=underline");
  });

  it("adds letter-spacing param", () => {
    expect(avatarUrl({ name: "Test", "letter-spacing": "tight" })).toContain("letter-spacing=tight");
  });

  it("adds font-weight param", () => {
    expect(avatarUrl({ name: "Test", "font-weight": "semibold" })).toContain("font-weight=semibold");
  });

  it("adds opacity when not 100", () => {
    expect(avatarUrl({ name: "Test", opacity: 75 })).toContain("opacity=75");
  });

  it("omits opacity when 100", () => {
    expect(avatarUrl({ name: "Test", opacity: 100 })).not.toContain("opacity");
  });

  it("adds grayscale when true", () => {
    expect(avatarUrl({ name: "Test", grayscale: true })).toContain("grayscale=true");
  });

  it("adds blur when > 0", () => {
    expect(avatarUrl({ name: "Test", blur: 3 })).toContain("blur=3");
  });

  it("omits blur when 0", () => {
    expect(avatarUrl({ name: "Test", blur: 0 })).not.toContain("blur");
  });

  it("adds brightness when not 100", () => {
    expect(avatarUrl({ name: "Test", brightness: 130 })).toContain("brightness=130");
  });

  it("adds contrast when not 100", () => {
    expect(avatarUrl({ name: "Test", contrast: 70 })).toContain("contrast=70");
  });

  it("adds hue-rotate when > 0", () => {
    expect(avatarUrl({ name: "Test", "hue-rotate": 180 })).toContain("hue-rotate=180");
  });

  it("omits hue-rotate when 0", () => {
    expect(avatarUrl({ name: "Test", "hue-rotate": 0 })).not.toContain("hue-rotate");
  });

  it("adds invert when true", () => {
    expect(avatarUrl({ name: "Test", invert: true })).toContain("invert=true");
  });

  it("adds saturate when not 100", () => {
    expect(avatarUrl({ name: "Test", saturate: 150 })).toContain("saturate=150");
  });

  it("adds sepia when true", () => {
    expect(avatarUrl({ name: "Test", sepia: true })).toContain("sepia=true");
  });

  it("adds border when > 0", () => {
    expect(avatarUrl({ name: "Test", border: 1 })).toContain("border=1");
  });

  it("omits border when 0", () => {
    expect(avatarUrl({ name: "Test", border: 0 })).not.toContain("border=");
  });

  it("adds border-color param", () => {
    expect(avatarUrl({ name: "Test", "border-color": "333333" })).toContain("border-color=333333");
  });

  it("omits border-style when solid (default)", () => {
    expect(avatarUrl({ name: "Test", "border-style": "solid" })).not.toContain("border-style");
  });

  it("adds border-style when not solid", () => {
    expect(avatarUrl({ name: "Test", "border-style": "dotted" })).toContain("border-style=dotted");
  });

  it("adds rounded for named values", () => {
    expect(avatarUrl({ name: "Test", rounded: "full" })).toContain("rounded=full");
  });

  it("adds rounded for numeric values", () => {
    expect(avatarUrl({ name: "Test", rounded: 12 })).toContain("rounded=12");
  });

  it("omits rounded when 0", () => {
    expect(avatarUrl({ name: "Test", rounded: 0 })).not.toContain("rounded");
  });

  it("omits rounded when 'none'", () => {
    expect(avatarUrl({ name: "Test", rounded: "none" })).not.toContain("rounded");
  });

  it("returns no query string when no params set", () => {
    expect(avatarUrl({ name: "Test" })).not.toContain("?");
  });

  it("uses custom base URL from configure", () => {
    configure({ baseUrl: "https://custom.example.com" });
    expect(avatarUrl({ name: "Test" })).toBe("https://custom.example.com/avatar/Test");
  });
});
