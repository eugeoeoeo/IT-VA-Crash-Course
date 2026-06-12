export interface Chapter {
  id: string;
  title: string;
  content: string; // Markdown formatted text
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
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
        title: 'Chapter 1: Platform Layout, Properties & Registrar DNS',
        content: `### 🚀 BOSS SCENARIO: "Verify our new domain property immediately!"
Your client just launched a brand-new Shopify storefront (\`barkybits.com\`) and emails you: *"Hey, we need to track our Google SEO traffic. Can you set up Google Search Console? I'm not technical. Here are our GoDaddy DNS login credentials."*

To succeed, you must understand how Google Search Console is structured and how it interfaces with domain names.

---

### 1. WHAT: GSC Dashboard Layout & Property Types
Google Search Console is Google's direct portal for webmasters. The layout is divided into key sections in the left sidebar:
*   **Overview**: Summary of search clicks, index status, and errors.
*   **URL Inspection**: Real-time diagnostic bar at the top for checking individual pages.
*   **Indexing (Pages, Sitemaps)**: Lists which pages Google crawled and whether they were indexed.
*   **Experience (Core Web Vitals, Mobile Usability)**: Measures page load speed and user experience metrics.

When adding a website, Google asks you to choose between two property types:
1.  **Domain Property** (e.g., \`barkybits.com\`): This is the gold standard. It tracks everything—all subdomains (\`blog.barkybits.com\`, \`shop.barkybits.com\`) and both protocol types (\`http://\` and \`https://\`). It **requires DNS TXT record verification** at the domain registrar.
2.  **URL Prefix Property** (e.g., \`https://barkybits.com/products/\`): This only tracks traffic to that specific folder and protocol. It is easier to verify (via a meta tag or Google Analytics link) but incomplete.

### 2. WHY: The Role of DNS Records
To verify a Domain Property, Google must be sure your client owns the domain. You prove this by adding a unique string of letters (a TXT verification key) to the domain's DNS zone files.
*   **DNS (Domain Name System)** translates readable URLs into server IP addresses.
*   **A-Records**: Points your domain to the web hosting server. Leave these alone!
*   **MX-Records**: Controls email routing (e.g., Google Workspace, Microsoft 365). Leave these alone!
*   **TXT-Records**: Text notes containing verification keys (GSC, Mailchimp, SPF records). This is where you work.

### 3. HOW: Step-by-Step DNS Verification
Here is the exact step-by-step process to connect GSC to GoDaddy:
1.  **Get the TXT Key**: Open GSC, click **"Add Property"**, select **"Domain"**, type \`barkybits.com\`, and click Continue. Copy the long TXT string: \`google-site-verification=...\`.
2.  **Log into the Registrar**: Go to GoDaddy, click **"My Products"**, click **"DNS"** next to the target domain to enter the DNS Zone File editor.
3.  **Add the TXT Record**:
    *   Click **"Add New Record"**.
    *   Set Type to **"TXT"**.
    *   Set Name/Host to **"@"** (representing the root domain).
    *   Set Value to the copied verification key.
    *   Set TTL to **"Default"** or **"1 Hour"** and click **"Save"**.
4.  **Confirm Propagation**: Open \`dnschecker.org\`, type your domain, select **"TXT"**, and click search. Once you see the GSC string appear on the global servers, return to GSC and click **"Verify"**.`
      },
      {
        id: 'gsc_c2',
        title: 'Chapter 2: Submitting XML Sitemaps & Tracking Index Coverage',
        content: `### 🚀 BOSS SCENARIO: "We published 50 new product pages, but none are showing up in Google search!"
Your client is frustrated: *"We spent days uploading our summer inventory, but when I search Google for our products, nothing shows up. Did you tell Google where our pages are?"*

As a Tech VA, you must ensure Googlebot knows exactly where to find all pages. You do this by submitting an XML Sitemap.

---

### 1. WHAT: What is an XML Sitemap?
An XML Sitemap is a roadmap file listing every active public page URL on your client's site. It is not designed for human visitors; it is structured in XML format specifically for search engine crawl bots.
*   **Yoast SEO / RankMath (WordPress)**: Automatically generate sitemaps, usually located at \`https://site.com/sitemap_index.xml\`.
*   **Shopify**: Automatically generates a sitemap at \`https://site.com/sitemap.xml\`.

### 2. WHY: Why Sitemaps are Critical for Crawling
Without a sitemap, Googlebot has to discover your pages by clicking links from your homepage. If a product page is deep in your catalog and has no inbound links, Googlebot will miss it. A sitemap guarantees Google knows the URL exists.

### 3. HOW: Step-by-Step Sitemap Submission
Here is how you submit a sitemap to Google Search Console:
1.  **Locate the Sitemap**: Open a browser tab and navigate to \`https://clientdomain.com/sitemap.xml\` (or \`sitemap_index.xml\`). Ensure it loads a clean tree of page URLs.
2.  **Navigate to the Sitemap Panel**: In Google Search Console's left sidebar, go to **Indexing > Sitemaps**.
3.  **Submit the URL**: Under **"Add a new sitemap"**, type the file name slug: \`sitemap.xml\` (or \`sitemap_index.xml\` depending on the URL path).
4.  **Click Submit**: Google will process the file.
5.  **Review the Status**:
    *   **Success (Green)**: Google read the sitemap. It will queue the URLs for crawling.
    *   **Could Not Be Read**: Googlebot was blocked (check your robots.txt or firewall).
    *   **Has Errors**: The sitemap contains bad URLs (redirects, 404s). You must regenerate the sitemap in your SEO plugin settings.`
      },
      {
        id: 'gsc_c3',
        title: 'Chapter 3: URL Inspection & Troubleshooting Crawl Errors',
        content: `### 🚀 BOSS SCENARIO: "Fix our index coverage warnings now!"
You open GSC and notice a spike in "Excluded" pages. The boss is worried because sales are down. You need to inspect individual URLs, determine why Google rejected them, and fix the root causes.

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
*   **Why it happens:** The site's robots.txt file has a rule block (e.g., Disallow: /products/).
*   **How to fix:** Edit the robots.txt file on the server. Change the rule or remove the disallow path if it matches public pages.

#### Error C: Not Found (404)
*   **Why it happens:** The page was deleted, or the slug was changed without telling Google.
*   **How to fix:** Install a redirect plugin (like Redirection in WordPress) or configure URL Redirects in Shopify. Point the old dead URL to the new live replacement using a **301 Redirect** (permanent redirect).

#### Error D: Server Error (5xx)
*   **Why it happens:** When Googlebot visited, the host server crashed, timed out, or had a database deadlock.
*   **How to fix:** Contact the client's hosting provider (e.g., Hostinger, Bluehost, WP Engine). Ask them to check server memory limits, clear CPU usage, or check plugin conflicts.

> **Use "Test Live URL":** The default screen in GSC shows cached index data from the last crawl (which could be days old). Always click the **"Test Live URL"** button in the top right to check the current, real-time status of the code.`
      },
      {
        id: 'gsc_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the GSC Interactive Flight Lab
In this module's interactive simulator, you will act as a Tech VA completing a real-world task: verifying domain ownership and submitting a sitemap. Here is exactly what you will see and how to execute it:

---

### 1. The Panel Layout
*   **Left Side (Google Search Console)**: Represents the dashboard of GSC where you copy the TXT verification record and submit the sitemap.
*   **Right Side (GoDaddy DNS Manager)**: Represents the client's domain registrar DNS editor, where records are stored.

### 2. Step-by-Step Simulator Execution
1.  **Retrieve Verification Code**: In the GSC panel (left), look at Step 1: Copy the GSC verification code. Copy the long code string: \`google-site-verification=vamaster-flight-academy-2026\`.
2.  **Add Record in GoDaddy**:
    *   On the DNS panel (right), enter the GSC code into the input field next to the "TXT" record row.
    *   Click the **"Save DNS Record"** button. The record will be added to the live DNS list on GoDaddy.
3.  **Verify Domain**:
    *   Return to the GSC panel (left) and click the green **"Verify Domain Ownership"** button.
    *   The simulator will check the DNS records list. Since the TXT record exists, it will flash a "Verification Successful!" screen and progress to Step 2.
4.  **Submit the Sitemap**:
    *   On the Sitemap Submission screen, locate the sitemap input field.
    *   Type **\`sitemap.xml\`** into the input field and click **"Submit Sitemap"**.
    *   The simulator will process the submission and mark the GSC Flight Lab as **Mastered**.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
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

> **High Risk Action:** Only disavow links that are clearly toxic or spam. Disavowing good backlinks will lower site rankings by removing legitimate authority votes!`
      },
      {
        id: 'semrush_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the SEMrush Interactive Flight Lab
In this module's interactive simulator, you will perform keyword filtering to gather actionable SEO keywords for the client. Here is exactly what you will see and how to execute it:

---

### 1. The Keyword Table Layout
The simulator loads a mock SEMrush Keyword Magic Tool interface displaying:
*   **Keyword**: The search term.
*   **Volume**: Monthly search traffic.
*   **Keyword Difficulty (KD%)**: The ranking competition score.
*   **Search Intent**: Informational (I), Commercial (C), or Transactional (T).

### 2. Step-by-Step Simulator Execution
1.  **Set Difficulty Filter**:
    *   Locate the filter inputs at the top of the table. Find the **"Max KD%"** input.
    *   Type **\`30\`** into the Max KD% field.
    *   Click the **"Apply Filter"** button. The list will dynamically shorten, hiding high-competition keywords.
2.  **Select Easy Wins**:
    *   Review the remaining keywords that have **Volume > 1,000** and **Informational/Commercial intent**.
    *   Select the checkboxes for these 3 qualifying keywords:
        1.  \`best organic puppy toys\` (Volume: 1,800 | KD: 22% | Intent: Commercial)
        2.  \`how to clean hemp dog toys\` (Volume: 1,200 | KD: 18% | Intent: Informational)
        3.  \`eco friendly dog chew toys\` (Volume: 2,400 | KD: 28% | Intent: Commercial)
3.  **Export the Report**:
    *   Click the green **"Export CSV"** button at the top right of the table.
    *   The simulator will verify your selections. If correct, the lab will complete.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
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
        title: 'Chapter 1: WordPress Core Navigation & Settings',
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

### 2. WHY: Configuring SEO-Friendly Permalinks
By default, WordPress might create page URLs like \`domain.com/?p=123\`. This is terrible for search engines. Under **Settings > Permalinks**, you must always configure this to **"Post name"** (\`domain.com/sample-post/\`) to ensure URLs contain keyword search terms.

### 3. HOW: Configuring a Static Homepage
1.  Log in to the client dashboard via \`clientdomain.com/wp-admin\`.
2.  Go to **Settings > Reading** in the sidebar.
3.  For **"Your homepage displays"**, switch from *"Your latest posts"* to **"A static page"**.
4.  In the **"Homepage"** dropdown, select the landing page name (e.g., "Home").
5.  In the **"Posts page"** dropdown, select the blog index page (e.g., "Blog" or "News").
6.  Click **"Save Changes"**.
7.  Test the root URL in a private browser to verify the new design loads.

> **Check Block Crawlers:** While in Settings > Reading, make sure the box *"Discourage search engines from indexing this site"* is **unchecked**, otherwise the site will not appear in search results!`
      },
      {
        id: 'wordpress_c2',
        title: 'Chapter 2: Plugin Conflicts & The White Screen of Death',
        content: `### 🚀 BOSS SCENARIO: "The website went blank after updating plugins! HELP!"
Your client texts you in a panic: *"I was updating plugins on our site and suddenly the screen went entirely white! I can't even access our admin dashboard! Fix it immediately!"*

This is the dreaded **White Screen of Death (WSOD)**. It is usually caused by a PHP crash or memory overload from a broken plugin.

---

### 1. WHAT: What is WSOD?
The White Screen of Death indicates a fatal PHP script compilation failure. Because WordPress cannot load its assets, it fails silently, outputting a completely blank white screen.

### 2. WHY: How Deactivating Plugins Restores Access
To restore access, you must bypass the dashboard and deactivate the crashed plugin directly on the hosting server. Since WordPress reads active plugins from the folder list in \`wp-content/plugins/\`, renaming the folder of the broken plugin forces WordPress to automatically deactivate it.

### 3. HOW: Step-by-Step FTP Deactivation
1.  **Access Server Files**: Log into the client's hosting account (cPanel File Manager) or launch FileZilla (FTP client) using credentials provided by the client.
2.  **Navigate to Plugin Folder**: Double-click through \`public_html\` > \`wp-content\` > \`plugins\`.
3.  **Locate the Offender**: Look for the plugin folder that was just updated (e.g. \`broken-plugin-widget\`).
4.  **Rename the Folder**: Right-click the folder and rename it to something else (e.g., \`broken-plugin-widget-disabled\`).
5.  **Test Dashboard**: Reload the admin login page (\`domain.com/wp-admin\`). The dashboard will now load successfully.
6.  **Reactivate Safely**: In \`/wp-admin\`, go to Plugins. You will see a warning: *"The plugin broken-plugin-widget was deactivated because its file does not exist."* Delete the faulty plugin and contact the developer.`
      },
      {
        id: 'wordpress_c3',
        title: 'Chapter 3: Page Builders & Child Theme Infrastructure',
        content: `### 🚀 BOSS SCENARIO: "Build a custom banner, and ensure our changes won't be wiped during theme updates!"
The client slacks you: *"I want to customize our layout and stylesheet code, but I heard that updates will delete my custom modifications. How do we prevent this?"*

---

### 1. WHAT: Child Themes
A **Child Theme** is a sub-theme that inherits all style, structure, and functions from the main "Parent" theme. You apply code customisations in the child theme folder. When the parent theme receives an update, it updates safely, while your customizations in the child theme remain untouched.

### 2. WHY: Page Builders (Elementor/Divi)
Visual drag-and-drop builders are the standard for managing client sites. You must know:
*   **Sections / Rows**: Layout columns.
*   **Widgets**: Buttons, forms, headings, and images.
*   **Responsive View**: Drag-and-drop elements looking great on desktop can break on mobile. You must adjust mobile-specific margins and padding values.

### 3. HOW: Safe Custom CSS Deployment
If you need to add custom CSS styles:
1.  Create and activate a Child Theme (using a plugin like "Child Theme Generator").
2.  Go to **Appearance > Customize > Additional CSS** (or edit the child theme's \`style.css\` file).
3.  Write your custom styling code here:
    \`\`\`css
    .custom-sales-banner {
      background: linear-gradient(135deg, #00f2fe, #4facfe);
      color: black;
      border-radius: 8px;
    }
    \`\`\`
4.  Save and check the live site.

> **Backup First:** Never write custom PHP or edit theme stylesheet files directly inside the WordPress Editor (\`Appearance > Theme File Editor\`). A single syntax error will crash the site. Always use a child theme or custom code plugins!`
      },
      {
        id: 'wordpress_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the WordPress Interactive Flight Lab
In this module's interactive simulator, you will recover a crashed website from the White Screen of Death (WSOD) using a mock FTP File Manager. Here is exactly what you will see and how to execute it:

---

### 1. The Crash Screen
The simulator begins with a blank screen showing: *"Error: White Screen of Death (PHP Fatal Error) in wp-content/plugins/broken-plugin-widget"*. The admin dashboard is locked.

### 2. Step-by-Step Simulator Execution
1.  **Open FTP Manager**:
    *   Click the **"Open FTP Manager"** button at the top of the interface. This opens the server directory pane on the right side.
2.  **Navigate to the Plugins Directory**:
    *   Double-click the **\`wp-content\`** folder in the directory tree.
    *   Double-click the **\`plugins\`** folder. You will see the folder \`broken-plugin-widget\`.
3.  **Disable the Broken Plugin**:
    *   Click the folder name \`broken-plugin-widget\`.
    *   Type a new name to disable it: **\`broken-plugin-widget-disabled\`** and hit Enter or click Save.
    *   This forces WordPress to deactivate the plugin since the original folder path is gone.
4.  **Reload Dashboard**:
    *   Return to the WordPress panel (left) and click the blue **"Reload Site Admin Panel"** button.
    *   The admin dashboard will load successfully!
5.  **Activate Child Theme**:
    *   The simulator will ask you to secure the site theme. Go to Appearance > Themes (or click the mock theme button).
    *   Locate the **"Child Theme"** card and click **"Activate"** to ensure future theme updates are safe.
    *   The lab will mark as **Mastered**.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
    lab: {
      id: 'wordpress_lab',
      title: 'FTP File System & Theme Configurator',
      description: 'The client website has crashed with a White Screen of Death. You must log into the FTP file system, disable the broken plugin, and configure the theme.',
      instructions: '1. Open the FTP Manager. 2. Navigate to wp-content/plugins/. 3. Rename the "broken-plugin-widget" folder to deactivate it. 4. Reload the Admin Panel. 5. Activate the Child Theme.',
      goal: 'Restore website admin access and activate the child theme configuration.'
    }
  },
  {
    id: 'updates',
    title: 'Basic Website Updates (HTML/CSS)',
    description: 'Master raw HTML tags, styling buttons, troubleshooting layout bugs, and applying inline styles.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'updates_c1',
        title: 'Chapter 1: HTML Structural Elements',
        content: `### 🚀 BOSS SCENARIO: "Clean up this messy HTML in our newsletter template!"
Your client sends you raw code for a promo box: *"I copied this HTML block from an online template, but the text is formatting weirdly. Some words that should be bold are plain, and the link opens in the same tab, taking users off our site. Fix it."*

As a Tech VA, you must be comfortable editing raw code blocks.

---

### 1. WHAT: Core HTML Tag Glossary
HTML (HyperText Markup Language) builds the bones of a web page using tags:
*   **Headings (\`<h1>\` to \`<h6>\`)**: Structure content hierarchy.
    *   \`<h1>\`: The main title (Only **one** per page!).
    *   \`<h2>\`: Main sections.
    *   \`<h3>\`: Subsection headers.
*   **Paragraphs (\`<p>\`)**: Wraps body copy.
*   **Formatting**:
    *   \`<strong>\`: Bolds text (indicates importance).
    *   \`<em>\`: Italicizes text (indicates emphasis).
*   **Links (\`<a>\`)**: The anchor tag creates hyperlinks using the \`href\` attribute:
    *   \`<a href="https://site.com">Click Here</a>\`
    *   *Open in a new tab:* If linking to an external website, use the \`target="_blank"\` and \`rel="noopener"\` attributes so users don't leave your client's site:
        \`<a href="https://external.com" target="_blank" rel="noopener">Read External Resource</a>\`

### 2. WHY: Tag Closure Rules
Every opening tag (e.g., \`<strong>\`) must have a corresponding closing tag (e.g., \`</strong>\`). 
If you write bad HTML (like leaving a \`<strong>\` tag unclosed), the browser gets confused, rendering the remainder of the page in bold. This looks amateurish and drives visitors away.

### 3. HOW: Cleaning Formatting Errors
*   *Stray tags:* Use code validators or built-in code blocks to verify tags match up.
*   *Massive gaps in text:* Visual editors add empty paragraph tags like \`<p>&nbsp;</p>\`. Switch to the raw code view and delete these empty tags.
*   *Deploying updates:*
    \`\`\`html
    <div class="promo-box">
      <h2>Summer Deal!</h2>
      <p>Get your hands on the <strong>ultimate</strong> guide. 
      <a href="https://site.com/guide" target="_blank" rel="noopener">Download Here</a></p>
    </div>
    \`\`\`

> **Check Alt Text:** Google cannot "see" images. Always include the \`alt="..."\` description tag on image files to ensure search engines index them and screen readers work correctly.`
      },
      {
        id: 'updates_c2',
        title: 'Chapter 2: Inline CSS Styling & Box Layout Control',
        content: `### 🚀 BOSS SCENARIO: "Style this button to match our client's brand styling!"
Your client sends you a plain HTML button: *"Can you change this gray button design? We need it to be bright cyan, with bold black text, 10px of space top/bottom, 20px space left/right, and rounded corners. Use inline styles so I can paste it directly into our landing page."*

To satisfy this request, you must write inline CSS parameters using the style attribute.

---

### 1. WHAT: Inline CSS Style Attribute
Inline styles are added directly to the HTML tag using the \`style\` attribute. Separate each style rule with a semicolon:
\`<button style="background-color: red; color: white;">Order Now</button>\`

### 2. WHY: The CSS Box Model (Margin vs Padding)
To space elements correctly, you must understand the Box Model:
*   **Padding**: Space *inside* the border of the element. It increases click targets.
*   **Margin**: Space *outside* the border of the element. It pushes adjacent blocks away.
*   **Border-Radius**: Curves the corners of elements (e.g., buttons).

### 3. HOW: Writing the Button Style Rule
Here is how you format the style rules for the button request:
1.  **Background Fill**: \`background-color: #00f2fe;\` (hex value for cyan).
2.  **Text Styling**: \`color: black; font-weight: bold;\`
3.  **Click Target Space**: \`padding: 10px 20px;\` (first value is top/bottom, second is left/right).
4.  **Border Tidy**: \`border: none; border-radius: 6px;\`

Combine them into the button HTML:
\`<button style="background-color: #00f2fe; color: black; font-weight: bold; padding: 10px 20px; border: none; border-radius: 6px;">Claim Deal</button>\``
      },
      {
        id: 'updates_c3',
        title: 'Chapter 3: Troubleshooting Layout Bugs & Mobile Clipping',
        content: `### 🚀 BOSS SCENARIO: "Our website layout looks broken on mobile!"
The client slacks you a screenshot of their site viewed on an iPhone: *"The text is clipping off the side of the screen, and the button is tiny and impossible to tap! Fix this immediately!"*

This is a responsive design bug. As a Tech VA, you must know how to inspect and patch basic display errors.

---

### 1. WHAT: Responsive Layout Principles
Websites must adapt dynamically to screens. The primary rule is: **Never use absolute widths for containers!**
*   *Bad:* \`<div style="width: 1200px;">\` (clips on mobile screens).
*   *Good:* \`<div style="max-width: 100%; padding: 20px;">\` (scales dynamically).

### 2. WHY: The 48px Tapping Rule
Mobile screens are operated with thumbs.
*   **TAP TARGETS**: According to search design guidelines, all interactive buttons must be at least **48px by 48px** to prevent accidental clicks. Ensure buttons have generous padding.

### 3. HOW: Fixing Layout Clipping
If a section is clipping:
1.  Find the outer wrapper container.
2.  Check for rigid width settings: \`width: 960px;\`.
3.  Replace with responsive styling:
    \`\`\`css
    .wrapper-container {
      width: 100%;
      max-width: 960px; /* limits size on large desktop screens */
      box-sizing: border-box; /* keeps padding within width */
    }
    \`\`\`
4.  Refresh and check using mobile inspector tools.`
      },
      {
        id: 'updates_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the HTML/CSS Sandbox Lab
In this module's interactive simulator, you will edit a raw HTML block to fix styling and hierarchy. Here is exactly what you will see and how to execute it:

---

### 1. The Code Sandbox Layout
*   **Left Panel (Code Editor)**: Contains raw HTML markup. You can modify any text here.
*   **Right Panel (Live Preview)**: Renders the HTML live. You will watch your styling changes apply in real-time.

### 2. Step-by-Step Simulator Execution
1.  **Bold the Warning Label**:
    *   Locate the paragraph tag in the code editor containing the text: \`WARNING: Changing settings can break things.\`
    *   Wrap the word "WARNING" in strong tags: **\`<strong>WARNING</strong>\`**.
    *   Look at the Live Preview pane; the word "WARNING" should turn bold.
2.  **Customize the Button Inline Styles**:
    *   Locate the button tag in the code editor: \`<button style="background-color: grey;">Submit Settings</button>\`.
    *   Modify the style attribute string. Delete \`background-color: grey;\` and replace it with:
        **\`background-color: #00f2fe; color: black; font-weight: bold;\`**
    *   Keep the rest of the attributes.
3.  **Confirm the Live Preview**:
    *   In the Live Preview, confirm that the button has turned cyan (bright blue) and shows bold black text.
4.  **Submit Changes**:
    *   Click the **"Submit HTML Updates"** button below the code editor.
    *   The simulator will validate the HTML tags. If correct, the lab will complete.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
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
2.  **Social Proof**:
    *   Customer reviews, trust badges (e.g., "100% Organic"), and star ratings placed near the button to reduce buying friction.
3.  **The CTA (Call to Action)**:
    *   A highlighted form and button. Avoid generic labels like "Submit" or "Click Here". Use benefit-focused copy like "Send Me My Free Guide Now" or "Book My Strategy Call".

### 3. HOW: Audit Checklist for Landing Pages
1.  Is there a clear, bold UVP headline above the fold?
2.  Are header menu links removed to prevent users from leaving the sales funnel?
3.  Does the page load fast (< 2.5 seconds)?
4.  Is there a form with less than 3 fields (e.g. name, email only)? Every extra field drops conversion rates by 10%.`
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
    *   Paste the API key, select the target audience list, and map the email fields. Save and test.`
      },
      {
        id: 'landing_c3',
        title: 'Chapter 3: Running A/B Split Tests & Math Calculations',
        content: `### 🚀 BOSS SCENARIO: "Evaluate which landing page variation won our split test!"
Your client has been running an A/B test for two versions of their landing page. They ask you: *"Which version has a higher conversion rate, and which has a lower Cost-Per-Lead (CPL)? Tell me which one to keep."*

---

### 1. WHAT: A/B Split Testing
A/B testing splits incoming traffic 50/50 between two different versions of a landing page (e.g., Version A has a green button, Version B has a yellow button) to see which converts more visitors.

### 2. WHY: Key Optimization Metrics
To analyze tests, you must calculate these two key metrics:
1.  **Conversion Rate (CR%)**: The percentage of visitors who took action.
    *   *Formula:* \`(Total Leads / Total Visitors) * 100\`
2.  **Cost-Per-Lead (CPL)**: The advertising cost spent to acquire one lead.
    *   *Formula:* \`Total Ad Spend / Total Leads\`

### 3. HOW: Performing the Math Calculation
Let's analyze this campaign data:
*   **Ad Spend**: $100
*   **Version A**: 1,000 Visitors, 50 Leads.
    *   \`Conversion Rate = (50 / 1000) * 100 = 5.0%\`
    *   \`CPL = $100 / 50 = $2.00 per lead\`
*   **Version B**: 1,000 Visitors, 100 Leads.
    *   \`Conversion Rate = (100 / 1000) * 100 = 10.0%\`
    *   \`CPL = $100 / 100 = $1.00 per lead\`

*Winner:* **Version B** is the clear winner! It converted twice as well, cutting the cost to acquire customers in half.`
      },
      {
        id: 'landing_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the Landing Page & CRO Lab
In this module's interactive simulator, you will calculate conversion metrics and select a winning landing page template. Here is exactly what you will see and how to execute it:

---

### 1. The Dashboard Layout
*   **Top Card**: Displays campaign statistics (Visitors, Leads, and Ad Spend) for Version A and Version B.
*   **Calculator Input Fields**: Input boxes where you will enter your calculations.

### 2. Step-by-Step Simulator Execution
1.  **Calculate Version A Metrics**:
    *   *Data:* 1,000 Visitors, 50 Leads, $200 Spend.
    *   *Conversion Rate:* \`(50 / 1000) * 100\` = **\`5\`**%.
    *   *Cost Per Lead (CPL):* \`$200 / 50\` = **\`4\`** dollars.
2.  **Calculate Version B Metrics**:
    *   *Data:* 1,000 Visitors, 100 Leads, $200 Spend.
    *   *Conversion Rate:* \`(100 / 1000) * 100\` = **\`10\`**%.
    *   *Cost Per Lead (CPL):* \`$200 / 100\` = **\`2\`** dollars.
3.  **Submit the Analytics**:
    *   Enter **\`Version B\`** in the "Winning Version" text box (since 10% is greater than 5%).
    *   Enter **\`10\`** in the "Winning Conversion Rate (%)" text box.
    *   Click the **"Submit CRO Audit"** button.
    *   The simulator will validate the math. If correct, the lab will complete.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
    lab: {
      id: 'landing_lab',
      title: 'A/B Testing & Conversion Calculator',
      description: 'The client ran a 1,000-visitor A/B test. You must calculate the conversion rate and Cost-Per-Lead (CPL) for both pages, and declare the winner.',
      instructions: '1. Version A got 50 leads ($200 spent). Calculate its conversion rate and CPL. 2. Version B got 100 leads ($200 spent). Calculate its conversion rate and CPL. 3. Input the winning version name and its conversion rate percentage into GSC to complete.',
      goal: 'Identify the winning page layout using conversion math formulas.'
    }
  },
  {
    id: 'seo',
    title: 'SEO Checks & Audits',
    description: 'Master on-page SEO audits, metadata limits, image optimization, schema validation, and robots.txt configurations.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'seo_c1',
        title: 'Chapter 1: On-Page Elements & Alt Attribute Compliance',
        content: `### 🚀 BOSS SCENARIO: "Audit this blog post and optimize the metadata!"
Your client sends you a draft article: *"We want to rank for 'organic dog bones'. I wrote the post, but I need you to audit and configure the SEO title, meta description, heading structure, and image tags. Keep it SEO compliant."*

To do this, you must apply strict on-page optimization rules.

---

### 1. WHAT: On-Page SEO Checklist
On-page SEO optimizes individual web pages to rank higher.
*   **Title Tag**: The title displayed on search engines. Limit to **50-60 characters** (longer titles get clipped). Place keyword at the beginning.
*   **Meta Description**: The snippet summary below the title. Limit to **120-160 characters** to prevent clipping. Include a call-to-action.
*   **Header Tags**: Use only **one** \`<h1>\` tag for the main title. Sub-sections must follow a hierarchy: \`<h2>\`, then \`<h3>\`.

### 2. WHY: Why Image Alt Tags are Mandatory
Google cannot read image files directly. An **Alt Tag (Alternative Text)** is an HTML attribute describing the image:
\`<img src="puppy.jpg" alt="Golden Retriever puppy chewing organic dog bone">\`
*   *SEO Boost:* Alt tags help your images index in Google Image Search, driving referral traffic.

### 3. HOW: Formatting Page Data
Here is how you format the tags on the site:
*   *Title:* \`<title>Organic Dog Bones | Healthy Pet Chews | BarkyBits</title>\` (53 chars)
*   *Meta:* \`<meta name="description" content="Shop our delicious organic dog bones made from natural ingredients. Keep your dog happy and healthy today. Get free shipping!">\` (145 chars)
*   *Image:* \`<img src="logo.png" alt="BarkyBits Company Logo">\``
      },
      {
        id: 'seo_c2',
        title: 'Chapter 2: Managing Robots.txt & Deploying Structured Data',
        content: `### 🚀 BOSS SCENARIO: "Create a robots.txt file and set up product reviews schema!"
Your client wants to index their site: *"We need to block Google from crawling our shopping checkout cart, but we want our product star ratings to show up directly in Google search results. How do we do this?"*

---

### 1. WHAT: Robots.txt Rules
A \`robots.txt\` file is a plain text file uploaded to your root folder. It tells search bots which pages they can or cannot crawl:
*   \`User-agent: *\` (Applies to all search crawlers).
*   \`Disallow: /checkout/\` (Blocks access to checkout).
*   \`Sitemap: https://site.com/sitemap.xml\` (Helps bots find your sitemap).

### 2. WHY: Rich Snippets & Schema Markup
**Schema Markup** (Structured Data) is code added to the header. It tells Google what type of content is on the page (Product, Event, Review, Recipe). When implemented, Google displays star ratings and prices directly in search results, increasing click rates.

### 3. HOW: Writing Schema & Robots.txt
1.  **Write robots.txt**:
    \`\`\`text
    User-agent: *
    Disallow: /wp-admin/
    Disallow: /checkout/
    Sitemap: https://clientdomain.com/sitemap.xml
    \`\`\`
2.  **Add JSON-LD Schema (Product Example)**:
    \`\`\`html
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "Organic Dog Collar",
      "image": "https://site.com/collar.jpg",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "24"
      }
    }
    </script>
    \`\`\``
      },
      {
        id: 'seo_c3',
        title: 'Chapter 3: Image Formats & Page Performance Auditing',
        content: `### 🚀 BOSS SCENARIO: "Our website loads too slowly on mobile. Audit our images!"
Google PageSpeed Insights gives your client's landing page a failing score of 35/100. The boss is concerned: *"We are losing customers because the page takes 8 seconds to load. Find out what is dragging down page speeds and fix it."*

---

### 1. WHAT: Modern Web Image Formats
Websites load slowly because of heavy image files.
*   **WebP**: A modern format developed by Google. It provides superior compression, making files **25-30% smaller** than JPG/PNG while keeping quality high.

### 2. WHY: Image Compression Metrics
Large images require massive bandwidth. Stripping file metadata and reducing pixel resolution can shrink file sizes from 2MB to less than 150KB.

### 3. HOW: Optimizing Images Step-by-Step
1.  **Convert to WebP**: Use tools like \`squoosh.app\` or a WordPress plugin like **Smush** or **WebP Express**.
2.  **Compress**: Set compression level to **75-80%** (gives best file savings with zero human-perceivable loss in quality).
3.  **Upload to WordPress**: Add alt descriptions to ensure SEO value.
4.  **Use Caching**: Configure cache plugins to pre-load optimized image blocks.

> **Always Audit Sizes:** Never upload images with pixel widths wider than 1920px (standard screen size) to prevent serving huge, useless pixels to mobile screens.`
      },
      {
        id: 'seo_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the On-Page SEO Auditor Lab
In this module's interactive simulator, you will audit and fix errors in a raw HTML page template. Here is exactly what you will see and how to execute it:

---

### 1. The Audit Dashboard Layout
*   **Left Panel (Code Editor)**: Contains a mock landing page's head and body code.
*   **Right Panel (SEO Score Tracker)**: Displays warnings for Title Tag length, missing Meta Description, and missing Image Alt Tag.

### 2. Step-by-Step Simulator Execution
1.  **Shorten the Title Tag**:
    *   Locate the title tag: \`<title>Super Long Title That Goes On Forever and Ever and Ever</title>\`.
    *   Change it to a clean title under 60 characters:
        **\`<title>Eco-Friendly Dog Toys | Organic Chews</title>\`**.
2.  **Add the Meta Description**:
    *   Locate the head section. Locate the comment placeholder: \`<!-- Add Meta Description Here -->\`.
    *   Insert a meta tag under 160 characters:
        **\`<meta name="description" content="Shop our premium selection of organic, indestructible, eco-friendly dog toys made from natural rubber.">\`**.
3.  **Add Image Alt Tag**:
    *   Locate the logo image tag in the body: \`<img src="logo.png">\`.
    *   Add the alt attribute inside the tag:
        **\`<img src="logo.png" alt="BarkyBits Eco-Friendly Logo">\`**.
4.  **Verify the Score**:
    *   Watch the SEO Audit gauge on the right update. Once all 3 changes are applied correctly, the score will reach **100/100**.
5.  **Submit the Audit**:
    *   Click the **"Submit SEO Audit"** button. The lab will complete.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
    lab: {
      id: 'seo_lab',
      title: 'Live On-Page SEO Checker',
      description: 'The client page has critical SEO bugs: Title is too long, meta description is missing, and images lack alt attributes. You must fix the code.',
      instructions: '1. Shorten the Title tag to under 60 characters. 2. Insert a Meta Description tag in the head. 3. Add an alt="BarkyBits Eco-Friendly Logo" attribute to the logo image tag.',
      goal: 'Bring the page SEO audit score to 100/100.'
    }
  },
  {
    id: 'analytics',
    title: 'Website Analytics & GA4/GTM',
    description: 'Learn Google Analytics 4 traffic tracking, reports, GTM tag creation, triggers, and deployment configurations.',
    estimatedTime: '2 hours',
    chapters: [
      {
        id: 'analytics_c1',
        title: 'Chapter 1: GA4 Dashboard Navigation & Report Diagnostics',
        content: `### 🚀 BOSS SCENARIO: "Find out where our buyers came from last week!"
Your client asks you: *"I need a report showing our top traffic sources for last week. How many visitors came from search vs social media, and what is our site's engagement rate?"*

As a Tech VA, you must be comfortable reading Google Analytics 4 reports.

---

### 1. WHAT: GA4 Dashboard Sections
GA4 tracks user interactions on a site. The primary report categories in the sidebar are:
*   **Realtime**: Active users on the site in the last 30 minutes.
*   **Acquisition**: Where users originate. Look at **Traffic acquisition**:
    *   *Organic Search:* Clicks from Google/Bing.
    *   *Organic Social:* Traffic from Instagram/Facebook.
    *   *Direct:* Users typing in your URL directly.
    *   *Referral:* Links from other blogs.
*   **Engagement**: Tracks events (clicks, scrolls) and **Conversions** (purchases).

### 2. WHY: Engagement Rate is the New Metric
In GA4, the old "Bounce Rate" is replaced by **Engagement Rate**. This is the percentage of sessions that:
*   Lasted longer than 10 seconds, OR
*   Had 1 or more conversion events, OR
*   Had 2 or more page views.
*   *Why it matters:* A low engagement rate (< 40%) means users find your page irrelevant or slow.

### 3. HOW: Pulling the Traffic Report
1.  Log in to Google Analytics, select the client's property.
2.  Go to **Reports > Acquisition > Traffic acquisition**.
3.  Set the date selector in the top right corner to the desired range (e.g. "Last 7 days").
4.  Review the primary table. Identify the source with the highest clicks and highest conversion rate. Export to CSV.`
      },
      {
        id: 'analytics_c2',
        title: 'Chapter 2: Google Tag Manager Container Configurations',
        content: `### 🚀 BOSS SCENARIO: "Install the Facebook pixel and hotjar code without breaking our site!"
Your client wants to add tracking: *"We want to track user mouse scrolls and run ads. Can you install Facebook Pixel and Hotjar codes? I don't want you editing our site theme files directly."*

To do this safely, you must use Google Tag Manager (GTM).

---

### 1. WHAT: What is GTM?
Google Tag Manager is a central dashboard that lets you deploy and manage marketing pixels, tracking scripts, and analytics tags on your website. You paste one master GTM code into the website's header, and then deploy all other tags inside GTM.

### 2. WHY: Tags, Triggers & Variables
GTM is built around three core concepts:
1.  **Tags**: The code block to run (e.g., Google Tag, Facebook Pixel Custom HTML).
2.  **Triggers**: The rules that tell the tag when to fire (e.g., "Page View - All Pages" or "Click on Add-to-Cart Button").
3.  **Variables**: Placeholders for dynamic data (e.g., Click URL, Page URL).

### 3. HOW: Setting up GTM Containers
1.  Create a GTM account at \`tagmanager.google.com\`.
2.  Create a Container for your site. Copy the generated GTM snippet.
3.  In WordPress, install the GTM header code using a plugin (like "Header and Footer Post Injections") to inject it into the site head.
4.  Test the connection by clicking **"Preview"** in GTM to launch GTM Debugger.`
      },
      {
        id: 'analytics_c3',
        title: 'Chapter 3: GA4 Event Tag Deployments via GTM',
        content: `### 🚀 BOSS SCENARIO: "Deploy our GA4 Google Tag and publish the container!"
Your client says: *"We have our GA4 Measurement ID: G-9X7P3H5. Can you set up the Google Tag in our Google Tag Manager container, verify it works, and publish the container live?"*

---

### 1. WHAT: The Measurement ID
GA4 properties have a unique tracker ID starting with \`G-\` (e.g., \`G-9X7P3H5\`). This ID tells GTM which specific Google Analytics property to send traffic data to.

### 2. WHY: Testing Tags in Preview Mode
Before publishing container changes, you must test them. Clicking **"Preview"** opens a debug tab. When you navigate the site, GTM reports which tags fired and which failed, preventing deployment bugs from going live.

### 3. HOW: Step-by-Step GA4 Setup in GTM
1.  **Create Tag**: Log into GTM -> Tags -> click **"New"**. Name it "GA4 - Google Tag".
2.  **Configure Tag**:
    *   Click **Tag Configuration** and select **"Google Tag"**.
    *   In the **Measurement ID** field, paste: \`G-9X7P3H5\`.
3.  **Add Trigger**:
    *   Click **Triggering** and select **"Initialization - All Pages"** (ensures it fires immediately on page load).
4.  **Save & Preview**: Click Save. Click **Preview** to verify the tag fires.
5.  **Publish Container**: Click the blue **"Submit"** button in the top right, enter a version name (e.g., "GA4 Setup"), and click **"Publish"**.`
      },
      {
        id: 'analytics_c4',
        title: 'Chapter 4: Flight Simulator Lab Walkthrough',
        content: `### 🚀 How to Complete the GTM Tag Deployment Lab
In this module's interactive simulator, you will deploy a Google Tag tracking tag inside a mock Google Tag Manager dashboard. Here is exactly what you will see and how to execute it:

---

### 1. The GTM Dashboard Layout
You will see a mock Google Tag Manager workspace containing:
*   **Workspace Summary**: Shows active tags list.
*   **"Add a New Tag" Button**: Launches the tag creation wizard.
*   **Submit/Preview Controls**: Buttons in the top right to test and publish changes.

### 2. Step-by-Step Simulator Execution
1.  **Create a Tag**:
    *   Click the **"Add a New Tag"** tile (or go to Tags > New in the workspace).
2.  **Configure Tag Type**:
    *   Click the **"Tag Configuration"** box.
    *   Select **"Google Tag"** from the sidebar list of options.
3.  **Enter Measurement ID**:
    *   In the Measurement ID input field, type: **\`G-9X7P3H5\`**.
4.  **Configure Triggering**:
    *   Click the **"Triggering"** box below Tag Configuration.
    *   Select **"Initialization - All Pages"** from the trigger options list.
5.  **Save and Publish**:
    *   Click the **"Save"** button to save your tag settings.
    *   Click the blue **"Submit"** button in the top right corner.
    *   Click the green **"Publish"** button to publish container version live.
    *   The GTM container will compile, verify your GA4 setup, and complete the lab.

Once complete, click the green **"Complete Module & Exit"** button that appears in the bottom right corner of the page.`
      }
    ],
    quiz: [],
    lab: {
      id: 'analytics_lab',
      title: 'Google Tag Manager GA4 Integrator',
      description: 'Your client needs to install GA4 on their site. You must deploy the Google Tag tracking container via GTM.',
      instructions: '1. In the mock GTM panel, create a new tag. 2. Select tag type "Google Tag". 3. Enter the client\'s Measurement ID "G-9X7P3H5". 4. Choose Trigger "All Pages". 5. Click "Submit" to publish the version.',
      goal: 'Successfully deploy the GA4 tracking tag via GTM.'
    }
  }
];

export const examQuestions: Question[] = [];
