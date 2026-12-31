import { Router } from "express"
import * as profileController from "@/modules/profiles/profiles.controller"

export const profileRoute = Router()

profileRoute.get("/", profileController.getAllProfiles)
