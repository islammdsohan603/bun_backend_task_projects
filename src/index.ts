import { db } from "./database/db"

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()")
		console.log("Database connected successfully")
		console.log(result.rows)
	} catch (error) {
		console.log(`DataBase for Filed for data ${error}`)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
