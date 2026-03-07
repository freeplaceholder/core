import type { FreePlaceholderConfig } from "./types";

const config: FreePlaceholderConfig = {
  baseUrl: "https://freeplaceholder.com",
};

export function configure(options: Partial<FreePlaceholderConfig>): void {
  if (options.baseUrl !== undefined) {
    config.baseUrl = options.baseUrl.replace(/\/+$/, "");
  }
}

export function getConfig(): FreePlaceholderConfig {
  return { ...config };
}
