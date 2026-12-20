import { categories, products } from "@/lib/catalog";
import { siteConfig } from "@/lib/seo";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    servesCuisine: categories.map((category) => category.name),
    priceRange: "₹₹",
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "12, 100 Feet Road, Indiranagar",
      addressLocality: "Bengaluru",
      postalCode: "560038",
      addressCountry: "IN",
    },
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: categories.map((category) => ({
        "@type": "MenuSection",
        name: category.name,
        hasMenuItem: products
          .filter((product) => product.category === category.id)
          .map((product) => ({
            "@type": "MenuItem",
            name: product.name,
            description: product.description,
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: "INR",
            },
          })),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
