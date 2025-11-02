// Client component to test API endpoints
"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ApiRequest {
  method: string
  endpoint: string
  body?: unknown
}

export function ApiTester() {
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const testRequests: ApiRequest[] = [
    {
      method: "POST",
      endpoint: "/api/users",
      body: { name: "John Doe", email: "john@example.com", age: 25 },
    },
    {
      method: "POST",
      endpoint: "/api/users",
      body: { name: "Jane Smith", email: "jane@example.com", age: 28 },
    },
    {
      method: "GET",
      endpoint: "/api/users",
    },
    {
      method: "POST",
      endpoint: "/api/users",
      body: { name: "Invalid", email: "not-an-email", age: 15 }, // Should fail validation
    },
  ]

  const runTests = async () => {
    setLoading(true)
    setResults([])

    for (const request of testRequests) {
      try {
        const options: RequestInit = {
          method: request.method,
          headers: { "Content-Type": "application/json" },
        }

        if (request.body) {
          options.body = JSON.stringify(request.body)
        }

        const response = await fetch(request.endpoint, options)
        const data = await response.json()

        setResults((prev) => [
          ...prev,
          {
            method: request.method,
            endpoint: request.endpoint,
            status: response.status,
            body: request.body,
            response: data,
          },
        ])
      } catch (error) {
        setResults((prev) => [
          ...prev,
          {
            method: request.method,
            endpoint: request.endpoint,
            error: (error as Error).message,
          },
        ])
      }
    }

    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>API Tester</CardTitle>
          <CardDescription>Test all API endpoints and validation</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={runTests} disabled={loading}>
            {loading ? "Running Tests..." : "Run All Tests"}
          </Button>
        </CardContent>
      </Card>

      {results.map((result, idx) => (
        <Card key={idx} className={result.error ? "border-red-500" : "border-green-500"}>
          <CardHeader>
            <CardTitle className="text-base">
              {result.method} {result.endpoint} - Status: {result.status || "ERROR"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {result.body && (
              <div>
                <p className="text-sm font-semibold mb-1">Request Body:</p>
                <pre className="bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs overflow-auto max-h-40">
                  {JSON.stringify(result.body, null, 2)}
                </pre>
              </div>
            )}
            <div>
              <p className="text-sm font-semibold mb-1">Response:</p>
              <pre className="bg-slate-100 dark:bg-slate-900 p-2 rounded text-xs overflow-auto max-h-40">
                {JSON.stringify(result.response || { error: result.error }, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
