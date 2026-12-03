# Phase 21 — Salesforce Website Sitemap & Route Audit

## Scope and method

This is a navigation-level audit, not a crawl of every page on salesforce.com. The official US homepage and its global navigation panels were inspected live. The lists below distinguish direct links observed in the navigation from menu labels whose destination was not exposed as a direct link. Internal Salesforce paths are relative to `https://www.salesforce.com`; external hosts are written in full.

The local audit is based on `client/src/App.jsx`, `client/src/data/navigation.js`, `client/src/data/productsPage.js`, `client/src/data/footer.js`, all page components and available phase notes. No route, page, or navigation code was changed.

### Counts at a glance

- **41 primary destination URLs** were confirmed: 18 hrefs in the Products panel (including separate partner and AgentExchange links), the Industries index plus 17 industry landing pages, and five confirmed links from Customers, Events, Learning, Support, and Company. This count excludes the home link, utility CTAs, and nested submenu destinations.
- **14 concrete local routes** are registered: the homepage, Products overview, and 12 product-detail routes.
- **37 distinct `/preview/*` paths** appear in the primary navigation data, across **73 href occurrences**.
- The product catalog has **26 products**: 12 map to concrete local routes and 14 currently fall back to generic preview routes.
- The live Industries panel lists **17 industry landing pages**; none has a dedicated local route.

## 1. Local route inventory

Every concrete route below is registered under `MainLayout` in `client/src/App.jsx`. These are implemented page routes, not generic previews. Their pages may still contain unfinished links that lead to `/preview/*`.

| Local route | Component | Status / notes |
| --- | --- | --- |
| `/` | `Home.jsx` | Implemented homepage (Phases 4–5). |
| `/products` | `Products.jsx` | Implemented product catalog (Phase 7). |
| `/products/agentforce` | `Agentforce.jsx` | Implemented product page (Phase 8). |
| `/products/sales` | `Sales.jsx` | Implemented product page (Phase 9). |
| `/products/service` | `Service.jsx` | Implemented product page (Phase 10). |
| `/products/marketing` | `Marketing.jsx` | Implemented product page (Phase 11). |
| `/products/commerce` | `Commerce.jsx` | Implemented product page (Phase 12). |
| `/products/revenue-management` | `Revenue.jsx` | Implemented Revenue Management page (Phase 13). |
| `/products/field-service` | `FieldService.jsx` | Implemented Field Service and Operations page (Phase 14). |
| `/products/it-hr-service` | `EmployeeService.jsx` | Implemented IT & HR Service page (Phase 15). |
| `/products/data` | `Data360.jsx` | Implemented Data 360 page (Phase 16). |
| `/products/analytics` | `Tableau.jsx` | Implemented Tableau detail page (Phase 19); this route does not render `Analytics.jsx`. |
| `/products/slack` | `Slack.jsx` | Implemented product page (Phase 18). |
| `/products/platform` | `Platform.jsx` | Implemented Salesforce Platform page (Phase 20). |

`/preview/*` is a single wildcard route handled by `PlaceholderPage.jsx`. It renders a generic title derived from the URL; it is not evidence that the underlying destination has a page implementation. There is no separate route for `Analytics.jsx`; that component and `analyticsPage.js` exist but are not imported by the router.

The Phase 17 note describes the older Analytics implementation at `/products/analytics`. The current router and Phase 19 note supersede that statement: the route now renders `Tableau.jsx`. Preserve this route and the existing pages; do not recreate them.

## 2. Product catalog coverage

The catalog contains 26 cards in four groups. Cards with an explicit `href` navigate to existing routes; other cards use `/preview/products/{slug}`.

| Catalog group | Products | Concrete local routes |
| --- | --- | --- |
| AI & Interfaces (8) | AIforce, Agentforce, Slack, Claudeforce, Agentforce Coworker, Headless Toolkit, Agentforce Operations, Agent Fabric | Agentforce, Slack |
| CRM Apps (7) | Sales, Service, Marketing, Commerce, Revenue Management, Field Service and Operations, IT & HR Service | All 7 |
| Data & Analytics (5) | Data 360, Platform, Informatica, Tableau, MuleSoft | Data 360, Platform, Tableau |
| Salesforce Ecosystem (6) | Small Business, Customer Success, Partners, AgentExchange, Heroku, Net Zero Cloud | None |

