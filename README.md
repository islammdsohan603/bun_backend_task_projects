# 🚀 Backend Development with Bun, TypeScript, Express.js, Drizzle ORM & Biome

A complete backend development setup and command reference using **Bun, TypeScript, Express.js, PostgreSQL, Drizzle ORM, and Biome**.

এই README-তে একটি Backend Project শুরু থেকে শেষ পর্যন্ত তৈরি, পরিচালনা, Database Management, Code Formatting, Linting এবং Production-এর জন্য প্রস্তুত করার প্রয়োজনীয় Commands ও Guidelines তুলে ধরা হয়েছে।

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
11. Drizzle Kit Migration Commands
12. Database CRUD Operations
13. Biome Setup & Configuration
14. Development Commands
15. Build & Production Commands
16. Recommended package.json Scripts
17. Git Commands
18. .gitignore Configuration
19. Troubleshooting
20. Complete Backend Development Workflow
21. Learning Resources

---

## 1. Technology Stack

| Technology   | Purpose                                        |
| ------------ | ---------------------------------------------- |
| Bun          | JavaScript Runtime & Package Manager           |
| TypeScript   | Static Type Checking                           |
| Express.js 5 | Backend Framework                              |
| PostgreSQL   | Relational Database                            |
| Drizzle ORM  | TypeScript ORM                                 |
| Drizzle Kit  | Database Migration & Schema Management         |
| pg           | PostgreSQL Driver                              |
| dotenv       | Environment Variables                          |
| Biome        | Code Formatting, Linting & Import Organization |
| tsx          | TypeScript Development Runtime                 |

### Why These Technologies?

- **Bun:** Fast JavaScript runtime, package manager and development toolkit.
- **TypeScript:** Provides static type checking and better code maintainability.
- **Express.js:** Lightweight Node.js web framework for building REST APIs.
- **PostgreSQL:** Reliable relational database management system.
- **Drizzle ORM:** Type-safe ORM for working with PostgreSQL using TypeScript.
- **Biome:** Helps maintain consistent code formatting and detect common code quality issues.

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

### Create a New Project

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

একটি Modular Backend Project-এর সম্ভাব্য Structure:

```text
my-backend-project/
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── db/
│   │   ├── schema/
│   │   │   ├── users.ts
│   │   │   └── index.ts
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
│   └── server.ts
│
├── drizzle/
│
├── dist/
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

**Folder Responsibilities:**

| Folder/File         | Responsibility                    |
| ------------------- | --------------------------------- |
| `src/config/`       | Application configuration         |
| `src/db/`           | Database connection and schema    |
| `src/modules/`      | Feature-based application modules |
| `src/middleware/`   | Express middleware                |
| `src/app.ts`        | Express application configuration |
| `src/server.ts`     | Server startup                    |
| `drizzle/`          | Generated SQL migration files     |
| `dist/`             | Compiled JavaScript output        |
| `biome.json`        | Biome configuration               |
| `drizzle.config.ts` | Drizzle Kit configuration         |
| `tsconfig.json`     | TypeScript configuration          |

---

## 6. TypeScript Configuration

Create `tsconfig.json` in the project root.

```json
{
	"compilerOptions": {
		"target": "ESNext",
		"module": "NodeNext",
		"moduleResolution": "NodeNext",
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

### Important Compiler Options

| Option             | Description                     |
| ------------------ | ------------------------------- |
| `target`           | JavaScript output target        |
| `module`           | JavaScript module system        |
| `moduleResolution` | Module resolution strategy      |
| `outDir`           | Compiled output directory       |
| `rootDir`          | Root directory for compilation  |
| `strict`           | Enables strict type checking    |
| `skipLibCheck`     | Skips declaration file checking |

**Note:** এখানে `rootDir` হিসেবে `.` ব্যবহার করা হয়েছে। তাই `src/server.ts` compile হলে output হবে `dist/src/server.js`।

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

### Run TypeScript Directly with Bun

```bash
bun src/server.ts
```

### Run TypeScript with tsx

```bash
bunx tsx src/server.ts
```

### Basic Express Application

Create `src/app.ts`:

```ts
import express from "express"

export const app = express()

app.use(express.json())

app.get("/", (_req, res) => {
	res.status(200).json({
		success: true,
		message: "Server is running!",
	})
})
```

Create `src/server.ts`:

```ts
import { app } from "./app.js"
import { env } from "./config/env.js"

const server = app.listen(env.PORT, () => {
	console.log(`Server running on http://localhost:${env.PORT}`)
})

