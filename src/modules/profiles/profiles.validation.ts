import * as z from "zod"

export const createProfileSchema = z.object({
	userId: z.int().positive(),
	bio: z.string("Pleasee add for Bio in String ").max(500).optional(),
	avaterUrl: z.url("Please select the valied url").trim().max(255),
	address: z
		.string("Pleasse select the address for the string ")
		.trim()
		.max(255),
})

export type createProfile = z.infer<typeof createProfileSchema>
