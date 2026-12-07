# Remaining Subpages & Pending Frontend Work

> **Purpose:** Complete inventory of subpages that are currently stubbed (hero-only / `blocks: []`), partially built (need live `salesforce.com` asset & copy audit), or not yet built — to be completed **after the Express + MongoDB backend is in place** so they can be rendered from database-backed content where appropriate.

---

## Summary of Completed Pages (Already Synced with Live `salesforce.com`)

- **Homepage (`/`)**: Hero, 11-video Demo Glassframe, 13-logo Marquee, Platform Storytelling, Ask Piper
- **All 7 Navbar Flyouts**: `Products`, `Industries`, `Customers`, `Events`, `Learning`, `Support`, `Company`
- **All 7 Category Overview Pages**:
  - `/products` (`Products.jsx`)
  - `/industries` (`Industries.jsx`)
  - `/customer-stories` (`CustomerStories.jsx`)
  - `/events` (`Events.jsx`)
  - `/learning` & `/learning/resources` (`LearningResources.jsx`)
  - `/support` & `/customer-success` (`SupportServices.jsx`)
  - `/company` & `/company/our-story` (`CompanyOurStory.jsx`)
- **All 6 Core Form & Login Pages**:
  - `/contact` (`Contact.jsx`)
  - `/get-started` (`GetStarted.jsx`)
  - `/free-trial/sales` & `/form/signup/freetrial-sales` (`SalesFreeTrial.jsx`)
  - `/login` (`Login.jsx`)
  - `/login/marketing-cloud` (`MarketingCloudLogin.jsx`)
  - `/login/trailblazer` (`TrailblazerLogin.jsx`)

---

## 1. Stub / Hero-Only Topic Subpages (`blocks: []` — Need Full Sections & Live Assets)

These routes render through generic topic templates (`*Topic.jsx`) and currently have **no content sections (`blocks: []`)** or empty body text.

### A. Company (`client/src/data/companyTopics.js`) — 32 Remaining Subpages
*(14 currently have empty `body: ''`)*
- **About Salesforce**: `/company/leadership`, `/company/locations`, `/company/swag`, `/company/ventures`, `/company/investors`
- **Our Values**: `/company/values`, `/company/trust`, `/company/innovation`, `/company/equality`, `/company/sustainability`
- **Our Impact**: `/company/impact`, `/company/philanthropy`, `/company/education`, `/company/ethical-use`
- **Careers**: `/company/careers`, `/company/university`
- **News**: `/company/newsroom`, `/company/quarter`
- **Legal**: `/company/legal`, `/company/legal-customers`, `/company/legal-partners`, `/company/legal-suppliers`, `/company/terms`, `/company/tmcu`, `/company/dmca`, `/company/privacy`, `/company/compliance`, `/company/accessibility`, `/company/governance`
- **More Salesforce Brands**: `/company/brands`, `/company/qualified`, `/company/listen-labs`

### B. Events (`client/src/data/eventTopics.js`) — 28 of 31 Subpages Stubbed
- **Dreamforce**: `/events/dreamforce`, `/events/dreamforce-2027`, `/events/dreamforce-keynote`, `/events/dreamforce-moments`
- **TDX**: `/events/tdx`, `/events/tdx-why`, `/events/tdx-faq`, `/events/tdx-sessions`
- **Connections**: `/events/connections`, `/events/connections-2027`, `/events/connections-highlights`, `/events/connections-keynote`
- **Tableau Conference**: `/events/tableau-conference`, `/events/tableau-conference-2027`, `/events/tableau-highlights`, `/events/tableau-keynote`
- **Informatica World**: `/events/informatica-world`, `/events/informatica-sessions`, `/events/informatica-on-demand`
- **World Tours**: `/events/world-tours`, `/events/world-tour-nyc`, `/events/world-tour-philadelphia`
- **Salesforce+ & Others**: `/events/salesforce-plus`, `/events/plus-agentforce`, `/events/plus-data`, `/events/plus-mylist`, `/events/webinars`, `/events/community`, `/events/customer-success`, `/events/developers`, `/events/user-groups`

### C. Learning (`client/src/data/learningTopics.js`) — 21 of 21 Subpages Stubbed
- **Trailhead & Training**: `/learning/trailhead`, `/learning/trails`, `/learning/academy`, `/learning/certification`, `/learning/career-paths`, `/learning/higher-education`
- **Get Started & Concepts**: `/learning/free-trial`, `/learning/developer-edition`, `/learning/what-is-salesforce`, `/learning/customer-360`, `/learning/ai-agents`, `/learning/agentforce-video`
- **Blogs & Content**: `/learning/blogs`, `/learning/360-blog`, `/learning/ai-research`, `/learning/developer-blog`, `/learning/salesblazer`, `/learning/analyst-reports`, `/learning/developer-docs`, `/learning/newsletter`

### D. Support (`client/src/data/supportTopics.js`) — 11 of 13 Subpages Stubbed
- **Technical Resources**: `/support/known-issues`, `/support/developer-docs`, `/support/architecture`
- **Communities**: `/support/communities`, `/support/trailblazer-community`, `/support/slack-community`, `/support/mulesoft-community`, `/support/tableau-community`, `/support/partner-community`, `/support/ideaexchange`
- **Account & Billing**: `/support/your-account`, `/support/billing`, `/support/digital-wallet`

