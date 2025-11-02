// Standardized API response handler
import { type ApiResponse, ApiError } from "./types"

export class ResponseHandler {
  // Success response
  static success<T>(data: T, message?: string): ApiResponse<T> {
    return {
      success: true,
      data,
      timestamp: new Date().toISOString(),
    }
  }

  // Error response
  static error(error: unknown): ApiResponse<null> {
    let apiError: ApiError

    if (error instanceof ApiError) {
      apiError = error
    } else if (error instanceof Error) {
      apiError = new ApiError("INTERNAL_ERROR", 500, error.message || "An unexpected error occurred")
    } else {
      apiError = new ApiError("INTERNAL_ERROR", 500, "An unexpected error occurred")
    }

    return {
      success: false,
      error: {
        code: apiError.code,
        message: apiError.message,
        ...(apiError.details && { details: apiError.details }),
      },
      timestamp: new Date().toISOString(),
    }
  }

  // Return Response object with proper status code
  static toResponse<T>(response: ApiResponse<T>, statusCode = 200) {
    if (!response.success) {
      const error = response.error as any
      return new Response(JSON.stringify(response), {
        status: statusCode,
        headers: { "Content-Type": "application/json" },
      })
    }

    return new Response(JSON.stringify(response), {
      status: statusCode,
      headers: { "Content-Type": "application/json" },
    })
  }
}
