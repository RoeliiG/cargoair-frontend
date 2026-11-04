import {Box, Button, Divider, LinearProgress, Paper, Skeleton, Stack, Typography} from "@mui/material"
import {isAxiosError} from "axios"
import {Link, useParams} from "react-router"
import {ErrorState} from "../components/common/ErrorState.tsx"
import {DelayTable} from "../components/flights/DelayTable.tsx"
import {FlightStateChip} from "../components/flights/FlightStateChip.tsx"
import {MovementPanel} from "../components/flights/MovementPanel.tsx"
import {useFlight} from "../hooks/useFlights.ts"
import {formatDate, timeZoneLabel} from "../utils/time.ts"

export function FlightDetailPage() {
    const {id = ""} = useParams()
    const {isPending, isError, isFetching, error, flight, refetch} = useFlight(id)

    if (isError) {
        const notFound = isAxiosError(error) && error.response?.status === 404
        return (
            <Stack spacing={2} sx={{alignItems: "flex-start"}}>
                {notFound ? (
                    <Typography>This flight does not exist (any more).</Typography>
                ) : (
                    <Box sx={{alignSelf: "stretch"}}>
                        <ErrorState message="The flight could not be loaded." onRetry={refetch}/>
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

    const departureDelays = flight.delays.filter(delay => delay.kind === "DEPARTURE").length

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
                </Stack>
                <Typography sx={{color: "text.secondary"}}>
                    {flight.departureAirport} → {flight.arrivalAirport} · aircraft {flight.aircraftRegistration}
                    {" "}· times in {timeZoneLabel}
                </Typography>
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
                </MovementPanel>
                <MovementPanel title="Arrival" airport={flight.arrivalAirport} scheduled={flight.sta}
                               estimated={flight.eta} actual={flight.ata} notYet="Not landed yet"/>
            </Stack>

            <Paper variant="outlined">
                <Box sx={{px: 2, pt: 2}}>
                    <Typography variant="h6" component="h2">Delays</Typography>
                    {departureDelays > 0 && (
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            A departure delay also moves the expected arrival.
                        </Typography>
                    )}
                </Box>
                <DelayTable delays={flight.delays}/>
            </Paper>
        </Stack>
    )
}
