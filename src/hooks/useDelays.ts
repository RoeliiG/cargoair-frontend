import {useMutation, useQueryClient} from "@tanstack/react-query"
import {addDelay, changeDelay, removeDelay} from "../services/flights.ts"
import type {DelayChange, DelayFormData} from "../model/Flight.ts"

// a delay moves ETD/ETA, so both the flight and the flight list have to be fetched again
export function useAddDelay(flightId: string) {
    const queryClient = useQueryClient()
    const {mutate, isPending, error} = useMutation({
        mutationFn: (delay: DelayFormData) => addDelay(flightId, delay),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })
    return {addDelay: mutate, isPending, error}
}

export function useChangeDelay(flightId: string) {
    const queryClient = useQueryClient()
    const {mutate, isPending, error} = useMutation({
        mutationFn: ({delayId, change}: { delayId: string, change: DelayChange }) =>
            changeDelay(flightId, delayId, change),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })
    return {changeDelay: mutate, isPending, error}
}

export function useRemoveDelay(flightId: string) {
    const queryClient = useQueryClient()
    const {mutate, isPending, error, reset} = useMutation({
        mutationFn: (delayId: string) => removeDelay(flightId, delayId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })
    return {removeDelay: mutate, isPending, error, reset}
}
