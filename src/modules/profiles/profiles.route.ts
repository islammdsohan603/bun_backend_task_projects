import { Router } from "express"
import { validateRequest } from "@/middleware/validatRequest"
import * as profileController from "@/modules/profiles/profiles.controller"
import { createProfileSchema } from "./profiles.validation"

export const profileRoute = Router()

profileRoute.get("/", profileController.getAllProfiles)

profileRoute.post(
	"/",
	validateRequest(createProfileSchema),
	profileController.profileCreate,
)
