import {useSearchParams} from "react-router"
import {z} from "zod"
import {type FlightSearch, isFlightState} from "../model/Flight.ts"
import {todayInBrussels} from "../utils/time.ts"

// z.iso.date also refuses dates that do not exist, like 2026-13-45
const dateSchema = z.iso.date()

// the search lives in the URL, so a reload or a shared link shows the same flights
export function useFlightSearchParams() {
    const [params, setParams] = useSearchParams()

    const date = dateSchema.safeParse(params.get("date"))
    const state = params.get("state")
    const search: FlightSearch = {
        date: date.success ? date.data : todayInBrussels(),
        flightNumber: params.get("flightNumber") ?? undefined,
        departureAirport: params.get("departureAirport") ?? undefined,
        arrivalAirport: params.get("arrivalAirport") ?? undefined,
        state: isFlightState(state) ? state : undefined,
    }

    function applySearch(next: FlightSearch) {
        const nextParams = new URLSearchParams()
        for (const [key, value] of Object.entries(next)) {
            if (value) {
                nextParams.set(key, value)
            }
        }
        setParams(nextParams)
    }

    return {search, applySearch}
}
