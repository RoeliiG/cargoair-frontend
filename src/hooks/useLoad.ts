import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query"
import type {Load} from "../model/Load.ts"
import {checkLoad, declareFinal, getFloorPlan, getLoad, givePosition, takeOffDeck} from "../services/load.ts"

export function useLoad(flightId: string) {
    // poll, so bookings that arrive while the planner looks show up without a reload
    const {isPending, isError, isFetching, error, data: load, dataUpdatedAt: loadedAt, refetch} = useQuery({
        queryKey: ["load", flightId],
        queryFn: () => getLoad(flightId),
        refetchInterval: 30_000,
    })
    return {isPending, isError, isFetching, error, load, loadedAt, refetch}
}

export function useFloorPlan() {
    // the deck of the aircraft never changes while the app runs
    const {isPending, isError, error, data: floorPlan, refetch} = useQuery({
        queryKey: ["floorPlan"],
        queryFn: getFloorPlan,
        staleTime: Infinity,
    })
    return {isPending, isError, error, floorPlan, refetch}
}

interface NewPosition {
    code: string
    position: string
}

// every change answers with the new load, checks included, so the screen shows it right away
function useShowNewLoad(flightId: string) {
    const queryClient = useQueryClient()
    return async (load: Load) => {
        // stop a poll that started before the change, else its old answer comes in after it
        await queryClient.cancelQueries({queryKey: ["load", flightId]})
        queryClient.setQueryData(["load", flightId], load)
    }
}

export function useGivePosition(flightId: string) {
    const showNewLoad = useShowNewLoad(flightId)
    const {mutate, isPending} = useMutation({
        mutationFn: ({code, position}: NewPosition) => givePosition(flightId, code, position),
        onSuccess: showNewLoad,
    })
    return {isPending, givePosition: mutate}
}

export function useTakeOffDeck(flightId: string) {
    const showNewLoad = useShowNewLoad(flightId)
    const {mutate, isPending} = useMutation({
        mutationFn: (code: string) => takeOffDeck(flightId, code),
        onSuccess: showNewLoad,
    })
    return {isPending, takeOffDeck: mutate}
}

export function useCheckLoad(flightId: string) {
    const showNewLoad = useShowNewLoad(flightId)
    const {mutate, isPending} = useMutation({
        mutationFn: () => checkLoad(flightId),
        onSuccess: showNewLoad,
    })
    return {isPending, checkLoad: mutate}
}

export function useDeclareFinal(flightId: string) {
    const showNewLoad = useShowNewLoad(flightId)
    const {mutate, isPending} = useMutation({
        mutationFn: (confirmedWarnings: string[]) => declareFinal(flightId, confirmedWarnings),
        onSuccess: showNewLoad,
    })
    return {isPending, declareFinal: mutate}
}
