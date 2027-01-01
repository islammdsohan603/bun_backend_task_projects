import { integer, pgTable } from "drizzle-orm/pg-core"
import { tagsTable } from "@/database/schema/tags"
import { todosTable } from "@/database/schema/todos"

export const todoTagsTable = pgTable("todo_tags", {
	todoId: integer("todo_id")
		.notNull()
		.references(() => todosTable.id, { onDelete: "cascade" }),
	tagId: integer("tag_id")
		.notNull()
		.references(() => tagsTable.id, { onDelete: "cascade" }),
})

export type TodoTags = typeof todoTagsTable.$inferSelect
export type NewTodoTags = typeof todoTagsTable.$inferInsert
