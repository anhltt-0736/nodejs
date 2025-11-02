// Validation rules and helper functions
import { type CreateUserRequest, ApiError } from "./types"

export class ValidationError extends ApiError {
  constructor(details: Record<string, string>) {
    super("VALIDATION_ERROR", 400, "Validation failed", details)
  }
}

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateCreateUser = (data: unknown): CreateUserRequest => {
  const errors: Record<string, string> = {}

  if (typeof data !== "object" || data === null) {
    throw new ValidationError({ body: "Request body must be a valid object" })
  }

  const { name, email, age } = data as Record<string, unknown>

  // Validate name
  if (!name || typeof name !== "string") {
    errors.name = "Name is required and must be a string"
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters long"
  } else if (name.trim().length > 100) {
    errors.name = "Name must not exceed 100 characters"
  }

  // Validate email
  if (!email || typeof email !== "string") {
    errors.email = "Email is required and must be a string"
  } else if (!validateEmail(email)) {
    errors.email = "Email must be a valid email address"
  }

  // Validate age
  if (age === undefined || age === null) {
    errors.age = "Age is required"
  } else if (typeof age !== "number") {
    errors.age = "Age must be a number"
  } else if (age < 18 || age > 120) {
    errors.age = "Age must be between 18 and 120"
  }

  if (Object.keys(errors).length > 0) {
    throw new ValidationError(errors)
  }

  return {
    name: (name as string).trim(),
    email: (email as string).trim().toLowerCase(),
    age: age as number,
  }
}
