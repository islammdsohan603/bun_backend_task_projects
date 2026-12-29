import type { NextFunction, Request, Response } from "express"
import { sendResponse } from "../../utils/sendRequest"
import * as userService from "./users.serviec"

// GET ALL USERS
export const getAllUsers = async (
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	try {
		const users = await userService.findAll()

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "Users fetched successfully",
			data: users,
		})
		return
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
			sendResponse(res, {
				statusCode: 400,
				success: false,
				message: "Invalid user ID",
			})
			return
		}

		const user = await userService.findById(id)

		if (!user) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User not found",
			})

			return
		}

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "Users fetched successfully",
			data: user,
		})
		return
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
		const result = await userService.createUsers(req.body)

		if (!result.ok) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User create fileds!",
			})

			return
		}

		return sendResponse(res, {
			statusCode: 201,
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
			return sendResponse(res, {
				statusCode: 400,
				success: false,
				message: "Invaild user ID",
			})
		}

		const user = await userService.deleteUsers(id)

		if (!user) {
			return sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User not found!",
			})
		}

		return sendResponse(res, {
			statusCode: 200,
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

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "User Updated Successfully",
			data: result.data,
		})
	} catch (error) {
		next(error)
	}
}
