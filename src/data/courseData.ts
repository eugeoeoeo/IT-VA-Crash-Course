export interface Chapter {
  id: string;
  title: string;
  content: string; // Markdown formatted text
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-indexed index
  explanation: string;
}

export interface LabDetails {
  id: string;
  title: string;
  description: string;
  instructions: string;
  goal: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  chapters: Chapter[];
  quiz: Question[];
  lab: LabDetails;
}

export const modules: Module[] = [
  {
    id: 'gsc',
    title: 'Google Search Console (GSC)',
    description: 'Master site verification, sitemaps, URL inspection, index coverage, and resolving crawl issues like a pro.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'gsc_c1',
        title: 'Chapter 1: Domain Verification & Registrar Management',
        content: `### 🚀 BOSS SCENARIO: "Verify our new domain property immediately!"
Your client just launched a brand-new Shopify storefront (\`barkybits.com\`) and emails you: *"Hey, we need to track our Google SEO traffic. Can you set up Google Search Console? I'm not technical. Here are our GoDaddy DNS login credentials."*

As a professional Tech VA, you don't just reply *"Sure, I will try."* You take charge. Here is **what** you are doing, **why** you are doing it, and **how** to execute it without breaking the client's site.

---

### 1. WHAT: What is GSC and Domain Verification?
Google Search Console is Google's direct hotline to site owners. It tells you which pages Google has index-crawled, what keywords are driving impressions, and if there are server bugs. 
*   **Verification** is the security gate. Because GSC reveals private traffic and indexing controls, you must prove to Google that you have administrator access to the website.

### 2. WHY: Why DNS TXT Record Verification is Superior
Google offers multiple ways to verify (HTML tags, HTML files, Google Analytics). However, **DNS TXT verification is the industry standard** because:
*   It covers the entire domain: \`barkybits.com\`, \`www.barkybits.com\`, and subdomains like \`shop.barkybits.com\` or \`blog.barkybits.com\`.
*   It covers both HTTP and HTTPS protocols.
*   *Boss Benefit:* If the client switches website servers or redesigns the store next month, DNS verification remains active, whereas an HTML file or header meta tag could be accidentally wiped out during a code update.

### 3. HOW: Step-by-Step DNS Verification Protocol
1.  **Generate the Token in GSC**:
    *   Log in to GSC using the client's corporate Gmail account.
    *   Click the property dropdown in the top-left and select **"Add Property"**.
    *   In the **"Domain"** box (left side), type the root domain: \`barkybits.com\` (do not add \`http://\` or \`www\`).
    *   Copy the generated TXT verification code. It will look like: \`google-site-verification=AbC_123..._xyz\`.
2.  **Access GoDaddy/Domain DNS Zone**:
    *   Log into the client's domain registrar (GoDaddy, Namecheap, Cloudflare, etc.).
    *   Find the domain list and click **"Manage DNS"** or **"DNS Zone Editor"**.
3.  **Add the TXT Record**:
    *   Click **"Add New Record"**.
    *   Set **Type** to \`TXT\`.
    *   Set **Name/Host** to \`@\` (this represents the root domain).
    *   Set **Value/Content** to the copied GSC token: \`google-site-verification=...\`.
    *   Set **TTL** to \`1 hour\` or \`Automatic\` / \`Default\`.
    *   Click **Save**.
4.  **Confirm and Validate**:
    *   Go back to GSC and click **"Verify"**.
    *   *Pro Tip:* DNS propagation takes time. If it fails immediately, do not panic! Wait 5-10 minutes and try again. Use a free tool like \`dnschecker.org\` to check if the TXT record is visible globally before bothering the boss.

> [!CAUTION]
> **DNS Safety First:** Never touch, edit, or delete existing \`A Records\`, \`CNAME Records\`, or \`MX Records\` while in the DNS panel. Doing so will take the client's website offline or break their company emails!`
      },
      {
        id: 'gsc_c2',
        title: 'Chapter 2: Sitemap Submission & Crawl Path Planning',
        content: `### 🚀 BOSS SCENARIO: "Google is not index-crawling our new pages!"
The client has published 20 new blog posts, but they aren't appearing in search results. The boss asks: *"Why is Google ignoring our new content? Did we set up our sitemaps correctly?"*

---

### 1. WHAT: What is an XML Sitemap?
An XML sitemap is a machine-readable directory map of your website. Unlike human menus, it lists every single page URL, along with metadata (when it was last updated and its priority). It acts as a checklist for Googlebot, guiding it to crawl the pages that matter.

### 2. WHY: Why Sitemaps are Critical for New & Large Sites
If you don't submit a sitemap, Google will eventually find pages by following links. However:
*   For **new websites** with zero external backlinks, Googlebot might not visit for months.
*   For **e-commerce sites** with thousands of product variations, a sitemap ensures Google doesn't waste its "crawl budget" on useless parameter URLs.

### 3. HOW: Locate and Submit Sitemaps
1.  **Locate the XML Sitemap**:
    *   *WordPress (RankMath/Yoast):* Usually found at \`https://barkybits.com/sitemap_index.xml\` or \`https://barkybits.com/sitemap.xml\`.
    *   *Shopify:* Automatically generated at \`https://barkybits.com/sitemap.xml\`.
    *   *Custom site:* Ask the developer, or look at the robots.txt file (which usually declares the sitemap location).
2.  **Submit to Google**:
    *   In GSC, navigate to **Indexing > Sitemaps** in the left sidebar menu.
    *   Under **"Add a new sitemap"**, enter the URL slug: \`sitemap.xml\` (or the specific file name if it's WordPress).
    *   Click **Submit**.
3.  **Audit the Sitemap Status**:
    *   **Success (Green)**: Google read it, found URLs, and added them to the crawl queue.
    *   **Has Errors**: The sitemap XML has broken links or bad redirects. Fix this by refreshing your SEO plugin settings.
    *   **Could Not Be Read**: Googlebot was blocked from accessing the file. Check if your robots.txt or firewall is blocking Google user-agents.

> [!TIP]
> **Robots.txt Declaration:** Always check if the sitemap URL is listed at the bottom of the client's robots.txt file. This helps other search engine bots (Bing, DuckDuckGo) discover it automatically!`
      },
      {
        id: 'gsc_c3',
        title: 'Chapter 3: URL Inspection & Fixing Crawl Errors',
        content: `### 🚀 BOSS SCENARIO: "Fix our index coverage warnings now!"
You open GSC and see a spike in "Excluded" pages. The boss is worried because sales are down. You need to inspect individual URLs, determine why Google rejected them, and fix the root causes.

---

### 1. WHAT: The URL Inspection Tool
This is your primary diagnostic workstation. Type any page URL from your site into the top search bar to look behind the scenes. It queries Google's database in real-time.

### 2. WHY: Distinguishing Index Statuses
*   **"URL is on Google"**: The page is indexed, ranking, and driving traffic.
*   **"URL is not on Google: Indexing errors"**: Google knows about the page but has blocked it or skipped it.

### 3. HOW: Troubleshooting the Top 4 Crawl Errors
Here is how you diagnose and fix errors like a high-level Tech VA:

#### Error A: Excluded by 'noindex' tag
*   **Why it happens:** The page source code contains \`<meta name="robots" content="noindex">\`. This instructs Googlebot: *"Go away, do not show this page in search."*
*   **How to fix:**
    *   If it is a private page (checkout, cart, customer account), leave it. It is supposed to be excluded.
    *   If it is a public blog post or product: In WordPress, open the page editor, scroll to the SEO settings block (Yoast/RankMath), and uncheck the "noindex" checkbox. If the *entire* site is blocked, go to **Settings > Reading** and uncheck *"Discourage search engines from indexing this site"*.

#### Error B: Blocked by robots.txt
*   **Why it happens:** The site's robots.txt file has a rule block (e.g., \`Disallow: /products/\`).
*   **How to fix:** Edit the robots.txt file on the server. Change the rule or remove the disallow path if it matches public pages.

#### Error C: Not Found (404)
*   **Why it happens:** The page was deleted, or the slug was changed without telling Google.
*   **How to fix:** Install a redirect plugin (like Redirection in WordPress) or configure URL Redirects in Shopify. Point the old dead URL to the new live replacement using a **301 Redirect** (permanent redirect).

#### Error D: Server Error (5xx)
*   **Why it happens:** When Googlebot visited, the host server crashed, timed out, or had a database deadlock.
*   **How to fix:** Contact the client's hosting provider (e.g., Hostinger, Bluehost, WP Engine). Ask them to check server memory limits, clear CPU usage, or check plugin conflicts.

> [!IMPORTANT]
> **Use "Test Live URL":** The default screen in GSC shows cached index data from the last crawl (which could be days old). Always click the **"Test Live URL"** button in the top right to check the current, real-time status of the code.`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'Which domain verification method in GSC is recommended to cover all subdomains and protocol types permanently?',
        options: ['HTML Tag Integration', 'DNS TXT Record Verification', 'HTML File Upload', 'Google Analytics Auto-sync'],
        correctAnswer: 1,
        explanation: 'DNS TXT verification verifies the domain at the registrar level, covering all subdomains (blog, shop) and protocols (http/https).'
      },
      {
        id: 2,
        question: 'A client publishes a critical new product page. What is the fastest way to request Google to crawl it immediately?',
        options: ['Submit a new domain DNS record', 'Wait for Google\'s weekly crawl schedule', 'Inspect the URL in GSC and click "Request Indexing"', 'Delete the robots.txt file'],
        correctAnswer: 2,
        explanation: 'The URL Inspection Tool allows you to inspect a specific URL and click "Request Indexing" to prioritize it in Google\'s crawl queue.'
      },
      {
        id: 3,
        question: 'You see an indexing error labeled "Excluded by \'noindex\' tag" on a key landing page. What is the primary fix?',
        options: ['Add a redirect', 'Remove the "noindex" meta tag from the page headers or SEO plugin settings', 'Submit a sitemap.xml', 'Rename the domain name'],
        correctAnswer: 1,
        explanation: 'Google skips pages with a noindex tag. Removing this tag from page headers or SEO settings allows index crawlers to index the page.'
      },
      {
        id: 4,
        question: 'What is a 301 redirect and why does a VA use it to resolve 404 crawl errors?',
        options: ['A code to compress pages', 'A temporary redirect that lowers site rankings', 'A permanent redirect that tells crawlers a page has moved, transferring authority and ranking to the new URL', 'A server file deletion script'],
        correctAnswer: 2,
        explanation: 'A 301 redirect permanently routes users and search bots to a new live URL, fixing 404 errors and preserving SEO rankings.'
      },
      {
        id: 5,
        question: 'In GSC, what does a "Could Not Be Read" status on a submitted sitemap indicate?',
        options: ['Google does not like the page font', 'The sitemap has a different file extension', 'Googlebot was blocked from accessing the sitemap due to a robots.txt rule, a firewall block, or a server timeout', 'The sitemap contains too many images'],
        correctAnswer: 2,
        explanation: '"Could Not Be Read" means the file is inaccessible to Google\'s crawl bot, usually due to security blocking or robots.txt rules.'
      }
    ],
    lab: {
      id: 'gsc_lab',
      title: 'Site Verification & Sitemap Submitter',
      description: 'You are working for a client who just launched their site. You must verify ownership via DNS and submit their sitemap.',
      instructions: '1. Copy the DNS TXT record from GSC. 2. Paste it as a TXT record in the DNS table. 3. Click "Verify". 4. Once verified, submit their sitemap URL "sitemap.xml" in the GSC input box.',
      goal: 'Successfully verify the domain property and submit the XML sitemap.'
    }
  },
  {
    id: 'semrush',
    title: 'SEMrush & Ubersuggest (SEO Tools)',
    description: 'Learn keyword research, keyword difficulty, intent analysis, backlink audits, and content gap reporting.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'semrush_c1',
        title: 'Chapter 1: Keyword Metrics & Decoding Search Intent',
        content: `### 🚀 BOSS SCENARIO: "Find keywords our target buyers are using!"
Your client sells eco-friendly dog accessories. They ask you: *"Write down a list of 5 keywords we should write blog posts about next month. Find terms that have decent search traffic but aren't dominated by Amazon or Chewy."*

To deliver professional results, you must filter metrics in SEMrush or Ubersuggest like an expert analyst.

---

### 1. WHAT: The Core Keyword Metrics
*   **Search Volume (Vol)**: The average monthly searches for this keyword. Target volume depends on the niche, but generally, anything above **1,000 searches/month** is strong.
*   **Keyword Difficulty (KD%)**: A score from 0% to 100% measuring how hard it is to rank on page one of Google.
    *   **0% - 29% (Easy)**: Low-authority sites and new blogs can rank with minimal backlink assets.
    *   **30% - 49% (Medium)**: Feasible with optimized layouts and basic link outreach.
    *   **50% - 69% (Hard)**: Dominated by established sites with high domain trust.
    *   **70%+ (Very Hard)**: Requires massive brand authority and budget resources.
*   **Cost Per Click (CPC)**: What advertisers pay per click in Google Ads. High CPC = high sales value.

### 2. WHY: Search Intent is the Key to Conversions
Search intent is the *reason* a user typed the query. If your page layout doesn't match this intent, you will never rank.
1.  **Informational (I)**: The user is looking for advice or guide steps (e.g., *"how to clean dirty dog teeth"*).
    *   *VA Action:* Recommend a detailed, step-by-step blog post.
2.  **Commercial (C)**: The user is comparing choices before buying (e.g., *"best natural rubber dog toys"*).
    *   *VA Action:* Suggest comparison lists, review guides, and benefit grids.
3.  **Transactional (T)**: The user is ready to make a purchase (e.g., *"buy organic cotton dog collar"*).
    *   *VA Action:* Direct them to a clean shop category or landing product page.

### 3. HOW: Finding Low-Hanging Keyword Gold
1.  Open the **Keyword Magic Tool** in SEMrush.
2.  Type a broad seed keyword: \`dog toys\`.
3.  Set the **KD Filter** to: **Max 35%** (to filter out high-competition keywords).
4.  Set the **Volume Filter** to: **Min 1,000** (to ensure traffic is worth the effort).
5.  Export the resulting list. These "easy-wins" are what your boss wants!

> [!TIP]
> **Focus on Long-Tail Queries:** Long-tail keywords (3+ words) have lower difficulty and higher intent. For example, instead of targeting "dog toys" (KD 80%), target "indestructible organic dog toys" (KD 25%).`
      },
      {
        id: 'semrush_c2',
        title: 'Chapter 2: Competitor Defeat via Content Gap Analysis',
        content: `### 🚀 BOSS SCENARIO: "Why are our competitors stealing all our organic traffic?"
Your client wants to know how their competitor is ranking so well. They instruct you: *"Find the keywords our competitor ranks for that we are completely missing. We want to write better articles to overtake them."*

This is called a **Content Gap Analysis**, and it is one of the most valuable reports a Tech VA can generate.

---

### 1. WHAT: What is a Content Gap?
A Content Gap (or Keyword Gap) highlights high-value keywords that rank for your competitors' domains but do not exist anywhere on your client's domain.

### 2. WHY: Why this Method Outperforms Random Brainstorming
*   **Proof of Concept**: You already know these keywords have search traffic and rank for businesses in the same industry.
*   **Roadmap Generation**: It provides a pre-validated checklist of topics to write about.

### 3. HOW: Running a Content Gap Audit
1.  In SEMrush, click **Keyword Gap** under Competitive Research.
2.  Enter your client's root domain: \`clientdomain.com\` in the first slot ("You").
3.  Enter the top competitor's domain: \`competitor.com\` in the next slot.
4.  Select the **"Missing"** tab. This filters for keywords where the competitor ranks in the top 100, but your client is nowhere to be found.
5.  Apply filters:
    *   **KD%**: Set Max limit to **39%** (easy to medium difficulty).
    *   **Intent**: Select **Informational** or **Commercial** to build content blog lists.
6.  Sort the list by **Search Volume** (highest first).
7.  Export to Excel/Google Sheets, highlight the top 10 easiest/highest traffic options, and send it to your boss.

> [!IMPORTANT]
> **Filter for Intent Matching:** Don't write blog posts for transactional keywords (like "buy cheap shoes"). Those search intents require clean shop catalog layouts, not articles!`
      },
      {
        id: 'semrush_c3',
        title: 'Chapter 3: Backlink Auditing & Disavowing Toxic Links',
        content: `### 🚀 BOSS SCENARIO: "Google hit us with an organic ranking drop. Help!"
The client's website traffic suddenly fell by 40%. The boss emails you in a panic: *"I think we have a Google penalty. Did we get spam links? Auditing our backlinks and tell me if we need to clean things up."*

---

### 1. WHAT: Domain Authority & Backlinks
*   **Domain Authority (DA) / Authority Score (AS)**: A score from 0 to 100 predicting rank capability. Backlinks act as "votes of confidence."
*   **Toxic Backlinks**: Links pointing to your site from spam networks, adult sites, link directories, or scraped content hubs. If a site has too many toxic backlinks, Google suspends its rankings.

### 2. WHY: The Role of a Disavow File
When spam websites link to your client, it looks like "Black Hat SEO" or spam manipulation.
*   A **Disavow File** is a plain text list (\`.txt\`) you upload to Google Search Console. It tells Googlebot: *"Ignore these toxic links. We do not endorse them and want them excluded from our ranking score."*

### 3. HOW: Running a Backlink Clean-up Audit
1.  Navigate to **Backlink Audit** in SEMrush.
2.  Run an audit on the client's root domain.
3.  Inspect the **Toxicity Score** profile:
    *   **Toxic (Red)**: Toxic backlinks that must be removed.
    *   **Potentially Toxic (Orange)**: Review manually to confirm if spam.
4.  **Export the Spam List**:
    *   Select the toxic domains and click **"Add to Disavow List"**.
    *   Export the disavow list as a \`.txt\` file. The format is standard:
        \`\`\`text
        # Toxic domains disavowed on 2026-06-13
        domain:spammy-link-farm.com
        domain:bad-directory-listing.ru
        \`\`\`
5.  **Submit to Google**:
    *   Search for "Google Disavow Tool" (it is a hidden link not in GSC's main left sidebar).
    *   Select the client's verified GSC property.
    *   Upload the disavow \`.txt\` file.

> [!CAUTION]
> **High Risk Action:** Only disavow links that are clearly toxic or spam. Disavowing good backlinks will lower site rankings by removing legitimate authority votes!`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'Which Search Intent category describes a user searching for "best email marketing software reviews"?',
        options: ['Navigational', 'Informational', 'Transactional', 'Commercial'],
        correctAnswer: 3,
        explanation: 'Commercial intent queries occur when users compare products, read reviews, and check features before making a buying decision.'
      },
      {
        id: 2,
        question: 'What is a Content/Keyword Gap analysis and why is it useful to a Tech VA?',
        options: ['Finding missing pages on your client\'s site', 'Comparing your site\'s keywords against competitors to identify traffic-generating keywords your site is missing', 'Fixing spelling errors in metadata', 'Checking server performance limits'],
        correctAnswer: 1,
        explanation: 'A Content Gap analysis lists keywords that competitors rank for but your client does not, giving you a pre-validated roadmap for new content creation.'
      },
      {
        id: 3,
        question: 'What is the maximum Keyword Difficulty (KD%) threshold a VA should target when looking for easy wins for a new website?',
        options: ['Above 75%', '50% to 70%', 'Under 35%', '40% to 50%'],
        correctAnswer: 2,
        explanation: 'Keywords with KD under 35% are classified as easy, meaning new sites with low authority can rank on page one of Google.'
      },
      {
        id: 4,
        question: 'What is the purpose of a Disavow file and where do you upload it?',
        options: ['To block image loading in browsers; upload to the media library', 'To tell Google Search Console to ignore spammy, toxic backlinks pointing to your site', 'To modify the header design on WordPress', 'To register a new domain name'],
        correctAnswer: 1,
        explanation: 'A Disavow file contains a list of spammy links that you upload to Google\'s Disavow Tool to protect your site from ranking penalties.'
      },
      {
        id: 5,
        question: 'What does a high Search Volume keyword with a Cost Per Click (CPC) of $0.00 usually imply?',
        options: ['The keyword is highly profitable', 'The keyword is mostly informational with low direct sales value', 'Advertisers are competing heavily for it', 'The website has gone offline'],
        correctAnswer: 1,
        explanation: 'A CPC of $0.00 means advertisers are not bidding on the term, indicating it has low commercial intent even if search volume is high.'
      }
    ],
    lab: {
      id: 'semrush_lab',
      title: 'Keyword Mining Magic Lab',
      description: 'Your client sells "eco-friendly dog toys" and needs a content list of easy keywords to target.',
      instructions: 'Review the mock SEMrush keyword table. Find and select exactly the 3 keywords that fit these criteria: 1) KD < 35, 2) Search Volume > 1,000, 3) Informational or Commercial intent.',
      goal: 'Identify the 3 best low-hanging fruit keywords from the data sheet.'
    }
  },
  {
    id: 'wordpress',
    title: 'Website Builders & WordPress',
    description: 'Learn the WP Admin navigation, plugin troubleshooting, resolving conflict errors, and configuring URL structures.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'wordpress_c1',
        title: 'Chapter 1: WordPress Core Navigation & Page Builders',
        content: `### 🚀 BOSS SCENARIO: "Update our static homepage settings and add this widget!"
The boss slacks you: *"We just finished building our custom landing page draft. I need you to set this new page as our main website landing page instead of our blog posts. Also, install Yoast SEO plugin."*

You need to know how to navigate the WordPress administration dashboard like a professional.

---

### 1. WHAT: The WP Admin Dashboard
WordPress powers over 43% of the web. As a Tech VA, you must be comfortable using the dashboard. The primary modules you will interact with are:
*   **Posts**: Timed blog articles. They support categories/tags and appear in feeds.
*   **Pages**: Static layouts (e.g., Homepage, About Us, Contact Us, Privacy Policy).
*   **Plugins**: Third-party plugins that add features (SEO tools, contact forms, backups).
*   **Appearance**: Controls themes, widget configurations, headers, and navigation menus.
*   **Settings**: General controls. Especially **Reading** and **Permalinks**.

### 2. WHY: Page Builders vs. Standard Editor
While WordPress has a default editor (Gutenberg block editor), most clients use visual page builders:
*   **Elementor, Divi, Bricks, or Beaver Builder**: These allow you to drag-and-drop elements on a visual canvas.
*   *VA Advantage:* Knowing how page builders work lets you build custom sales pages without coding knowledge.

### 3. HOW: Configuring a Static Homepage
1.  Log in to the client dashboard via \`clientdomain.com/wp-admin\`.
2.  Go to **Settings > Reading** in the sidebar.
3.  For **"Your homepage displays"**, switch from *"Your latest posts"* to **"A static page"**.
4.  In the **"Homepage"** dropdown, select the landing page name (e.g., "Home").
5.  In the **"Posts page"** dropdown, select the blog index page (e.g., "Blog" or "News").
6.  Click **"Save Changes"**.
7.  Test the root URL in a private browser to verify the new design loads.

> [!IMPORTANT]
> **Check Block Crawlers:** While in Settings > Reading, make sure the box *"Discourage search engines from indexing this site"* is **unchecked**, otherwise the site will not appear in search results!`
      },
      {
        id: 'wordpress_c2',
        title: 'Chapter 2: Troubleshooting Critical PHP Errors & Conflicts',
        content: `### 🚀 BOSS SCENARIO: "Our website is down! It shows a critical error screen!"
Your phone rings. The client is losing sales because their homepage displays: *"There has been a critical error on this website."* You cannot access the \`/wp-admin\` dashboard.

Do you panic? No. You log in to the backend files and fix it in 3 minutes.

---

### 1. WHAT: The PHP Conflict
WordPress runs on PHP. When a plugin gets updated and conflicts with the active theme, a PHP compile error occurs, triggering the "White Screen of Death" or "Critical Error" message.

### 2. WHY: Resolving Conflicts via Backend Access
Since the WP Admin dashboard is blocked, you must access the raw server directory structure (via FTP or cPanel File Manager) to deactivate the broken files.

### 3. HOW: The Deactivation Fix
1.  **Log in to Server Files**:
    *   Open your FTP client (like FileZilla) or log into cPanel File Manager.
2.  **Navigate to Plugins Folder**:
    *   Go to: \`public_html/wp-content/plugins/\`.
3.  **Deactivate the Culprit**:
    *   Identify the directory of the plugin that was recently installed or updated (e.g., \`bad-logger\`).
    *   **Rename the folder** to: \`bad-logger-deactivated\`.
    *   *Why this works:* When WordPress searches for \`bad-logger/index.php\` and doesn't find it, it automatically deactivates the plugin and restores the website!
4.  **Confirm Recovery**:
    *   Reload the website. If it is back online, the conflict is solved!
    *   Log back into the WP Admin dashboard and notify the boss.

> [!WARNING]
> **Always Backup First:** Before installing, updating, or deactivating plugins on a client's site, run a backup using plugins like **UpdraftPlus** or your hosting provider dashboard!`
      },
      {
        id: 'wordpress_c3',
        title: 'Chapter 3: Permalink SEO Structures & URL Rules',
        content: `### 🚀 BOSS SCENARIO: "We need our blog URLs to look clean and professional!"
The client launches their blog, but the URLs look like this: \`barkybits.com/?p=592\`. The client asks: *"Can we change this to show the post title? And make sure we don't break existing traffic."*

---

### 1. WHAT: Permalinks
A permalink is the permanent URL slug structure of your pages and posts.
*   **Bad Structures**: \`barkybits.com/?p=123\` or \`barkybits.com/archives/123\`.
*   **SEO Best Practice**: **"Post name"** structure (\`barkybits.com/sample-post/\`).

### 2. WHY: Post Names are Superior
*   They contain keywords that describe the page content, helping search engine indexers index the site.
*   They are clean, memorable, and increase user click-through rates from search results.

### 3. HOW: Setting SEO Permalinks
1.  Go to **Settings > Permalinks** in the WP Admin sidebar.
2.  Under Common Settings, select the **"Post name"** radio button.
3.  Click **"Save Changes"**.

> [!WARNING]
> **Redirect Warning:** If you change the permalink structure on a website that has been live for years, **all existing indexed links on Google will return 404 errors!** 
You must immediately configure **301 redirects** mapping the old URL parameters to the new slug structures using a redirect plugin (like *Redirection*).`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'Which WordPress menu section handles widget placements, menu edits, and active themes?',
        options: ['Plugins', 'Appearance', 'Tools', 'Settings'],
        correctAnswer: 1,
        explanation: 'The Appearance menu handles widgets, navigation menus, and themes.'
      },
      {
        id: 2,
        question: 'A plugin update crashes your client\'s site with a PHP Critical Error, locking you out of WP Admin. How do you deactivate it?',
        options: ['Delete the database', 'Log into cPanel or FTP, navigate to wp-content/plugins, and rename the plugin folder to force-deactivate it', 'Reinstall WordPress', 'Submit a Google disavow file'],
        correctAnswer: 1,
        explanation: 'Renaming the folder of the broken plugin under wp-content/plugins via FTP forces WordPress to deactivate it, restoring site access.'
      },
      {
        id: 3,
        question: 'Which Permalink structure is considered the most optimal for On-Page SEO?',
        options: ['Plain (/?p=123)', 'Numeric (/archives/123)', 'Post name (/sample-post/)', 'Custom (/index.php/year/month/day/author/)'],
        correctAnswer: 2,
        explanation: 'The Post Name structure creates clean, keyword-rich, readable URLs.'
      },
      {
        id: 4,
        question: 'What is the functional difference between WordPress Posts and Pages?',
        options: ['Posts cannot contain images', 'Posts are dated, categorized blog articles displayed in feeds; Pages are static structural layout sections (e.g. Home, Contact)', 'Pages cannot support plugins', 'Posts do not support comment blocks'],
        correctAnswer: 1,
        explanation: 'Posts are chronological blog content. Pages are static layouts like service descriptions or contact screens.'
      },
      {
        id: 5,
        question: 'Under which setting tab do you configure WordPress to show a custom landing page layout as the website\'s primary index screen?',
        options: ['Settings > Reading', 'Settings > Permalinks', 'Appearance > Customize', 'Plugins > Add New'],
        correctAnswer: 0,
        explanation: 'Settings > Reading allows you to switch your homepage from displaying your latest posts to displaying a static page.'
      }
    ],
    lab: {
      id: 'wordpress_lab',
      title: 'Plugin Manager & Permalink Configurator',
      description: 'The client\'s website has crashed with a "Critical PHP Compilation Error" after an admin installed "Bad-Logger Plugin". Also, the URL structure is in "Plain" mode.',
      instructions: '1. Navigate to "Plugins" in the mock WordPress sidebar, find the active "Bad-Logger Plugin", and click "Deactivate". 2. Navigate to Settings > Permalinks and select "Post name". 3. Save Changes.',
      goal: 'Resolve the crash by deactivating the buggy plugin, and set the correct SEO permalink structure.'
    }
  },
  {
    id: 'updates',
    title: 'Basic Website Updates',
    description: 'Master HTML tags, CSS styling rules, image formatting, and formatting text layouts directly in code.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'updates_c1',
        title: 'Chapter 1: HTML5 Formatting & Structural Elements',
        content: `### 🚀 BOSS SCENARIO: "Clean up this messy HTML in our newsletter template!"
The client slacks you: *"The copywriter pasted text into our email builder, and now the font looks giant in some spots, and our call-to-action button has vanished. Can you check the raw HTML code and fix it?"*

A professional Tech VA must know basic HTML tags to edit layouts directly when visual editors fail.

---

### 1. WHAT: HTML Structural Anatomy
HTML (HyperText Markup Language) wraps text in tags to define what they are. 
*   **Headings (\`<h1>\` to \`<h6>\`)**: Structure content hierarchy.
    *   \`<h1>\`: The main title (Only **one** per page!).
    *   \`<h2>\`: Main sections.
    *   \`<h3>\`: Subsection headers.
*   **Paragraphs (\`<p>\`)**: Wraps body copy.
*   **Emphasis Tags**:
    *   \`<strong>\`: Bolds text (indicates importance).
    *   \`<em>\`: Italicizes text (indicates emphasis).
*   **Links (\`<a>\`)**: The anchor tag creates hyperlinks using the \`href\` attribute:
    *   \`<a href="https://site.com">Click Here</a>\`
    *   *Open in a new tab:* If linking to an external website, use the \`target="_blank"\` and \`rel="noopener"\` attributes so users don't leave your client's site:
        \`<a href="https://external.com" target="_blank" rel="noopener">Read External Resource</a>\`

### 2. WHY: Clean Code Controls Conversions
If you write bad HTML (like leaving a \`<strong>\` tag unclosed), the browser gets confused, rendering the remainder of the page in bold. This looks amateurish and drives visitors away.

### 3. HOW: Fixing Spacing and Markup Bugs
*   *Massive gaps in text:* Visual editors add empty paragraph tags like \`<p>&nbsp;</p>\`. Switch to the raw code view and delete these empty tags.
*   *Broken Lists:* Always wrap list items in container blocks:
    \`\`\`html
    <ul>
      <li>First Item</li>
      <li>Second Item</li>
    </ul>
    \`\`\`

> [!TIP]
> **Check Alt Text:** Google cannot "see" images. Always include the \`alt="..."\` description tag on image files to ensure search engines index them and screen readers work correctly.`
      },
      {
        id: 'updates_c2',
        title: 'Chapter 2: CSS Stylesheets, Inlines, & Box Spacings',
        content: `### 🚀 BOSS SCENARIO: "Style this button to match our client\'s brand styling!"
Your boss emails you: *"The default button on our checkout page is dull grey. Can you style it to be neon cyan (#00f2fe), make the text bold black, add some padding, and give it rounded borders?"*

You must understand how to write and apply CSS (Cascading Style Sheets) properties.

---

### 1. WHAT: CSS Spacing (The Box Model)
Every HTML element is a box. Spacing is governed by three properties:
*   **Padding**: Spacing *inside* the box, separating the text from the border.
*   **Border**: The boundary line around the box.
*   **Margin**: Spacing *outside* the box, separating this element from neighboring items.

### 2. WHY: Inline vs. External Styles
*   **Inline CSS**: Applied directly inside an HTML tag:
    \`<button style="background-color: red; color: white;">Order Now</button>\`
    *   *Use case:* Great for quick page-builder template overrides.
*   **Class CSS**: Declared in a stylesheet file:
    \`\`\`css
    .cta-btn {
      background-color: #00f2fe;
      padding: 12px 24px;
      border-radius: 8px;
    }
    \`\`\`
    *   *Use case:* Applies styling globally across the entire site.

### 3. HOW: Custom Button Styling Walkthrough
To make a button standout, apply these properties in sequence:
1.  **Background Fill**: \`background-color: #00f2fe;\`
2.  **Text Styling**: \`color: black; font-weight: bold;\`
3.  **Click Target Space**: \`padding: 10px 20px;\`
4.  **Border Tidy**: \`border: none; border-radius: 6px;\`
5.  *Resulting inline tag:*
    \`<button style="background-color: #00f2fe; color: black; font-weight: bold; padding: 10px 20px; border: none; border-radius: 6px;">Claim Deal</button>\``
      },
      {
        id: 'updates_c3',
        title: 'Chapter 3: Asset Optimization & Menu Management',
        content: `### 🚀 BOSS SCENARIO: "The website loading speed is crawling! Fix it!"
A client uploads 8MB photography files directly to their website, and page load speed shoots up to 12 seconds. The client complains: *"Our website is slow. Speed it up."*

As a Tech VA, you must optimize image assets before they ever hit the server.

---

### 1. WHAT: Web-Ready Formats
*   **WebP**: The modern standard format. It is 30% to 80% smaller than PNG/JPG while retaining the same visual quality.
*   **Resolution**: Match the container width. If an image displays in a 300px sidebar, resize its width to 600px (for high-density Retina displays), not 4000px.

### 2. WHY: Page Speed Drives Sales
Google uses site speed as a direct ranking factor. If a page takes more than 3 seconds to load, over 50% of mobile visitors will bounce. Compress your files to keep visitors engaged.

### 3. HOW: Image Optimization Checklist
1.  **Convert to WebP**: Use free online tools like **Squoosh.app** or **TinyPNG** to convert your PNGs and JPGs to WebP.
2.  **Compress**: Adjust compression levels to 75-80%. This drops file sizes drastically with zero human-perceivable loss in quality.
3.  **WordPress Media Upload**:
    *   Add a descriptive **Alt Text** string matching target keywords.
    *   Add a title and description.
4.  **Configure WordPress Caching**:
    *   Install a free caching plugin like **LiteSpeed Cache** or **W3 Total Cache** to serve static files instantly.

> [!WARNING]
> **Backup Theme Files:** Never write custom PHP or edit theme stylesheet files directly inside the WordPress Editor (\`Appearance > Theme File Editor\`). A single syntax error will crash the site. Always use a child theme or custom code plugins!`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'Which HTML attribute forces a link to open in a new browser window tab?',
        options: ['target="_self"', 'target="_blank"', 'href="new_tab"', 'rel="nofollow"'],
        correctAnswer: 1,
        explanation: 'The target="_blank" attribute instructs the browser to open the clicked link in a new tab.'
      },
      {
        id: 2,
        question: 'In the CSS Box Model, what is the functional difference between margin and padding?',
        options: ['Margin is text size, padding is line spacing', 'Margin adds space OUTSIDE the element border, while padding adds space INSIDE the border', 'Margin applies only to images, padding only to text', 'They perform the same spacing behavior'],
        correctAnswer: 1,
        explanation: 'Margin adds transparent space outside the border of an element. Padding adds space inside the border, pushing text away from the edges.'
      },
      {
        id: 3,
        question: 'Which image format is highly recommended for modern web use to reduce file size without losing quality?',
        options: ['BMP', 'WebP', 'TIFF', 'GIF'],
        correctAnswer: 1,
        explanation: 'WebP is a modern web image format that provides superior lossless and lossy compression, resulting in smaller files than JPG or PNG.'
      },
      {
        id: 4,
        question: 'What is the correct syntax for an inline HTML style that bolds paragraph text and changes its color to red?',
        options: ['<p color="red" weight="bold">Text</p>', '<p style="color: red; font-weight: bold;">Text</p>', '<p class="red-bold">Text</p>', '<p style="color:red; bold">Text</p>'],
        correctAnswer: 1,
        explanation: 'Inline CSS must be defined inside the style attribute, separating property declarations with semicolons.'
      },
      {
        id: 5,
        question: 'What is a child theme in WordPress and why should a Tech VA use it?',
        options: ['A theme design for mobile devices only', 'A safe sub-theme that inherits functions from the parent theme, allowing you to customize templates without losing edits on parent update', 'A basic theme with fewer options', 'A plugin that blocks malware'],
        correctAnswer: 1,
        explanation: 'A child theme preserves custom template code edits and styles when the main parent theme receives updates from its developer.'
      }
    ],
    lab: {
      id: 'updates_lab',
      title: 'HTML & CSS Style Refurbisher',
      description: 'The client has a plain, un-styled header section that needs layout improvements. You must fix the code.',
      instructions: 'In the mock editor, wrap the word "WARNING" in a strong tag: <strong>WARNING</strong>. Then, modify the button style attribute from "background-color: grey;" to "background-color: #00f2fe; color: black; font-weight: bold;". Check the Live Preview to verify.',
      goal: 'Update the HTML tags and inline CSS attributes correctly.'
    }
  },
  {
    id: 'landing',
    title: 'Landing Pages & Conversion Rate Optimization (CRO)',
    description: 'Learn high-converting page structures, USP formulation, CTA placements, form configurations, and split-testing metrics.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'landing_c1',
        title: 'Chapter 1: The Anatomy of High-Converting Landing Pages',
        content: `### 🚀 BOSS SCENARIO: "Our ad campaign has high clicks but zero leads. Audit the landing page!"
The client spent $500 on Google Ads, sending visitors to their landing page, but not a single person signed up. The boss is furious: *"What is wrong with our landing page design? Audit the layout and suggest changes."*

You need to know the layout rules that guide users to convert.

---

### 1. WHAT: What is a Landing Page?
Unlike homepages (designed for browsing), a landing page has a **single conversion goal**: to capture an email lead or make a sale. All distracting links, search bars, and parent menus are removed.

### 2. WHY: The Key Elements of High Conversions
To convert traffic, structure your page with these core elements:
1.  **The Hero Section (Above the Fold)**:
    *   What visitors see before scrolling. Must contain the **Unique Value Proposition (UVP)**—a bold headline explaining exactly what the offer is and how it helps the user.
    *   *Bad UVP:* "Welcome to BarkyBits."
    *   *Good UVP:* "Indestructible organic toys for heavy-chewer dogs."
2.  **The Call to Action (CTA)**:
    *   A high-contrast button.
3.  **Social Proof**:
    *   Testimonial reviews, stars, or trust badges placed right under the hero section.
4.  **Benefits, Not Features**:
    *   *Feature:* "Made of 100% vulcanized organic rubber." (Boring)
    *   *Benefit:* "Zero shredding means your dog won't swallow plastic fragments, saving you thousands in vet bills." (Persuasive)
5.  **FAQ Section**:
    *   Addresses objections (e.g., shipping times, return policies) to reduce checkout friction.

### 3. HOW: Designing Above-The-Fold Layouts
1.  Place the primary UVP headline in a prominent location.
2.  Position the lead capture form with a high-contrast button **above the fold** so users don't have to scroll down to register.
3.  Include a sub-headline detailing the offer's primary benefit.

> [!TIP]
> **Minimalist Forms:** Every extra input field you add to a form (e.g., Phone Number, Address, Company Name) drops conversion rates by 10-20%. Keep lead forms to **First Name + Email** only!`
      },
      {
        id: 'landing_c2',
        title: 'Chapter 2: CTA Psychology & Email Marketing Integrations',
        content: `### 🚀 BOSS SCENARIO: "Connect our landing page form to Mailchimp!"
Your client asks you: *"I built a landing page in Elementor, but the newsletter signups aren't saving anywhere! Can you connect the signup form to our Mailchimp subscriber list?"*

---

### 1. WHAT: CTA Copy & Design
A CTA (Call to Action) button drives the conversion.
*   **Contrast**: The button color must contrast with the page background. If your page theme is blue/slate, make the button orange, yellow, or bright cyan.
*   **Actionable Wording**: Avoid generic labels like "Submit" or "Click Here." Use benefit-focused copy:
    *   *Bad:* "Submit"
    *   *Good:* "Send Me My Free Guide Now" or "Book My Free Strategy Call"

### 2. WHY: Automated Email Syncing
As a Tech VA, you must connect the page form to the client's email marketing software (e.g., Mailchimp, ActiveCampaign, ConvertKit) to save subscriber details and trigger welcome emails automatically.

### 3. HOW: Connecting Forms via API Keys
Here is the step-by-step connection process:
1.  **Generate the API Key**:
    *   Log into the client's Mailchimp/ConvertKit account.
    *   Go to **Account Settings > Developer API Keys** and click **Create Key**.
    *   Copy the long string of characters.
2.  **Link the Page Builder**:
    *   In WordPress, edit the landing page using your builder (e.g., Elementor).
    *   Click on the Form widget.
    *   Under settings, look for **"Actions After Submit"** and select **Mailchimp** (or Webhook).
    *   Paste the API key into the Mailchimp settings box.
3.  **Map the Fields**:
    *   Select the target list (e.g., "Main Newsletter List").
    *   Map the form field parameters: Set email field to \`Email\`, name field to \`First Name\`.
4.  **Verify the Connection**:
    *   Visit the live landing page, enter a test email, and check if it appears in the client's Mailchimp subscriber list.

> [!WARNING]
> **Double Opt-In Warning:** Check if your client wants "Double Opt-In" enabled. If active, subscribers must click a confirmation link in their email inbox before they are added to the list, which can reduce active signup rates.`
      },
      {
        id: 'landing_c3',
        title: 'Chapter 3: Running A/B Tests & Conversion Calculations',
        content: `### 🚀 BOSS SCENARIO: "Calculate our conversion metrics and declare a winner!"
Your boss is running a split test for a new ad campaign. Version A has an orange CTA button, and Version B has a green CTA button. The boss asks: *"Here are the traffic numbers. Which page version is converting better, and what is our cost-per-lead?"*

---

### 1. WHAT: A/B Split Testing
A/B testing is a process where you show two versions of a landing page (Version A and Version B) to similar visitors to see which one converts better.
*   **The Single-Variable Rule**: Change **only one element** at a time (e.g., just the headline, or just the CTA button). If you change both the headline and the button color, you won't know which change caused the conversion rate shift!

### 2. WHY: Conversion Metrics
To report performance to your client, you must calculate:
*   **Conversion Rate (CR%)**: The percentage of page visitors who complete the target action.
    $$\\text{Conversion Rate} = \\left( \\frac{\\text{Total Signups}}{\\text{Total Page Visitors}} \\right) \\times 100$$
*   **Cost Per Lead (CPL)**: How much the client spent to acquire one lead:
    $$\\text{Cost Per Lead} = \\frac{\\text{Total Ad Spend}}{\\text{Total Signups}}$$

### 3. HOW: Analyzing a Real Split Test Case
*   *Version A (Orange Button):* 5,000 Visitors, 150 Signups.
    $$\\text{Conversion Rate} = \\left( \\frac{150}{5000} \\right) \\times 100 = 3.0\\%$$
*   *Version B (Green Button):* 4,000 Visitors, 200 Signups.
    $$\\text{Conversion Rate} = \\left( \\frac{200}{4000} \\right) \\times 100 = 5.0\\%$$
*   *Analysis:* Version B has a **5.0% conversion rate**, outperforming Version A's 3.0%. Recommend that the client direct 100% of their ad budget to Version B.

> [!TIP]
> **Statistical Significance:** Do not end an A/B test too early. Wait until each version has at least **100+ conversions** and has run for a full week to account for weekend traffic variations.`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'What is the primary difference between a Landing Page and a standard Homepage?',
        options: ['Homepages support images, landing pages do not', 'Landing pages focus on a single campaign conversion goal and remove secondary links, whereas homepages encourage exploration', 'Landing pages are only for mobile devices', 'Homepages have forms, landing pages do not'],
        correctAnswer: 1,
        explanation: 'Landing pages isolate visitor attention on a single CTA to maximize conversions, whereas homepages have multiple links and navigation menus.'
      },
      {
        id: 2,
        question: 'Which Call to Action (CTA) copy is most effective for a free guide download?',
        options: ['Submit Form', 'Click Here', 'Get My Free SEO Guide Now', 'Download PDF File'],
        correctAnswer: 2,
        explanation: '"Get My Free SEO Guide Now" is active, value-driven, and written in the first person, outperforming generic labels.'
      },
      {
        id: 3,
        question: 'Calculate the Conversion Rate: A landing page receives 2,000 visits and generates 160 signups. What is the conversion rate?',
        options: ['12.5%', '8.0%', '4.0%', '16%'],
        correctAnswer: 1,
        explanation: '(160 / 2,000) * 100 = 8.0% conversion rate.'
      },
      {
        id: 4,
        question: 'What is the "above the fold" region in web design?',
        options: ['The footer section of the page', 'The page content visible in the browser window before scrolling down', 'The newsletter form success page', 'The domain record list'],
        correctAnswer: 1,
        explanation: '"Above the fold" refers to the initial viewable screen area before a user scrolls. Important UVPs and CTAs should be placed here.'
      },
      {
        id: 5,
        question: 'When running an A/B split test, why is it important to change only one variable at a time?',
        options: ['Changing more items slows down the server', 'It keeps the design simple', 'It ensures you know exactly which change caused the performance shift', 'It prevents CSS conflicts'],
        correctAnswer: 2,
        explanation: 'Changing only one element (like the CTA button color) lets you isolate the cause of any conversion rate changes.'
      }
    ],
    lab: {
      id: 'landing_lab',
      title: 'A/B Test Optimizer & Landing Builder',
      description: 'Your client is running a campaign with an A/B test. Version A uses an orange button, Version B uses a green button. You must calculate and compare metrics to declare a winner.',
      instructions: '1. Read the mock data table. Version A has 5,000 views and 150 signups. Version B has 4,000 views and 200 signups. 2. Calculate the conversion rate for both. 3. Select which version is the winner based on conversion rates. 4. Input the winning rate as a percentage.',
      goal: 'Identify the winning page version and enter its exact conversion rate.'
    }
  },
  {
    id: 'seo',
    title: 'Comprehensive SEO Checks (Audits)',
    description: 'Master on-page checklists, technical schema validation, compiling robots.txt files, and analyzing site speed benchmarks.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'seo_c1',
        title: 'Chapter 1: On-Page SEO Checklist & Meta Tags',
        content: `### 🚀 BOSS SCENARIO: "Audit this new blog post draft before we hit publish!"
The copywriter sends you a Google Doc for a client article about organic dog food. The boss slacks you: *"Verify this draft matches our On-Page SEO checklist. Write the meta tags and make sure the page layout is optimized for Google."*

You need to know the core rules of On-Page SEO optimization.

---

### 1. WHAT: On-Page SEO
On-page SEO is the process of optimizing web page content (HTML, text, images, and structure) to rank higher in search engines.

### 2. WHY: Meta Tags and Header Hierarchy
Search engines read your meta tags to determine what the page is about and display it in search results.
*   **Title Tag (Meta Title)**: The clickable blue link shown in Google results.
    *   *Rule:* Keep under **60 characters** (so it doesn't get cut off). Include the target keyword near the beginning.
*   **Meta Description**: The descriptive snippet text shown below the title.
    *   *Rule:* Keep under **160 characters**. Make it a catchy summary that encourages users to click.
*   **Heading Structure**:
    *   Use exactly **one** \`<h1>\` tag per page (the main title).
    *   Use \`<h2>\` tags for main sections and \`<h3>\` tags for subsections. Do not skip header levels (e.g., don't jump from H2 to H4)!

### 3. HOW: Step-by-Step Content Audit
1.  **Optimize the URL Slug**:
    *   *Bad slug:* \`/products/category/info/?id=581&color=red\`
    *   *Good slug:* \`/organic-dog-food/\` (lowercase, hyphens as separators, keyword included).
2.  **Add Image Alt Text**:
    *   Google cannot "see" images. Always add descriptive alternative text using target keywords naturally:
        \`<img src="healthy-dog.jpg" alt="Golden Retriever eating organic raw dog food" />\`
3.  **Analyze Keyword Placement**:
    *   Ensure the target keyword appears in the first paragraph, at least one H2 heading, and naturally throughout the text. Avoid "keyword stuffing" (repeating the keyword excessively), which Google penalizes.

> [!WARNING]
> **Avoid Multiple H1s:** Using multiple H1 tags confuses search engines and dilutes the relevance of your primary page topic. Always audit heading hierarchies before publishing!`
      },
      {
        id: 'seo_c2',
        title: 'Chapter 2: Technical SEO (Robots.txt & Schema Markups)',
        content: `### 🚀 BOSS SCENARIO: "Audit our robots.txt file and add product schema!"
The client wants to hide their internal search pages from Google search results. Also, they want their products to display review stars in search results. The boss asks: *"Can you update our robots.txt file and set up our Schema Markup?"*

---

### 1. WHAT: Robots.txt & Schema Markup
*   **Robots.txt**: A text file located in your website's root directory (\`site.com/robots.txt\`). It tells search engine spiders which pages they can and cannot crawl.
*   **Schema Markup (Structured Data)**: Code snippets added to your pages that help Google understand your content better, enabling **Rich Snippets** (like review stars, product prices, or FAQ dropdowns in search results).

### 2. WHY: Controlling Crawlers and Boosting CTR
*   Blocking admin and internal search pages in robots.txt saves crawl budget for your main content pages.
*   Adding Schema markup increases your search result click-through rates (CTR) by making your listings stand out visually.

### 3. HOW: Editing Robots.txt and Implementing Schema
1.  **Format Robots.txt Rules**:
    *   Log in to the site server via FTP or cPanel.
    *   Open the \`robots.txt\` file. Add rules:
        \`\`\`text
        User-agent: *
        Disallow: /wp-admin/
        Disallow: /search/
        Allow: /wp-admin/admin-ajax.php
        Sitemap: https://barkybits.com/sitemap.xml
        \`\`\`
2.  **Generate Schema Markup (JSON-LD)**:
    *   Use a tool like Merkle's Schema Generator.
    *   Select Schema type (e.g., **Product** or **Article**).
    *   Enter details (Name, Price, Review Rating).
    *   Copy the generated JSON-LD script block:
        \`\`\`html
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "Product",
          "name": "Eco Dog Toy",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "120"
          }
        }
        </script>
        \`\`\`
3.  **Embed in Page**:
    *   Paste the script block into the header section of the target page using a header/footer injector plugin or the custom HTML code block in your page builder.`
      },
      {
        id: 'seo_c3',
        title: 'Chapter 3: Site Speed Audits & Performance Tweaking',
        content: `### 🚀 BOSS SCENARIO: "Our website loads too slowly on mobile. Find the bottlenecks!"
The boss runs an ad campaign, but mobile users are bouncing immediately. They send you a message: *"Our site loading speed is slow on mobile devices. Run a performance audit and suggest improvements."*

You need to know how to analyze site speed issues.

---

### 1. WHAT: Google PageSpeed Insights & Core Web Vitals
Google PageSpeed Insights is a free tool that measures page performance on mobile and desktop viewports, scoring it from 0 to 100.
*   **Core Web Vitals**: Google's metrics for real-world user experience:
    *   *Largest Contentful Paint (LCP)*: Measures loading performance. How fast does the main page content load? (Aim for <2.5 seconds).
    *   *First Input Delay (FID) / Interaction to Next Paint (INP)*: Measures page responsiveness. How fast does the page react when a user clicks a button? (Aim for <100ms).
    *   *Cumulative Layout Shift (CLS)*: Measures visual stability. Does page content jump around as images and fonts load? (Aim for <0.1).

### 2. WHY: Mobile Speed Affects Rankings
Google indexers prioritize mobile site performance. A slow mobile page will lower your rankings across both desktop and mobile search.

### 3. HOW: Running the Speed Audit and Applying Fixes
1.  **Analyze the URL**:
    *   Go to **PageSpeed Insights** (\`pagespeed.web.dev\`).
    *   Paste the target page URL and click **Analyze**.
2.  **Apply Top Action Items**:
    *   *Spike in LCP:* Compress and resize large hero images, convert them to WebP format, and pre-load key above-the-fold assets.
    *   *Spike in CLS:* Add explicit width and height dimensions to all image and iframe tags so the browser reserves space for them as the page loads.
    *   *Render-blocking CSS/JS:* Install a caching plugin (like WP Rocket or LiteSpeed Cache) to combine, minify, and defer heavy scripts.

> [!TIP]
> **Check Caching Status:** Always verify if your caching settings are active by loading the page in an incognito window, opening the DevTools Network tab, and inspecting the HTTP response headers. Look for \`x-litespeed-cache: hit\` or similar cache confirmation headers.`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'What is the recommended maximum character limit for a page Title Tag (Meta Title)?',
        options: ['120 characters', '160 characters', '60 characters', '90 characters'],
        correctAnswer: 2,
        explanation: 'Title tags should be kept under 60 characters to prevent them from being truncated in search results.'
      },
      {
        id: 2,
        question: 'Which of the following describes the correct URL slug format for SEO?',
        options: ['/Eco-Friendly-Dog-Toys/', '/eco-friendly-dog-toys/', '/eco_friendly_dog_toys_123', '/ECO-FRIENDLY-DOG-TOYS'],
        correctAnswer: 1,
        explanation: 'URL slugs should be lowercase, short, descriptive, and use hyphens (-) as word separators.'
      },
      {
        id: 3,
        question: 'What is the purpose of adding Schema Markup (JSON-LD) to a webpage?',
        options: ['To password-protect page content', 'To compress image file sizes', 'To help search engines understand page context and enable Rich Snippets (e.g. rating stars, pricing)', 'To block bad bot crawlers'],
        correctAnswer: 2,
        explanation: 'Schema markup provides structured context to search engines, helping them index your content and display detailed search snippets.'
      },
      {
        id: 4,
        question: 'How many H1 tags should a web page contain according to On-Page SEO best practices?',
        options: ['Exactly one', 'Two (one for header, one for footer)', 'Three (for main sections)', 'As many as needed for all paragraph blocks'],
        correctAnswer: 0,
        explanation: 'Each page should have exactly one H1 tag representing the main title of the page, maintaining a clean outline hierarchy.'
      },
      {
        id: 5,
        question: 'You run a client\'s page through PageSpeed Insights and get a low Performance score. What is the most effective quick fix for a VA?',
        options: ['Delete the robots.txt file', 'Optimize, compress, and convert images to WebP, and set up a caching plugin', 'Increase the page title length to 200 characters', 'Change the hosting provider domain name'],
        correctAnswer: 1,
        explanation: 'Optimizing images and enabling caching are the most effective tasks a VA can perform to quickly improve site speeds.'
      }
    ],
    lab: {
      id: 'seo_lab',
      title: 'On-Page SEO Auditor',
      description: 'The client sent over a draft blog post, but it fails multiple basic SEO rules.',
      instructions: 'Review the On-Page auditor panel. Fix the three critical errors: 1) Change the meta Title from a long sentence to a concise headline under 60 characters. 2) Set the missing meta Description. 3) Add missing ALT text to the logo image tag. Check your SEO audit score.',
      goal: 'Achieve a 100/100 audit score by editing the fields.'
    }
  },
  {
    id: 'analytics',
    title: 'Website Analytics & Optimization',
    description: 'Learn Google Analytics 4 (GA4) traffic channels, Google Tag Manager tag setup, Hotjar heatmaps, and funnel auditing.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'analytics_c1',
        title: 'Chapter 1: Decoding GA4 Reports & Traffic Channels',
        content: `### 🚀 BOSS SCENARIO: "Where is our website traffic coming from, and why did sales drop?"
Your boss slacks you: *"Here are our GA4 credentials. We spent money on ads and influencer posts last week. Create a report showing which marketing channel brought in the most sales. Also, tell me if our engagement rate is healthy."*

---

### 1. WHAT: Google Analytics 4 (GA4)
GA4 tracks website traffic and user engagement using an **event-based tracking model**. Every user action (page view, button click, purchase) is recorded as an event.

### 2. WHY: Knowing Your Traffic Channels
To determine which marketing channels are converting traffic, look at **Traffic Acquisition**:
*   **Organic Search**: Visitors who clicked on free Google search results (indicates your SEO efforts are working!).
*   **Paid Search**: Visitors who clicked search ads (Google Ads).
*   **Organic Social**: Free traffic coming from social media platforms (Instagram, TikTok, YouTube).
*   **Referral**: Visitors who clicked a link pointing to your site from another blog or directory.
*   **Direct**: Visitors who typed the URL directly into their browser or used a bookmark.

### 3. HOW: Generating the Channel Report
1.  Navigate to **Reports > Acquisition > Traffic acquisition** in GA4.
2.  Set the date range to the period you want to analyze.
3.  Check the top traffic channels. Analyze these metrics:
    *   *Users*: Unique visitors.
    *   *Sessions*: Total visits.
    *   *Engagement Rate*: The percentage of visits that lasted >10 seconds, had a conversion event, or viewed 2+ pages. (Aim for **above 60%**).
4.  Sort by **Conversions** or **Total Revenue** to identify the top-performing marketing channel.
5.  Take screenshots of the top traffic sources, add the conversion rates, and email the report to the client.

> [!TIP]
> **Engagement Rate vs. Bounce Rate:** GA4 uses Engagement Rate instead of Bounce Rate. A high engagement rate indicates visitors are interacting with your content, not leaving immediately.`
      },
      {
        id: 'analytics_c2',
        title: 'Chapter 2: Managing Tags with Google Tag Manager',
        content: `### 🚀 BOSS SCENARIO: "Deploy our Meta Pixel and GA4 tracking script!"
The client wants to track Facebook ad conversions. They tell you: *"Here is our Meta Pixel code. Deploy it on our site using Google Tag Manager immediately. Make sure it loads on all pages."*

---

### 1. WHAT: Google Tag Manager (GTM)
GTM is a free tool that lets you manage and deploy marketing tags (scripts, tracking pixels) on your website without editing code files directly.
*   **GTM Workflow**: You paste the GTM container script once into the site's header code. From that point on, you deploy all other tracking scripts from the GTM dashboard.

### 2. WHY: The Three Pillars of GTM
To deploy a tracking tag, you must configure three components:
1.  **Tags**: The code block that sends data (e.g., GA4 Configuration tag, Meta Pixel script).
2.  **Triggers**: The rule that defines *when* the tag should fire (e.g., "Page View - All Pages," "Click - Add to Cart Button").
3.  **Variables**: Placeholders for values that change (e.g., the GA4 Measurement ID: \`G-9X7P3H5\`).

### 3. HOW: Deploying a Tracking Tag
1.  Log into the client's GTM dashboard.
2.  Click **"Add a New Tag"**.
3.  Click **Tag Configuration** and select the tag type:
    *   *For GA4:* Select **Google Tag**. Enter the Measurement ID in the Tag ID field.
    *   *For Meta Pixel:* Select **Custom HTML** and paste the pixel script.
4.  Click **Triggering** and select **"Initialization - All Pages"** (so the script loads as early as possible).
5.  Click **Save**.
6.  **Submit and Publish**:
    *   Simply saving the tag will not deploy it. You must click **"Submit"** in the top right, enter a version name (e.g., "Added GA4 Tag"), and click **"Publish"** to make the changes live on the site.

> [!WARNING]
> **Always Test Before Publishing:** Click GTM's **"Preview"** button, enter the site URL, and use the Tag Assistant window to confirm the tags are firing correctly before publishing them to production!`
      },
      {
        id: 'analytics_c3',
        title: 'Chapter 3: Heatmaps & CRO Conversion Funnel Audits',
        content: `### 🚀 BOSS SCENARIO: "Audit our checkout funnel. Where are we losing users?"
The client runs an e-commerce store. They note: *"We get 10,000 visitors to our homepage, but only 20 people complete purchases. Analyze our checkout funnel, look at our heatmaps, and tell us where the checkout friction is."*

---

### 1. WHAT: User Behavior Tracking & Heatmaps
*   **Heatmap Tracking (Hotjar/Microsoft Clarity)**: Generates visual representations of where users move their mouse cursor, scroll, and click.
    *   *Click Maps:* Show where users click. If users are clicking on an unclickable element, make it interactive!
    *   *Scroll Maps:* Show how far down users scroll. If only 10% of users scroll to the bottom, move your main CTA button higher up.
*   **Session Recordings**: Videos of actual anonymous user sessions. Useful for spotting bugs and layout errors on mobile.

### 2. WHY: Funnel Audits Identify Friction
A conversion funnel maps the customer journey step-by-step:
*   \`Homepage (10,000 users) -> Product Page (2,000 users) -> Add to Cart (200 users) -> Purchase (20 users)\`.
*   *Analysis:* Here, the largest drop-off occurs between Product Page and Add to Cart (90% drop-off). The friction is on the product page.

### 3. HOW: Action Plan for Funnel Optimization
1.  **Inspect the Drop-off Page**:
    *   Load the product page on multiple mobile devices.
    *   Is the "Add to Cart" button hidden below the fold?
    *   Are the product images loading slowly?
2.  **Review Session Recordings**:
    *   Filter recordings by "Add to Cart" exits.
    *   Check if the quantity dropdown is broken or if there is a javascript console error.
3.  **Propose Fixes to Your Boss**:
    *   "Move the Add to Cart button above the fold on mobile."
    *   "Remove 3 form fields from the checkout page to reduce checkout friction."
    *   "Add secure trust badges under the CTA button."`
      }
    ],
    quiz: [
      {
        id: 1,
        question: 'In GA4, which Traffic Acquisition channel describes users who clicked on a free listing in search engine results (like Google)?',
        options: ['Direct', 'Referral', 'Organic Search', 'Organic Social'],
        correctAnswer: 2,
        explanation: 'Organic Search refers to traffic coming from non-paid search engine listings.'
      },
      {
        id: 2,
        question: 'What is the relationship between Tags and Triggers in Google Tag Manager (GTM)?',
        options: ['Tags store files, Triggers delete them', 'Tags define the tracking script, and Triggers define the rules of when the script should execute', 'Triggers contain payment credentials, Tags do not', 'They are identical names for the same function'],
        correctAnswer: 1,
        explanation: 'Tags are the code scripts being loaded (like GA4 code), and Triggers are the rules governing when they fire (like "All Pages" or "Button Clicks").'
      },
      {
        id: 3,
        question: 'What does a GTM user need to do after creating or modifying tags to make the changes live on the site?',
        options: ['Close the browser', 'Click the "Submit" and then the "Publish" button to commit a new container version', 'Reinstall WordPress themes', 'Clear their browser cache only'],
        correctAnswer: 1,
        explanation: 'GTM modifications do not go live until you submit and publish the container version, creating an active deployment.'
      },
      {
        id: 4,
        question: 'You notice on a Hotjar scroll map that 85% of visitors leave the page before seeing the primary CTA button. What should you recommend to the client?',
        options: ['Move the primary CTA higher up on the page (above the fold) to catch early scroll exits', 'Delete the CTA button', 'Change the domain name', 'Make the page twice as long'],
        correctAnswer: 0,
        explanation: 'If scroll maps show visitors exit early, moving the CTA higher (above the fold) increases click exposure and conversion rates.'
      },
      {
        id: 5,
        question: 'Which metric in GA4 represents the percentage of sessions that lasted longer than 10 seconds, had a conversion event, or had 2+ page views?',
        options: ['Bounce Rate', 'Engagement Rate', 'Click-through Rate', 'Page Exit Rate'],
        correctAnswer: 1,
        explanation: 'Engagement Rate is GA4\'s primary metric to measure user attention quality, replacing the older bounce rate.'
      }
    ],
    lab: {
      id: 'analytics_lab',
      title: 'GA4 Traffic Analyst & Tag Manager Setup',
      description: 'Your client has launched a GTM container and needs you to configure GTM tracking for their GA4 Measurement ID.',
      instructions: '1. In the mock GTM panel, create a new tag. 2. Select tag type "Google Tag". 3. Enter the client\'s Measurement ID "G-9X7P3H5". 4. Choose Trigger "All Pages". 5. Click "Submit" to publish the version.',
      goal: 'Successfully deploy the GA4 tracking tag via GTM.'
    }
  }
];

