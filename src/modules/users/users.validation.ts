import * as z from "zod"

export const createUserSchema = z.object({
	name: z.string().trim().min(2).max(255),
	age: z.int(),
	email: z.email().max(255).toLowerCase(),
	roll: z.int().max(6),
	phone: z.string().max(20),
})

export type CreateInputType = z.infer<typeof createUserSchema>
