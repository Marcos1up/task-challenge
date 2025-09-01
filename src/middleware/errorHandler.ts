import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error(err); // log interno

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code, // 2xx - SUCCESS 4xx - CLIENT ERRORS  5xx - SERVER ERRORS
        message: err.message,
        details: err.details || null,
        timestamp: new Date().toISOString(),
        path: req.originalUrl,
        requestId: req.headers["x-request-id"] || null,
      },
    });
  }

  // error inesperado
  return res.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Unexpected error occurred",
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
      requestId: req.headers["x-request-id"] || null,
    },
  });
};
