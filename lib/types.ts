// Type definitions for API responses and requests
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: Record<string, string>
  }
  timestamp: string
}

export interface User {
  id: string
  name: string
  email: string
  age: number
  createdAt: string
}

export interface CreateUserRequest {
  name: string
  email: string
  age: number
}

export class ApiError extends Error {
  constructor(
    public code: string,
    public statusCode: number,
    message: string,
    public details?: Record<string, string>,
  ) {
    super(message)
    this.name = "ApiError"
  }
}
