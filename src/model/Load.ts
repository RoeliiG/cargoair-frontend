export type CheckKind = "HARD" | "SOFT"

export type Side = "LEFT" | "RIGHT" | "MIDDLE"

// position is null while the uld is not on the deck, blockedBy holds the codes of the ulds in its way
export interface LoadUld {
    code: string
    weight: number
    weightUnit: string
    destination: string
    position: string | null
    blockedBy: string[]
}

// reason is empty when the check passed
export interface CheckResult {
    name: string
    kind: CheckKind
    passed: boolean
    reason: string
}

// all times are ISO strings in UTC, as the backend sends them
export interface Load {
    flightId: string
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    destination: string
    std: string
    etd: string
    departed: boolean
    loadFinal: boolean
    windowOpens: string
    windowCloses: string
    windowOpen: boolean
    ulds: LoadUld[]
    report: CheckResult[]
}

export interface DeckPosition {
    code: string
    side: Side
}

// the positions nose to tail
export interface FloorPlan {
    positions: DeckPosition[]
    door: string
}
