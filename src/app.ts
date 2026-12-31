import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { globalErrorHandler } from "@/error/globalErrorHandler"
import { profileRoute } from "@/modules/profiles/profiles.route"
import { usersRoute } from "@/modules/users/users.route"

export const app = express()

const corsOptions = {
	origin: "http://localhost:3000",
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))

app.use(cookieParser())

app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "SERVER IS RUNNING NOW",
		author: "MD. SOHAN SOFTWARE ENG",
	})
})

// user route
app.use("/api/users", usersRoute)

// profiles route
app.use("/api/profile", profileRoute)

// Not Found Middlerware
app.use((_req: Request, res: Response) => {
	res.status(404).json({ message: "Route not Found" })
})

// globalErrorHandler
app.use(globalErrorHandler)
