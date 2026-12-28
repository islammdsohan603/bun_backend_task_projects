import * as z from "zod"

// Create User Validation
export const createUserSchema = z.strictObject({
	name: z
		.string({ error: "Name must be text" })
		.trim()
		.min(2, { error: "Name must be at least 2 characters" })
		.max(255, { error: "Name must be less than 255 characters" }),

	age: z
		.int({ error: "Age must be an integer" })
		.min(10, { error: "Age must be at least 10" }),

	email: z
		.string()
		.trim()
		.toLowerCase()
		.max(255, { error: "Email must be less than 255 characters" })
		.pipe(z.email({ error: "Please provide a valid email" })),

	roll: z
		.int({ error: "Roll must be an integer" })
		.min(1, { error: "Roll must be at least 1" })
		.max(6, { error: "Roll cannot be greater than 6" }),

	phone: z
		.string()
		.trim()
		.min(1, { error: "Phone number is required" })
		.max(20, { error: "Phone number must be less than 20 characters" }),
})

// Update User Validation
export const updateUserSchema = createUserSchema
	.partial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "At least one field is required for update",
	})

// TypeScript Types
export type CreateInputType = z.infer<typeof createUserSchema>

export type UpdateInputType = z.infer<typeof updateUserSchema>
