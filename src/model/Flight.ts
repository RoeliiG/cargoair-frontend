import type {z} from "zod"
import type {actualTimeFormSchema, delayFormSchema} from "./schemas.ts"

export const flightStates = ["SCHEDULED", "DEPARTED", "LANDED"] as const

export type FlightState = typeof flightStates[number]

export const flightStateLabels = {SCHEDULED: "Scheduled", DEPARTED: "Departed", LANDED: "Landed"} as const

export type DelayKind = "DEPARTURE" | "ARRIVAL"

export const delayKindLabels = {DEPARTURE: "Departure", ARRIVAL: "Arrival"} as const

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

export type DelayFormData = z.infer<typeof delayFormSchema>

// a delay keeps its kind and code, only the minutes and the description can be corrected
export type DelayChange = Pick<Delay, "minutes" | "description">

// the backend checks the same: departure delays are fixed once departed, arrival delays once landed
export function canChangeDelays(state: FlightState, kind: DelayKind) {
    return kind === "DEPARTURE" ? state === "SCHEDULED" : state !== "LANDED"
}

export type ActualTimeFormData = z.infer<typeof actualTimeFormSchema>

// the backend checks the same: departing needs the final load, landing needs the departure
export function canRecordActualTime(flight: FlightSummary, kind: DelayKind) {
    return kind === "DEPARTURE" ? flight.state === "SCHEDULED" && flight.finalLoadReceived : flight.state === "DEPARTED"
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