server.on("error", (error) => {
	console.error("Server failed:", error)
	process.exit(1)
})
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
import "dotenv/config"

import { defineConfig } from "drizzle-kit"

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
	throw new Error("DATABASE_URL is missing!")
}

export default defineConfig({
	out: "./drizzle",
	schema: "./src/db/schema",
	dialect: "postgresql",

	dbCredentials: {
		url: databaseUrl,
	},
})
```

### Database Connection

Create `src/db/index.ts`:

```ts
import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "../config/env.js"

export const db = drizzle({
	connection: {
		connectionString: env.DATABASE_URL,
	},
	logger: true,
})
```

---

## 10. Database Schema Management

### Create a Schema

Example: `src/db/schema/users.ts`

```ts
import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core"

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
})
```

### Export Schema

Create `src/db/schema/index.ts`:

```ts
export * from "./users.js"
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

### Migration Workflow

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
	.returning()
```

### READ — Get All Users

```ts
const users = await db.select().from(usersTable)
```

### READ — Get User by ID

```ts
import { eq } from "drizzle-orm"

const user = await db.select().from(usersTable).where(eq(usersTable.id, 1))
```

### UPDATE — Update User

```ts
await db
	.update(usersTable)
	.set({
		name: "Updated Name",
	})
	.where(eq(usersTable.id, 1))
	.returning()