export const examQuestions: Question[] = [
  // GSC
  {
    id: 1,
    question: 'How does Google Search Console differ from Google Analytics 4?',
    options: [
      'GSC is paid and GA4 is free',
      'GSC measures how search engines crawl and rank your site, whereas GA4 measures how users interact with your site once they arrive',
      'GSC can only be used on WordPress sites',
      'GSC tracks social media page views'
    ],
    correctAnswer: 1,
    explanation: 'GSC focuses on search visibility, crawl issues, and indexing. GA4 focuses on user actions, demographics, and on-site events.'
  },
  {
    id: 2,
    question: 'What is a 404 indexing error in GSC?',
    options: [
      'The server is completely offline',
      'A page was not found at the requested URL, possibly because it was deleted without a redirect',
      'The page has an SSL configuration issue',
      'The robots.txt file is too large'
    ],
    correctAnswer: 1,
    explanation: 'A 404 error code indicates that the server could not find the file at the URL requested.'
  },
  {
    id: 3,
    question: 'Which sitemap format is designed specifically for search engine crawlers?',
    options: ['HTML Sitemap', 'XML Sitemap', 'PHP Sitemap', 'JSON Sitemap'],
    correctAnswer: 1,
    explanation: 'XML Sitemaps are designed specifically for search engine web spiders, unlike HTML sitemaps meant for human site navigation.'
  },
  {
    id: 4,
    question: 'Which DNS record type is primarily used for Google Search Console ownership verification?',
    options: ['A Record', 'CNAME Record', 'TXT Record', 'MX Record'],
    correctAnswer: 2,
    explanation: 'A TXT record is used to add arbitrary verification string text to DNS settings for proof of domain control.'
  },
  {
    id: 5,
    question: 'What is the utility of the "Live Test URL" feature in GSC\'s URL inspection tool?',
    options: [
      'It checks if users are buying products',
      'It runs a real-time crawl of the page to inspect current indexing settings, bypassing database delays',
      'It tests server download limits',
      'It measures email automation click rates'
    ],
    correctAnswer: 1,
    explanation: 'The Live Test URL runs a real-time check of the page crawler rules and accessibility, rather than using historical index records.'
  },
  // SEMrush / Ubersuggest
  {
    id: 6,
    question: 'What is Keyword Difficulty (KD%) in SEO tools?',
    options: [
      'The speed of search results loads',
      'An index score predicting how hard it will be to rank a page on the first search engine results page for a keyword',
      'The word count of a post',
      'The number of ads shown'
    ],
    correctAnswer: 1,
    explanation: 'KD% scores the intensity of first-page search competitors, predicting how much authority is required to rank.'
  },
  {
    id: 7,
    question: 'Which keyword shows "Commercial" intent?',
    options: [
      'what is organic coffee',
      'best coffee makers under $100',
      'buy organic espresso beans',
      'starbucks login'
    ],
    correctAnswer: 1,
    explanation: '"Best coffee makers under $100" indicates the user is researching options before a purchase, showing commercial intent.'
  },
  {
    id: 8,
    question: 'What is the goal of a Content Gap Analysis?',
    options: [
      'To write shorter articles',
      'To identify search terms that competitors rank for, but your website is missing',
      'To scan code errors',
      'To check site font sizes'
    ],
    correctAnswer: 1,
    explanation: 'Content Gap analysis helps identify traffic-generating keywords that competitors target, but your client has not covered yet.'
  },
  {
    id: 9,
    question: 'What is a Disavow file?',
    options: [
      'A settings file for blocking search spiders',
      'A plain text file submitted to Google instructing it to ignore specified spam/toxic backlinks pointing to your site',
      'A theme customization code block',
      'An image compression utility script'
    ],
    correctAnswer: 1,
    explanation: 'A disavow file tells Google to ignore specific low-quality or spam links, avoiding penalty triggers.'
  },
  {
    id: 10,
    question: 'Which keyword metrics are most attractive for a low-authority site starting its SEO campaign?',
    options: [
      'High search volume and high KD%',
      'Low search volume and high KD%',
      'High CPC and high KD%',
      'Moderate search volume and low KD% (<30)'
    ],
    correctAnswer: 3,
    explanation: 'Targeting keywords with low difficulty (KD < 30) gives new sites the best chance to gain early organic rankings.'
  },
  // WordPress
  {
    id: 11,
    question: 'What is the standard path to access a WordPress administrator dashboard panel?',
    options: ['/admin/', '/wp-admin/', '/dashboard/', '/login/'],
    correctAnswer: 1,
    explanation: '/wp-admin/ is the standard directory structure prefix for WordPress dashboard entry.'
  },
  {
    id: 12,
    question: 'If a WordPress plugin update causes a white screen crash, what is the best first step to resolve it?',
    options: [
      'Reinstall the theme',
      'Rename the individual plugin folder in wp-content/plugins via FTP/cPanel to deactivate it',
      'Change the permalinks structure',
      'Register a new domain name'
    ],
    correctAnswer: 1,
    explanation: 'Renaming the folder disables the plugin instantly, allowing the site to boot up and bypassing the admin dashboard.'
  },
  {
    id: 13,
    question: 'Which WordPress setting menu controls which page is the homepage and which page holds the blog feed?',
    options: ['Settings > General', 'Settings > Reading', 'Settings > Discussion', 'Settings > Permalinks'],
    correctAnswer: 1,
    explanation: 'Settings > Reading manages front page static vs blog feed settings.'
  },
  {
    id: 14,
    question: 'What happens to existing website links if you change the Permalinks structure without redirects?',
    options: [
      'They will update automatically on Google',
      'They will break and return 404 errors',
      'They will slow down loading times',
      'They will redirect to homepage'
    ],
    correctAnswer: 1,
    explanation: 'If page URLs are changed, the old URLs cease to exist. Without 301 redirects, visitors clicking old indexed links will get 404 errors.'
  },
  {
    id: 15,
    question: 'What is Elementor in the context of WordPress?',
    options: [
      'A security plugin',
      'A database cleaning utility',
      'A visual, drag-and-drop page builder plugin',
      'A caching optimization system'
    ],
    correctAnswer: 2,
    explanation: 'Elementor is a popular visual website page builder plugin used to drag, drop, and edit page layouts without writing code.'
  },
  // Basic Updates
  {
    id: 16,
    question: 'Which HTML tag creates a paragraph element?',
    options: ['<para>', '<p>', '<text>', '<div>'],
    correctAnswer: 1,
    explanation: '<p> is the standard HTML tag for defining paragraph blocks.'
  },
  {
    id: 17,
    question: 'What CSS property adds spacing INSIDE an element, between its content and its border?',
    options: ['margin', 'padding', 'border-spacing', 'width'],
    correctAnswer: 1,
    explanation: 'Padding adds spacing inside the element borders, while Margin adds space outside.'
  },
  {
    id: 18,
    question: 'What is the best practice for client image uploads regarding file sizes?',
    options: [
      'Upload the largest resolution possible directly',
      'Convert images to WebP, resize them to maximum display widths, and compress them before uploading',
      'Only upload PNG files',
      'Disable image alt tags'
    ],
    correctAnswer: 1,
    explanation: 'Converting to WebP, resizing, and compressing keeps image sizes small, preserving website loading speed.'
  },
  {
    id: 19,
    question: 'How do you create a sub-menu drop-down in the WordPress Menus setup?',
    options: [
      'Write custom CSS rules',
      'Drag the menu item slightly to the right under a parent menu item',
      'Install a PHP editor plugin',
      'Tick the "Allow Submenu" checkbox'
    ],
    correctAnswer: 1,
    explanation: 'The WP Menu manager supports visual hierarchy; indenting items by dragging them right marks them as child elements.'
  },
  {
    id: 20,
    question: 'What does the HTML anchor attribute target="_blank" do?',
    options: [
      'It creates an empty text box',
      'It opens the linked webpage in a new tab or window',
      'It links to the bottom of the page',
      'It blocks search bots from crawling the link'
    ],
    correctAnswer: 1,
    explanation: 'target="_blank" instructs the browser to spawn a new tab/window for the linked URL.'
  },
  // Landing Pages
  {
    id: 21,
    question: 'What is the main purpose of a Hero Section on a landing page?',
    options: [
      'To list all copyright information',
      'To present a clear USP and lead form/CTA above the fold to capture immediate user attention',
      'To link to competitor reviews',
      'To host multiple blog article widgets'
    ],
    correctAnswer: 1,
    explanation: 'The hero section houses the primary offer and first interaction (above the fold) to catch visitors instantly.'
  },
  {
    id: 22,
    question: 'How is the conversion rate calculated?',
    options: [
      '(Total visitors / Conversions) * 100',
      '(Conversions / Total visitors) * 100',
      'Total page views - bounce rate',
      'Conversions * average session duration'
    ],
    correctAnswer: 1,
    explanation: 'Conversion rate is the ratio of successful actions to total traffic, multiplied by 100.'
  },
  {
    id: 23,
    question: 'In email marketing integrations, what is the purpose of an API Key?',
    options: [
      'To change page styling',
      'To securely connect the landing page form plugin to the email marketing provider\'s contact list database',
      'To host site files',
      'To edit DNS records'
    ],
    correctAnswer: 1,
    explanation: 'API keys authenticate connections between different web apps, letting your form send subscriber info to a provider list.'
  },
  {
    id: 24,
    question: 'What does "risk reversal" in landing page copywriting mean?',
    options: [
      'Removing payment methods',
      'Removing friction/risk for the buyer, such as offering a money-back guarantee or free trial',
      'Increasing prices',
      'Locking content views'
    ],
    correctAnswer: 1,
    explanation: 'Guarantees and free trials reverse the financial risk of a transaction, boosting user confidence and sign-ups.'
  },
  {
    id: 25,
    question: 'Why is it critical to only change ONE variable at a time in an A/B test?',
    options: [
      'Changing more is too difficult to program',
      'So you can pinpoint exactly which change caused the difference in conversion performance',
      'Google prohibits multi-variable testing',
      'It prevents website crashes'
    ],
    correctAnswer: 1,
    explanation: 'Isolation of variables is essential in scientific testing. If you edit a headline and button color at once, you cannot attribute conversion changes to either.'
  },
  // SEO Checks
  {
    id: 26,
    question: 'What is the maximum recommended character limit for a Meta Description to prevent truncation in Google results?',
    options: ['60 characters', '100 characters', '155-160 characters', '200 characters'],
    correctAnswer: 2,
    explanation: 'Descriptions are truncated if they exceed 155-160 characters in search layout cards.'
  },
  {
    id: 27,
    question: 'Which tag should only be used ONCE per page according to SEO guidelines?',
    options: ['<h1> tag', '<h2> tag', '<a> tag', '<strong> tag'],
    correctAnswer: 0,
    explanation: 'The H1 tag serves as the primary document title. Multiple H1 tags confuse search engine crawlers regarding page hierarchy.'
  },
  {
    id: 28,
    question: 'What is the purpose of a robots.txt file?',
    options: [
      'To display privacy settings to users',
      'To give crawl bot instructions on which pages/folders they are allowed to crawl',
      'To speed up page rendering times',
      'To host schema structured datasets'
    ],
    correctAnswer: 1,
    explanation: 'Robots.txt acts as a policy file for crawlers, detailing disallowed directories and sitemap locations.'
  },
  {
    id: 29,
    question: 'What is a Google Lighthouse audit used for?',
    options: [
      'To send marketing emails',
      'To evaluate webpage performance, accessibility, SEO compliance, and best practices',
      'To count visitor views',
      'To backup site databases'
    ],
    correctAnswer: 1,
    explanation: 'Lighthouse compiles lab audits scoring performance, layout, accessible elements, and SEO settings.'
  },
  {
    id: 30,
    question: 'What does "keyword stuffing" mean in SEO?',
    options: [
      'Adding keywords to images',
      'Unnaturally overloading a page text content with target keywords to manipulate rankings, which is penalized by Google',
      'Linking to other blogs',
      'Grouping similar articles'
    ],
    correctAnswer: 1,
    explanation: 'Overusing keywords makes content unreadable and is recognized as spammy optimization behavior by Google.'
  },
  // Analytics
  {
    id: 31,
    question: 'In GA4, what is the default traffic acquisition group for users clicking on a link from another website?',
    options: ['Direct', 'Referral', 'Organic Search', 'Organic Social'],
    correctAnswer: 1,
    explanation: 'Referrals represent links from external domains redirecting traffic to your client\'s site.'
  },
  {
    id: 32,
    question: 'In Google Tag Manager, what does a Trigger represent?',
    options: [
      'A script block containing tag code',
      'The rule/condition that defines when a tag fires (e.g. page view, click)',
      'The GA4 database ID',
      'The publish button code'
    ],
    correctAnswer: 1,
    explanation: 'Triggers listen for specific website events and signal the linked tags to run/fire.'
  },
  {
    id: 33,
    question: 'What information does a Hotjar Scroll Map provide?',
    options: [
      'The scroll velocity of user cursors',
      'A visual breakdown of how far down the page visitors scroll before leaving',
      'The bounce rate of forms',
      'The load speed of footer widgets'
    ],
    correctAnswer: 1,
    explanation: 'Scroll maps color-code page sections based on percentage views, revealing where users drop off.'
  },
  {
    id: 34,
    question: 'Why does GTM require you to click "Submit" and "Publish" after changing tracking setups?',
    options: [
      'To verify your email address',
      'To write compile changes to a version and push them live to the site integration container',
      'To clean database records',
      'To activate site backups'
    ],
    correctAnswer: 1,
    explanation: 'GTM works on a version-controlled container model. Edits do not manifest on-site until published.'
  },
  {
    id: 35,
    question: 'What is Conversion Rate Optimization (CRO)?',
    options: [
      'Writing new articles',
      'The systematic process of optimizing website elements to increase the percentage of visitors who take a desired action (purchase, sign-up)',
      'Upgrading server speeds',
      'Submitting sitemaps to GSC'
    ],
    correctAnswer: 1,
    explanation: 'CRO focuses on optimizing site layout, user journeys, copy, and CTAs to turn existing traffic into conversions.'
  }
];
