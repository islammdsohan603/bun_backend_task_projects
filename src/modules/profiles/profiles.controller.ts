import type { NextFunction, Request, Response } from "express"

import * as profileService from "@/modules/profiles/profiles.service"
import { sendResponse } from "@/utils/sendRequest"

export const getAllProfiles = async (
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const profiles = await profileService.findBYAllProfiles()

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "Profiles get Successfully",
			data: profiles,
		})
	} catch (error) {
		next(error)
	}
}
