import { eq } from "drizzle-orm"
import { db } from "./database/db"
import { usersTable } from "./database/schema/users"

const main = async () => {
	try {
		const users = await db.select().from(usersTable)
		console.log("ALL Users:", users)

		const [join] = await db
			.select()
			.from(usersTable)
			.where(eq(usersTable.email, "alome@gmail.com"))

		if (!join) {
			throw new Error("User Data not Found")
		}

		console.log("Database connected successfully")
		console.log(join)
	} catch (error) {
		console.log(`DataBase for Filed for data ${error}`)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
