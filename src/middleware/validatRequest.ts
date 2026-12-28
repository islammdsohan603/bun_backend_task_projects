import type { NextFunction, Request, Response } from "express"
import type * as z from "zod"

export const validateRequest = (schema: z.ZodType) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const result = await schema.safeParseAsync(req.body)
		return next(result)
	}
}
