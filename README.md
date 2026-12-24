# 🚀 Backend Development with Bun, TypeScript, Express.js & Drizzle ORM

A complete backend development setup and command reference using **Bun, TypeScript, Express.js, PostgreSQL, and Drizzle ORM**.

এই README-তে একটি Backend Project শুরু থেকে শেষ পর্যন্ত তৈরি, পরিচালনা, Database Management এবং Production-এর জন্য প্রস্তুত করার প্রয়োজনীয় Commands ও Guidelines তুলে ধরা হয়েছে।

---

## 📚 Table of Contents

1. Technology Stack
2. Prerequisites
3. Project Initialization
4. Package Installation
5. Project Structure
6. TypeScript Configuration
7. Environment Configuration
8. Express Server Setup
9. Drizzle ORM Configuration
10. Database Schema Management
11. Database Migration
12. Database CRUD Operations
13. Development Commands
14. Build & Production Commands
15. Biome Commands
16. Git Commands
17. Troubleshooting

---

## 1. Technology Stack

| Technology   | Purpose                              |
| ------------ | ------------------------------------ |
| Bun          | JavaScript Runtime & Package Manager |
| TypeScript   | Static Type Checking                 |
| Express.js 5 | Backend Framework                    |
| PostgreSQL   | Relational Database                  |
| Drizzle ORM  | TypeScript ORM                       |
| Drizzle Kit  | Database Migration                   |
| pg           | PostgreSQL Driver                    |
| dotenv       | Environment Variables                |
| Biome        | Formatting & Linting                 |
| tsx          | TypeScript Development Runtime       |

---

## 2. Prerequisites

প্রথমে তোমার Computer-এ প্রয়োজনীয় Software Install থাকতে হবে।

```bash
# Check Bun version
bun --version

# Check Node.js version (optional)
node --version

# Check Git version
git --version

# Check PostgreSQL version
psql --version
```

---

## 3. Project Initialization

### Create a new project

```bash
# Create project directory
mkdir my-backend-project

# Navigate into project
cd my-backend-project

# Initialize Bun project
bun init
```

### Initialize Git

```bash
git init
```

---

## 4. Package Installation

### Install Production Dependencies

```bash
# Express.js
bun add express

# PostgreSQL Driver
bun add pg

# Drizzle ORM
bun add drizzle-orm

# Environment Variables
bun add dotenv

# CORS
bun add cors

# Cookie Parser
bun add cookie-parser
```

### Install Development Dependencies

```bash
# TypeScript
bun add -d typescript

# Node.js Type Definitions
bun add -d @types/node

# Express Type Definitions
bun add -d @types/express

# PostgreSQL Type Definitions
bun add -d @types/pg

# CORS Type Definitions
bun add -d @types/cors

# Cookie Parser Type Definitions
bun add -d @types/cookie-parser

# TypeScript Development Runtime
bun add -d tsx

# Drizzle Kit
bun add -d drizzle-kit

# Biome
bun add -d @biomejs/biome
```

### Install All Dependencies

```bash
bun install
```

---

## 5. Project Structure

```text
my-backend-project/
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── db/
│   │   ├── schema/
│   │   │   └── users.ts
│   │   │
│   │   └── index.ts
│   │
│   ├── modules/
│   │   └── user/
│   │       ├── user.controller.ts
│   │       ├── user.service.ts
│   │       └── user.route.ts
│   │
│   ├── middleware/
│   │   └── error.middleware.ts
│   │
│   ├── app.ts
│   ├── index.ts
│   └── server.ts
│
├── drizzle/
│
├── .env
├── .env.example
├── .gitignore
├── biome.json
├── drizzle.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 6. TypeScript Configuration

Create `tsconfig.json`:

```json
{
	"compilerOptions": {
		"target": "ESNext",
		"module": "NodeNext",
		"types": ["node"],
		"outDir": "./dist",
		"rootDir": ".",
		"strict": true,
		"noUncheckedIndexedAccess": true,
		"exactOptionalPropertyTypes": true,
		"isolatedModules": true,
		"noUncheckedSideEffectImports": true,
		"moduleDetection": "force",
		"skipLibCheck": true
	},
	"include": ["src/**/*", "drizzle.config.ts"],
	"exclude": ["node_modules", "dist"]
}
```

---

## 7. Environment Configuration

Create `.env` in the project root.

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=postgresql://postgres:password@localhost:5433/taskflow
```

