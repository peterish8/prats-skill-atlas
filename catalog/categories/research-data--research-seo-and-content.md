# research-data/research-seo-and-content

Skills in this category: 62

| Skill | Available in | Description |
| --- | --- | --- |
| `content-marketer` | Claude, Codex, Agents | Use this agent when you need to develop comprehensive content strategies, create SEO-optimized marketing content, or execute multi-channel content campaigns to drive engagement and conversions. Invoke this agent for content planning, content creation, audience analysis, and measuring content ROI. |
| `firecrawl` | Claude, Codex, Agents | \| |
| `firecrawl-build` | Claude, Codex, Agents | Integrate Firecrawl into application code whenever a product, agent, or workflow needs web data inside the app: web search, live search results, page scraping, structured extraction, or browser interaction. Use when building any feature that needs data from the web in code, even if the user does not mention Firecrawl explicitly and only describes wanting web data, website content, search, scraping, or interaction in an application. Trigger for Firecrawl requests, "fire girl" shorthand, and generic app-level web-data needs that should map to `/scrape`, `/search`, or `/interact`. Do not use this skill for one-off terminal-only web tasks during the current session; use `firecrawl/cli` for those. |
| `firecrawl-build-interact` | Claude, Codex, Agents | Integrate Firecrawl `/interact` into product code for dynamic pages and browser actions after scraping. Use when a feature needs clicks, form fills, pagination, authentication-aware flows, or other multi-step interactions that plain `/scrape` cannot complete. |
| `firecrawl-build-onboarding` | Claude, Codex, Agents | Get Firecrawl credentials and SDK setup into a project. Use when an application needs `FIRECRAWL_API_KEY`, when an agent should add Firecrawl to `.env`, when the user wants to authenticate Firecrawl for app code, or when choosing the first SDK and docs for a new Firecrawl integration. This skill includes its own browser auth flow, so it does not depend on the website onboarding skill. |
| `firecrawl-build-scrape` | Claude, Codex, Agents | Integrate Firecrawl `/scrape` into product code for single-page extraction. Use when an app already has a URL and needs markdown, HTML, links, screenshots, metadata, or structured page output. Prefer this skill over broader crawl patterns when the feature is page-level. |
| `firecrawl-build-search` | Claude, Codex, Agents | Integrate Firecrawl `/search` into product code and agent workflows. Use when an app needs discovery before extraction, when the feature starts with a query instead of a URL, or when the system should search the web and optionally hydrate result content. |
| `firecrawl-company-directories` | Claude, Codex, Agents | Extract structured company lists from directories with Firecrawl. Use for scraping YC, Crunchbase, Product Hunt, G2, startup directories, category directories, or custom company databases into JSON, CSV, CRM-ready lists, or research tables. |
| `firecrawl-competitive-intel` | Claude, Codex, Agents | Monitor competitor pricing, features, changelogs, dashboards, and product changes with Firecrawl. Use for recurring competitive intelligence, pricing tier extraction, feature change tracking, or structured competitor alerts. |
| `firecrawl-crawl` | Claude, Codex, Agents | \| |
| `firecrawl-dashboard-reporting` | Claude, Codex, Agents | Pull metrics from analytics dashboards and internal web tools with Firecrawl browser. Use when the user needs dashboard reporting, cross-platform metric summaries, authenticated analytics extraction, date-range reports, or structured metrics from web dashboards. |
| `firecrawl-deep-research` | Claude, Codex, Agents | \| |
| `firecrawl-demo-walkthrough` | Claude, Codex, Agents | Walk through a product's key flows with Firecrawl browser and produce a structured UX/product walkthrough. Use for signup, onboarding, pricing, docs, dashboard, product demo prep, UX teardown, and first-run experience analysis. |
| `firecrawl-download` | Claude, Codex, Agents | \| |
| `firecrawl-interact` | Claude, Codex, Agents | \| |
| `firecrawl-knowledge-base` | Claude, Codex, Agents | Build a knowledge base from web content with Firecrawl. Use for local reference docs, RAG-ready chunks, fine-tuning datasets, documentation mirrors, topic corpora, or LLM-ready markdown organized from web sources. |
| `firecrawl-knowledge-ingest` | Claude, Codex, Agents | Ingest public or authenticated knowledge bases and docs portals with Firecrawl browser. Use for JS-heavy docs, login-gated portals, paginated help centers, support knowledge bases, or structured JSON/markdown extraction from documentation sites. |
| `firecrawl-lead-gen` | Claude, Codex, Agents | Generate structured lead lists from prospect databases and web directories with Firecrawl browser. Use for finding prospects by role, company type, industry, stage, location, technologies, or other criteria and exporting CRM-ready JSON or CSV. |
| `firecrawl-lead-research` | Claude, Codex, Agents | Produce pre-meeting lead intelligence briefs with Firecrawl. Use when the user needs company research, person research, recent news, talking points, pain points, or outreach preparation before a sales call, partnership meeting, investor conversation, or customer interview. |
| `firecrawl-map` | Claude, Codex, Agents | \| |
| `firecrawl-market-research` | Claude, Codex, Agents | Extract market, financial, earnings, industry, and company metrics with Firecrawl. Use when the user asks for market research, industry trends, public company data, financial comparisons, earnings research, or structured market reports. |
| `firecrawl-monitor` | Claude, Codex, Agents | \| |
| `firecrawl-parse` | Claude, Codex, Agents | \| |
| `firecrawl-research-index` | Claude, Codex, Agents | Find the papers that answer a research query with Firecrawl Research, using semantic search, semantic and structural expansion, and in-body verification. Always use this skill for any literature-finding / paper-retrieval task — single-paper lookups or full multi-paper sets. |
| `firecrawl-research-papers` | Claude, Codex, Agents | Find and synthesize research papers, whitepapers, PDFs, technical reports, and academic sources with Firecrawl Research, using semantic paper search, related-paper expansion, and in-body verification. Use when the user wants a literature review, paper summary, research landscape, or sourced synthesis from PDFs and scholarly/industry publications. |
| `firecrawl-scrape` | Claude, Codex, Agents | \| |
| `firecrawl-search` | Claude, Codex, Agents | \| |
| `firecrawl-shop` | Claude, Codex, Agents | Research products across the web with Firecrawl and produce a shopping recommendation or cart-ready summary. Use when the user wants to compare products, find the best option, evaluate reviews, respect budget/preferences, or shop with a saved browser session. |
| `firecrawl-workflows` | Claude, Codex, Agents | Run outcome-focused Firecrawl workflows that produce deliverables such as research reports, SEO audits, QA reports, lead lists, knowledge bases, website design systems, and other structured web-data artifacts. Use when the user wants Firecrawl to complete a business, marketing, product, or creative workflow rather than merely scrape a page or integrate API calls into code. |
| `gavelnews-editorial` | Claude, Codex, Agents | Converts a raw newspaper article or website page into a complete GavelNews current-affairs piece for CLAT aspirants using article schema v2 (hero/story/law_decode/exam_radar/challenge/one_line_revision/sources + Visual Memory Card). Every output MUST pass a behuman pass before being considered done. Use when given a newspaper/news-site URL or pasted article and asked to turn it into GavelNews content, or when asked to update the gavel-news editorial pipeline. |
| `gavelogy-judgment` | Claude, Codex, Agents | Full pipeline for Gavelogy case law notes. Given an itemId (Convex content_items or structure_items ID), generates: (1) structured HTML notes in lex-note format, (2) flashcards JSON, (3) MCQ quiz questions, (4) PDF judgment connections. Pushes notes to the live-note preview (dev server), then saves everything to Convex. Trigger: /gavelogy-judgment |
| `research` | Claude, Codex, Agents | Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated to a background agent. |
| `seo` | Claude, Codex, Agents | Comprehensive SEO analysis for any website or business type. Full site audits, single-page analysis, technical SEO (crawlability, indexability, Core Web Vitals with INP), schema markup, content quality (E-E-A-T), image optimization, sitemap analysis, and GEO for AI Overviews/ChatGPT/Perplexity. Industry detection for SaaS, e-commerce, local, publishers, agencies. Triggers on: SEO, audit, schema, Core Web Vitals, sitemap, E-E-A-T, AI Overviews, GEO, technical SEO, content quality, page speed. |
| `seo-ahrefs` | Claude, Codex, Agents | Ahrefs API analyst (extension). Reads referring domains, backlinks, organic keywords, and content explorer data via the tested @ahrefs/mcp@0.0.11 server. Pairs with seo-backlinks for multi-source confidence weighting. |
| `seo-backlinks` | Claude, Codex, Agents | Backlink profile analysis: referring domains, anchor text distribution, toxic link detection, competitor gap analysis. Works with free APIs (Moz, Bing Webmaster, Common Crawl) and DataForSEO extension. Use when user says backlinks, link profile, referring domains, anchor text, toxic links, link gap, link building, disavow, or backlink audit. |
| `seo-bing` | Claude, Codex, Agents | Bing Webmaster Tools + IndexNow extension. Microsoft Copilot citations are fed by the Bing index; this skill makes Bing visibility, link data, and IndexNow URL submission first-class. |
| `seo-cluster` | Claude, Codex, Agents | > |
| `seo-competitor-pages` | Claude, Codex, Agents | > |
| `seo-content` | Claude, Codex, Agents | > |
| `seo-content-brief` | Claude, Codex, Agents | > |
| `seo-dataforseo` | Claude, Codex, Agents | > |
| `seo-drift` | Claude, Codex, Agents | > |
| `seo-ecommerce` | Claude, Codex, Agents | > |
| `seo-firecrawl` | Claude, Codex, Agents | > |
| `seo-flow` | Claude, Codex, Agents | > |
| `seo-geo` | Claude, Codex, Agents | > |
| `seo-google` | Claude, Codex, Agents | > |
| `seo-hreflang` | Claude, Codex, Agents | > |
| `seo-image-gen` | Claude, Codex, Agents | AI image generation for SEO assets: OG/social preview images, blog hero images, schema images, product photography, infographics. Powered by Gemini via nanobanana-mcp. Requires banana extension installed. Use when user says \"generate image\", \"OG image\", \"social preview\", \"hero image\", \"blog image\", \"product photo\", \"infographic\", \"seo image\", \"create visual\", \"image-gen\", \"favicon\", \"schema image\", \"pinterest pin\", \"generate visual\", \"banner\", or \"thumbnail\". |
| `seo-images` | Claude, Codex, Agents | > |
| `seo-local` | Claude, Codex, Agents | > |
| `seo-maps` | Claude, Codex, Agents | > |
| `seo-page` | Claude, Codex, Agents | > |
| `seo-profound` | Claude, Codex, Agents | Profound LLM citation tracker (extension). Time-series brand citation rates across ChatGPT, Perplexity, and other LLMs. Pairs with seo-seranking for triangulated AI visibility coverage. |
| `seo-programmatic` | Claude, Codex, Agents | > |
| `seo-schema` | Claude, Codex, Agents | > |
| `seo-seranking` | Claude, Codex, Agents | SE Ranking AI visibility analyst (extension). Tracks AI Share-of-Voice across ChatGPT, Gemini, Perplexity, AI Overviews, and AI Mode in a single query. |
| `seo-sitemap` | Claude, Codex, Agents | > |
| `seo-specialist` | Claude, Codex, Agents | Use this agent when you need comprehensive SEO optimization encompassing technical audits, keyword strategy, content optimization, and search rankings improvement. |
| `seo-sxo` | Claude, Codex, Agents | > |
| `seo-technical` | Claude, Codex, Agents | > |
| `seo-unlighthouse` | Claude, Codex, Agents | Multi-page Lighthouse audit via the MIT-licensed Unlighthouse CLI. Free-tier alternative to running PageSpeed against every URL on a site, no API quota burn, runs locally. |