**14 catalog products without dedicated local routes:** AIforce, Claudeforce, Agentforce Coworker, Headless Toolkit, Agentforce Operations, Agent Fabric, Informatica, MuleSoft, Small Business, Customer Success, Partners, AgentExchange, Heroku, and Net Zero Cloud. Their product cards currently use the generic preview fallback. Some products also have separate preview links in the navigation.

## 3. Live Salesforce navigation destinations

### Primary Products panel

The live panel showed the following 17 direct entries. A local route is listed where one exists; the remaining entries are missing local destinations or intentionally external.

| Live menu entry | Confirmed official destination | Local coverage |
| --- | --- | --- |
| All Products | `/products/` | `/products` |
| Agentforce | `/agentforce/` | `/products/agentforce` |
| Sales | `/sales/` | `/products/sales` |
| Service | `/service/` | `/products/service` |
| Marketing | `/marketing/` | `/products/marketing` |
| Commerce | `/commerce/` | `/products/commerce` |
| Analytics | `/analytics/` | `/products/analytics` currently renders Tableau |
| Slack | `/slack/` | `/products/slack` |
| CRM | `/crm/` | Missing |
| Small Business | `/small-business/` | Missing |
| Data | `/data/` | `/products/data` |
| Platform | `/platform/` | `/products/platform` |
| Net Zero | `/net-zero/` | Missing |
| Customer Success | `/services/` | Missing |
| Partners and AgentExchange | `/partners/`; `https://agentexchange.salesforce.com/` | Missing / external |
| Pricing | `/pricing/` | Missing |
| Product Support | `https://help.salesforce.com/` | External |

The following deeper product links were also visible in the live submenus. These are official destinations, not local clone routes:

| Product menu | Confirmed submenu destinations |
| --- | --- |
| Agentforce | `/agentforce/how-it-works/`, `/agentforce/why/`, `/agentforce/agent-builder/`, `/agentforce/voice/`, `/agentforce/dev-tools/`, `/agentforce/agentexchange/`, `/agentforce/regrello/`, `/agentforce/customer-stories/`, `/agentforce/use-cases/`, `/agentforce/pricing/` |
| Sales | `/sales/cloud/`, `/sales/artificial-intelligence/`, `/sales/ai-sales-agent/`, `/sales/performance-management/`, `/sales/partner-cloud/`, `/sales/revenue-lifecycle-management/`, `/sales/cpq/`, `/sales/pricing/` |
| Service | `/service/fin/`, `/service/cloud/`, `/service/field-service-management/`, `/service/contact-center/`, `/service/it-service-management/`, `/service/customer-self-service/`, `/service/ai/`, `/service/pricing/` |
| Marketing | `/marketing/agentic-marketing/`, `/marketing/engagement/`, `/marketing/b2b-automation/`, `/marketing/data/`, `/marketing/content-management-system/`, `/marketing/conversational-marketing/`, `/marketing/personalization/`, `/marketing/loyalty-management/`, `/marketing/analytics/`, `/small-business/marketing/`, `/marketing/pricing/` |
| Commerce | `/commerce/b2c-ecommerce/`, `/commerce/b2b-ecommerce/`, `/commerce/ai/agentic-search/`, `/commerce/order-management/`, `/commerce/ai/agents/`, `/commerce/online-payment-solution/`, `/commerce/innovations/`, `/commerce/point-of-sale/`, `/commerce/pricing/` |
| Analytics | `/analytics/tableau-next/`, `/analytics/tableau-semantics/`, `/analytics/tableau/`, `/analytics/crm/`, `/analytics/data-culture/`, `/analytics/pricing/` |
| Slack | `/slack/conversational-work-os/`, `/slack/slackbot/`, `/slack/work-orchestration/`, `/slack/crm/`, `/slack/agentforce/`, `/slack/salesforce-channels/`, `/slack/pricing/` |
| Small Business | `/small-business/starter/`, `/small-business/pro-suite/`, `/small-business/pricing/` |
| Data | `/data/how-it-works/`, `/data/connectivity/`, `/platform/cloud-data-security/`, `/data/connectivity/data-cloud-connectors/` |
| Platform | `/headless/`, `/artificial-intelligence/`, `/platform/enterprise-app-development/`, `/platform/cloud-data-security/`, `/informatica/`, `/mulesoft/`, `/mulesoft/automation/`, `/heroku/` |
| Net Zero | `/net-zero/artificial-intelligence/`, `/net-zero/cloud/`, `https://netzero.salesforce.com/s/`, `/net-zero/pricing/` |
| Customer Success | `/services/success-plans/`, `/services/professional-services/`, `/services/pricing/`, `/services/customer-success-awards/` |
| Partners and AgentExchange | `https://agentexchange.salesforce.com/explore/agentforce`, `https://appexchange.salesforce.com/explore/business-needs`, `https://slack.com/marketplace`, `https://appexchange.salesforce.com/consulting`, `/partners/become-a-partner/` |
| Pricing | `/pricing/calculator/`, `/pricing/flexible-buying-models/` |

