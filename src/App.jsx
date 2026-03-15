import { useState } from "react";

const sections = [
  {
    id: "foundations",
    emoji: "🏗️",
    title: "1. Foundations",
    subtitle: "How search engines work",
    color: "#00C9A7",
    content: [
      {
        heading: "How Google Crawls Your Site",
        body: "Googlebot discovers pages via links and sitemaps, fetches HTML, renders JS, then indexes content. If your page can't be crawled → it can't rank.",
        tip: "Test crawlability: paste your URL into Google Search Console → URL Inspection Tool"
      },
      {
        heading: "The 3 Pillars of SEO",
        body: "• Technical SEO — can crawlers access & understand your site?\n• On-Page SEO — is your content relevant & well-structured?\n• Off-Page SEO — do authoritative sites link to you?",
        tip: "All three must work together. Strong content with poor technical SEO = invisible site."
      }
    ]
  },
  {
    id: "technical",
    emoji: "⚙️",
    title: "2. Technical SEO",
    subtitle: "Make your app crawlable",
    color: "#4F8EF7",
    content: [
      {
        heading: "Meta Tags (The Bare Minimum)",
        code: `<!-- In your <head> -->
<title>Page Title (50–60 chars) | Brand</title>
<meta name="description" content="Compelling summary, 150–160 chars." />
<link rel="canonical" href="https://yourdomain.com/page" />
<meta name="robots" content="index, follow" />`,
        tip: "Every page needs a unique title + description. Duplicates hurt rankings."
      },
      {
        heading: "Open Graph (Social Sharing)",
        code: `<meta property="og:title" content="Your Title" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="https://yoursite.com/og-image.jpg" />
<meta property="og:url" content="https://yoursite.com/page" />
<meta property="og:type" content="website" />
<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />`,
        tip: "OG image should be 1200×630px. This controls how your links look when shared."
      },
      {
        heading: "Sitemap & robots.txt",
        code: `<!-- /robots.txt -->
User-agent: *
Allow: /
Disallow: /admin/
Sitemap: https://yourdomain.com/sitemap.xml

<!-- sitemap.xml (basic) -->
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2025-01-01</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>`,
        tip: "Submit sitemap.xml in Google Search Console. For Next.js use next-sitemap package."
      },
      {
        heading: "Structured Data (Schema.org)",
        code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Your App Name",
  "description": "What your app does",
  "url": "https://yourdomain.com",
  "author": {
    "@type": "Person",
    "name": "Your Name"
  }
}
</script>`,
        tip: "Schema helps Google show rich results (stars, FAQs, breadcrumbs). Use schema.org/WebApplication for web apps."
      },
      {
        heading: "Core Web Vitals (Ranking Factor!)",
        body: "Google measures 3 performance metrics:\n• LCP (Largest Contentful Paint) → < 2.5s\n• INP (Interaction to Next Paint) → < 200ms\n• CLS (Cumulative Layout Shift) → < 0.1",
        tip: "Run PageSpeed Insights (pagespeed.web.dev) to get your score. Fix image sizes, lazy-load below-fold images, preload key fonts."
      },
      {
        heading: "Mobile-First & HTTPS",
        body: "Google indexes the mobile version of your site first. HTTPS is a confirmed ranking signal — no SSL = ranking penalty + browser warnings.",
        tip: "Use responsive design, set viewport meta tag, and always use HTTPS. Free SSL from Let's Encrypt."
      }
    ]
  },
  {
    id: "onpage",
    emoji: "📝",
    title: "3. On-Page SEO",
    subtitle: "Content that ranks",
    color: "#F7B731",
    content: [
      {
        heading: "URL Structure",
        body: "Bad:  /p?id=123\nGood: /blog/how-to-learn-seo\n\nRules: lowercase, hyphens (not underscores), descriptive, short. Include your target keyword.",
        tip: "Never change URLs after indexing without a 301 redirect — you'll lose all ranking juice."
      },
      {
        heading: "Heading Hierarchy (H1–H6)",
        code: `<!-- One H1 per page — your main keyword -->
<h1>How to Learn SEO from Zero to Hero</h1>

<!-- H2s for main sections -->
<h2>Technical SEO Fundamentals</h2>

<!-- H3s for subsections -->
<h3>Setting Up Your robots.txt</h3>`,
        tip: "One H1 only. Use H2/H3 to create logical structure. Google uses headings to understand page structure."
      },
      {
        heading: "Keyword Strategy",
        body: "• Target 1 primary keyword per page\n• Add 3–5 related (LSI) keywords naturally\n• Use keywords in: Title, H1, first 100 words, meta description, URL, image alt text\n• Avoid keyword stuffing — write for humans first",
        tip: "Free research tools: Google Search Console, Ubersuggest (free tier), AnswerThePublic, Google autocomplete."
      },
      {
        heading: "Image Optimization",
        code: `<!-- Always add descriptive alt text -->
<img 
  src="/hero-image.webp"
  alt="Developer writing SEO code on laptop"
  width="800" 
  height="600"
  loading="lazy"
/>`,
        tip: "Use WebP format (30–50% smaller). Compress images with Squoosh. Alt text helps both accessibility and image SEO."
      },
      {
        heading: "Internal Linking",
        body: "Link between related pages on your site using descriptive anchor text. This:\n• Spreads 'link equity' across pages\n• Helps crawlers discover all pages\n• Increases time-on-site",
        tip: "Aim for 2–5 internal links per page. Avoid generic anchors like 'click here' — use descriptive text."
      }
    ]
  },
  {
    id: "spa",
    emoji: "⚡",
    title: "4. SPAs & React SEO",
    subtitle: "Special rules for web apps",
    color: "#FF6B6B",
    content: [
      {
        heading: "The SPA Problem",
        body: "React/Vue/Angular apps render content via JavaScript. Googlebot may not execute JS fast enough → your content appears blank to crawlers. This is the #1 SEO mistake for web app developers.",
        tip: "Test your page: disable JS in browser DevTools → if content disappears, you have an SEO problem."
      },
      {
        heading: "Solution 1: Server-Side Rendering (SSR)",
        code: `// Next.js — getServerSideProps
export async function getServerSideProps() {
  const data = await fetchData();
  return { props: { data } };
}
// HTML is pre-rendered on server → crawlers see full content`,
        tip: "Best for dynamic content that changes often (dashboards, user feeds)."
      },
      {
        heading: "Solution 2: Static Site Generation (SSG)",
        code: `// Next.js — getStaticProps
export async function getStaticProps() {
  const posts = await getPosts();
  return { props: { posts } };
}
// Pages pre-built at build time → fastest possible load`,
        tip: "Best for blogs, marketing pages, docs. Use with getStaticPaths for dynamic routes."
      },
      {
        heading: "Dynamic Meta Tags (React Helmet / Next.js Head)",
        code: `// Next.js
import Head from 'next/head';

export default function BlogPost({ post }) {
  return (
    <>
      <Head>
        <title>{post.title} | My Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:image" content={post.coverImage} />
      </Head>
      <article>{/* content */}</article>
    </>
  );
}`,
        tip: "Each route must have its own unique meta tags. Static <title> in index.html is NOT enough for SPAs."
      }
    ]
  },
  {
    id: "offpage",
    emoji: "🔗",
    title: "5. Off-Page SEO",
    subtitle: "Build authority",
    color: "#A55EEA",
    content: [
      {
        heading: "Backlinks — The Currency of SEO",
        body: "When reputable sites link to yours, Google sees it as a vote of confidence. Quality > quantity:\n• 1 link from a DA80 site > 100 links from DA10 sites\n• Avoid buying links — Google penalizes this",
        tip: "Check your backlink profile free: ahrefs.com/backlink-checker or Neil Patel's free tools."
      },
      {
        heading: "How to Earn Backlinks",
        body: "• Write genuinely useful, shareable content\n• Guest post on industry blogs\n• Get listed in directories (ProductHunt, GitHub, Indie Hackers)\n• Create free tools people link to naturally\n• HARO (Help a Reporter Out) for press mentions",
        tip: "The best backlink strategy: build something so useful that people link to it organically."
      },
      {
        heading: "Local SEO (if applicable)",
        body: "If your app has a physical presence or targets local users:\n• Create a Google Business Profile\n• Add LocalBusiness schema markup\n• Get consistent NAP (Name, Address, Phone) across directories",
        tip: "Even purely online tools can rank for local searches if you add location context."
      }
    ]
  },
  {
    id: "monitoring",
    emoji: "📊",
    title: "6. Monitoring & Tools",
    subtitle: "Measure what matters",
    color: "#26de81",
    content: [
      {
        heading: "Essential Free Tools",
        body: "• Google Search Console — see how Google sees your site, fix errors\n• Google Analytics 4 — track traffic and user behavior\n• PageSpeed Insights — Core Web Vitals score\n• Screaming Frog (free, 500 URLs) — crawl your site like Google\n• Ahrefs Webmaster Tools (free) — backlinks + site audit",
        tip: "Start with Google Search Console — it's the most important and completely free."
      },
      {
        heading: "Google Search Console Setup",
        body: "1. Go to search.google.com/search-console\n2. Add property → verify via DNS or HTML tag\n3. Submit sitemap.xml\n4. Check Coverage report for crawl errors\n5. Monitor Performance → impressions, clicks, average position",
        tip: "After publishing new content, use URL Inspection → Request Indexing to speed up discovery."
      },
      {
        heading: "SEO Checklist Before Every Launch",
        body: "✅ Unique title + meta description on every page\n✅ Canonical tags set correctly\n✅ Sitemap submitted to Search Console\n✅ robots.txt not blocking key pages\n✅ All images have alt text\n✅ Mobile-responsive + HTTPS\n✅ Core Web Vitals passing\n✅ Structured data validated (schema.org validator)\n✅ No broken internal links\n✅ Open Graph tags for social sharing",
        tip: "Bookmark this checklist and run through it before every major release."
      }
    ]
  }
];