Create `.env.example`:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL=postgresql://username:password@localhost:5432/database_name
```

**Important:** Never upload your real `.env` file to GitHub.

---

## 8. Express Server Setup

### Install Express

```bash
bun add express
```

### Development Server

```bash
bun run dev
```

### Run TypeScript Directly

```bash
bunx tsx src/index.ts
```

### Run with Bun

```bash
bun src/index.ts
```

---

## 9. Drizzle ORM Configuration

### Install Drizzle ORM

```bash
bun add drizzle-orm
```

### Install PostgreSQL Driver

```bash
bun add pg
```

### Install Drizzle Kit

```bash
bun add -d drizzle-kit
```

### Create Drizzle Configuration

Create `drizzle.config.ts`:

```ts
import "dotenv/config";

import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
	throw new Error("DATABASE_URL is missing!");
}

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",

	dbCredentials: {
		url: databaseUrl,
	},
});
```

### Database Connection

Create `src/db/index.ts`:

```ts
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env";

export const db = drizzle({
	connection: {
		connectionString: env.DATABASE_URL,
	},
	logger: true,
});
```

---

## 10. Database Schema Management

### Create a Schema

Example: `src/db/schema/users.ts`

```ts
import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),

	name: varchar({ length: 255 }).notNull(),

	age: integer().notNull(),

	email: varchar({ length: 255 }).notNull().unique(),

	phone: varchar({ length: 20 }).notNull().unique(),

	createdAt: timestamp("created_at", {
		withTimezone: true,
	})
		.notNull()
		.defaultNow(),

	updatedAt: timestamp("updated_at", {
		withTimezone: true,
	})
		.notNull()
		.defaultNow(),
});
```

### Export Schema

Create `src/db/schema/index.ts`:

```ts
export * from "./users";
```

---

## 11. Drizzle Kit Migration Commands

### Generate Migration

Schema পরিবর্তন করার পর Migration তৈরি করতে:

```bash
bunx drizzle-kit generate
```

### Apply Migration

Database-এ Migration Apply করতে:

```bash
bunx drizzle-kit migrate
```

### Open Drizzle Studio

Database-এর Table ও Data দেখতে:

```bash
bunx drizzle-kit studio
```

### Push Schema Directly

Migration File তৈরি না করে সরাসরি Database Schema Update করতে:

```bash
bunx drizzle-kit push
```

### Pull Existing Database Schema

Existing Database থেকে Schema Introspection করতে:

```bash
bunx drizzle-kit pull
```

**Migration Workflow:**

```text
Update Schema
     |
     v
Generate Migration
     |
     v
Review SQL Migration
     |
     v
Apply Migration
     |
     v
Database Updated
```

**Note:** Production Project-এ Migration Workflow ব্যবহার করাই ভালো। `push` সাধারণত Development ও Prototyping-এর জন্য বেশি উপযোগী।

---

## 12. Database CRUD Operations

### CREATE — Insert Data

```ts
const result = await db
	.insert(usersTable)
	.values({
		name: "John Doe",
		age: 25,
		email: "john@example.com",
		phone: "01712345678",
	})
	.returning();
```

### READ — Get All Users

```ts
const users = await db.select().from(usersTable);
```

### READ — Get User by ID

```ts
import { eq } from "drizzle-orm";

const user = await db.select().from(usersTable).where(eq(usersTable.id, 1));
```

### UPDATE — Update User

```ts
await db
	.update(usersTable)
	.set({
		name: "Updated Name",
	})
	.where(eq(usersTable.id, 1))
	.returning();