```

### DELETE — Delete User

```ts
await db.delete(usersTable).where(eq(usersTable.id, 1)).returning()
```

---

## 13. Biome Setup & Configuration

Biome হলো একটি আধুনিক Web Development Toolchain, যা একই জায়গায় Code Formatting, Linting এবং Import Organization-এর সুবিধা দেয়।

তোমার TypeScript + Express.js Backend Project-এ Biome ব্যবহার করলে Code Consistency বজায় রাখা এবং Common Code Issues শনাক্ত করা সহজ হবে।

### 13.1 Install Biome

Biome-কে Development Dependency হিসেবে Install করো:

```bash
bun add -d @biomejs/biome
```

Verify Installation:

```bash
bunx biome --version
```

### 13.2 Initialize Biome

Project Root-এ Biome Configuration তৈরি করতে:

```bash
bunx biome init
```

এই Command সাধারণত একটি `biome.json` Configuration File তৈরি করে।

### 13.3 Create biome.json

Project Root-এ `biome.json` ফাইলটি রাখো।

```json
{
	"$schema": "https://biomejs.dev/schemas/2.6.0/schema.json",

	"files": {
		"includes": ["src/**", "drizzle.config.ts"]
	},

	"formatter": {
		"enabled": true,
		"indentStyle": "space",
		"indentWidth": 2,
		"lineWidth": 100
	},

	"javascript": {
		"formatter": {
			"quoteStyle": "double",
			"jsxQuoteStyle": "double",
			"semicolons": "always",
			"trailingCommas": "all",
			"arrowParentheses": "always"
		}
	},

	"linter": {
		"enabled": true,
		"rules": {
			"recommended": true
		}
	},

	"assist": {
		"actions": {
			"source": {
				"organizeImports": "on"
			}
		}
	}
}
```

**Note:** `$schema`-এর version তোমার Installed Biome Version-এর সঙ্গে মিলিয়ে রাখবে। `bunx biome init` দিয়ে তৈরি Configuration-এর Schema URL-ও ব্যবহার করতে পারো।

### 13.4 Understanding Biome Configuration

| Configuration       | Responsibility                         |
| ------------------- | -------------------------------------- |
| `files.includes`    | Biome কোন Files Scan করবে তা নির্ধারণ করে |
| `formatter.enabled` | Code Formatter চালু করে                  |
| `indentStyle`       | Space অথবা Tab নির্ধারণ করে               |
| `indentWidth`       | Indentation-এর Space সংখ্যা নির্ধারণ করে   |
| `lineWidth`         | Formatting-এর Preferred Line Width     |
| `quoteStyle`        | Single অথবা Double Quotes নির্ধারণ করে    |
| `semicolons`        | Semicolon ব্যবহারের নিয়ম নির্ধারণ করে      |
| `trailingCommas`    | Trailing Comma ব্যবহারের নিয়ম নির্ধারণ করে |
| `linter.enabled`    | Linting চালু করে                         |
| `recommended`       | Recommended Lint Rules চালু করে          |
| `organizeImports`   | Import Statements Organize করে         |

**Why exclude `dist/`?**

TypeScript Compiler যখন `src/` থেকে JavaScript তৈরি করে, তখন Compiled Files `dist/`-এ জমা হয়।

Biome-এর মাধ্যমে Generated Files Scan করার প্রয়োজন নেই। তাই এই Configuration-এ শুধু `src/` এবং `drizzle.config.ts` অন্তর্ভুক্ত করা হয়েছে।

### 13.5 Biome Commands

#### Check Code

```bash
bunx biome check .
```

Code Formatting, Linting এবং Import-related Issues পরীক্ষা করে।

#### Format Code

```bash
bunx biome format --write .
```

Code Automatically Format করে।

#### Lint Code

```bash
bunx biome lint .
```

Code-এর Common Quality Issues পরীক্ষা করে।

#### Apply Safe Fixes

```bash
bunx biome check --write .
```

যেসব Formatting এবং Lint Issues Automatically Fix করা সম্ভব, সেগুলো Fix করে।

#### Check Without Modifying Files

```bash
bunx biome check .
```

শুধু Check করবে, কোনো File পরিবর্তন করবে না।

### 13.6 Configure Biome in package.json

Biome Commands সহজে ব্যবহার করার জন্য `package.json`-এ Scripts যোগ করো।

```json
{
	"scripts": {
		"check": "biome check .",
		"check:write": "biome check --write .",
		"format": "biome format --write .",
		"lint": "biome lint ."
	}
}
```

এখন সরাসরি ব্যবহার করতে পারবে:

```bash
# Check code
bun run check

# Fix formatting and lint issues
bun run check:write

# Format code
bun run format

# Run lint
bun run lint
```

### 13.7 VS Code Integration

VS Code-এ Biome ব্যবহার করার জন্য:

1. VS Code Extensions Open করো।
2. Search করো `Biome`।
3. Biome Extension Install করো।
4. Project-এর `.vscode/settings.json` তৈরি করো।

Configuration:

```json
{
	"editor.defaultFormatter": "biomejs.biome",
	"editor.formatOnSave": true,
	"editor.codeActionsOnSave": {
		"source.organizeImports": "explicit"
	}
}
```

এখন প্রতিবার `Ctrl + S` চাপলে VS Code Biome ব্যবহার করে Supported Files Format করবে।

### 13.8 Biome Workflow

```text
Write TypeScript Code
        |
        v
Save File (Ctrl + S)
        |
        v
Biome Formatting
        |
        v
Run Biome Check
        |
        v
Fix Lint Issues
        |
        v
