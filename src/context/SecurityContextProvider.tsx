import Keycloak from "keycloak-js"
import {type PropsWithChildren, useEffect, useState} from "react"
import {env} from "../config/env.ts"
import {addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader} from "../lib/backend.ts"
import type {User} from "../model/User.ts"
import {SecurityContext} from "./SecurityContext.ts"

const keycloak = new Keycloak({url: env.keycloakUrl, realm: env.keycloakRealm, clientId: env.keycloakClientId})
// StrictMode runs the effect twice in development, Keycloak can only be initialised once
let isInitCalled = false

export function SecurityContextProvider({children}: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User>()
    const [isInitialised, setIsInitialised] = useState(false)

    useEffect(() => {
        function updateUserFromToken() {
            addAccessTokenToAuthHeader(keycloak.token)
            setLoggedInUser({
                name: keycloak.idTokenParsed?.given_name ?? "",
                roles: keycloak.tokenParsed?.realm_access?.roles ?? [],
            })
        }

        function clearUser() {
            removeAccessTokenFromAuthHeader()
            setLoggedInUser(undefined)
        }

        keycloak.onAuthSuccess = updateUserFromToken
        keycloak.onAuthRefreshSuccess = updateUserFromToken
        keycloak.onAuthLogout = clearUser
        keycloak.onAuthError = clearUser
        keycloak.onTokenExpired = () => keycloak.updateToken().catch(clearUser)

        if (isInitCalled) return
        isInitCalled = true
        keycloak.init({onLoad: "check-sso", pkceMethod: "S256"})
            .catch(clearUser)
            .finally(() => setIsInitialised(true))
    }, [])

    return (
        <SecurityContext.Provider value={{
            isInitialised,
            isAuthenticated: loggedInUser !== undefined,
            loggedInUser,
            login: () => keycloak.login(),
            logout: () => keycloak.logout(),
        }}>
            {children}
        </SecurityContext.Provider>
    )
}
