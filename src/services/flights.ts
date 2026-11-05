import {backend} from "../lib/backend.ts"
import type {Flight, FlightSearch, FlightSummary} from "../model/Flight.ts"

export async function getFlights(search: FlightSearch) {
    const response = await backend.get<FlightSummary[]>("/flights", {params: search})
    return response.data
}

export async function getFlight(id: string) {
    const response = await backend.get<Flight>(`/flights/${id}`)
    return response.data
}
