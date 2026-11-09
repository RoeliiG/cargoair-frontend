import {keepPreviousData, useQuery} from "@tanstack/react-query"
import {getFlight, getFlights} from "../services/flights.ts"
import type {FlightSearch} from "../model/Flight.ts"

export function useFlights(search: FlightSearch) {
    // keepPreviousData: the old list stays visible while a new search loads
    // poll, so delays registered by another planner show up without a reload
    const {isPending, isError, isFetching, error, data: flights, refetch} = useQuery({
        queryKey: ["flights", search],
        queryFn: () => getFlights(search),
        placeholderData: keepPreviousData,
        refetchInterval: 30_000,
    })
    return {isPending, isError, isFetching, error, flights, refetch}
}

export function useFlight(id: string) {
    // poll, so delays and actual times registered elsewhere show up without a reload
    const {isPending, isError, isFetching, error, data: flight, refetch} = useQuery({
        queryKey: ["flights", id],
        queryFn: () => getFlight(id),
        refetchInterval: 30_000,
    })
    return {isPending, isError, isFetching, error, flight, refetch}
}
