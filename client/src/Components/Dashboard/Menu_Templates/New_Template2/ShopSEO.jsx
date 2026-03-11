import { Helmet } from "react-helmet-async";

const ShopSEO = ({ Shop }) => {
  const baseUrl = Shop?.customDomain
    ? `https://${Shop.customDomain}`
    : `https://onlineshop4u.in/${Shop?.shopUsername || ""}`;

  const currentUrl =
    typeof window !== "undefined"
      ? window.location.href
      : baseUrl;

  const title = Shop?.shopName
    ? `${Shop.shopName} — Shop Online`
    : "OnlineShop4U — Create Your Store in Minutes";

  const description =
    Shop?.description ||
    "Create and manage your online store easily with OnlineShop4U. Secure payments, smart dashboard, and custom domain support.";

  const image =
    Shop?.logo?.url ||
    "https://onlineshop4u.in/og-image.png";

  const keywords = [
    Shop?.shopName,
    "ecommerce",
    "online store",
    "shop builder",
    "custom domain",
    "online business",
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <Helmet prioritizeSeoTags>
      {/* ---------- Basic Meta ---------- */}
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={Shop?.shopName || "OnlineShop4U"} />
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#111827" />

      {/* ---------- Canonical ---------- */}
      <link rel="canonical" href={currentUrl} />

      {/* ---------- Open Graph ---------- */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={currentUrl} />
      <meta property="og:site_name" content={Shop?.shopName || "OnlineShop4U"} />

      {/* ---------- Twitter ---------- */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* ---------- Favicon ---------- */}
      <link
        rel="icon"
        type="image/png"
        href={image}
        sizes="32x32"
      />
      <link
        rel="apple-touch-icon"
        href={image}
      />
    </Helmet>
  );
};

export default ShopSEO;
