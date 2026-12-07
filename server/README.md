# Salesforce Clone — MERN Backend API

Node.js, Express 5, and MongoDB (Mongoose 9) REST API powering authentication, lead & free-trial forms, customer stories filtering/pagination, events & registrations, product catalog, and persistent **Ask Piper** AI SDR chat.

---

## Setup & Running Locally

### 1. Environment Variables
Copy `server/.env.example` to `server/.env` and set your values:

```env
PORT=5000
CLIENT_URL=http://localhost:5175
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/
MONGODB_DB=salesforce_clone
JWT_SECRET=your_long_random_jwt_secret
JWT_EXPIRES_IN=7d

# Ask Piper AI Chatbot (OpenAI API)
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini

# Email Verification (Nodemailer — Gmail App Password or custom SMTP)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
```

> **MongoDB Atlas Note:** If using MongoDB Atlas, make sure your current IP address (or `0.0.0.0/0` for development) is whitelisted under **Atlas → Network Access → IP Access List**. Alternatively, point `MONGODB_URI` to a local MongoDB instance (`mongodb://127.0.0.1:27017/salesforce_clone`).

### 2. Install Dependencies
```bash
npm run install:all
```

### 3. Seed Sample Data (Authentic Live Salesforce Catalog)
Seeds **32 customer stories**, **17 featured events**, **17 portfolio products**, **all role & industry pricing cards**, **25 learning resources**, **16 industries**, **all Products/Pricing/Support FAQs**, **all 258 campaign forms from `forms.csv`**, a demo admin user (`trailblazer@example.com` / `Salesforce123!`), and a sample lead:

```bash
npm run seed --prefix server
```

### 4. Start Frontend + Backend Together
From the project root (`d:\Salesforce\Salesforce`):
```bash
npm run dev
```
- Frontend (Vite): `http://localhost:5175` (proxies `/api/*` → `http://localhost:5000`)
- Backend (Express): `http://localhost:5000`
- Health Check: `GET http://localhost:5000/api/health`

---

## API Endpoints

All endpoints return consistent JSON:
```json
{ "success": true, "message": "...", "data": {} }
```

### Health
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server & MongoDB connection health check |

### Authentication (`/api/auth`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new account (bcrypt password + sends 6-digit email verification code) |
| `POST` | `/api/auth/request-code` | Send 6-digit single-use verification code for email-first Trailblazer / Starter Trial signup |
| `POST` | `/api/auth/verify-email` | Verify 6-digit code (`{ email, code }`) and issue signed JWT |
| `POST` | `/api/auth/resend-verification` | Regenerate & resend a fresh 6-digit verification code |
| `POST` | `/api/auth/login` | Log in with `username`/`email` + `password` (`Salesforce` / `Marketing Cloud`) |
| `POST` | `/api/auth/sso` | SSO / OAuth / Custom Domain sign-in |
| `POST` | `/api/auth/forgot-password` | Request password reset instructions |
| `GET` | `/api/auth/me` | Get authenticated user profile *(Bearer JWT required)* |
| `PATCH` | `/api/auth/profile` | Update authenticated user profile *(Bearer JWT required)* |
| `PATCH` | `/api/auth/locale` | Persist signed-in user's region/locale preference *(Bearer JWT required)* |
| `POST` | `/api/auth/logout` | Sign out confirmation |

### Leads & Forms (`/api/leads`) — Full CRUD
Supports `source`: `contact`, `industries-contact`, `sales-free-trial`, `starter-trial`, `newsletter`.
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/leads` | Validate & save a Contact, Industries, or Free Trial submission |
| `GET` | `/api/leads/mine` | List leads submitted by the authenticated user *(Bearer JWT required)* |
| `GET` | `/api/leads` | List leads (filter by `source`, `status`, `q`, `page`, `limit`) |
| `GET` | `/api/leads/:id` | Get a single lead by ID |
| `PATCH` | `/api/leads/:id` | Update lead status or fields |
| `DELETE` | `/api/leads/:id` | Delete a lead |

### Customer Stories (`/api/customer-stories`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/customer-stories` | List stories with search (`q`), multi-facet filters (`products`, `industries`, `businessSizes`, `topics`), `section`, and pagination (`page`, `limit`) |
| `GET` | `/api/customer-stories/:idOrSlug` | Get single customer story by ID or slug |
| `POST` | `/api/customer-stories` | Create a customer story |
| `PATCH` | `/api/customer-stories/:id` | Update a customer story |
| `DELETE` | `/api/customer-stories/:id` | Delete a customer story |

