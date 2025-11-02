// API Route: Get, Update, Delete specific user
import type { NextRequest } from "next/server"
import { ResponseHandler } from "@/lib/response-handler"
import { UserService } from "@/lib/services/user.service"
import { ApiError } from "@/lib/types"

interface RouteParams {
  params: Promise<{ id: string }>
}

// GET: Get user by ID
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
    const user = UserService.getUserById(id)
    const response = ResponseHandler.success(user)
    return ResponseHandler.toResponse(response, 200)
  } catch (error) {
    if (error instanceof ApiError) {
      const response = ResponseHandler.error(error)
      return ResponseHandler.toResponse(response, error.statusCode)
    }

    const response = ResponseHandler.error(error)
    return ResponseHandler.toResponse(response, 500)
  }
}

// PUT: Update user
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
    const body = await request.json()

    // Validate at least one field is provided
    if (!body.name && !body.email && !body.age) {
      throw new ApiError("INVALID_UPDATE", 400, "At least one field must be provided for update")
    }

    // Partial validation - only validate provided fields
    const validatedData: any = {}
    if (body.name !== undefined) {
      if (typeof body.name !== "string" || body.name.trim().length < 2) {
        throw new ApiError("INVALID_NAME", 400, "Name must be at least 2 characters")
      }
      validatedData.name = body.name
    }
    if (body.email !== undefined) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(body.email)) {
        throw new ApiError("INVALID_EMAIL", 400, "Email must be valid")
      }
      validatedData.email = body.email
    }
    if (body.age !== undefined) {
      if (typeof body.age !== "number" || body.age < 18 || body.age > 120) {
        throw new ApiError("INVALID_AGE", 400, "Age must be between 18 and 120")
      }
      validatedData.age = body.age
    }

    const user = UserService.updateUser(id, validatedData)
    const response = ResponseHandler.success(user)
    return ResponseHandler.toResponse(response, 200)
  } catch (error) {
    if (error instanceof ApiError) {
      const response = ResponseHandler.error(error)
      return ResponseHandler.toResponse(response, error.statusCode)
    }

    const response = ResponseHandler.error(error)
    return ResponseHandler.toResponse(response, 500)
  }
}

// DELETE: Delete user
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params
    UserService.deleteUser(id)

    const response = ResponseHandler.success({ message: "User deleted successfully" })
    return ResponseHandler.toResponse(response, 200)
  } catch (error) {
    if (error instanceof ApiError) {
      const response = ResponseHandler.error(error)
      return ResponseHandler.toResponse(response, error.statusCode)
    }

    const response = ResponseHandler.error(error)
    return ResponseHandler.toResponse(response, 500)
  }
}
