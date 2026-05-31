type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

interface ApiOptions {
  method?: HttpMethod
  body?: unknown
  headers?: Record<string, string>
  params?: Record<string, string>
  timeout?: number
}

interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

class ApiError extends Error {
  status: number
  data: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.data = data
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.fintech-platform.com/v1"

let authToken: string | null = null

export function setAuthToken(token: string | null) {
  authToken = token
  if (token) {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", token)
    }
  } else {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
    }
  }
}

export function getAuthToken(): string | null {
  if (authToken) return authToken
  if (typeof window !== "undefined") {
    authToken = localStorage.getItem("auth_token")
  }
  return authToken
}

async function request<T>(endpoint: string, options: ApiOptions = {}): Promise<ApiResponse<T>> {
  const { method = "GET", body, headers = {}, params, timeout = 30000 } = options

  const token = getAuthToken()
  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...headers,
  }

  if (token) {
    requestHeaders["Authorization"] = `Bearer ${token}`
  }

  let url = `${BASE_URL}${endpoint}`
  if (params) {
    const searchParams = new URLSearchParams(params)
    url += `?${searchParams.toString()}`
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    const responseData = await response.json()

    if (!response.ok) {
      throw new ApiError(
        responseData.message || `Request failed with status ${response.status}`,
        response.status,
        responseData
      )
    }

    return {
      data: responseData.data ?? responseData,
      message: responseData.message,
      status: response.status,
    }
  } catch (error) {
    clearTimeout(timeoutId)
    if (error instanceof ApiError) throw error
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError("Request timed out", 408)
    }
    throw new ApiError("Network error. Please check your connection.", 0)
  }
}

export const api = {
  get: <T>(endpoint: string, options?: Omit<ApiOptions, "method">) =>
    request<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, options?: Omit<ApiOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "POST", body }),

  put: <T>(endpoint: string, body?: unknown, options?: Omit<ApiOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "PUT", body }),

  patch: <T>(endpoint: string, body?: unknown, options?: Omit<ApiOptions, "method" | "body">) =>
    request<T>(endpoint, { ...options, method: "PATCH", body }),

  delete: <T>(endpoint: string, options?: Omit<ApiOptions, "method">) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
}

export { ApiError }
