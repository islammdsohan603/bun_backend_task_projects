import { eq } from "drizzle-orm"
import { db } from "../../database/db"
import { usersTable } from "../../database/schema/users"

export const findAllUsers = () => {
	return db.select().from(usersTable)
}

export const findById=async(id:number)=>{

	const [user]=await db.select().from(usersTable).where(eq(usersTable.id,id))

	return user

}

