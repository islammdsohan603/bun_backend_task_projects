import { eq } from "drizzle-orm"
import { db } from "@/database/db"
import { profileTable } from "@/database/schema/profiles"
import { usersTable } from "@/database/schema/users"
import type { NewProfile } from "../../database/schema/profiles"

export const findAllProfiles = () => {
	return db.select().from(profileTable)
}

export const findByIdProfiles = async (userId: number) => {
	const [userProfiles] = await db
		.select()
		.from(profileTable)
		.where(eq(profileTable.userId, userId))

	return userProfiles
}

export const findProfilesBYUserEmail = async (email: string) => {
	const [profiles] = await db
		.select({
			profileId: profileTable.id,
			userId: profileTable.userId,
			bio: profileTable.bio,
			avaterUrl: profileTable.avaterUrl,
			address: profileTable.address,
			email: usersTable.email,
		})
		.from(profileTable)
		.innerJoin(usersTable, eq(profileTable.userId, usersTable.id))
		.where(eq(usersTable.email, email))

	return profiles
}

export const createProfiles = async (data: NewProfile) => {
	const profile = await db.insert(profileTable).values(data).returning()

	if (!profile) {
		throw new Error("Failed to profile createing")
	}

	return profile
}
