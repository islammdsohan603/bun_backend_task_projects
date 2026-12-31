import { eq } from "drizzle-orm"
import { db } from "@/database/db"
import { profileTable } from "@/database/schema/profiles"

export const findAllProfiles = () => {
	return db.select().from(profileTable)
}

export const findByIdProfiles = async (id: number) => {
	const [userProfiles] = await db
		.select()
		.from(profileTable)
		.where(eq(profileTable.id, id))

	return userProfiles
}

