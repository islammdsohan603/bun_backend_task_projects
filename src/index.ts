import { eq } from "drizzle-orm"
import { db } from "./database/db"
import { usersTable } from "./database/schema/users"

const main = async () => {
	try {
		const users = await db
			.select().from(usersTable)

		console.log("Database Connected Successfully")
		console.log("Inserted User:", users)
	} catch (error) {
		console.error("Data Insert Failed:", error)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
