import { Router } from "express"
import * as usersController from "./users.controller"

export const usersRoute = Router()
// get all user
usersRoute.get("/", usersController.findAllusers)

// get by id for user
usersRoute.get("/:id", usersController.findById)
