import type { Request, Response } from "express"
import * as userServiec from "./users.serviec"

export const findAllusers = async (_req: Request, res: Response) => {
	const result = await userServiec.findAll()

	if (!result) {
		res.status(404).json({
			success: false,
			message: "User Data Not Found!",
		})
	}

	return res.status(200).json({
		success: true,
		message: "All Users Data Show in Successfully",
		data: result,
	})
}
