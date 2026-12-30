import type { NextFunction, Request, Response } from "express"

// Get Error Status Code
export const getStatusCode = (err: unknown): number => {
	if (typeof err === "object" && err !== null) {
		const raw =
			("status" in err && typeof err.status === "number"
				? err.status
				: undefined) ??
			("statusCode" in err && typeof err.statusCode === "number"
				? err.statusCode
				: undefined)

		if (
			raw !== undefined &&
			Number.isInteger(raw) &&
			raw >= 400 &&
			raw <= 599
		) {
			return raw
		}
	}

	return 500
}

// Global Error Handler
export const globalErrorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	// Check if response already sent
	if (res.headersSent) {
		next(err)
		return
	}

	// Console Error
	console.error(err instanceof Error ? err.stack : err)

	// Get Status Code
	const statusCode = getStatusCode(err)

	// Get Error Message
	const message =
		statusCode >= 500
			? "Internal Server Error"
			: err instanceof Error && err.message
				? err.message
				: "Something went wrong"

	res.status(statusCode).json({
		success: false,
		message,
	})
}
