import { type User, type CreateUserRequest, ApiError } from "../types"

const usersDB: Map<string, User> = new Map()

export class UserService {
  static createUser(data: CreateUserRequest): User {
    const existingUser = Array.from(usersDB.values()).find((u) => u.email === data.email)

    if (existingUser) {
      throw new ApiError("EMAIL_EXISTS", 409, "User with this email already exists")
    }

    const user: User = {
      id: this.generateId(),
      name: data.name,
      email: data.email,
      age: data.age,
      createdAt: new Date().toISOString(),
    }

    usersDB.set(user.id, user)
    return user
  }

  static getUserById(id: string): User {
    const user = usersDB.get(id)
    if (!user) {
      throw new ApiError("USER_NOT_FOUND", 404, `User with id ${id} not found`)
    }
    return user
  }

  static getAllUsers(): User[] {
    return Array.from(usersDB.values())
  }

  static updateUser(id: string, data: Partial<CreateUserRequest>): User {
    const user = this.getUserById(id)

    if (data.email && data.email !== user.email) {
      const existingUser = Array.from(usersDB.values()).find((u) => u.email === data.email)
      if (existingUser) {
        throw new ApiError("EMAIL_EXISTS", 409, "Email is already in use by another user")
      }
    }

    const updatedUser = {
      ...user,
      ...(data.name && { name: data.name.trim() }),
      ...(data.email && { email: data.email.trim().toLowerCase() }),
      ...(data.age && { age: data.age }),
    }

    usersDB.set(id, updatedUser)
    return updatedUser
  }

  static deleteUser(id: string): void {
    this.getUserById(id)
    usersDB.delete(id)
  }

  private static generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }
}
