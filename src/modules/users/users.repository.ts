import { db } from "../../database/db"
import { usersTable } from "../../database/schema/users"

export const findAllUsers = () => {
	return db.select().from(usersTable)
}
