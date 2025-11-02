// API Route: List and Create users
import type { NextRequest } from "next/server"
import { ResponseHandler } from "@/lib/response-handler"
import { UserService } from "@/lib/services/user.service"
import { validateCreateUser } from "@/lib/validation"
import { ApiError } from "@/lib/types"

// GET: List all users
export async function GET() {
  try {
    const users = UserService.getAllUsers()
    const response = ResponseHandler.success(users)
    return ResponseHandler.toResponse(response, 200)
  } catch (error) {
    const response = ResponseHandler.error(error)
    return ResponseHandler.toResponse(response, 500)
  }
}

// POST: Create new user
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json()

    // Validate input
    const validatedData = validateCreateUser(body)

    // Call business logic
    const user = UserService.createUser(validatedData)

    // Return success response
    const response = ResponseHandler.success(user)
    return ResponseHandler.toResponse(response, 201)
  } catch (error) {
    // Handle validation errors differently
    if (error instanceof ApiError) {
      const response = ResponseHandler.error(error)
      return ResponseHandler.toResponse(response, error.statusCode)
    }

    // Handle other errors
    const response = ResponseHandler.error(error)
    return ResponseHandler.toResponse(response, 500)
  }
}