### Events & Registrations (`/api/events`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/events` | List events (optional `badge`, `q`, `featured`) |
| `GET` | `/api/events/:idOrSlug` | Get single event by ID or slug |
| `POST` | `/api/events` | Create an event |
| `PATCH` | `/api/events/:id` | Update an event |
| `DELETE` | `/api/events/:id` | Delete an event |
| `POST` | `/api/events/:idOrSlug/register` | Register an attendee for an event |
| `GET` | `/api/events/:idOrSlug/registrations` | List registrations for an event |

### Products (`/api/products`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | List portfolio products (optional `category`, `q`) |
| `GET` | `/api/products/:idOrSlug` | Get product by ID or slug |
| `POST` | `/api/products` | Create a product |
| `PATCH` | `/api/products/:id` | Update a product |
| `DELETE` | `/api/products/:id` | Delete a product |

### Ask Piper AI Chat (`/api/chat`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat/message` | Send a visitor message, persist conversation, and return DB-grounded Piper response |
| `GET` | `/api/chat/:sessionId` | Retrieve saved chat history for a session |
| `DELETE` | `/api/chat/:sessionId` | Clear a saved chat session |

### Pricing (`/api/pricing`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/pricing` | List all pricing cards (optional `group=role\|industry`, `q`) |
| `GET` | `/api/pricing/:idOrSlug` | Get single pricing card |
| `POST` | `/api/pricing` | Create a pricing card |
| `PATCH` | `/api/pricing/:id` | Update a pricing card |
| `DELETE` | `/api/pricing/:id` | Delete a pricing card |

### Learning Resources (`/api/resources`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/resources` | List learning resources (returns flat `items` and grouped `sections`) |
| `GET` | `/api/resources/:idOrSlug` | Get single resource |
| `POST` | `/api/resources` | Create a resource |
| `PATCH` | `/api/resources/:id` | Update a resource |
| `DELETE` | `/api/resources/:id` | Delete a resource |

### Industries (`/api/industries`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/industries` | List all 16 Salesforce industries |
| `GET` | `/api/industries/:idOrSlug` | Get single industry |
| `POST` | `/api/industries` | Create an industry |
| `PATCH` | `/api/industries/:id` | Update an industry |
| `DELETE` | `/api/industries/:id` | Delete an industry |

### FAQs (`/api/faqs`) — Full CRUD
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/faqs?page=products\|pricing\|support` | List FAQs filtered by page |
| `POST` | `/api/faqs` | Create an FAQ |
| `PATCH` | `/api/faqs/:id` | Update an FAQ |
| `DELETE` | `/api/faqs/:id` | Delete an FAQ |

### Gated Campaign Forms (`/api/forms` — `forms.csv`) — Full CRUD + Submit
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/forms` | List all 258 seeded Salesforce campaign forms (filter by `group`, `q`, `page`, `limit`) |
| `GET` | `/api/forms/:idOrSlug` | Get single campaign form metadata |
| `POST` | `/api/forms` | Create a campaign form |
| `POST` | `/api/forms/:idOrSlug/submit` | Validate & submit a lead for a campaign form (increments `submissionsCount`) |
| `DELETE` | `/api/forms/:id` | Delete a campaign form |

### Unified Global Search (`/api/search`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/search?q=agentforce` | Search across Products, Industries, Customer Stories, Events, Resources, and Pricing in parallel |
