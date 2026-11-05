import {Box, Button, LinearProgress, Paper, Stack, Typography} from "@mui/material"
import {ErrorState} from "../components/ui/ErrorState.tsx"
import {FlightSearchForm} from "../components/flights/FlightSearchForm.tsx"
import {FlightTable} from "../components/flights/FlightTable/FlightTable.tsx"
import {useFlights} from "../hooks/useFlights.ts"
import {useFlightSearchParams} from "../hooks/useFlightSearchParams.ts"
import {errorMessage} from "../utils/errorMessage.ts"
import {formatDate, timeZoneLabel, todayInBrussels} from "../utils/time.ts"

export function FlightListPage() {
    const {search, applySearch} = useFlightSearchParams()
    const {isPending, isError, isFetching, error, flights, refetch} = useFlights(search)
    const hasFilters = !!(search.flightNumber || search.departureAirport || search.arrivalAirport || search.state)

    function showToday() {
        applySearch({date: todayInBrussels()})
    }

    return (
        <Stack spacing={3}>
            <Box>
                <Typography variant="h4" component="h1">Flights</Typography>
                <Typography sx={{color: "text.secondary"}}>
                    {formatDate(search.date)}, sorted by scheduled departure. Times in {timeZoneLabel}.
                </Typography>
            </Box>

            {/* a new key when the URL changes (back button, Today) so the form shows the new search */}
            <FlightSearchForm key={JSON.stringify(search)} search={search} onSearch={applySearch}
                              onClear={showToday}/>

            {isError ? (
                <ErrorState message={errorMessage(error, "The flights could not be loaded.")} onRetry={refetch}/>
            ) : flights?.length === 0 ? (
                <Paper variant="outlined" sx={{p: 4, textAlign: "center"}}>
                    <Typography variant="h6" component="p">No flights found</Typography>
                    <Typography sx={{color: "text.secondary", mb: 2}}>
                        {hasFilters
                            ? `No flight on ${formatDate(search.date)} matches these filters.`
                            : `No flights are scheduled on ${formatDate(search.date)}.`}
                    </Typography>
                    <Button variant="outlined" onClick={showToday}>Show today's flights</Button>
                </Paper>
            ) : (
                <Paper variant="outlined" sx={{overflow: "hidden"}}>
                    {/* the old list stays visible while the new one loads */}
                    <LinearProgress sx={{visibility: isFetching && !isPending ? "visible" : "hidden"}}/>
                    <FlightTable flights={flights} isPending={isPending}/>
                </Paper>
            )}
        </Stack>
    )
}
