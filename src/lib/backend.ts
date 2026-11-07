import axios from "axios"
import {env} from "../config/env.ts"

export const backend = axios.create({baseURL: env.apiBaseUrl})

// only on our own instance, not on axios.defaults: the token must never go to another server
export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        backend.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
        removeAccessTokenFromAuthHeader()
    }
}

export function removeAccessTokenFromAuthHeader() {
    delete backend.defaults.headers.common["Authorization"]
}
