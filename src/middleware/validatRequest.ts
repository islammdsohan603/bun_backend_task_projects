import type { NextFunction, Request, Response } from "express"
import * as z from "zod"

export const validateRequest = (schema: z.ZodType) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		try {
			const result = await schema.safeParseAsync(req.body)

			if (!result.success) {
				return res.status(400).json({
					success: false,
					message: result.error.issues[0]?.message ?? "Validation Error",

					errors: z.flattenError(result.error),
				})
			}

			req.body = result.data

			next()
		} catch (error) {
			next(error)
		}
	}
}
