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

export const profileCreate = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const profile = await profileService.createProfilesService(req.body)

		if (!profile) {
			sendResponse(res, {
				statusCode: 400,
				success: false,
				message: "Profile Create Error",
			})
			return
		}

		sendResponse(res, {
			statusCode: 201,
			success: true,
			message: "Profile Create Successfull",
			data: profile,
		})
	} catch (error) {
		next(error)
	}
}
