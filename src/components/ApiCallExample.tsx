"use client"

import { useSession } from "next-auth/react"
import { useState } from "react"
import { useApi } from "@/hooks/useApi"

/**
 * Example component showing authenticated API calls
 * 
 * Usage patterns:
 * 1. Using the useApi hook (client component)
 * 2. Direct fetch calls with session token
 * 3. Server-side API calls
 */
export function ApiCallExample() {
  const { data: session, status } = useSession()
  const { request, loading, error } = useApi()
  const [responseData, setResponseData] = useState<any>(null)

  // Example 1: Using useApi hook
  const handleFetchBrands = async () => {
    const data = await request("/api/brands", {
      method: "GET",
    })
    if (data) {
      setResponseData(data)
    }
  }

  // Example 2: Direct fetch with session token
  const handleFetchWithDirectFetch = async () => {
    if (!session?.accessToken) {
      console.error("No access token available")
      return
    }

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/brands`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${session.accessToken}`,
            "Content-Type": "application/json",
          },
        }
      )

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }

      const data = await response.json()
      setResponseData(data)
    } catch (err) {
      console.error("API call failed:", err)
    }
  }

  // Example 3: POST request
  const handleCreateBrand = async (brandData: any) => {
    const data = await request("/api/brands", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(brandData),
    })
    if (data) {
      setResponseData(data)
    }
  }

  if (status === "loading") {
    return <div>Loading session...</div>
  }

  if (!session) {
    return <div>Please sign in to make API calls</div>
  }

  return (
    <div className="p-6 space-y-4 bg-gray-50 rounded-lg">
      <h2 className="text-2xl font-bold">API Call Examples</h2>

      {/* Session Info */}
      <div className="p-4 bg-blue-50 rounded border border-blue-200">
        <p className="text-sm">
          <strong>Authenticated User:</strong> {session.user?.email}
        </p>
        {session.accessToken && (
          <p className="text-sm text-gray-600">
            <strong>Token:</strong> {session.accessToken.substring(0, 20)}...
          </p>
        )}
      </div>

      {/* Example 1: Using useApi Hook */}
      <div>
        <button
          onClick={handleFetchBrands}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Fetch Brands (useApi Hook)"}
        </button>
      </div>

      {/* Example 2: Direct Fetch */}
      <div>
        <button
          onClick={handleFetchWithDirectFetch}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Fetch Brands (Direct Fetch)
        </button>
      </div>

      {/* Example 3: POST Request */}
      <div>
        <button
          onClick={() =>
            handleCreateBrand({
              name: "New Brand",
              domain: "newbrand.com",
            })
          }
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
        >
          Create Brand (POST)
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="p-4 bg-red-50 rounded border border-red-200">
          <p className="text-red-700 font-semibold">Error</p>
          <p className="text-sm text-red-600">{error.message}</p>
        </div>
      )}

      {/* Response Display */}
      {responseData && (
        <div className="p-4 bg-green-50 rounded border border-green-200">
          <p className="font-semibold mb-2">Response:</p>
          <pre className="text-xs overflow-auto max-h-64 bg-white p-2 rounded border">
            {JSON.stringify(responseData, null, 2)}
          </pre>
        </div>
      )}

      {/* Code Examples */}
      <div className="mt-6 p-4 bg-gray-900 text-gray-100 rounded font-mono text-xs overflow-auto">
        <p className="text-yellow-400 mb-2">// Example API calls:</p>
        <p className="mb-2">
          {`import { useApi } from "@/hooks/useApi"`}
        </p>
        <p className="mb-2">
          {`const { request, loading, error } = useApi()`}
        </p>
        <p className="mb-2">
          {`const data = await request("/api/brands", { method: "GET" })`}
        </p>
      </div>
    </div>
  )
}
