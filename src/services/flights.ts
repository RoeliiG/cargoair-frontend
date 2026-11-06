import {backend} from "../lib/backend.ts"
import type {DelayChange, DelayFormData, Flight, FlightSearch, FlightSummary} from "../model/Flight.ts"

export async function getFlights(search: FlightSearch) {
    const response = await backend.get<FlightSummary[]>("/flights", {params: search})
    return response.data
}

export async function getFlight(id: string) {
    const response = await backend.get<Flight>(`/flights/${id}`)
    return response.data
}

export async function addDelay(flightId: string, delay: DelayFormData) {
    const response = await backend.post<Flight>(`/flights/${flightId}/delays`, delay)
    return response.data
}

export async function changeDelay(flightId: string, delayId: string, change: DelayChange) {
    const response = await backend.put<Flight>(`/flights/${flightId}/delays/${delayId}`, change)
    return response.data
}

export async function removeDelay(flightId: string, delayId: string) {
    const response = await backend.delete<Flight>(`/flights/${flightId}/delays/${delayId}`)
    return response.data
}

export async function recordActualDeparture(flightId: string, atd: string) {
    const response = await backend.post<Flight>(`/flights/${flightId}/actual-departure`, {atd})
    return response.data
}

export async function recordActualArrival(flightId: string, ata: string) {
    const response = await backend.post<Flight>(`/flights/${flightId}/actual-arrival`, {ata})
    return response.data
}
