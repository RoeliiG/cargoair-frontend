import {useQuery} from "@tanstack/react-query"
import {getFloorPlan, getLoad} from "../services/load.ts"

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

