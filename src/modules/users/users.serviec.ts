import type { NewUser } from "../../database/schema/users"

import * as userRepository from "./users.repository"
// creat user serviec
export const createUser = async (payload: NewUser) => {
	const existing = await userRepository.create(payload)
	if (existing) {
		return { ok: false as const, error: "Email Alredy Exist" }
	}

	const user = await userRepository.create(payload)
	return { ok: true as const, data: user }
}
