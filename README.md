# Cargo Air frontend

React app for the flight planners and load planners of Programming 6.

## Requirements

- Node.js 24 and pnpm
- The backend with its infrastructure and Keycloak running, see the backend README

## Running

```bash
pnpm install
pnpm dev
```

The app runs on http://localhost:5173. The defaults work for local development. To change them, copy `.env.example` to `.env.local`.

## Users

The password is `password` for all of them.

| User | Role | Can do |
|---|---|---|
| `flightplanner` | `flight_planner` | register, change and remove delays, record actual times |
| `loadplanner` | `load_planner` | place ULDs on the deck, check the load, declare it final |
| `admin` | `admin` | read everything, the policy settings have no screen |

## Access checks

- `RouteGuard` sends users who are not logged in to Keycloak.
- `useRoles` hides the actions a role may not use.
- The backend checks the token and the role on every request, so hiding a button is not the protection.

