import {Chip} from "@mui/material"
import {type FlightState, flightStateLabels} from "../../model/Flight.ts"

const colors = {SCHEDULED: "default", DEPARTED: "info", LANDED: "success"} as const

export function FlightStateChip({state}: { state: FlightState }) {
    return <Chip label={flightStateLabels[state]} color={colors[state]} size="small" variant="outlined"/>
}