```

### DELETE — Delete User

```ts
await db.delete(usersTable).where(eq(usersTable.id, 1)).returning();
```

---

## 13. Development Commands

| Command                   | Description                    |
| ------------------------- | ------------------------------ |
| `bun install`             | Install all dependencies       |
| `bun add package-name`    | Install production dependency  |
| `bun add -d package-name` | Install development dependency |
| `bun remove package-name` | Remove dependency              |
| `bun update`              | Update dependencies            |
| `bun pm ls`               | List installed packages        |
| `bun run dev`             | Start development server       |
| `bun run check`           | Run Biome checks               |
| `bun run check:write`     | Apply Biome fixes              |
| `bun run format`          | Format source code             |
| `bun run lint`            | Run linting                    |
| `bun run build`           | Build TypeScript project       |
| `bun run start`           | Start production server        |

---

## 14. Build & Production Commands

### Build Project

```bash
bun run build
```

### Run Production Build with Bun

```bash
bun run start
```

### Run Compiled JavaScript with Node.js

```bash
node dist/src/server.js
```

Note: Compiled output path depends on your `tsconfig.json` root directory and entry file. Verify the generated `dist` structure before running this command.

---

## 15. Biome Commands

Biome is used for Formatting, Linting and Code Quality.

### Install Biome

```bash
bun add -d @biomejs/biome
```

### Check Code

```bash
bunx biome check .
```

### Format Code

```bash
bunx biome format --write .
```

### Lint Code

```bash
bunx biome lint .
```

### Apply Safe Fixes

```bash
bunx biome check --write .
```

---

## 16. Git Commands

### Initialize Git

```bash
git init
```

### Check Status

```bash
git status
```

### Add Files

```bash
git add .
```

### Commit Changes

```bash
git commit -m "initial project setup"
```

### Create Branch

```bash
git branch feature/user-module
```

### Switch Branch

```bash
git switch feature/user-module
```

### Push to GitHub

```bash
git push -u origin main
```

---

## 17. Recommended package.json Scripts

তোমার `package.json`-এর scripts এভাবে সাজাতে পারো:

```json
{
	"scripts": {
		"dev": "tsx watch src/server.ts",
		"start": "bun dist/src/server.js",
		"build": "tsc",
		"check": "biome check .",
		"check:write": "biome check --write .",
		"format": "biome format --write .",
		"lint": "biome lint .",
		"db:generate": "drizzle-kit generate",
		"db:migrate": "drizzle-kit migrate",
		"db:push": "drizzle-kit push",
		"db:studio": "drizzle-kit studio",
		"db:pull": "drizzle-kit pull"
	}
}
```

এখন সরাসরি ব্যবহার করতে পারবে:

```bash
# Start development server
bun run dev

# Build project
bun run build

# Start production server
bun run start

# Generate database migration
bun run db:generate

# Apply migration
bun run db:migrate

# Open Drizzle Studio
bun run db:studio

# Format code
bun run format

# Check code
bun run check
```

---

## 18. .gitignore Configuration

```gitignore
# Dependencies
node_modules/

# Environment Variables
.env
.env.*

!.env.example

# Build Output
dist/

# Drizzle Migration
# Keep drizzle/ in Git to version-control migrations.

# Logs
*.log

# OS Files
.DS_Store
Thumbs.db

# Editor
.vscode/
```

---

## 19. Troubleshooting

### Problem 1: Cannot find name 'process'

Install Node.js Type Definitions:

```bash
bun add -d @types/node
```

### Problem 2: Database Authentication Failed

Check:

- PostgreSQL Username
- PostgreSQL Password
- Database Name
- PostgreSQL Port
- `DATABASE_URL`

### Problem 3: DATABASE_URL is Missing

Check `.env` file location and ensure:

```ts
import "dotenv/config";
```

is loaded before accessing environment variables.

### Problem 4: Migration Failed

Check:

```bash
bunx drizzle-kit generate
bunx drizzle-kit migrate
```

Also verify your PostgreSQL server is running and the database exists.

### Problem 5: Port Already in Use

Change your `.env`:

```env
PORT=5001
```

---

## 🎯 Complete Backend Development Workflow

একটি নতুন Backend Project তৈরি করার সময় এই Order অনুসরণ করতে পারো:

```bash
# 1. Create project
mkdir taskflow
cd taskflow

# 2. Initialize Bun
bun init

# 3. Install dependencies
bun add express pg drizzle-orm dotenv cors cookie-parser

# 4. Install development dependencies
bun add -d typescript tsx drizzle-kit @types/node @types/express @types/pg @types/cors @types/cookie-parser @biomejs/biome

# 5. Install packages
bun install

# 6. Generate migration
bun run db:generate

# 7. Apply migration
bun run db:migrate

# 8. Start development server
bun run dev

# 9. Check code
bun run check

# 10. Build project
bun run build

# 11. Start production server
bun run start
```

---

## 📖 Learning Resources

- [Bun Documentation](https://bun.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Express.js Documentation](https://expressjs.com/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Biome Documentation](https://biomejs.dev/)

---

## 👨‍💻 Author

**MD. SOHAN**

Backend Development | TypeScript | Express.js | PostgreSQL | Drizzle ORM | Bun

---

⭐ If this documentation helps you, feel free to use it as a reference for your future Backend Projects.

**Happy Coding! 🚀**
