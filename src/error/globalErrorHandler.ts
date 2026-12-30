import type {
	ErrorRequestHandler,
	NextFunction,
	Request,
	Response,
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
