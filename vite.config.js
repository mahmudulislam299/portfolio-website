import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { portfolio } from "./src/portfolioData.js";

// The "Download CV" buttons show only when the file named by person.cv is in
// public/, so the site never links to a missing PDF. Checked at build time (and
// when the dev server starts: restart it after adding the file).
const cv = portfolio.person.cv;
const cvUrl = cv && existsSync(`public${cv}`) ? cv : "";

// schema.org Person data for index.html, built from portfolioData.js so links
// such as LinkedIn are written once. Never include the email or phone here.
function personJsonLd() {
  const { person, seo, socialLinks, researchProfiles, experience } = portfolio;
  const job = experience.find(j => j.roles.some(r => r.current));
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.fullName,
    jobTitle: person.headline,
    ...(job && { worksFor: { "@type": "Organization", name: job.company } }),
    alumniOf: { "@type": "CollegeOrUniversity", name: seo.university },
    address: { "@type": "PostalAddress", addressLocality: person.location.split(",")[0], addressCountry: seo.countryCode },
    url: seo.siteUrl,
    image: new URL(person.photo, seo.siteUrl).href,
    sameAs: [...socialLinks.filter(l => l.href.startsWith("http")).map(l => l.href), ...researchProfiles.map(p => p.href)],
    knowsAbout: seo.knowsAbout,
  };
  return `<script type="application/ld+json">${JSON.stringify(data, null, 2).replace(/</g, "\\u003c")}</script>`;
}

const injectJsonLd = {
  name: "person-jsonld",
  transformIndexHtml: html => html.replace("<!--person-jsonld-->", personJsonLd()),
};

export default defineConfig({
  plugins: [react(), tailwindcss(), injectJsonLd],
  define: { __CV_URL__: JSON.stringify(cvUrl) },
});