Clean & Consistent Code
```

### 13.9 Biome vs TypeScript Compiler

Biome এবং TypeScript Compiler একই কাজ করে না।

| Tool                | Responsibility                           |
| ------------------- | ---------------------------------------- |
| Biome               | Formatting, Linting, Import Organization |
| TypeScript Compiler | Type Checking and JavaScript Compilation |

তাই দুটোই ব্যবহার করা ভালো।

---

## 14. Development Commands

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
| `bun run typecheck`       | Run TypeScript type checking   |
| `bun run build`           | Compile TypeScript project     |
| `bun run start`           | Start production server        |

---

## 15. Build & Production Commands

### Build Project

```bash
bun run build
```

TypeScript Compiler Source Files Compile করে `dist/` Folder-এ JavaScript Output তৈরি করবে।

### Run Production Build with Bun

```bash
bun run start
```

### Run Compiled JavaScript with Node.js

```bash
node dist/src/server.js
```

**Note:** Compiled Output Path নির্ভর করে তোমার `tsconfig.json`-এর `rootDir`, `outDir` এবং Source File Structure-এর ওপর।

এই README-এর TypeScript Configuration অনুযায়ী:

```text
dist/
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    └── db/
```

---

## 16. Recommended package.json Scripts

তোমার `package.json`-এর Scripts এভাবে সাজাতে পারো:

```json
{
	"scripts": {
		"dev": "tsx watch src/server.ts",
		"start": "bun dist/src/server.js",

		"build": "tsc",
		"typecheck": "tsc --noEmit",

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

# Run code checks
bun run check

# Fix code issues
bun run check:write

# TypeScript validation
bun run typecheck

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
```

---

## 17. Git Commands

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

# Logs
*.log

# OS Files
.DS_Store
Thumbs.db
```

**Important:** Drizzle Migration Files সাধারণত Git-এ Commit করা উচিত, কারণ এগুলো Database Schema-এর Version Control বজায় রাখে।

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
import "dotenv/config"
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

### Problem 6: Biome Scanning dist Folder

যদি Biome `dist/` Folder-এর Compiled JavaScript Scan করে, তাহলে `biome.json`-এর `files.includes` Configuration পরীক্ষা করো।

এই Project-এর জন্য:

```json
{
	"files": {
		"includes": ["src/**", "drizzle.config.ts"]
	}
}
```

এতে Biome নির্দিষ্ট Source Files-ই Scan করবে।

### Problem 7: Biome Command Not Found

Biome Development Dependency হিসেবে Install করো:

```bash
bun add -d @biomejs/biome
```

তারপর:

```bash
bunx biome --version
```

### Problem 8: TypeScript Build Failed

প্রথমে Type Checking করো:

```bash
bun run typecheck
```

তারপর:

```bash
bun run build
```

---

## 20. Complete Backend Development Workflow

একটি নতুন Backend Project তৈরি করার সময় এই Order অনুসরণ করতে পারো:

```bash
# 1. Create project
mkdir taskflow
cd taskflow

# 2. Initialize Bun
bun init

# 3. Install production dependencies
bun add express pg drizzle-orm dotenv cors cookie-parser

# 4. Install development dependencies
bun add -d typescript tsx drizzle-kit @types/node @types/express @types/pg @types/cors @types/cookie-parser @biomejs/biome

# 5. Install packages
bun install

# 6. Initialize Biome
bunx biome init

# 7. Configure TypeScript
# Create tsconfig.json

# 8. Configure Environment
# Create .env and .env.example

# 9. Configure Drizzle
# Create drizzle.config.ts

# 10. Configure Database Schema
# Create schema files inside src/db/schema/

# 11. Generate migration
bun run db:generate

# 12. Apply migration
bun run db:migrate

# 13. Start development server
bun run dev

# 14. Check code
bun run check

# 15. TypeScript validation
bun run typecheck

# 16. Build project
bun run build

# 17. Start production server
bun run start
```

---

## 21. Learning Resources

| Technology  | Official Documentation               |
| ----------- | ------------------------------------ |
| Bun         | https://bun.com/docs                 |
| TypeScript  | https://www.typescriptlang.org/docs/ |
| Express.js  | https://expressjs.com/               |
| Drizzle ORM | https://orm.drizzle.team/            |
| PostgreSQL  | https://www.postgresql.org/docs/     |
| Biome       | https://biomejs.dev/                 |

---

## 👨‍💻 Author

**MD. SOHAN**

Backend Development | TypeScript | Express.js | PostgreSQL | Drizzle ORM | Bun | Biome

---

⭐ If this documentation helps you, feel free to use it as a reference for your future Backend Projects.

**Happy Coding! 🚀**
