import { boolean, integer, pgEnum, pgTable, text } from "drizzle-orm/pg-core"
import { usersTable } from "./users"

export const priorityEnum = pgEnum("todo_priority", ["law", "medium", "high"])

export const todosTable = pgTable("todos", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	userId: integer("user_id")
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	description: text(),
	isDone: boolean("is_done").notNull().default(false),
	priority: priorityEnum().notNull().default("law"),
})

export type todos = typeof todosTable.$inferSelect
export type Newtodos = typeof todosTable.$inferInsert
