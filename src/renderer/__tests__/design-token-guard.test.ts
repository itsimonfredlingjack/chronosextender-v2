import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

const HEX_COLOR_RE = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/g;
const CSS_VAR_USAGE_RE = /var\((--[a-zA-Z0-9-]+)\)/g;
const CSS_VAR_DEF_RE = /(--[a-zA-Z0-9-]+)\s*:/g;
const IGNORED_DIRECTORIES = new Set(["__tests__", "test"]);

const walkFiles = (directory: string, predicate: (path: string) => boolean): string[] => {
  const entries = readdirSync(directory);
  const files: string[] = [];

  for (const entry of entries) {
    const absolute = join(directory, entry);
    const stats = statSync(absolute);

    if (stats.isDirectory()) {
      if (IGNORED_DIRECTORIES.has(entry)) {
        continue;
      }

      files.push(...walkFiles(absolute, predicate));
      continue;
    }

    if (predicate(absolute)) {
      files.push(absolute);
    }
  }

  return files;
};

describe("design token guard", () => {
  it("prevents hardcoded hex colors in renderer component files", () => {
    const componentsDir = join(process.cwd(), "src/renderer/components");
    const componentFiles = walkFiles(componentsDir, (path) => path.endsWith(".tsx"));

    const violations: string[] = [];

    for (const filePath of componentFiles) {
      const content = readFileSync(filePath, "utf8");
      const lines = content.split("\n");

      lines.forEach((line, index) => {
        const matches = line.match(HEX_COLOR_RE);
        if (!matches) {
          return;
        }

        const normalizedPath = relative(process.cwd(), filePath);
        violations.push(`${normalizedPath}:${index + 1} -> ${line.trim()}`);
      });
    }

    expect(violations).toEqual([]);
  });

  it("ensures every referenced css variable is declared in token sources", () => {
    const rendererDir = join(process.cwd(), "src/renderer");
    const sourceFiles = walkFiles(
      rendererDir,
      (path) => path.endsWith(".tsx") || path.endsWith(".ts") || path.endsWith(".css"),
    );

    const usageByToken = new Map<string, Set<string>>();

    for (const filePath of sourceFiles) {
      const content = readFileSync(filePath, "utf8");

      for (const match of content.matchAll(CSS_VAR_USAGE_RE)) {
        const token = match[1];
        if (!token) {
          continue;
        }

        const normalizedPath = relative(process.cwd(), filePath);
        const files = usageByToken.get(token) ?? new Set<string>();
        files.add(normalizedPath);
        usageByToken.set(token, files);
      }
    }

    const definitionSources = [
      join(process.cwd(), "src/renderer/styles.css"),
      join(process.cwd(), "src/renderer/lib/theme-tokens.ts"),
    ];

    const definedTokens = new Set<string>();

    for (const sourcePath of definitionSources) {
      const content = readFileSync(sourcePath, "utf8");

      for (const match of content.matchAll(CSS_VAR_DEF_RE)) {
        const token = match[1];
        if (token) {
          definedTokens.add(token);
        }
      }
    }

    const undefinedTokens = [...usageByToken.keys()]
      .filter((token) => !definedTokens.has(token))
      .sort((left, right) => left.localeCompare(right));

    const violations = undefinedTokens.map((token) => {
      const references = [...(usageByToken.get(token) ?? new Set<string>())]
        .sort((left, right) => left.localeCompare(right))
        .join(", ");
      return `${token} -> ${references}`;
    });

    expect(violations).toEqual([]);
  });
});
