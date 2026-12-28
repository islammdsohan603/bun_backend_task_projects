import type { NewUser } from "../../database/schema/users"
import * as usersRepository from "./users.repository"
import type { CreateInputType } from "./users.validation"

// GET ALL USERS
export const findAll = async () => {
	return usersRepository.findAllUsers()
}

// GET USER BY ID
export const findById = async (id: number) => {
	return usersRepository.findById(id)
}

// CREATE USER
export const createUsers = async (payload: CreateInputType) => {
	// 1. Normalize email
	const email = payload.email.trim().toLowerCase()

	// 2. Validate name
	const name = payload.name.trim()

	if (!name) {
		return {
			ok: false as const,
			error: "Name is required",
		}
	}

	// 3. Validate email
	if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		return {
			ok: false as const,
			error: "Invalid email address",
		}
	}

	// 4. Check duplicate email
	const existingUser = await usersRepository.findByEmail(email)

	if (existingUser) {
		return {
			ok: false as const,
			error: "Email already exists",
		}
	}

	// 5. Prepare clean user data
	const userData = {
		...payload,
		name,
		email,
	}

	// 6. Save user
	const user = await usersRepository.createUser(userData)

	return {
		ok: true as const,
		data: user,
	}
}

export const deleteUsers = async (id: number) => {
	const exisitingUsers = await usersRepository.findById(id)

	if (!exisitingUsers) {
		return {
			ok: false as const,
			error: "User not Found!",
		}
	}

	await usersRepository.deleteUser(id)

	return {
		ok: true as const,
		message: "User deleted Successfully",
	}
}

export const userUpdateServiec = async (
	id: number,
	payload: Partial<NewUser>,
) => {
	const existing = await usersRepository.findById(id)

	if (!existing) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User Not Found",
		}
	}

	if (payload.email !== undefined) {
		const emailOwner = await usersRepository.findByEmail(payload.email)
		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "EMAIL_TAKEN" as const,
				error: "Email already in use",
			}
		}
	}

	const updated = await usersRepository.updateUser(id, payload)
	if (!updated) {
		return {
			ok: false as const,
			reason: "NOT FOUND",
			error: "User Not Found!",
		}
	}

	return { ok: true as const, data: updated }
}
