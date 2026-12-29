import {
	ErrorRequestHandler,
	type NextFunction,
	type Request,
	type Response,
} from "express"

export const globalErrorHandler = async (
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	res.status(500).json({
		success: false,
		message: "Internal Server Error",
	})
}
