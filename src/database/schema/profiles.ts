import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core"
import { usersTable } from "./users"

export const profileTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.references(() => usersTable.id, {
			onDelete: "cascade",
		})
		.notNull()
		.unique(),
	bio: varchar({ length: 255 }),
	avaterUrl: varchar("avater_url", { length: 255 }),
	address: varchar({ length: 255 }),
	dueDate: timestamp("due_date", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export type CreateProfile = typeof profileTable.$inferSelect
export type NewProfile = typeof profileTable.$inferInsert
