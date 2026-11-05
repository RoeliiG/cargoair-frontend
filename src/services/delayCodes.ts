import {backend} from "../lib/backend.ts"
import type {DelayCode} from "../model/DelayCode.ts"

export async function getDelayCodes() {
    const response = await backend.get<DelayCode[]>("/delay-codes")
    return response.data
}
