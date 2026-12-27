export const SITE = "https://smartdonkey.ustadbillu.in";
export const AUTHOR = { "@type": "Person", name: "Faizanahmed Saiyed", url: "https://faizansaiyed.in" };
/** Data for search engines, safe to print inside a script tag. */
export const ld = (data) => ({ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") });
export const crumbs = (list) => ({ "@type": "BreadcrumbList", itemListElement: list.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) });
