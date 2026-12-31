import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
} from "drizzle-orm/pg-core"
import { usersTable } from "./users"

export const priorityEnum = pgEnum("todo_priority", ["law", "medium", "high"])

export const todosTable = pgTable(
	"todos",
	{
		id: integer().primaryKey().generatedAlwaysAsIdentity(),
		userId: integer("user_id")
			.notNull()
			.references(() => usersTable.id, { onDelete: "cascade" }),
		description: text(),
		isDone: boolean("is_done").notNull().default(false),
		priority: priorityEnum().notNull().default("law"),
		createdAt: timestamp("created_at", { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(t) => [index("todos_user_id_idx").on(t.userId)],
)

export type Todos = typeof todosTable.$inferSelect
export type NewTodos = typeof todosTable.$inferInsert

export type TodoPriority = (typeof priorityEnum.enumValues)[number]
