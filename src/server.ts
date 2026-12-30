import { app } from "@/app"
import { env } from "@/config/env"

const server = async () => {
	try {
		app.listen(env.PORT, (err) => {
			if (err) {
				console.log("Failed to start server:", err)
			}
			console.log(`🚀 Server is running on http://localhost:${env.PORT}`)
		})
	} catch (error) {
		console.log("Server Failed", error)
		process.exitCode = 1
	}
}

server()