### Industries panel

The live Industries panel exposed an overview link and these 17 industry landing pages. The local navigation currently uses preview routes for all of them. The solution and pricing URLs below were also observed in each industry submenu.

| Industry | Landing URL and observed submenu destinations |
| --- | --- |
| Automotive | `/automotive/`; `/automotive/oem-software/`, `/automotive/car-dealership-software/`, `/automotive/finance-software/`, `/automotive/connected-car-software/`, `/automotive/cloud/`, `/automotive/pricing/` |
| Communications | `/communications/`; `/communications/marketing-software/`, `/communications/sales-software/`, `/communications/wholesale-software/`, `/communications/fiber-bss/`, `/communications/order-management-system/`, `/communications/customer-service-software/`, `/communications/cloud/`, `/communications/pricing/` |
| Construction & Real Estate | `/engineering-construction-real-estate/`; `/engineering-construction-real-estate/real-estate-software/`, `/engineering-construction-real-estate/construction-software/`, `/engineering-construction-real-estate/residential-commercial-services-software/` |
| Consumer Goods | `/consumer-goods/`; `/consumer-goods/consumer-packaged-goods-software/`, `/consumer-goods/consumer-durables-software/`, `/consumer-goods/software-for-distributors/`, `/consumer-goods/apparel-footwear-accessories-software/`, `/consumer-goods/beauty-software/`, `/consumer-goods/cloud/`, `/consumer-goods/pricing/` |
| Education | `/education/`; `/education/recruitment-admissions-software/`, `/education/academic-operations-platform/`, `/education/student-success-software/`, `/education/advancement-software/`, `/education/marketing-software/`, `/education/lifelong-learning-software/`, `/education/k-12-software/`, `/education/cloud/`, `/education/pricing/` |
| Energy & Utilities | `/energy-utilities/`; `/energy-utilities/power-utilities-software/`, `/energy-utilities/oil-gas-industry-software/`, `/energy-utilities/cloud/`, `/energy-utilities/cloud/pricing/` |
| Financial Services | `/financial-services/`; `/financial-services/artificial-intelligence/`, `/financial-services/cloud/`, `/financial-services/pricing/` |
| Healthcare | `/healthcare/`; `/healthcare/providers/`, `/healthcare/payer-administration/`, `/healthcare/public-health/`, `/healthcare/cloud/`, `/healthcare/cloud/pricing/` |
| Life Sciences | `/life-sciences/`; `/life-sciences/pharma/`, `/life-sciences/medtech/`, `/life-sciences/cloud/`, `/life-sciences/cloud/pricing/` |
| Manufacturing | `/manufacturing/`; `/manufacturing/operations-management-software/`, `/manufacturing/customer-service-software/`, `/manufacturing/partner-channel-engagement-software/`, `/manufacturing/cloud/`, `/manufacturing/cloud/pricing/` |
| Media | `/media/`; `/media/advertising-sales-management-software/`, `/media/retail-and-emerging-media/`, `/media/subscription-lifecycle-management-software/`, `/media/fan-audience-engagement-platform/`, `/media/automated-production-broadcast-software/`, `/media/cloud/`, `/media/cloud/pricing/` |
| Nonprofit | `/nonprofit/`; `/nonprofit/fundraising-software/`, `/nonprofit/marketing-software/`, `/nonprofit/program-management-software/`, `/nonprofit/data-management-systems/`, `/nonprofit/grantmaking-software/`, `/nonprofit/volunteer-management/`, `/nonprofit/cloud/`, `/nonprofit/pricing/` |
| Professional Services | `/professional-services/`; `/professional-services/accounting-crm/`, `/professional-services/consulting-crm/`, `/professional-services/recruiting-crm/`, `/professional-services/legal/` |
| Public Sector | `/government/`; `/government/federal-it-modernization/`, `/government/state-local-government-software/`, `/government/defense-it-technology-solutions/`, `/government/cloud/`, `/government/solutions/`, `/government/cloud/pricing/`, `/government/solutions/pricing/` |
| Retail | `/retail/`; `/retail/fashion-software/`, `/retail/restaurant-software/`, `/retail/grocery-convenience-store-software/`, `/retail/department-store-software/` |
| Technology | `/high-tech/`; `/high-tech/prm-software/`, `/high-tech/revenue-software/` |
| Travel, Transportation & Hospitality | `/travel-hospitality-transportation/`; `/travel-hospitality-transportation/travel/`, `/travel-hospitality-transportation/transportation/`, `/travel-hospitality-transportation/hospitality/` |

