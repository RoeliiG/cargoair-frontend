import {useQuery} from "@tanstack/react-query"
import {getDelayCodes} from "../services/delayCodes.ts"

export function useDelayCodes() {
    // the IATA list never changes while the app runs
    const {isError, error, data: delayCodes, refetch} = useQuery({
        queryKey: ["delayCodes"],
        queryFn: getDelayCodes,
        staleTime: Infinity,
    })
    return {isError, error, delayCodes, refetch}
}
