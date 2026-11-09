# CargoAir Frontend

## Challenges & Accomplishments

### Challenges

- **The deck.** The floor plan comes from the backend and had to become a top view that also works on a phone, with the door, the blocked ULDs and a clear way to pick and place.
- **Times.** The backend works in UTC and the planners in Brussels time. Entering a time had to stay correct on the nights the clocks change, whatever time zone the browser is in.
- **Data that changes while you look at it.** With polling, a screen must keep showing its data during a refresh and still say when a refresh failed.
- **Login.** Keycloak with PKCE had to work with a page reload, token refresh and React StrictMode, which runs effects twice.

### What we are most proud of

- The deck shows the load, the blocked ULDs and the results of the checks together, and they update after every change.
- The search lives in the URL, so a view can be shared and the back button works.
- When the backend refuses something, the planner sees the reason and keeps what was entered.

---

## ✅ Finished Features

### Everyone

- [x] Login and logout with Keycloak
- [x] Flight list that opens on today's flights
- [x] Searching by flight number, date, departure airport, arrival airport and state
- [x] Previous and next day buttons next to the date
- [x] Flight page with the schedule, delays, estimated and actual times and the load
- [x] All times in Brussels time, and every screen says so
- [x] Loading, empty and error states on every screen
- [x] The flight list, an open flight and the load refresh themselves every 30 seconds

### Flight planner

- [x] Registering, correcting and removing delays, with the delay code chosen from the IATA list
- [x] Recording the actual departure and arrival

### Load planner

- [x] Top view of the deck with its positions and cargo door
- [x] Seeing whether the loading window is open and when it closes
- [x] Giving a ULD a position, moving it and taking it off the deck
- [x] Load checks after every change and on demand, on the deck which ULD is blocked by which
- [x] Declaring the load final after a confirmation that names the warnings, then a read-only deck

### Access

- [x] Actions a role may not use are not offered, and the backend refuses them too

---

## ❌ Unfinished / Planned Features

- [ ] On a phone, the list of unplaced ULDs above the deck, so picking and placing needs no scrolling
- [ ] Saying since when the data may be out of date when polling fails
- [ ] Autoload: proposing positions for the whole load
- [ ] A day chart with all flights of a day on a timeline

---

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