export default function App() {
  const [active, setActive] = useState("foundations");
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (key) => {
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const currentSection = sections.find(s => s.id === active);

  return (
    <div style={{
      fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
      background: "#0A0E1A",
      minHeight: "100vh",
      color: "#E2E8F0",
      display: "flex",
      flexDirection: "column",
      margin: 0,
      padding: 0
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D1B2A 0%, #1a2744 100%)",
        borderBottom: "1px solid #1E3A5F",
        padding: "2rem",
        textAlign: "center"
      }}>
        <div style={{ fontSize: "0.75rem", color: "#4F8EF7", letterSpacing: "0.2em", marginBottom: "0.5rem" }}>
          WEB DEVELOPER'S GUIDE TO
        </div>
        <h1 style={{
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 800,
          margin: 0,
          background: "linear-gradient(90deg, #00C9A7, #4F8EF7, #A55EEA)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>
          SEO: Zero to Hero
        </h1>
        <p style={{ color: "#64748B", marginTop: "0.5rem", fontSize: "0.85rem" }}>
          Everything a developer needs to rank on Google
        </p>
      </div>

      {/* Nav */}
      <div style={{
        display: "flex",
        overflowX: "auto",
        gap: "0.5rem",
        padding: "1rem 1.5rem",
        background: "#0D1320",
        borderBottom: "1px solid #1E3A5F",
        scrollbarWidth: "none"
      }}>
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            style={{
              whiteSpace: "nowrap",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              border: `1px solid ${active === s.id ? s.color : "#1E3A5F"}`,
              background: active === s.id ? `${s.color}18` : "transparent",
              color: active === s.id ? s.color : "#64748B",
              cursor: "pointer",
              fontSize: "0.78rem",
              fontFamily: "inherit",
              fontWeight: active === s.id ? 700 : 400,
              transition: "all 0.2s"
            }}
          >
            {s.emoji} {s.title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: "1.5rem", maxWidth: "900px", width: "100%", margin: "0 auto" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.4rem", color: currentSection.color }}>
            {currentSection.emoji} {currentSection.title}
          </h2>
          <p style={{ margin: "0.25rem 0 0", color: "#64748B", fontSize: "0.85rem" }}>
            {currentSection.subtitle}
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {currentSection.content.map((item, i) => {
            const key = `${active}-${i}`;
            const isOpen = expandedItems[key] !== false;
            return (
              <div key={key} style={{
                background: "#0D1320",
                border: `1px solid #1E3A5F`,
                borderLeft: `3px solid ${currentSection.color}`,
                borderRadius: "8px",
                overflow: "hidden"
              }}>
                <button
                  onClick={() => toggleItem(key)}
                  style={{
                    width: "100%",
                    padding: "1rem 1.25rem",
                    background: "transparent",
                    border: "none",
                    color: "#E2E8F0",
                    cursor: "pointer",
                    textAlign: "left",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontFamily: "inherit",
                    fontSize: "0.95rem",
                    fontWeight: 600
                  }}
                >
                  {item.heading}
                  <span style={{ color: currentSection.color, fontSize: "0.8rem" }}>
                    {isOpen ? "▲" : "▼"}
                  </span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 1.25rem 1.25rem" }}>
                    {item.body && (
                      <p style={{
                        color: "#94A3B8",
                        fontSize: "0.85rem",
                        lineHeight: 1.8,
                        whiteSpace: "pre-line",
                        margin: "0 0 1rem"
                      }}>
                        {item.body}
                      </p>
                    )}
                    {item.code && (
                      <pre style={{
                        background: "#060A14",
                        border: "1px solid #1E3A5F",
                        borderRadius: "6px",
                        padding: "1rem",
                        fontSize: "0.78rem",
                        color: "#7DD3FC",
                        overflowX: "auto",
                        margin: "0 0 1rem",
                        lineHeight: 1.7
                      }}>
                        <code>{item.code}</code>
                      </pre>
                    )}
                    {item.tip && (
                      <div style={{
                        background: `${currentSection.color}12`,
                        border: `1px solid ${currentSection.color}30`,
                        borderRadius: "6px",
                        padding: "0.75rem 1rem",
                        fontSize: "0.8rem",
                        color: currentSection.color,
                        display: "flex",
                        gap: "0.5rem",
                        alignItems: "flex-start"
                      }}>
                        <span>💡</span>
                        <span>{item.tip}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center",
        padding: "1.5rem",
        color: "#334155",
        fontSize: "0.75rem",
        borderTop: "1px solid #1E3A5F"
      }}>
        SEO is a long game — results typically take 3–6 months. Stay consistent. 🚀
      </div>
    </div>
  );
}
