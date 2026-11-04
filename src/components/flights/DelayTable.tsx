import {Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material"
import type {Delay} from "../../model/Flight.ts"
import {useDelayCodes} from "../../hooks/useDelayCodes.ts"

export function DelayTable({delays}: { delays: Delay[] }) {
    const {delayCodes} = useDelayCodes()

    function codeName(code: number) {
        return delayCodes?.find(delayCode => delayCode.code === code)?.description
    }

    if (delays.length === 0) {
        return (
            <Typography sx={{color: "text.secondary", p: 2}}>
                No delays registered, so the expected times are the scheduled times.
            </Typography>
        )
    }

    return (
        <Table size="small">
            <TableHead>
                <TableRow>
                    <TableCell>On</TableCell>
                    <TableCell align="right">Minutes</TableCell>
                    <TableCell>Reason</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {delays.map(delay => (
                    <TableRow key={delay.delayId}>
                        <TableCell sx={{verticalAlign: "top"}}>
                            {delay.kind === "DEPARTURE" ? "Departure" : "Arrival"}
                        </TableCell>
                        <TableCell align="right" sx={{verticalAlign: "top", fontVariantNumeric: "tabular-nums"}}>
                            {delay.minutes}
                        </TableCell>
                        <TableCell>
                            {delay.description}
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                IATA {delay.code}: {codeName(delay.code)}
                            </Typography>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
