import {useMutation, useQueryClient} from "@tanstack/react-query"
import {recordActualArrival, recordActualDeparture} from "../services/flights.ts"

// an actual time changes the state of the flight, so the flight and the flight list are fetched again
export function useRecordActualDeparture(flightId: string) {
    const queryClient = useQueryClient()
    const {mutate, isPending, error} = useMutation({
        mutationFn: (atd: string) => recordActualDeparture(flightId, atd),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })
    return {recordActualDeparture: mutate, isPending, error}
}

export function useRecordActualArrival(flightId: string) {
    const queryClient = useQueryClient()
    const {mutate, isPending, error} = useMutation({
        mutationFn: (ata: string) => recordActualArrival(flightId, ata),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })
    return {recordActualArrival: mutate, isPending, error}
}
