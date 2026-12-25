import { Router } from "express"
import * as userController from "./users.controller"

export const userRoute = Router()

userRoute.post("/", userController.createUsers)
