import {Box, Button, Chip, Divider, LinearProgress, Skeleton, Stack, Typography} from "@mui/material"
import {isAxiosError} from "axios"
import {useState} from "react"
import {Link, useParams} from "react-router"
import {ErrorState} from "../components/ui/ErrorState.tsx"
import {ActualTimeDialog} from "../components/flights/ActualTimeDialog.tsx"
import {DelayPanel} from "../components/flights/DelayPanel/DelayPanel.tsx"
import {FlightStateChip} from "../components/flights/FlightStateChip.tsx"
import {LoadCard} from "../components/load/LoadCard.tsx"
import {MovementPanel} from "../components/flights/MovementPanel.tsx"
import {useDelayCodes} from "../hooks/useDelayCodes.ts"
import {useFlight} from "../hooks/useFlights.ts"
import {useRoles} from "../hooks/useRoles.ts"
import {canRecordActualTime, type DelayKind} from "../model/Flight.ts"
import {errorMessage} from "../utils/errorMessage.ts"
import {formatDate} from "../utils/time.ts"

export function FlightDetailPage() {
    const {id = ""} = useParams()
    const {isPending, isError, isFetching, error, flight, refetch} = useFlight(id)
    const {delayCodes} = useDelayCodes()
    const [recording, setRecording] = useState<DelayKind | null>(null)
    const {isFlightPlanner} = useRoles()

    // a failed poll keeps the flight on screen, the next poll tries again
    if (isError && !flight) {
        // 400: the id in the URL is not a valid id, for the user that is the same as not found
        const status = isAxiosError(error) ? error.response?.status : undefined
        const notFound = status === 404 || status === 400
        return (
            <Stack spacing={2} sx={{alignItems: "flex-start"}}>
                {notFound ? (
                    <Typography>This flight does not exist (any more).</Typography>
                ) : (
                    <Box sx={{alignSelf: "stretch"}}>
                        <ErrorState message={errorMessage(error, "The flight could not be loaded.")} onRetry={refetch}/>
                    </Box>
                )}
                <Button component={Link} to="/flights">Back to the flights</Button>
            </Stack>
        )
    }

    if (isPending || !flight) {
        return (
            <Stack spacing={3}>
                <Skeleton variant="text" width={220} height={56}/>
                <Stack direction={{xs: "column", md: "row"}} spacing={2}>
                    <Skeleton variant="rounded" height={220} sx={{flex: 1}}/>
                    <Skeleton variant="rounded" height={220} sx={{flex: 1}}/>
                </Stack>
                <Skeleton variant="rounded" height={120}/>
            </Stack>
        )
    }

    return (
        <Stack spacing={3}>
            <Box>
                <Button component={Link} to={`/flights?date=${flight.scheduledDepartureDate}`} size="small"
                        sx={{ml: -1, mb: 1}}>
                    ← Flights on {formatDate(flight.scheduledDepartureDate)}
                </Button>
                <Stack direction="row" spacing={2} sx={{alignItems: "center", flexWrap: "wrap"}}>
                    <Typography variant="h4" component="h1" sx={{fontWeight: 600}}>{flight.flightNumber}</Typography>
                    <FlightStateChip state={flight.state}/>
                    <Chip size="small" variant="outlined" label={`Aircraft ${flight.aircraftRegistration}`}/>
                </Stack>
            </Box>

            <LinearProgress sx={{visibility: isFetching ? "visible" : "hidden"}}/>

            <Stack direction={{xs: "column", md: "row"}} spacing={2}>
                <MovementPanel title="Departure" airport={flight.departureAirport} scheduled={flight.std}
                               estimated={flight.etd} actual={flight.atd} notYet="Not departed yet">
                    <Divider sx={{my: 2}}/>
                    <Typography variant="body2" sx={{color: flight.finalLoadReceived ? "success.main" : "text.secondary"}}>
                        {flight.finalLoadReceived
                            ? "Final load received"
                            : "Final load not received yet, the flight cannot depart before it is"}
                    </Typography>
                    {canRecordActualTime(flight, "DEPARTURE") && (isFlightPlanner ? (
                        <Button variant="outlined" onClick={() => setRecording("DEPARTURE")} sx={{mt: 2}}>
                            Record actual departure
                        </Button>
                    ) : (
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 2}}>
                            Only a flight planner can record the actual departure
                        </Typography>
                    ))}
                </MovementPanel>
                <MovementPanel title="Arrival" airport={flight.arrivalAirport} scheduled={flight.sta}
                               estimated={flight.eta} actual={flight.ata} notYet="Not landed yet">
                    {flight.state === "SCHEDULED" && (
                        <>
                            <Divider sx={{my: 2}}/>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                The arrival can be recorded once the flight has departed
                            </Typography>
                        </>
                    )}
                    {canRecordActualTime(flight, "ARRIVAL") && (
                        <>
                            <Divider sx={{my: 2}}/>
                            {isFlightPlanner ? (
                                <Button variant="outlined" onClick={() => setRecording("ARRIVAL")}>
                                    Record actual arrival
                                </Button>
                            ) : (
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    Only a flight planner can record the actual arrival
                                </Typography>
                            )}
                        </>
                    )}
                </MovementPanel>
            </Stack>

            <DelayPanel flight={flight} delayCodes={delayCodes}/>

            <LoadCard flightId={flight.id}/>

            {/* rendered only while open, so the time starts at "now" every time */}
            {recording && <ActualTimeDialog flight={flight} kind={recording} onClose={() => setRecording(null)}/>}
        </Stack>
    )
}
