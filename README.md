# VAMaster Academy: The Ultimate Tech VA Flight Simulator 🚀

> **GitHub Repository Description:**
> An interactive flight simulator and training academy for Technical Virtual Assistants. Features 7 hands-on simulations (WordPress, Google Search Console, SEMrush, HTML/CSS Live Editor, Landing Page CRO Builder, Tech SEO Auditor, and GA4 Analytics) with automatic progress syncing and custom graduation certification. Built with React, TypeScript, and Vite.

---

VAMaster Academy is a comprehensive, highly interactive training platform designed to take aspiring Virtual Assistants to professional-grade technical competency. Instead of reading passive articles, students learn by **doing** inside direct, mock simulations of the exact systems they will use in production client roles.

## 🎓 Curriculum Overview

The academy covers the 7 required technical domains for modern VA roles:

1. **Google Search Console**: Indexing, crawl diagnostics, sitemaps, and DNS domain verification.
2. **SEMrush & Keyword Research**: Keyword Magic filtering, KD% vs. search volume analysis, and content gap reporting.
3. **WordPress & Site Builders**: Troubleshooting theme/plugin conflicts (fixing the "White Screen of Death") and configuring custom permalink structures.
4. **Basic Web Updates**: HTML5 structure, strong-tags, CSS layouts, CTA styling, and responsive image loading.
5. **Landing Pages & Conversion Rate Optimization**: Visual page layouts, USP placement, A/B split testing metrics, and form conversion math.
6. **On-Page & Tech SEO Audits**: Optimizing meta tags, cleaning heading hierarchies, writing descriptive image ALT text, and verifying robots.txt syntax.
7. **Website Analytics & Optimization**: Google Analytics 4 dashboard metrics, Google Tag Manager container trigger setups, and Hotjar heatmaps.

---

## 🛠️ The 7 Interactive Flight Simulators

To qualify for graduation, students must pass interactive lab exercises inside custom-built mock environments:

*   **Google Search Console Simulator**: Verify a client domain by copying a TXT record into a mock GoDaddy DNS Manager, then submit an XML sitemap and inspect URLs for crawling issues.
*   **SEMrush Keyword Magic Tool**: Query and filter an active keyword sheet to find "gold-mine" terms with **Search Volume > 1,000** and **Keyword Difficulty (KD) < 35%**.
*   **WordPress Admin Simulator**: Deactivate buggy plugins in sequence to resolve a mock database connection error and recover a client's website live, followed by setting optimal Permalinks.
*   **HTML/CSS Live Editor**: Modify raw banner source code using standard tags, update CTA styling to client-branded Hex codes, and verify the design in a real-time iframe preview frame.
*   **Landing Page CRO Builder**: Assemble high-converting sections (Hero, Features, Testimonials, Form) and select heading/button variables to compute conversion rate estimates.
*   **SEO Auditor Panel**: Analyze a mock product landing page with critical SEO errors. Rewrite titles/meta descriptions and fix broken image ALT attributes to achieve a 100/100 score.
*   **GA4 Reporting Panel**: Monitor traffic metrics across Organic, Paid, and Referral channels, identify a conversion drop-off point, and configure a mock GTM Tag for Page Views.

---

## ⚙️ Technical Stack & Design

*   **Core**: React 18, TypeScript 5, Vite.
*   **Icons**: Lucide React.
*   **Aesthetics**: Glassmorphism dashboard, dynamic particle effects using canvas-confetti, responsive sidebar drawers, and custom-styled scrolling views.
*   **State & Sync**: Custom React Progress Context with double-layer syncing:
    *   *Primary layer*: Instant local persistence (`localStorage`).
    *   *Cloud Sync layer*: Integrated with a Supabase backend. Users can input their own API key/URL credentials directly in the dashboard setting panel.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (version 18 or higher is recommended).

### Installation & Local Run

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/vamaster-academy.git
    cd vamaster-academy
    ```

2.  Install all dependencies:
    ```bash
    npm install
    ```

3.  Launch the development server:
    ```bash
    npm run dev
    ```

4.  Build the production bundle:
    ```bash
    npm run build
    ```

### Cloud Sync Database Schema (Optional)
If you wish to host your progress database using Supabase, create a table named `va_academy_progress` with the following schema:

```sql
create table va_academy_progress (
  username text primary key,
  progress jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

Enable Row Level Security (RLS) or add standard policies to allow read/write actions using the Supabase anon client.
