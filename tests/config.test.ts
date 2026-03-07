import { describe, it, expect, beforeEach } from "vitest";
import { configure, getConfig } from "../src/config";

describe("configure / getConfig", () => {
  beforeEach(() => {
    configure({ baseUrl: "https://freeplaceholder.com" });
  });

  it("returns the default base URL", () => {
    expect(getConfig().baseUrl).toBe("https://freeplaceholder.com");
  });

  it("allows overriding the base URL", () => {
    configure({ baseUrl: "https://my-placeholder.example.com" });
    expect(getConfig().baseUrl).toBe("https://my-placeholder.example.com");
  });

  it("strips trailing slashes from baseUrl", () => {
    configure({ baseUrl: "https://example.com///" });
    expect(getConfig().baseUrl).toBe("https://example.com");
  });

  it("returns a copy of the config (not a reference)", () => {
    const a = getConfig();
    const b = getConfig();
    expect(a).not.toBe(b);
  });

  it("does not update baseUrl when undefined is passed", () => {
    configure({ baseUrl: "https://custom.example.com" });
    configure({});
    expect(getConfig().baseUrl).toBe("https://custom.example.com");
  });
});
