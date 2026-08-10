import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { ApiError, ApiResponse } from "@/types/api";

/**
 * Returns a standardized success HTTP response.
 */
export function sendSuccess<T>(
  data: T,
  message: string = "Operation successful",
  statusCode: number = 200
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      error: null,
    },
    { status: statusCode }
  );
}

/**
 * Returns a standardized error HTTP response.
 */
export function sendError(
  message: string = "An error occurred",
  statusCode: number = 500,
  errorDetails: unknown = null
): NextResponse<ApiResponse<null>> {
  return NextResponse.json(
    {
      success: false,
      message,
      data: null,
      error: errorDetails,
    },
    { status: statusCode }
  );
}

/**
 * Handles caught errors uniformly across API Route Handlers.
 */
export function handleApiError(error: unknown): NextResponse<ApiResponse<null>> {
  // Handle custom application ApiErrors
  if (error instanceof ApiError) {
    return sendError(error.message, error.statusCode, error.errorDetails);
  }

  // Handle Zod validation errors
  if (error instanceof ZodError) {
    const formattedErrors = error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return sendError("Validation error", 400, formattedErrors);
  }

  // Handle JSON parsing syntax errors (empty or malformed request bodies)
  if (error instanceof SyntaxError) {
    return sendError("Invalid or empty JSON request body", 400);
  }

  // Fallback for unhandled unexpected errors
  console.error("Unhandled API Error:", error);
  const errorMessage =
    error instanceof Error ? error.message : "Internal Server Error";
  return sendError(errorMessage, 500);
}
