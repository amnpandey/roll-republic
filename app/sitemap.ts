import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/build", "/cart", "/checkout", "/about", "/contact"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: "2026-12-20",
    }),
  );

  const productRoutes = products.map((product) => ({
    url: `${siteConfig.url}/menu/${product.slug}`,
    lastModified: "2026-12-20",
  }));

  return [...routes, ...productRoutes];
}
