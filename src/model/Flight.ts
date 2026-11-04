export const flightStates = ["SCHEDULED", "DEPARTED", "LANDED"] as const

export type FlightState = typeof flightStates[number]

export const flightStateLabels = {SCHEDULED: "Scheduled", DEPARTED: "Departed", LANDED: "Landed"} as const

export type DelayKind = "DEPARTURE" | "ARRIVAL"

// all times are ISO strings in UTC, as the backend sends them
export interface FlightSummary {
    id: string
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    arrivalAirport: string
    aircraftRegistration: string
    state: FlightState
    std: string
    sta: string
    etd: string
    eta: string
    atd: string | null
    ata: string | null
    finalLoadReceived: boolean
}

export interface Delay {
    delayId: string
    kind: DelayKind
    minutes: number
    code: number
    description: string
}

export interface Flight extends FlightSummary {
    delays: Delay[]
}

export interface FlightSearch {
    date: string
    flightNumber?: string
    departureAirport?: string
    arrivalAirport?: string
    state?: FlightState
}

export function isFlightState(value: string | null): value is FlightState {
    return flightStates.includes(value as FlightState)
}
