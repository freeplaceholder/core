import { describe, it, expect } from "vitest";
import { avatarPlaceholderSvg, placeholderSvg } from "../src/placeholder-svg";

describe("placeholderSvg", () => {
  it("generates a transparent SVG when no bg is provided", () => {
    const result = placeholderSvg(100, 200);
    expect(result).toContain("fill%3D%22transparent%22");
    expect(result).toContain("width%3D%22100%22");
    expect(result).toContain("height%3D%22200%22");
    expect(result).toMatch(/^data:image\/svg\+xml,/);
  });

  it("generates a colored SVG when bg is provided", () => {
    const result = placeholderSvg(300, 400, "3b82f6");
    expect(result).toContain("%233b82f6");
  });

  it("uses transparent fill when bg is empty string", () => {
    const result = placeholderSvg(50, 50, "");
    expect(result).toContain("fill%3D%22transparent%22");
  });
});

describe("avatarPlaceholderSvg", () => {
  it("generates a square SVG with the given size", () => {
    const result = avatarPlaceholderSvg(128, "10b981");
    expect(result).toContain("width%3D%22128%22");
    expect(result).toContain("height%3D%22128%22");
    expect(result).toContain("%2310b981");
  });

  it("generates a transparent SVG when no bg is provided", () => {
    const result = avatarPlaceholderSvg(64);
    expect(result).toContain("fill%3D%22transparent%22");
  });
});
