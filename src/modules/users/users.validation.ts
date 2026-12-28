import * as z from "zod"

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be text in 1-255 characters " })
		.trim()
		.min(2, { error: "At last 2 chearter name" })
		.max(255, { error: "name must be leasthn 255 characters" }),
	age: z.int().min(10),
	email: z.email({ error: "plase valied email" }).trim().max(255).toLowerCase(),
	roll: z.int().max(6),
	phone: z.string().trim().max(20),
})

export const updateUserSchema= createUserSchema

export type UpdateInputType=z.infer<typeof updateUserSchema>

export type CreateInputType = z.infer<typeof createUserSchema>
