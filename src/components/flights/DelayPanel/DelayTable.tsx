import {Button, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material"
import type {DelayCode} from "../../../model/DelayCode.ts"
import {type Delay, type DelayKind, delayKindLabels} from "../../../model/Flight.ts"

interface DelayTableProps {
    delays: Delay[]
    delayCodes?: DelayCode[]
    editableKinds: DelayKind[]
    onEdit: (delay: Delay) => void
    onRemove: (delay: Delay) => void
}

export function DelayTable({delays, delayCodes, editableKinds, onEdit, onRemove}: DelayTableProps) {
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
                            {delayKindLabels[delay.kind]}
                        </TableCell>
                        <TableCell align="right" sx={{verticalAlign: "top", fontVariantNumeric: "tabular-nums"}}>
                            {delay.minutes}
                        </TableCell>
                        <TableCell>
                            {delay.description}
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                IATA {delay.code}: {codeName(delay.code)}
                            </Typography>
                            {editableKinds.includes(delay.kind) && (
                                <Stack direction="row" spacing={1} sx={{mt: 0.5, ml: -1}}>
                                    <Button size="small" onClick={() => onEdit(delay)}>Edit</Button>
                                    <Button size="small" color="error" onClick={() => onRemove(delay)}>Remove</Button>
                                </Stack>
                            )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
