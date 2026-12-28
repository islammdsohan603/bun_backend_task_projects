import type { NextFunction, Request, Response } from "express"
import * as z from "zod"
import * as userService from "./users.serviec"
import { createUserSchema } from "./users.validation"

// GET ALL USERS
export const getAllUsers = async (
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const users = await userService.findAll()

		return res.status(200).json({
			success: true,
			message: "Users fetched successfully",
			data: users,
		})
	} catch (error) {
		next(error)
	}
}

// GET USER BY ID
export const getUserById = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				success: false,
				message: "Invalid user ID",
			})
		}

		const user = await userService.findById(id)

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			})
		}

		return res.status(200).json({
			success: true,
			message: "User fetched successfully",
			data: user,
		})
	} catch (error) {
		next(error)
	}
}

// CREATE USER
export const createUser = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const parsed = createUserSchema.safeParse(req.body)
		if (!parsed) {
			res.status(400).json({
				success: false,
				message: parsed.error.issues[0]?.message ?? "Validation Error",
				error: z.flattenError(parsed.error),
			})
			return
		}

		const result = await userService.createUsers(parsed.data)

		if (!result.ok) {
			return res.status(409).json({
				success: false,
				message: result.error,
			})
		}

		return res.status(201).json({
			success: true,
			message: "User created successfully",
			data: result.data,
		})
	} catch (error) {
		next(error)
	}
}

export const deleteUsers = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				success: false,
				message: "Invaild user ID",
			})
		}

		const user = await userService.deleteUsers(id)

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found!",
			})
		}

		return res.status(200).json({
			success: true,
			message: "user delete successfully!",
			data: user,
		})
	} catch (error) {
		next(error)
	}
}

export const updateUserController = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const id = Number(req.params.id)
		const result = await userService.userUpdateServiec(id, req.body)
		if (!result.ok) {
			const statusCode = result.reason === "Not_Found" ? 404 : 409
			res.status(statusCode).json({
				success: false,
				message: result.error,
			})
			return
		}

		res.status(200).json({
			success: true,
			message: "User Updated Successfully",
			data: result.data,
		})
	} catch (error) {
		next(error)
	}
}
