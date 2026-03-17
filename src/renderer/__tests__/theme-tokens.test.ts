import { describe, expect, it } from "vitest";

import { interactiveStateClasses, themeTokenSpec, themeTokens } from "../lib/theme-tokens";

describe("theme token contract", () => {
  it("matches the agreed dark glassmorphism token values", () => {
    expect(themeTokens.bgCanvas).toBe("#0B0F14");
    expect(themeTokens.bgApp).toBe("#0F141B");
    expect(themeTokens.bgShell).toBe("rgba(255, 255, 255, 0.03)");
    expect(themeTokens.bgPanel).toBe("rgba(255, 255, 255, 0.045)");
    expect(themeTokens.bgRaised).toBe("rgba(255, 255, 255, 0.075)");
    expect(themeTokens.borderDefault).toBe("rgba(173, 185, 214, 0.14)");
    expect(themeTokens.borderSoft).toBe("rgba(193, 203, 229, 0.22)");
    expect(themeTokens.textPrimary).toBe("#F5F7FB");
    expect(themeTokens.textSecondary).toBe("rgba(223, 230, 245, 0.86)");
    expect(themeTokens.textMuted).toBe("rgba(179, 190, 214, 0.78)");
    
    expect(themeTokens.surfaceCanvas).toBe("#090a0c");
    expect(themeTokens.surfaceGlass).toBe("rgba(18, 20, 26, 0.68)");
    expect(themeTokens.surfaceGlassStrong).toBe("rgba(12, 14, 18, 0.88)");
    expect(themeTokens.surfaceGlassHover).toBe("rgba(36, 40, 49, 0.78)");
    
    expect(themeTokens.borderSubtle).toBe("rgba(255, 255, 255, 0.06)");
    expect(themeTokens.borderActive).toBe("rgba(255, 255, 255, 0.22)");
    
    expect(themeTokens.accentAuroraStart).toBe("#5D71CF");
    expect(themeTokens.accentAuroraEnd).toBe("#7D8DE0");
    expect(themeTokens.categorySuccess).toBe("#95A6F2");
    expect(themeTokens.categoryFormal).toBe("#6F84E8");
    expect(themeTokens.categoryFinancial).toBe("#FF375F");
    expect(themeTokens.categorySummary).toBe("#8E8E93");
    expect(themeTokens.categoryNeutral).toBe("#8E8E93");
    expect(themeTokens.categoryMedia).toBe("#6F84E8");
    
    expect(themeTokens.focusRing).toBe("rgba(111, 132, 232, 0.5)");
    
    expect(themeTokenSpec["accent.slate.500"]).toBe("#6F84E8");
    expect(themeTokenSpec["accent.aurora.end"]).toBe("#7D8DE0");
    expect(themeTokenSpec["category.success"]).toBe("#95A6F2");
    expect(themeTokenSpec["surface.glass"]).toBe("rgba(18, 20, 26, 0.68)");
    expect(themeTokenSpec["border.subtle"]).toBe("rgba(255, 255, 255, 0.06)");
  });
});

describe("interactive state mapping", () => {
  it("maps default/hover/active/focus/info/critical to dark glass token families", () => {
    expect(interactiveStateClasses.default).toContain("var(--border-subtle)");
    expect(interactiveStateClasses.default).toContain("var(--surface-glass)");

    expect(interactiveStateClasses.hover).toContain("var(--border-active)");
    expect(interactiveStateClasses.hover).toContain("var(--surface-glass-hover)");

    expect(interactiveStateClasses.active).toContain("var(--accent-slate-500)");
    expect(interactiveStateClasses.active).toContain("var(--surface-glass-strong)");
    expect(interactiveStateClasses.active).toContain("var(--text-primary)");

    expect(interactiveStateClasses.focus).toContain("var(--focus-ring)");
    expect(interactiveStateClasses.focus).toContain("focus-visible:ring-offset-0");

    expect(interactiveStateClasses.info).toContain("var(--category-media)");
    expect(interactiveStateClasses.info).toContain("var(--surface-glass)");

    expect(interactiveStateClasses.critical).toContain("var(--category-financial)");
    expect(interactiveStateClasses.critical).toContain("var(--surface-glass-strong)");
  });
});
