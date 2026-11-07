import {Typography} from "@mui/material"
import type {Load} from "../../model/Load.ts"
import {formatDay, formatTime, timeZoneLabel} from "../../utils/time.ts"

interface LoadingWindowProps {
    load: Load
    // when the load came from the backend, windowOpen is true or false at that moment
    loadedAt: number
}

// one line that says whether the planner can still change the load, and until when
export function LoadingWindow({load, loadedAt}: LoadingWindowProps) {
    if (load.loadFinal) {
        return <Typography sx={{color: "success.main"}}>The load is final, it can no longer change.</Typography>
    }
    if (load.departed) {
        return <Typography sx={{color: "text.secondary"}}>The flight has departed, the load can no longer change.</Typography>
    }
    if (load.windowOpen) {
        return (
            <Typography sx={{color: "success.main"}}>
                Loading window open, closes at {at(load.windowCloses)}.
            </Typography>
        )
    }
    if (Date.parse(load.windowOpens) > loadedAt) {
        return (
            <Typography sx={{color: "text.secondary"}}>
                Loading window opens at {at(load.windowOpens)}, ULDs can get a position from then on.
            </Typography>
        )
    }
    return (
        <Typography sx={{color: "warning.main"}}>
            Loading window closed at {at(load.windowCloses)}, the load can no longer change.
        </Typography>
    )
}

function at(instant: string) {
    return `${formatTime(instant)} ${formatDay(instant)} (${timeZoneLabel})`
}
