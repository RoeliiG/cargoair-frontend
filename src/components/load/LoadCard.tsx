import {Box, Button, Paper, Skeleton, Stack, Typography} from "@mui/material"
import {isAxiosError} from "axios"
import {Link} from "react-router"
import {useLoad} from "../../hooks/useLoad.ts"
import {errorMessage} from "../../utils/errorMessage.ts"
import {ErrorState} from "../ui/ErrorState.tsx"
import {LoadingWindow} from "./LoadingWindow.tsx"

interface LoadCardProps {
    flightId: string
}

// the load of the flight in short, the deck itself is on its own page
export function LoadCard({flightId}: LoadCardProps) {
    const {isPending, isError, error, load, loadedAt, refetch} = useLoad(flightId)

    if (isError && !load) {
        const notFound = isAxiosError(error) && error.response?.status === 404
        return (
            <Paper variant="outlined" sx={{p: 2.5}}>
                <Typography variant="h6" component="h2" sx={{mb: 1}}>Load</Typography>
                {notFound ? (
                    <Typography sx={{color: "text.secondary"}}>Load planning does not know this flight yet.</Typography>
                ) : (
                    <ErrorState message={errorMessage(error, "The load could not be loaded.")} onRetry={refetch}/>
                )}
            </Paper>
        )
    }

    if (isPending || !load) {
        return <Skeleton variant="rounded" height={160}/>
    }

    const onDeck = load.ulds.filter(uld => uld.position !== null).length
    const failedChecks = load.report.filter(check => !check.passed).length

    return (
        <Paper variant="outlined" sx={{p: 2.5}}>
            <Typography variant="h6" component="h2" sx={{mb: 1}}>Load</Typography>
            <Stack spacing={1}>
                <LoadingWindow load={load} loadedAt={loadedAt}/>
                <Typography>
                    {load.ulds.length === 0
                        ? "No ULDs booked on this flight yet."
                        : `${onDeck} of ${load.ulds.length} booked ULDs on the deck.`}
                </Typography>
                <Typography sx={{color: failedChecks === 0 ? "success.main" : "warning.main"}}>
                    {failedChecks === 0 ? "All load checks pass." : `${failedChecks} of ${load.report.length} load checks fail.`}
                </Typography>
            </Stack>
            <Box sx={{mt: 2}}>
                <Button component={Link} to={`/flights/${flightId}/load`} variant="outlined">Open the deck</Button>
            </Box>
        </Paper>
    )
}
