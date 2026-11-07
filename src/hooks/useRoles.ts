import {useContext} from "react"
import {SecurityContext} from "../context/SecurityContext.ts"

// the role names live here only; the backend checks the same roles again
export function useRoles() {
    const {loggedInUser} = useContext(SecurityContext)
    const roles = loggedInUser?.roles ?? []
    return {
        isFlightPlanner: roles.includes("flight_planner"),
        isLoadPlanner: roles.includes("load_planner"),
        isAdmin: roles.includes("admin"),
    }
}
