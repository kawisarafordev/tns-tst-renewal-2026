import company from "./company.js";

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

const socialImage = origin ? `${origin}${company.logo}` : "";
const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  alternateName: company.thaiName,
  url: origin || new URL(company.inquiryUrl).origin,
  ...(socialImage && { logo: socialImage }),
  telephone: company.phone.number,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "98/12 Moo 20, Bang Phli Yai",
    addressLocality: "Bang Phli",
    addressRegion: "Samut Prakan",
    postalCode: "10540",
    addressCountry: "TH",
  },
}).replaceAll("<", "\\u003c");

export default {
  name: "TNS",
  origin,
  structuredData,
  organization,
  socialImage,
  indexable: process.env.SITE_INDEXABLE === "true" && Boolean(origin),
};
