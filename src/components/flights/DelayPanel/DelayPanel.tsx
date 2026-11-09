import {Box, Button, Paper, Stack, Typography} from "@mui/material"
import {useState} from "react"
import {useDelayCodes} from "../../../hooks/useDelayCodes.ts"
import {useRemoveDelay} from "../../../hooks/useDelays.ts"
import {useRoles} from "../../../hooks/useRoles.ts"
import {canChangeDelays, type Delay, type DelayKind, delayKindLabels, type Flight} from "../../../model/Flight.ts"
import {errorMessage} from "../../../utils/errorMessage.ts"
import {ConfirmDialog} from "../../ui/ConfirmDialog.tsx"
import {ErrorState} from "../../ui/ErrorState.tsx"
import {DelayDialog} from "./DelayDialog.tsx"
import {DelayTable} from "./DelayTable.tsx"

const delayKinds: DelayKind[] = ["DEPARTURE", "ARRIVAL"]

interface DelayPanelProps {
    flight: Flight
}

export function DelayPanel({flight}: DelayPanelProps) {
    const {isError: codesFailed, error: codesError, delayCodes, refetch: refetchCodes} = useDelayCodes()
    const [isRegistering, setIsRegistering] = useState(false)
    const [editing, setEditing] = useState<Delay | null>(null)
    const [removing, setRemoving] = useState<Delay | null>(null)
    const {removeDelay, isPending: isRemoving, error: removeError, reset: resetRemove} = useRemoveDelay(flight.id)
    const {isFlightPlanner} = useRoles()

    // the other roles only look at the delays, the backend refuses their changes too
    const editableKinds = isFlightPlanner ? delayKinds.filter(kind => canChangeDelays(flight.state, kind)) : []
    const hasDepartureDelays = flight.delays.some(delay => delay.kind === "DEPARTURE")

    function closeRemove() {
        resetRemove()
        setRemoving(null)
    }

    return (
        <Paper variant="outlined">
            <Stack direction="row" spacing={2} sx={{px: 2, pt: 2, justifyContent: "space-between", alignItems: "flex-start"}}>
                <Box>
                    <Typography variant="h6" component="h2">Delays</Typography>
                    {hasDepartureDelays && editableKinds.includes("DEPARTURE") && (
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            A departure delay also moves the expected arrival.
                        </Typography>
                    )}
                    {isFlightPlanner && flight.state === "DEPARTED" && (
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            The flight has departed: departure delays are fixed, arrival delays can still change.
                        </Typography>
                    )}
                    {isFlightPlanner && flight.state === "LANDED" && (
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            The flight has landed: its delays can no longer change.
                        </Typography>
                    )}
                </Box>
                {editableKinds.length > 0 && (
                    <Button variant="outlined" onClick={() => setIsRegistering(true)} disabled={!delayCodes}
                            sx={{flexShrink: 0}}>
                        Register delay
                    </Button>
                )}
            </Stack>

            {codesFailed && (
                <Box sx={{px: 2, pt: 2}}>
                    <ErrorState message={errorMessage(codesError, "The delay codes could not be loaded.")}
                                onRetry={refetchCodes}/>
                </Box>
            )}

            <DelayTable delays={flight.delays} delayCodes={delayCodes} editableKinds={editableKinds}
                        onEdit={setEditing} onRemove={setRemoving}/>

            {/* rendered only while open, so every dialog starts with a fresh form and no old error */}
            {delayCodes && (isRegistering || editing) && (
                <DelayDialog flightId={flight.id} delay={editing ?? undefined} kinds={editableKinds}
                             delayCodes={delayCodes} onClose={() => {
                    setIsRegistering(false)
                    setEditing(null)
                }}/>
            )}
            {removing && (
                <ConfirmDialog title="Remove delay"
                               message={`Remove the ${removing.minutes} minute ${delayKindLabels[removing.kind].toLowerCase()} delay "${removing.description}"? The expected times move back.`}
                               confirmLabel="Remove" isPending={isRemoving}
                               error={removeError ? errorMessage(removeError, "The delay could not be removed.") : undefined}
                               onConfirm={() => removeDelay(removing.delayId, {onSuccess: closeRemove})}
                               onClose={closeRemove}/>
            )}
        </Paper>
    )
}
