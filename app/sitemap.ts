import { MetadataRoute } from "next";

// Regenerate the sitemap at most once an hour so new blog posts get picked up.
export const revalidate = 3600;

const baseUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.etikonapaul.com"
).replace(/\/$/, "");

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

// Every public, indexable route. Keep in sync with src/app.
// Intentionally excluded: /free-audit (redirects to /contact), /insights (not linked anywhere),
// /api/* (disallowed in robots.ts).
const staticRoutes: Entry[] = [
  { path: "", changeFrequency: "monthly", priority: 1 },

  // Services
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/services/website-design-development",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/website-redesign",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/seo-foundation",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/custom-web-applications",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/lead-generation-conversion",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/services/crm-automation",
    changeFrequency: "monthly",
    priority: 0.8,
  },

  // Industries
  { path: "/industries", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/industries/real-estate",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/industries/construction-contractors",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/industries/law-firms", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/industries/professional-services",
    changeFrequency: "monthly",
    priority: 0.8,
  },

  // Company
  { path: "/about", changeFrequency: "yearly", priority: 0.7 },
  { path: "/work", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
];

interface PostSummary {
  slug: string;
  updatedAt?: string;
  publishedAt?: string;
}

// Blog posts come from the posts API; if it's unreachable at build time we just skip them.
async function getPostEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const res = await fetch(`${baseUrl}/api/posts`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const posts: PostSummary[] = await res.json();
    return posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt || Date.now()),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = staticRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency,
      priority,
    }),
  );

  return [...pages, ...(await getPostEntries())];
}
