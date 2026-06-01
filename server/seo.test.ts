import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

describe("SEO meta tags", () => {
  const indexHtml = readFileSync(
    resolve(__dirname, "../client/index.html"),
    "utf-8"
  );

  it("title should be between 30 and 60 characters", () => {
    const match = indexHtml.match(/<title>(.*?)<\/title>/);
    expect(match).not.toBeNull();
    const title = match![1];
    expect(title.length).toBeGreaterThanOrEqual(30);
    expect(title.length).toBeLessThanOrEqual(60);
  });

  it("meta description should be between 50 and 160 characters", () => {
    const match = indexHtml.match(
      /<meta\s+name="description"\s+content="(.*?)"\s*\/>/
    );
    expect(match).not.toBeNull();
    const desc = match![1];
    expect(desc.length).toBeGreaterThanOrEqual(50);
    expect(desc.length).toBeLessThanOrEqual(160);
  });

  it("meta keywords should be present and non-empty", () => {
    const match = indexHtml.match(
      /<meta\s+name="keywords"\s+content="(.*?)"\s*\/>/
    );
    expect(match).not.toBeNull();
    const keywords = match![1];
    expect(keywords.length).toBeGreaterThan(10);
    expect(keywords).toContain("metal scrap");
    expect(keywords).toContain("Icobo Group");
    // Should have 3-8 keywords
    const keywordCount = keywords.split(",").length;
    expect(keywordCount).toBeGreaterThanOrEqual(3);
    expect(keywordCount).toBeLessThanOrEqual(8);
  });
});

describe("Image alt text in Home.tsx", () => {
  const homeTsx = readFileSync(
    resolve(__dirname, "../client/src/pages/Home.tsx"),
    "utf-8"
  );

  it("should not have any images with empty alt text", () => {
    const emptyAltMatches = homeTsx.match(/alt=""/g);
    expect(emptyAltMatches).toBeNull();
  });

  it("all img tags should have an alt attribute", () => {
    // Find all <img tags and check each has an alt attribute
    const imgTags = homeTsx.match(/<img\s[^>]*>/g) || [];
    expect(imgTags.length).toBeGreaterThan(0);
    for (const tag of imgTags) {
      expect(tag).toMatch(/alt=/);
    }
  });
});
