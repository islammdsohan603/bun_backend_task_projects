import { Router } from "express"
import { validateRequest } from "../../middleware/validatRequest"
import * as usersController from "./users.controller"
import { createUserSchema, updateUserSchema } from "./users.validation"

export const usersRoute = Router()

usersRoute.get("/", usersController.getAllUsers)

usersRoute.get("/:id", usersController.getUserById)

usersRoute.post(
	"/",
	validateRequest(createUserSchema),
	usersController.createUser,
)

usersRoute.delete("/:id", usersController.deleteUsers)

usersRoute.patch(
	"/:id",
	validateRequest(updateUserSchema),
	usersController.updateUserController,
)
