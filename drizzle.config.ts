import "dotenv/config"
import { defineConfig } from "drizzle-kit"

export default defineConfig({
	out: "./drizzle",
	schema: "./src/database/schema",
	dialect: "postgresql",
	dbCredentials: {
		// biome-ignore lint: this is definitely a string
		url: process.env.DATABASE_URL!,
	},
})
