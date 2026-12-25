import type { Request, Response } from "express"

import * as userServiec from "./users.serviec"

export const createUsers = async (req: Request, res: Response) => {
	const result = await userServiec.createUser(req.body)

	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		})
		return
	}

	res.status(201).json({
		success: true,
		message: "User Created Successfully",
		data: result.data,
	})
}
