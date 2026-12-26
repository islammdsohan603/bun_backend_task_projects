import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"
import { usersRoute } from "./modules/users/users.route"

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

app.use("/api/users", usersRoute)
