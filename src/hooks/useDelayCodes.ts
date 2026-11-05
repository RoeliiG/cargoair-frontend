import {useQuery} from "@tanstack/react-query"
import {getDelayCodes} from "../services/delayCodes.ts"

export function useDelayCodes() {
    // the IATA list never changes while the app runs
    const {data: delayCodes} = useQuery({
        queryKey: ["delayCodes"],
        queryFn: getDelayCodes,
        staleTime: Infinity,
    })
    return {delayCodes}
}
