import {Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack, TextField} from "@mui/material"
import {zodResolver} from "@hookform/resolvers/zod"
import {useState} from "react"
import {useForm} from "react-hook-form"
import {useRecordActualArrival, useRecordActualDeparture} from "../../hooks/useActualTimes.ts"
import type {ActualTimeFormData, DelayKind, Flight} from "../../model/Flight.ts"
import {actualTimeFormSchema} from "../../model/schemas.ts"
import {errorMessage} from "../../utils/errorMessage.ts"
import {formatDay, formatTime, fromInputValue, timeZoneLabel, toInputValue} from "../../utils/time.ts"

interface ActualTimeDialogProps {
    flight: Flight
    kind: DelayKind
    onClose: () => void
}

export function ActualTimeDialog({flight, kind, onClose}: ActualTimeDialogProps) {
    const {recordActualDeparture, isPending: isDeparting, error: departureError} = useRecordActualDeparture(flight.id)
    const {recordActualArrival, isPending: isLanding, error: arrivalError} = useRecordActualArrival(flight.id)
    const error = departureError ?? arrivalError
    // the moment the dialog opened, most of the time the planner records it right when it happens
    const [openedAt] = useState(() => toInputValue(new Date()))

    const {register, handleSubmit, formState: {errors}} = useForm<ActualTimeFormData>({
        resolver: zodResolver(actualTimeFormSchema),
        mode: "onTouched",
        defaultValues: {time: openedAt},
    })

    const isDeparture = kind === "DEPARTURE"
    const movement = isDeparture ? "departure" : "arrival"
    const estimated = isDeparture ? flight.etd : flight.eta

    function onSubmit(values: ActualTimeFormData) {
        // on an error the dialog stays open, so the planner keeps the time and can register a delay first
        const time = fromInputValue(values.time)
        if (isDeparture) {
            recordActualDeparture(time, {onSuccess: onClose})
        } else {
            recordActualArrival(time, {onSuccess: onClose})
        }
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="xs">
            <DialogTitle>Record actual {movement}</DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <DialogContent sx={{pt: 1}}>
                    <Stack spacing={2}>
                        <DialogContentText>
                            Expected {movement}: {formatTime(estimated)} {formatDay(estimated)}. Enter the time in {timeZoneLabel}.
                        </DialogContentText>
                        <TextField label={`Actual ${movement}`} type="datetime-local" {...register("time")}
                                   error={!!errors.time} helperText={errors.time?.message}
                                   slotProps={{inputLabel: {shrink: true}, htmlInput: {max: openedAt}}}/>
                        {error && <Alert severity="error">{errorMessage(error, `The actual ${movement} could not be saved.`)}</Alert>}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" loading={isDeparting || isLanding}>
                        Record {movement}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}
