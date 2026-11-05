import {isAxiosError} from "axios"

// the backend answers with a ProblemDetail, its detail is written for the user
export function errorMessage(error: unknown, fallback: string) {
    if (isAxiosError(error)) {
        if (!error.response) {
            return "The server cannot be reached. Check your connection and try again."
        }
        const detail = error.response.data?.detail
        if (typeof detail === "string" && detail !== "") {
            return detail
        }
    }
    return fallback
}
