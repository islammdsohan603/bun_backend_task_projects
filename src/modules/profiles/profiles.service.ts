import type { NewProfile } from "@/database/schema/profiles"
import * as profileRepository from "@/modules/profiles/profiles.repository"
import * as usersRepository from "@/modules/users/users.repository"

export const findBYAllProfiles = () => {
	return profileRepository.findAllProfiles()
}

export const findByIdProfilesService = async (id: number) => {
	return profileRepository.findByIdProfiles(id)
}

export const createProfilesService = async (payload: NewProfile) => {
	const existingUser = await usersRepository.findById(payload.userId)

	if (!existingUser) {
		throw new Error("User Not Found")
	}

	const existingProfiles = await profileRepository.findByIdProfiles(
		payload.userId,
	)

	if (existingProfiles) {
		throw new Error("Profile Already Created")
	}

	const profile = await profileRepository.createProfiles(payload)

	return profile
}
