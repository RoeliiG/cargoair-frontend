import {keepPreviousData, useQuery} from "@tanstack/react-query"
import {getFlight, getFlights} from "../services/flights.ts"
import type {FlightSearch} from "../model/Flight.ts"

export function useFlights(search: FlightSearch) {
    // keepPreviousData: the old list stays visible while a new search loads
    const {isPending, isError, isFetching, data: flights, refetch} = useQuery({
        queryKey: ["flights", search],
        queryFn: () => getFlights(search),
        placeholderData: keepPreviousData,
    })
    return {isPending, isError, isFetching, flights, refetch}
}

export function useFlight(id: string) {
    const {isPending, isError, isFetching, error, data: flight, refetch} = useQuery({
        queryKey: ["flights", id],
        queryFn: () => getFlight(id),
    })
    return {isPending, isError, isFetching, error, flight, refetch}
}
