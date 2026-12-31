import * as z from "zod"

export const createProfileSchema = z.object({
	userId: z.int().positive(),

	bio: z.string().trim().max(255).optional(),

	avatarUrl: z.string().trim().max(255).pipe(z.url()).optional(),

	address: z.string().trim().max(255).optional(),
})

export type CreateProfileInput = z.infer<typeof createProfileSchema>