The live overview URL is `/industries/`. The official menu label is “Travel, Transportation & Hospitality”; the clone currently shortens this to “Travel & Hospitality.”

### Customers, Events, Learning, Support, and Company

| Menu / destination | Confirmed official href | Local status |
| --- | --- | --- |
| Customer Stories | `/customer-stories/` | No local route; clone uses `/preview/customers`. |
| Salesforce on Salesforce Stories | `/salesforce-on-salesforce-stories/` | No local route. |
| Trailblazer Stories | `/trailblazer-stories/` | No local route. |
| Tableau Stories | `https://www.tableau.com/solutions/customers` | External. |
| MuleSoft Stories | `https://www.mulesoft.com/case-studies` | External. |
| Slack Stories | `https://slack.com/customer-stories` | External. |
| Heroku Stories | `https://www.heroku.com/customers` | External. |
| Trailblazer Series / 360 Blog / Be a Trailblazer | `https://www.salesforce.com/plus/series/trailblazer`, `/blog/category/trailblazer/`, `/company/be-a-trailblazer/` | Non-local Salesforce destinations; no clone routes. |
| Events overview | `/events/` | No local route; clone uses `/preview/events`. |
| Informatica World | `https://www.informaticaworld.com/` | External. |
| Learning on Trailhead | `https://trailblazer.me/` | External. |
| Help & Documentation | `https://help.salesforce.com/s/` | External. |
| About Salesforce | `/company/our-story/` | No local route; clone uses `/preview/company`. |

The live panels also displayed Dreamforce, TDX, Connections, Tableau Conference, World Tours, Salesforce+, More Salesforce Events, Try Salesforce for Free, New to Salesforce, Blogs, Resources, Communities, Services & Plans, Account Management, Our Values, Our Impact, Careers, News, Legal, and More Salesforce Brands. These appeared as panel labels rather than direct hrefs in the inspected menu state; do not infer their targets from the label. Careers and other public destinations may resolve outside the main Salesforce host and need link-level verification before local route planning.

## 4. Local navigation and preview-link audit

### Products menu

`navigation.js` provides 11 product-menu groups: Agentforce, Sales, Service, Marketing, Commerce, Analytics, Slack, Small Business, Data, Platform, and More. It does not mirror all 17 live entries: CRM and Product Support have no dedicated group, while Net Zero, Customer Success, Partners/AgentExchange, and Pricing use generic More links. Several local sublinks collapse distinct official subpages onto a single preview path.

There are **73 `/preview/*` href occurrences** across the primary navigation data, representing **37 distinct fixed preview paths**. Preview destinations include product features and prices, all 17 industry slugs plus the industries index, Customers, Events, Learning, Support, Company, Contact, Pricing, and Region.

