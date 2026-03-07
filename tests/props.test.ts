import { describe, it, expect } from "vitest";
import { toAvatarOptions, toPlaceholderOptions } from "../src/props";
import type { AvatarComponentProps, PlaceholderComponentProps } from "../src/props";

describe("toPlaceholderOptions", () => {
  it("maps required fields", () => {
    const opts = toPlaceholderOptions({ width: 400, height: 300 });
    expect(opts.width).toBe(400);
    expect(opts.height).toBe(300);
  });

  it("maps gradient fields", () => {
    const opts = toPlaceholderOptions({
      width: 100, height: 100,
      gradient: "to-r",
      from: "3b82f6",
      via: "8b5cf6",
      to: "ec4899",
    });
    expect(opts.gradient).toBe("to-r");
    expect(opts.from).toBe("3b82f6");
    expect(opts.via).toBe("8b5cf6");
    expect(opts.to).toBe("ec4899");
  });

  it("maps all text fields with kebab-case keys", () => {
    const props: PlaceholderComponentProps = {
      width: 200, height: 100,
      textColor: "ffffff",
      text: "Hello",
      textSize: 24,
      textAlign: "left",
      textTransform: "uppercase",
      textDecoration: "underline",
      letterSpacing: "wide",
      fontWeight: "bold",
    };
    const opts = toPlaceholderOptions(props);
    expect(opts["text-color"]).toBe("ffffff");
    expect(opts.text).toBe("Hello");
    expect(opts["text-size"]).toBe(24);
    expect(opts["text-align"]).toBe("left");
    expect(opts["text-transform"]).toBe("uppercase");
    expect(opts["text-decoration"]).toBe("underline");
    expect(opts["letter-spacing"]).toBe("wide");
    expect(opts["font-weight"]).toBe("bold");
  });

  it("maps filter fields", () => {
    const props: PlaceholderComponentProps = {
      width: 100, height: 100,
      opacity: 80,
      grayscale: true,
      blur: 5,
      brightness: 110,
      contrast: 90,
      hueRotate: 180,
      invert: true,
      saturate: 150,
      sepia: true,
    };
    const opts = toPlaceholderOptions(props);
    expect(opts.opacity).toBe(80);
    expect(opts.grayscale).toBe(true);
    expect(opts.blur).toBe(5);
    expect(opts.brightness).toBe(110);
    expect(opts.contrast).toBe(90);
    expect(opts["hue-rotate"]).toBe(180);
    expect(opts.invert).toBe(true);
    expect(opts.saturate).toBe(150);
    expect(opts.sepia).toBe(true);
  });

  it("maps border fields", () => {
    const props: PlaceholderComponentProps = {
      width: 100, height: 100,
      border: 2,
      borderColor: "ff0000",
      borderStyle: "dashed",
      rounded: "lg",
    };
    const opts = toPlaceholderOptions(props);
    expect(opts.border).toBe(2);
    expect(opts["border-color"]).toBe("ff0000");
    expect(opts["border-style"]).toBe("dashed");
    expect(opts.rounded).toBe("lg");
  });

  it("maps bg field", () => {
    const opts = toPlaceholderOptions({ width: 100, height: 100, bg: "aabbcc" });
    expect(opts.bg).toBe("aabbcc");
  });

  it("leaves undefined fields as undefined", () => {
    const opts = toPlaceholderOptions({ width: 100, height: 100 });
    expect(opts.gradient).toBeUndefined();
    expect(opts.from).toBeUndefined();
    expect(opts.via).toBeUndefined();
    expect(opts.to).toBeUndefined();
    expect(opts.bg).toBeUndefined();
    expect(opts["text-color"]).toBeUndefined();
  });
});

describe("toAvatarOptions", () => {
  it("maps required name field", () => {
    const opts = toAvatarOptions({ name: "Jane Doe" });
    expect(opts.name).toBe("Jane Doe");
  });

  it("maps gradient fields", () => {
    const opts = toAvatarOptions({
      name: "Test",
      gradient: "radial",
      from: "ff0000",
      via: "00ff00",
      to: "0000ff",
    });
    expect(opts.gradient).toBe("radial");
    expect(opts.from).toBe("ff0000");
    expect(opts.via).toBe("00ff00");
    expect(opts.to).toBe("0000ff");
  });

  it("maps size and format", () => {
    const opts = toAvatarOptions({ name: "Test", size: 64, format: "png" });
    expect(opts.size).toBe(64);
    expect(opts.format).toBe("png");
  });

  it("maps all avatar-specific fields", () => {
    const props: AvatarComponentProps = {
      name: "Test",
      bg: "abc123",
      textColor: "ffffff",
      textDecoration: "underline",
      letterSpacing: "tight",
      fontWeight: "semibold",
      opacity: 90,
      grayscale: true,
      blur: 3,
      brightness: 120,
      contrast: 80,
      hueRotate: 90,
      invert: true,
      saturate: 200,
      sepia: true,
      border: 1,
      borderColor: "000000",
      borderStyle: "dotted",
      rounded: "full",
    };
    const opts = toAvatarOptions(props);
    expect(opts.bg).toBe("abc123");
    expect(opts["text-color"]).toBe("ffffff");
    expect(opts["text-decoration"]).toBe("underline");
    expect(opts["letter-spacing"]).toBe("tight");
    expect(opts["font-weight"]).toBe("semibold");
    expect(opts.opacity).toBe(90);
    expect(opts.grayscale).toBe(true);
    expect(opts.blur).toBe(3);
    expect(opts.brightness).toBe(120);
    expect(opts.contrast).toBe(80);
    expect(opts["hue-rotate"]).toBe(90);
    expect(opts.invert).toBe(true);
    expect(opts.saturate).toBe(200);
    expect(opts.sepia).toBe(true);
    expect(opts.border).toBe(1);
    expect(opts["border-color"]).toBe("000000");
    expect(opts["border-style"]).toBe("dotted");
    expect(opts.rounded).toBe("full");
  });

  it("leaves undefined fields as undefined", () => {
    const opts = toAvatarOptions({ name: "Test" });
    expect(opts.gradient).toBeUndefined();
    expect(opts.from).toBeUndefined();
    expect(opts.via).toBeUndefined();
    expect(opts.to).toBeUndefined();
    expect(opts.size).toBeUndefined();
    expect(opts.bg).toBeUndefined();
  });
});
