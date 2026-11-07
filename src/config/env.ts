export const env = {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
    keycloakUrl: import.meta.env.VITE_KC_URL || "http://localhost:8180",
    keycloakRealm: import.meta.env.VITE_KC_REALM || "cargoair",
    keycloakClientId: import.meta.env.VITE_KC_CLIENT_ID || "cargoair-frontend",
}
