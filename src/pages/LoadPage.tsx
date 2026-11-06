import {Box, Button, LinearProgress, List, ListItem, ListItemText, Paper, Skeleton, Stack, Typography} from "@mui/material"
import {isAxiosError} from "axios"
import {Link, useParams} from "react-router"
import {DeckView} from "../components/load/DeckView.tsx"
import {LoadingWindow} from "../components/load/LoadingWindow.tsx"
import {ErrorState} from "../components/ui/ErrorState.tsx"
import {useFloorPlan, useLoad} from "../hooks/useLoad.ts"
import {errorMessage} from "../utils/errorMessage.ts"
import {formatDate, timeZoneLabel} from "../utils/time.ts"

export function LoadPage() {
    const {id = ""} = useParams()
    const {isPending, isError, isFetching, error, load, loadedAt, refetch} = useLoad(id)
    const floorPlanQuery = useFloorPlan()

    // a failed poll keeps the load on screen, the next poll tries again
    if (isError && !load) {
        const status = isAxiosError(error) ? error.response?.status : undefined
        const notFound = status === 404 || status === 400
        return (
            <Stack spacing={2} sx={{alignItems: "flex-start"}}>
                {notFound ? (
                    <Typography>Load planning does not know this flight (any more).</Typography>
                ) : (
                    <Box sx={{alignSelf: "stretch"}}>
                        <ErrorState message={errorMessage(error, "The load could not be loaded.")} onRetry={refetch}/>
                    </Box>
                )}
                <Button component={Link} to={`/flights/${id}`}>Back to the flight</Button>
            </Stack>
        )
    }

    if (floorPlanQuery.isError) {
        return (
            <ErrorState message={errorMessage(floorPlanQuery.error, "The deck could not be loaded.")}
                        onRetry={floorPlanQuery.refetch}/>
        )
    }

    if (isPending || !load || floorPlanQuery.isPending || !floorPlanQuery.floorPlan) {
        return (
            <Stack spacing={3}>
                <Skeleton variant="text" width={220} height={56}/>
                <Stack direction={{xs: "column", md: "row"}} spacing={2}>
                    <Skeleton variant="rounded" height={480} sx={{flex: 1}}/>
                    <Skeleton variant="rounded" height={200} sx={{flex: 1}}/>
                </Stack>
            </Stack>
        )
    }

    const withoutPosition = load.ulds.filter(uld => uld.position === null)

    return (
        <Stack spacing={3}>
            <Box>
                <Button component={Link} to={`/flights/${id}`} size="small" sx={{ml: -1, mb: 1}}>
                    ← Flight {load.flightNumber}
                </Button>
                <Typography variant="h4" component="h1" sx={{fontWeight: 600}}>Load {load.flightNumber}</Typography>
                <Typography sx={{color: "text.secondary"}}>
                    {load.departureAirport} → {load.destination} · {formatDate(load.scheduledDepartureDate)}
                    {" "}· times in {timeZoneLabel}
                </Typography>
            </Box>

            <LinearProgress sx={{visibility: isFetching ? "visible" : "hidden"}}/>
            <LoadingWindow load={load} loadedAt={loadedAt}/>

            <Stack direction={{xs: "column", md: "row"}} spacing={2} sx={{alignItems: {md: "flex-start"}}}>
                <Paper variant="outlined" sx={{p: 2, flex: 1}}>
                    <Typography variant="h6" component="h2" sx={{mb: 1}}>Main deck</Typography>
                    <DeckView floorPlan={floorPlanQuery.floorPlan} ulds={load.ulds} destination={load.destination}/>
                    <Typography variant="caption" component="p" sx={{color: "text.secondary", mt: 1}}>
                        Blue: cargo for {load.destination}. Purple: cargo for another airport. Red: blocked, it cannot
                        get to the door at RL.
                    </Typography>
                </Paper>

                <Paper variant="outlined" sx={{p: 2, flex: 1}}>
                    <Typography variant="h6" component="h2">Without a position</Typography>
                    {withoutPosition.length === 0 ? (
                        <Typography sx={{color: "text.secondary", mt: 1}}>
                            {load.ulds.length === 0
                                ? "No ULDs booked on this flight yet."
                                : "Every booked ULD is on the deck."}
                        </Typography>
                    ) : (
                        <List dense>
                            {withoutPosition.map(uld => (
                                <ListItem key={uld.code} disableGutters>
                                    <ListItemText primary={uld.code}
                                                  secondary={`${uld.destination} · ${uld.weight} ${uld.weightUnit}`}/>
                                </ListItem>
                            ))}
                        </List>
                    )}
                </Paper>
            </Stack>
        </Stack>
    )
}
