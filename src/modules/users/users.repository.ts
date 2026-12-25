import { db } from "../../database/db"
import { type NewUser, usersTable } from "../../database/schema/users"
// create user repository
export const create = async (data: NewUser) => {
	const [user] = await db.insert(usersTable).values(data).returning()

	if (!user) {
		throw new Error(" Failed to users")
	}

	return user
}
