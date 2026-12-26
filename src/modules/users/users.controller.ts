import type { Request, Response } from "express"
import * as userServiec from "./users.serviec"

export const findAllusers = async (_req: Request, res: Response) => {
	const user = await userServiec.findAll()

	if (!user) {
		res.status(404).json({
			success: false,
			message: "User Data Not Found!",
		})
	}

	return res.status(200).json({
		success: true,
		message: "All Users Data Show in Successfully",
		data: user,
	})
}

// get by id from users

export const findById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const users = await userServiec.findById(id)

	if (!users) {
		res.status(404).json({
			success: false,
			message: "User not Found by this id!",
		})
	}

	return res.status(200).json({
		success: false,
		message: "Finde by Successfully by id",
		data: users,
	})
}
