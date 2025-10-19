This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# 💰 FinSight AI — Smart Finance Tracker

FinSight AI is an **AI-powered finance tracking platform** that helps users visualize, analyze, and predict their financial activities with intelligent insights.  
Built with **Next.js**, **PostgreSQL**, and **Prisma**, the platform ensures secure and scalable financial data management.

---

## 🧩 Database Schema

Below is the high-level schema representation of FinSight AI’s database:

### 🧑‍💼 Users
| Field | Type | Constraints | Description |
|-------|------|-------------|--------------|
| `id` | string | PK | Unique user identifier |
| `clerkUserId` | string | unique | ID from Clerk authentication |
| `email` | string | unique | User’s email address |
| `name` | string |  | Full name |
| `imageUrl` | string |  | Profile image URL |
| `createdAt` | timestamp |  | Account creation time |
| `updatedAt` | timestamp |  | Last update timestamp |

---

### 🏦 Accounts
| Field | Type | Constraints | Description |
|-------|------|-------------|--------------|
| `id` | string | PK | Account identifier |
| `name` | string |  | Account name (e.g. HDFC Savings) |
| `type` | string |  | Account type (e.g. savings, credit, wallet) |
| `balance` | decimal |  | Current account balance |
| `isDefault` | boolean |  | Marks the primary account |
| `userId` | string | FK → users.id | Linked user |
| `createdAt` | timestamp |  | Creation date |
| `updatedAt` | timestamp |  | Last update timestamp |

---

### 💸 Transactions
| Field | Type | Constraints | Description |
|-------|------|-------------|--------------|
| `id` | string | PK | Transaction identifier |
| `type` | string |  | Transaction type (income/expense) |
| `userId` | string | FK → users.id | Linked user |
| `amount` | decimal |  | Transaction amount |
| `accountId` | string | FK → accounts.id | Linked account |
| `description` | string |  | Transaction note |
| `date` | timestamp |  | Transaction date |
| `category` | string |  | Category (e.g. Food, Rent, Investment) |
| `receiptUrl` | string |  | Optional uploaded receipt |
| `isRecurring` | boolean |  | Recurring transaction flag |
| `recurringInterval` | string |  | e.g. weekly, monthly |
| `nextRecurringDate` | timestamp |  | Next occurrence |
| `lastProcessed` | timestamp |  | Last recurrence processed |
| `status` | string |  | Completed / Pending |
| `createdAt` | timestamp |  | Creation time |
| `updatedAt` | timestamp |  | Update timestamp |

---

### 🪙 Budgets
| Field | Type | Constraints | Description |
|-------|------|-------------|--------------|
| `id` | string | PK | Budget identifier |
| `amount` | decimal |  | Monthly/weekly budget limit |
| `userId` | string | unique, FK → users.id | Linked user |
| `lastAlertSent` | timestamp |  | Last time an over-budget alert was sent |
| `createdAt` | timestamp |  | Created date |
| `updatedAt` | timestamp |  | Updated date |

---

## 🧠 Relationships
- **1 User → Many Accounts**  
- **1 User → Many Transactions**  
- **1 User → 1 Budget**  
- **1 Account → Many Transactions**

---

## ⚙️ Tech Stack
| Layer | Tools |
|-------|--------|
| Frontend | Next.js, React, Tailwind CSS, shadcn/ui |
| Backend | Next.js API Routes / Express (optional) |
| Database | PostgreSQL / Neon / Supabase |
| ORM | Prisma |
| Auth | Clerk |
| Charts | Recharts |
| Deployment | Vercel |

---

## 🧾 Example ER Diagram
![Database ER Diagram](./assets/db-schema.png)

*(Replace with your diagram path — the image you shared can go here.)*

---

## 🚀 Setup & Run Locally

```bash
# Clone the repo
git clone https://github.com/your-username/finsight-ai.git
cd finsight-ai

# Install dependencies
npm install

# Setup environment
cp .env.example .env.local

# Migrate database
npx prisma migrate dev

# Run the app
npm run dev
