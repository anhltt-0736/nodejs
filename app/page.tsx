// Main page
import { ApiTester } from "@/components/api-tester"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">API Architecture Demo</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Best practices for building scalable APIs with Next.js
          </p>
        </div>

        <div className="grid gap-8">
          {/* Documentation */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold mb-4">✅ Core Principles</h2>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300">
                <li>
                  ✓ <strong>Separation of Concerns:</strong> Logic in services, validation separate
                </li>
                <li>
                  ✓ <strong>Input Validation:</strong> All data validated before processing
                </li>
                <li>
                  ✓ <strong>Error Handling:</strong> Structured error responses with codes
                </li>
                <li>
                  ✓ <strong>Standardized Responses:</strong> Consistent format for all endpoints
                </li>
                <li>
                  ✓ <strong>Type Safety:</strong> Full TypeScript support
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold mb-4">📁 File Structure</h2>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300 font-mono text-sm">
                <li>lib/types.ts - Type definitions</li>
                <li>lib/validation.ts - Input validation rules</li>
                <li>lib/services/ - Business logic</li>
                <li>lib/response-handler.ts - API responses</li>
                <li>app/api/users/ - API routes (controllers)</li>
              </ul>
            </div>
          </div>

          {/* API Tester */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6">🧪 Test the APIs</h2>
            <ApiTester />
          </div>

          {/* Example Response */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-4">📊 Success Response Example</h2>
            <pre className="bg-slate-100 dark:bg-slate-900 p-4 rounded overflow-auto">
              {`{
  "success": true,
  "data": {
    "id": "user_1234567890_abc123def",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25,
    "createdAt": "2025-01-15T10:30:00.000Z"
  },
  "timestamp": "2025-01-15T10:30:00.000Z"
}`}
            </pre>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-4">❌ Error Response Example</h2>
            <pre className="bg-slate-100 dark:bg-slate-900 p-4 rounded overflow-auto">
              {`{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": {
      "email": "Email must be a valid email address",
      "age": "Age must be between 18 and 120"
    }
  },
  "timestamp": "2025-01-15T10:30:00.000Z"
}`}
            </pre>
          </div>
        </div>
      </div>
    </main>
  )
}
