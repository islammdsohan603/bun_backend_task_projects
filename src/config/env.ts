import "dotenv/config"

const port = Number(process.env.PORT ?? 9000)
const DATABASE_URL = process.env.DATABASE_URL

if (!DATABASE_URL) {
	throw new Error("DataBase url is missing in .env")
}

export const env = {
	PORT: port,
	database: DATABASE_URL,
}
