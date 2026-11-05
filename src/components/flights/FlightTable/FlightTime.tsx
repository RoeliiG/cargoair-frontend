import {Typography} from "@mui/material"
import {daysBetween, formatTime} from "../../../utils/time.ts"

interface FlightTimeProps {
    scheduled: string
    estimated: string
    actual: string | null
    // the scheduled departure, to show +1 when this time falls on a later local day
    departure: string
}

export function FlightTime({scheduled, estimated, actual, departure}: FlightTimeProps) {
    const delayed = scheduled !== estimated
    const dayOffset = daysBetween(departure, scheduled)

    return (
        <>
            <Typography variant="body2" sx={{fontVariantNumeric: "tabular-nums"}}>
                {formatTime(scheduled)}
                {dayOffset > 0 && <Typography component="sup" variant="caption"> +{dayOffset}</Typography>}
            </Typography>
            {actual ? (
                <Typography variant="caption" sx={{color: "text.secondary"}}>actual {formatTime(actual)}</Typography>
            ) : delayed && (
                <Typography variant="caption" sx={{color: "warning.main"}}>expected {formatTime(estimated)}</Typography>
            )}
        </>
    )
}
