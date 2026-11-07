import {Box, Paper, Stack, Typography} from "@mui/material"
import type {ReactNode} from "react"
import {formatDay, formatTime, minutesBetween, timeZoneLabel} from "../../utils/time.ts"

interface MovementPanelProps {
    title: string
    airport: string
    scheduled: string
    estimated: string
    actual: string | null
    notYet: string
    children?: ReactNode
}

// one side of the flight: the departure or the arrival with its times
export function MovementPanel({title, airport, scheduled, estimated, actual, notYet, children}: MovementPanelProps) {
    const delay = minutesBetween(scheduled, estimated)

    return (
        <Paper variant="outlined" sx={{p: 2.5, flex: 1}}>
            <Typography variant="overline" sx={{color: "text.secondary"}}>{title} · {timeZoneLabel}</Typography>
            <Typography variant="h5" component="p" sx={{fontWeight: 600, mb: 2}}>{airport}</Typography>
            <Stack spacing={1.5}>
                <TimeRow label="Scheduled" time={scheduled}/>
                {delay !== 0 && (
                    <TimeRow label="Expected" time={estimated} note={`+${delay} min`} color="warning.main"/>
                )}
                {actual ? (
                    <TimeRow label="Actual" time={actual}/>
                ) : (
                    <Box>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>Actual</Typography>
                        <Typography sx={{color: "text.secondary"}}>{notYet}</Typography>
                    </Box>
                )}
            </Stack>
            {children}
        </Paper>
    )
}

interface TimeRowProps {
    label: string
    time: string
    note?: string
    color?: string
}

function TimeRow({label, time, note, color}: TimeRowProps) {
    return (
        <Box>
            <Typography variant="caption" sx={{color: "text.secondary"}}>{label}</Typography>
            <Typography sx={{color, fontVariantNumeric: "tabular-nums"}}>
                <Box component="span" sx={{fontWeight: 600}}>{formatTime(time)}</Box>
                {" "}{formatDay(time)}
                {note && <Box component="span"> ({note})</Box>}
            </Typography>
        </Box>
    )
}
