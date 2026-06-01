import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const pagesDir = resolve(__dirname, "../client/src/pages");

describe("Page-specific SEO via useSEO hook", () => {
  const pages = [
    { file: "Home.tsx", expectedTitle: "Icobo Group" },
    { file: "Products.tsx", expectedTitle: "Products" },
    { file: "MetalPrices.tsx", expectedTitle: "LME Metal Prices" },
    { file: "MarketData.tsx", expectedTitle: "Market Data" },
    { file: "AboutUs.tsx", expectedTitle: "About Us" },
    { file: "Gallery.tsx", expectedTitle: "Gallery" },
    { file: "Careers.tsx", expectedTitle: "Careers" },
    { file: "Platform.tsx", expectedTitle: "Trading Platform" },
    { file: "Blog.tsx", expectedTitle: "Market Insights" },
  ];

  for (const page of pages) {
    it(`${page.file} should import and use useSEO hook`, () => {
      const filePath = resolve(pagesDir, page.file);
      expect(existsSync(filePath)).toBe(true);
      const content = readFileSync(filePath, "utf-8");
      expect(content).toContain('import { useSEO }');
      expect(content).toContain('useSEO({');
    });

    it(`${page.file} should have a useSEO title containing "${page.expectedTitle}"`, () => {
      const filePath = resolve(pagesDir, page.file);
      const content = readFileSync(filePath, "utf-8");
      // Match the title inside useSEO({ title: "..." })
      const seoBlock = content.match(/useSEO\(\{[^}]*title:\s*"([^"]+)"/);
      expect(seoBlock).not.toBeNull();
      expect(seoBlock![1]).toContain(page.expectedTitle);
    });

    it(`${page.file} should have a useSEO description between 50-200 characters`, () => {
      const filePath = resolve(pagesDir, page.file);
      const content = readFileSync(filePath, "utf-8");
      // Match description inside useSEO block
      const seoBlock = content.match(/useSEO\(\{[^}]*description:\s*"([^"]+)"/);
      expect(seoBlock).not.toBeNull();
      const desc = seoBlock![1];
      expect(desc.length).toBeGreaterThanOrEqual(50);
      expect(desc.length).toBeLessThanOrEqual(200);
    });

    it(`${page.file} should have useSEO keywords`, () => {
      const filePath = resolve(pagesDir, page.file);
      const content = readFileSync(filePath, "utf-8");
      const seoBlock = content.match(/useSEO\(\{[^}]*keywords:\s*"([^"]+)"/);
      expect(seoBlock).not.toBeNull();
      expect(seoBlock![1].length).toBeGreaterThan(10);
    });
  }
});

describe("Blog/Insights page", () => {
  const blogPath = resolve(pagesDir, "Blog.tsx");

  it("Blog.tsx should exist", () => {
    expect(existsSync(blogPath)).toBe(true);
  });

  it("should contain at least 5 articles", () => {
    const content = readFileSync(blogPath, "utf-8");
    const articleMatches = content.match(/id:\s*"/g);
    expect(articleMatches).not.toBeNull();
    expect(articleMatches!.length).toBeGreaterThanOrEqual(5);
  });

  it("should have category filter functionality", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("activeCategory");
    expect(content).toContain("Market Analysis");
    expect(content).toContain("Sustainability");
    expect(content).toContain("Industry Trends");
    expect(content).toContain("Company News");
  });

  it("should have article images from CDN", () => {
    const content = readFileSync(blogPath, "utf-8");
    expect(content).toContain("d2xsxph8kpxj0f.cloudfront.net");
  });
});

describe("Insights route in App.tsx", () => {
  const appPath = resolve(__dirname, "../client/src/App.tsx");

  it("should have /insights route", () => {
    const content = readFileSync(appPath, "utf-8");
    expect(content).toContain('/insights');
    expect(content).toContain('Blog');
  });
});

describe("Sitemap includes insights page", () => {
  const sitemapPath = resolve(__dirname, "../client/public/sitemap.xml");

  it("should include /insights in sitemap.xml", () => {
    const content = readFileSync(sitemapPath, "utf-8");
    expect(content).toContain("icobogroup.com/insights");
  });
});

describe("useSEO hook", () => {
  const hookPath = resolve(__dirname, "../client/src/hooks/useSEO.ts");

  it("should exist", () => {
    expect(existsSync(hookPath)).toBe(true);
  });

  it("should set document.title", () => {
    const content = readFileSync(hookPath, "utf-8");
    expect(content).toContain("document.title");
  });

  it("should update meta description", () => {
    const content = readFileSync(hookPath, "utf-8");
    expect(content).toContain('meta[name="description"]');
  });

  it("should update meta keywords", () => {
    const content = readFileSync(hookPath, "utf-8");
    expect(content).toContain('meta[name="keywords"]');
  });

  it("should restore default title on cleanup", () => {
    const content = readFileSync(hookPath, "utf-8");
    expect(content).toContain("Icobo Group | Global Materials & Circular Supply");
  });
});
