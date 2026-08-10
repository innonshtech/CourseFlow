export function getFriendlyErrorMessage(error: any): string {
  if (!error) return "An unexpected error occurred. Please try again.";

  if (error.code === "ECONNABORTED" || error.message?.includes("timeout")) {
    return "The request timed out. Please check your internet connection and try again.";
  }

  if (error.response) {
    const status = error.response.status;
    const msg = error.response.data?.message;

    if (status === 401) {
      return "Your session has expired. Please sign in to continue.";
    }
    if (status === 403) {
      return "You don't have permission to perform this action.";
    }
    if (status === 404) {
      return "The requested content or page is unavailable.";
    }
    if (status === 500) {
      return "Our server encountered an issue. Please try again in a few moments.";
    }
    if (msg) return msg;
  }

  if (error.message === "Network Error") {
    return "Couldn't connect to the server. Please check your internet connection.";
  }

  return error.message || "Something went wrong. Please try again.";
}
