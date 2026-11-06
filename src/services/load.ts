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
