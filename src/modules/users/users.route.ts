import { Router } from "express"
import * as usersController from "./users.controller"

export const usersRoute = Router()

usersRoute.get("/", usersController.getAllUsers)

usersRoute.get("/:id", usersController.getUserById)

usersRoute.post("/", usersController.createUser)

usersRoute.delete("/:id", usersController.deleteUsers)

usersRoute.patch("/:id", usersController.updateUserController)
