const configuredOrigin = process.env.SITE_ORIGIN;
const siteUrl = configuredOrigin ? new URL(configuredOrigin) : null;

if (
  siteUrl &&
  (siteUrl.protocol !== "https:" ||
    siteUrl.username ||
    siteUrl.password ||
    siteUrl.pathname !== "/" ||
    siteUrl.search ||
    siteUrl.hash)
) {
  throw new Error("SITE_ORIGIN must be an HTTPS origin.");
}

const origin = siteUrl?.origin ?? "";
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "TNS",
  url: origin,
}).replaceAll("<", "\\u003c");

export default {
  name: "TNS",
  origin,
  structuredData,
  indexable: process.env.SITE_INDEXABLE === "true" && Boolean(origin),
};
