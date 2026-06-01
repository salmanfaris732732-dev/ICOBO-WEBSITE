import { useEffect } from "react";

const PRIMARY_DOMAIN = "https://www.icobogroup.com";

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string; // e.g. "/about", "/products" — defaults to current pathname
}

/**
 * Custom hook to set page-specific SEO meta tags.
 * Sets document.title, updates meta description/keywords, and manages canonical URL.
 */
export function useSEO({ title, description, keywords, canonicalPath }: SEOProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Update meta description
    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", description);
      } else {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        metaDesc.setAttribute("content", description);
        document.head.appendChild(metaDesc);
      }
    }

    // Update meta keywords
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", keywords);
      } else {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        metaKeywords.setAttribute("content", keywords);
        document.head.appendChild(metaKeywords);
      }
    }

    // Set canonical URL — always points to www.icobogroup.com
    const path = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${PRIMARY_DOMAIN}${path === "/" ? "" : path}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonicalLink) {
      canonicalLink.setAttribute("href", canonicalUrl);
    } else {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      canonicalLink.setAttribute("href", canonicalUrl);
      document.head.appendChild(canonicalLink);
    }

    // Update og:url to match canonical
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute("content", canonicalUrl);
    } else {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      ogUrl.setAttribute("content", canonicalUrl);
      document.head.appendChild(ogUrl);
    }

    // Cleanup: restore default title when unmounting
    return () => {
      document.title = "Icobo Group | Global Materials & Circular Supply";
    };
  }, [title, description, keywords, canonicalPath]);
}
