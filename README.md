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

## Usability tests

### Test 1: finding a flight

- Task: find flight HJ301 of tomorrow from BRU
- Tested with: automated browser walkthrough at 1440, 1024 and 390 px
- Feedback: the task was finished every time. The only shortcut next to the date was "Today", so tomorrow had to be entered by hand. At 1024 px the date field cut off the year.
- Actions: added previous and next day buttons next to the date and gave the date field a minimum width.

### Test 2: registering a delay

- Task: register a 20 minute departure delay with code 93
- Tested with: automated browser walkthrough at 1440, 1024 and 390 px
- Feedback: the task was finished every time. Typing 93 filters the delay codes, "Departure" is already selected and the screen says that a departure delay also moves the expected arrival.
- Actions: no change needed.

### Test 3: giving a ULD a position

- Task: give an unplaced ULD a position and move it to another position
- Tested with: automated browser walkthrough at 1440, 1024 and 390 px
- Feedback: the task was finished every time. The hint on the deck did not say how to move a ULD that already has a position. On a phone the list of unplaced ULDs is below the deck, so picking and placing needs scrolling.
- Actions: added to the hint that a ULD is moved by tapping it on the deck first. The phone layout is not changed yet.

