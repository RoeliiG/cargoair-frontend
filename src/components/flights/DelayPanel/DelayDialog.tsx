import {Dialog, DialogTitle} from "@mui/material"
import {useAddDelay, useChangeDelay} from "../../../hooks/useDelays.ts"
import type {DelayCode} from "../../../model/DelayCode.ts"
import type {Delay, DelayFormData, DelayKind} from "../../../model/Flight.ts"
import {errorMessage} from "../../../utils/errorMessage.ts"
import {DelayForm} from "./DelayForm.tsx"

interface DelayDialogProps {
    flightId: string
    // no delay: register a new one
    delay?: Delay
    kinds: DelayKind[]
    delayCodes: DelayCode[]
    onClose: () => void
}

export function DelayDialog({flightId, delay, kinds, delayCodes, onClose}: DelayDialogProps) {
    const {addDelay, isPending: isAdding, error: addError} = useAddDelay(flightId)
    const {changeDelay, isPending: isChanging, error: changeError} = useChangeDelay(flightId)
    const error = addError ?? changeError

    function handleSubmit(values: DelayFormData) {
        // on an error the dialog stays open, so the planner keeps what was typed
        if (delay) {
            const change = {minutes: values.minutes, description: values.description}
            changeDelay({delayId: delay.delayId, change}, {onSuccess: onClose})
        } else {
            addDelay(values, {onSuccess: onClose})
        }
    }

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm">
            <DialogTitle>{delay ? "Correct delay" : "Register delay"}</DialogTitle>
            <DelayForm defaultValues={delay ?? {kind: kinds[0], description: ""}} kinds={delay ? [delay.kind] : kinds}
                       delayCodes={delayCodes} isChange={!!delay} isPending={isAdding || isChanging}
                       serverError={error ? errorMessage(error, "The delay could not be saved.") : undefined}
                       onSubmit={handleSubmit} onCancel={onClose}/>
        </Dialog>
    )
}
