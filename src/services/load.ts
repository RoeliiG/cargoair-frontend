import {backend} from "../lib/backend.ts"
import type {FloorPlan, Load} from "../model/Load.ts"

export async function getLoad(flightId: string) {
    const response = await backend.get<Load>(`/flights/${flightId}/load`)
    return response.data
}

export async function getFloorPlan() {
    const response = await backend.get<FloorPlan>("/floor-plans/b747-400f")
    return response.data
}

export async function givePosition(flightId: string, code: string, position: string) {
    const response = await backend.put<Load>(`/flights/${flightId}/load/ulds/${code}/position`, {position})
    return response.data
}

export async function takeOffDeck(flightId: string, code: string) {
    const response = await backend.delete<Load>(`/flights/${flightId}/load/ulds/${code}/position`)
    return response.data
}

export async function checkLoad(flightId: string) {
    const response = await backend.post<Load>(`/flights/${flightId}/load/check`)
    return response.data
}

// confirmedWarnings: the names of the soft checks that still fail, the planner accepted them
export async function declareFinal(flightId: string, confirmedWarnings: string[]) {
    const response = await backend.post<Load>(`/flights/${flightId}/load/final`, {confirmedWarnings})
    return response.data
}
