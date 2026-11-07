import {createContext} from "react"
import type {User} from "../model/User.ts"

export interface SecurityContextValue {
    // false until Keycloak answered whether the browser is still logged in
    isInitialised: boolean
    isAuthenticated: boolean
    loggedInUser?: User
    login: () => void
    logout: () => void
}

export const SecurityContext = createContext<SecurityContextValue>({
    isInitialised: false,
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
})