### Footer and product cards

- `footer.js` contains 48 preview href occurrences and 48 distinct fixed preview paths. It includes unfinished customer, learning, pricing, company/legal, contact, and region links. Some links are intentionally external (e.g. Careers, Trust, login, and social profiles).
- Of 26 product cards, 14 use the `/preview/products/{slug}` fallback because they have no local `href`.
- Page data files also contain preview links in section CTAs. A generic preview page therefore does not imply the corresponding site section is complete.

## 5. Missing major website sections

Confirmed missing local landing-page families include:

1. **Industry pages:** `/industries/` and all 17 live industry destinations.
2. **Products/navigation destinations:** CRM, Small Business, Net Zero, Customer Success, Partners/AgentExchange, and Pricing. Product Support is an external help destination.
3. **Customer proof:** Customer Stories, Salesforce on Salesforce Stories, and Trailblazer Stories.
4. **Events:** the Events landing page and the event detail pages shown in the menu.
5. **Learning/resources:** blog, resource, and learning destinations shown in the menu.
6. **Support:** communities, services/plans, and account management destinations; Help & Documentation is external.
7. **Company:** About, values, impact, news, legal, brands, and related pages.
8. **Contact, regional, and legal destinations:** these currently resolve to generic previews in the clone.

External destinations are not counted as missing local pages unless a future scope explicitly requires local recreation.

## 6. Existing routes that must not be recreated

Preserve all 14 concrete routes listed above, especially the accepted product pages through Phase 20. The `/products/analytics` route is already implemented as Tableau and should not be duplicated under a second local path during this audit. `Analytics.jsx` is currently an unreferenced component, not a registered route.

## 7. Recommended future implementation order

This is a recommendation only; no later phase is started here.

1. **Phase 22 — Core conversion routes:** Pricing and Contact, because they are shared CTAs across the site.
2. **Phase 23 — Customer proof:** Customer Stories landing page and story-detail route pattern.
3. **Phase 24 — Industries overview and first industry landing page:** establish a reusable industry-page pattern before adding the remaining 16.
4. **Phase 25 — Events landing page:** then add high-priority event details (Dreamforce, TDX, Connections) after confirming current URLs.
5. **Phase 26 — Learning and resources:** Trailhead integration, Blogs, and Resources, distinguishing external Salesforce properties from cloneable marketing pages.
6. **Phase 27 — Company, support, legal, and regional destinations:** implement only after link-level research determines which pages belong locally and which should remain external.
7. **Product follow-ups:** prioritize the 14 unrouted catalog products based on project scope and current live product priorities; avoid creating routes for external marketplace/help destinations.

## 8. Confirmed findings and items requiring further research

### Confirmed

- React Router 7 registers 14 concrete routes plus the `/preview/*` wildcard.
- The 26-item product catalog has 12 explicit route mappings and 14 fallback cards.
- The live main navigation has seven sections: Products, Industries, Customers, Events, Learning, Support, and Company.
- The live Products panel exposes 17 direct entries; the Industries panel exposes the index and 17 industry landing pages.
- Current official destinations are based on the US salesforce.com navigation inspected for this phase. Product and industry submenu paths above were visible in the live menus.
- The older Phase 17 route description is superseded by the current router and Phase 19 Tableau implementation.

### Requires link-level research before implementation

- The exact targets for menu labels displayed without direct hrefs (including event listings, blogs/resources, support subareas, and several company pages).
- Whether each external partner, marketplace, event, and regional destination should stay external or be represented by a local informational page.
- Whether localized or authenticated Salesforce navigation differs from the US public menu.
- Full page-level section inventories for each future route; this audit verifies navigation destinations, not every linked page's body content.

## 9. README and verification

The Phase 21 checklist entry is in `README.md`. No routing, page component, product catalog, backend, or navigation source was modified for this phase.

Verification performed: reviewed the route table against `App.jsx`, product counts against `productsPage.js`, preview counts against `navigation.js` and `footer.js`, and README changes. `git diff --check` was run after the documentation update.