### E. Customers (`client/src/data/customerTopics.js`) — 5 of 9 Subpages Stubbed + Individual Story Pages Not Yet Built
- **Topic Subpages (`blocks: []`)**: `/customers/salesforce-on-salesforce`, `/customers/trailblazer-stories`, `/customers/tableau`, `/customers/mulesoft`, `/customers/slack`, `/customers/heroku`, `/customers/trailblazer-series`, `/customers/blog`, `/customers/be-a-trailblazer`
- **Individual Customer Story Detail Pages (Not Yet Built)**: Case study pages linked from `/customer-stories` and Homepage (e.g., `Wiley`, `OpenTable`, `Saks`, `FedEx`, `Pandora`, `Anthropic`, `Williams-Sonoma`, `PepsiCo`, `Siemens`, `Genpact`, `IndiaFirst Life`, `Licious`, `Dr. Reddy's`, etc.) — *ideal to power from a MongoDB `CustomerStory` detail route (`/customer-stories/:slug`)!*

### F. Product Family Stub Subpages (`client/src/data/productFamilies.js`) — 9 Stubs
- `/products/marketing/*` (1 stub)
- `/products/data/*` (1 stub)
- `/products/platform/*` (1 stub)
- `/net-zero/*` (1 stub)
- `/partners/*` (`overview`, `agents`, `apps`, `slack`, `implementation`, `program` — 4 stubs)
- `/pricing/calculator`, `/pricing/buying-models` (1 stub)

---

## 2. Dedicated Pages Built Earlier (Need Live Asset & Copy Parity Audit)

These standalone pages already exist with full layouts, but were created before our live-asset synchronization pass and should be compared against live `salesforce.com`:

- **Products**:
  - `/products/agentforce` (`Agentforce.jsx`), `/products/agentforce/how-it-works` (`AgentforceHow.jsx`), `/products/agentforce/why` (`AgentforceWhy.jsx`), `/products/agentforce/*` (`AgentforceTopic.jsx`)
  - `/products/sales` (`Sales.jsx`) & 7 subpages (`/products/sales/*`)
  - `/products/service` (`Service.jsx`) & 5 subpages (`/products/service/*`)
  - `/products/marketing` (`Marketing.jsx`) & 9 subpages (`/products/marketing/*`)
  - `/products/commerce` (`Commerce.jsx`) & 8 subpages (`/products/commerce/*`)
  - `/products/revenue-management` (`Revenue.jsx`)
  - `/products/field-service` (`FieldService.jsx`)
  - `/products/it-hr-service` (`EmployeeService.jsx`)
  - `/products/data` (`Data360.jsx`) & 4 subpages (`/products/data/*`)
  - `/products/analytics` (`Tableau.jsx`) & 5 subpages (`/products/analytics/*`)
  - `/products/slack` (`Slack.jsx`) & 6 subpages (`/products/slack/*`)
  - `/products/platform` (`Platform.jsx`) & 7 subpages (`/products/platform/*`)
  - `/small-business` (`SmallBusiness.jsx`) & 2 subpages (`/small-business/starter`, `/small-business/pro`)
  - `/crm` (`CRM.jsx`) & 24 CRM topic subpages (`/crm/*`)
  - `/net-zero` (`NetZero.jsx`) & 3 subpages (`/net-zero/*`)
  - `/pricing` (`Pricing.jsx`)
- **Industries**:
  - `/industries/automotive` (`Automotive.jsx`)
  - 16 industry pages in `industryTopics.js` (`/industries/communications`, `/industries/construction`, `/industries/consumer-goods`, `/industries/education`, `/industries/energy`, `/industries/financial-services`, `/industries/healthcare`, `/industries/life-sciences`, `/industries/manufacturing`, `/industries/media`, `/industries/nonprofit`, `/industries/professional-services`, `/industries/public-sector`, `/industries/retail`, `/industries/technology`, `/industries/travel`)
  - Industry subvertical pages (currently consolidated to parent industry routes in `navFlyouts.js`, e.g., `OEM`, `Banking`, `Insurance`, `Wealth Management`, `Provider`, `Payer`, `Pharma`, etc.)

---

## 3. Not Yet Built — Gated Campaign Forms & Interactive Demos

- **258 Gated Marketing / Demo / Whitepaper / Webinar Forms** tracked in [`forms.csv`](./forms.csv) (grouped under `/form/sfdo`, `/form/industries`, `/form/marketing`, `/form/datorama`, `/form/demo`, `/form/signup`, `/form/event`, `/form/commerce`, `/form/kw`, `/form/other`, `/form/contact`, `/form/partners`, `/form/pdf`, `/form/agentforce`, etc.).
  - *Recommended post-backend approach:* Build a single database-driven dynamic `/form/*` template backed by a MongoDB `FormCampaign` collection and `LeadSubmission` API so all 258 gated forms work without hand-coding 258 files.
- **Interactive Product Demo Hubs** (`/products/demos`, `/products/demos/interactive-portfolio`, per-cloud demo hubs) — currently link to external Salesforce demo pages.
- **Pending Live Chrome Visual Check** (built & lint/build passing, awaiting visual sweep):
  - `/support` & `/customer-success` (`SupportServices.jsx`)
  - `/company` & `/company/our-story` (`CompanyOurStory.jsx`)
