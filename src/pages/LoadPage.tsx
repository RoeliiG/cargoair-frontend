import {
    Alert, Box, Button, LinearProgress, List, ListItem, ListItemButton, ListItemText, Paper, Skeleton, Stack, Typography,
} from "@mui/material"
import {isAxiosError} from "axios"
import {useState} from "react"
import {Link, useParams} from "react-router"
import {ChecksPanel} from "../components/load/ChecksPanel.tsx"
import {DeckView} from "../components/load/DeckView.tsx"
import {LoadingWindow} from "../components/load/LoadingWindow.tsx"
import {ConfirmDialog} from "../components/ui/ConfirmDialog.tsx"
import {ErrorState} from "../components/ui/ErrorState.tsx"
import {useCheckLoad, useDeclareFinal, useFloorPlan, useGivePosition, useLoad, useTakeOffDeck} from "../hooks/useLoad.ts"
import {useRoles} from "../hooks/useRoles.ts"
import {errorMessage} from "../utils/errorMessage.ts"

export function LoadPage() {
    const {id = ""} = useParams()
    const {isPending, isError, isFetching, error, load, loadedAt, refetch} = useLoad(id)
    const floorPlanQuery = useFloorPlan()
    const {isPending: isPlacing, givePosition} = useGivePosition(id)
    const {isPending: isTakingOff, takeOffDeck} = useTakeOffDeck(id)
    const {isPending: isChecking, checkLoad} = useCheckLoad(id)
    const {isPending: isDeclaring, declareFinal} = useDeclareFinal(id)
    const {isLoadPlanner} = useRoles()
    const [selectedCode, setSelectedCode] = useState<string | null>(null)
    const [actionError, setActionError] = useState<string | null>(null)
    const [isFinalDialogOpen, setFinalDialogOpen] = useState(false)
    const [finalError, setFinalError] = useState<string | null>(null)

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

    const isOpenForChanges = load.windowOpen && !load.loadFinal && !load.departed
    // the other roles only look at the load, the backend refuses their changes too
    const canChange = isLoadPlanner && isOpenForChanges
    const isChanging = isPlacing || isTakingOff
    const withoutPosition = load.ulds.filter(uld => uld.position === null)
    const selectedUld = load.ulds.find(uld => uld.code === selectedCode)
    const failingHardChecks = load.report.filter(check => check.kind === "HARD" && !check.passed)
    const warnings = load.report.filter(check => check.kind === "SOFT" && !check.passed)

    // the error stays until the next change works, what the planner selected is kept
    const callbacks = {
        onSuccess: () => {
            setSelectedCode(null)
            setActionError(null)
        },
        onError: (changeError: Error) => setActionError(errorMessage(changeError, "The load could not be changed.")),
    }

    function handlePositionClick(position: string) {
        const uldThere = load?.ulds.find(uld => uld.position === position)
        if (uldThere) {
            setSelectedCode(uldThere.code === selectedCode ? null : uldThere.code)
        } else if (selectedCode && !isChanging) {
            givePosition({code: selectedCode, position}, callbacks)
        }
    }

    function closeFinalDialog() {
        setFinalDialogOpen(false)
        setFinalError(null)
    }

    function handleDeclareFinal() {
        declareFinal(warnings.map(warning => warning.name), {
            onSuccess: closeFinalDialog,
            onError: declareError => setFinalError(errorMessage(declareError, "The load could not be declared final.")),
        })
    }

    // the planner confirms the soft checks that still fail, by name
    const finalMessage = (warnings.length === 0
            ? "Every check passes. "
            : `These warnings remain: ${warnings.map(warning => `${warning.name} (${warning.reason})`).join("; ")}. `)
        + "After this the load can no longer change and the CPM is sent."

    return (
        <Stack spacing={3}>
            <Box>
                <Button component={Link} to={`/flights/${id}`} size="small" sx={{ml: -1, mb: 1}}>
                    ← Flight {load.flightNumber}
                </Button>
                <Typography variant="h4" component="h1" sx={{fontWeight: 600}}>Load {load.flightNumber}</Typography>
            </Box>

            <LinearProgress sx={{visibility: isFetching || isChanging ? "visible" : "hidden"}}/>
            <LoadingWindow load={load} loadedAt={loadedAt}/>
            {isError && (
                <ErrorState message={errorMessage(error, "The load could not be refreshed, this may be old data.")}
                            onRetry={refetch}/>
            )}
            {!isLoadPlanner && isOpenForChanges && (
                <Typography sx={{color: "text.secondary"}}>Only a load planner can change the load.</Typography>
            )}
            {actionError && <Alert severity="error" onClose={() => setActionError(null)}>{actionError}</Alert>}

            <Stack direction={{xs: "column", md: "row"}} spacing={2} sx={{alignItems: {md: "flex-start"}}}>
                <Paper variant="outlined" sx={{p: 2, flex: 1}}>
                    <Typography variant="h6" component="h2">Main deck</Typography>
                    {canChange && (
                        <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                            Tap a ULD, then tap a free position to put it there. To move a ULD, tap it on the deck first.
                        </Typography>
                    )}
                    <DeckView floorPlan={floorPlanQuery.floorPlan} ulds={load.ulds} destination={load.destination}
                              selectedCode={selectedCode} onPositionClick={canChange ? handlePositionClick : undefined}/>
                    <Typography variant="caption" component="p" sx={{color: "text.secondary", mt: 1}}>
                        Blue: cargo for {load.destination}. Purple: cargo for another airport. Red: blocked, it cannot
                        get to the door at RL.
                    </Typography>
                </Paper>

                <Stack spacing={2} sx={{flex: 1}}>
                    {canChange && selectedUld && (
                        <Paper variant="outlined" sx={{p: 2}}>
                            <Typography sx={{mb: 1}}>
                                <strong>{selectedUld.code}</strong> selected, tap a free position to
                                {selectedUld.position ? " move it." : " put it there."}
                            </Typography>
                            <Stack direction="row" spacing={1}>
                                {selectedUld.position && (
                                    <Button variant="outlined" loading={isTakingOff}
                                            onClick={() => takeOffDeck(selectedUld.code, callbacks)}>
                                        Take it off the deck
                                    </Button>
                                )}
                                <Button onClick={() => setSelectedCode(null)}>Cancel</Button>
                            </Stack>
                        </Paper>
                    )}

                    <Paper variant="outlined" sx={{p: 2}}>
                        <Typography variant="h6" component="h2">Without a position</Typography>
                        {withoutPosition.length === 0 ? (
                            <Typography sx={{color: "text.secondary", mt: 1}}>
                                {load.ulds.length === 0
                                    ? "No ULDs booked on this flight yet."
                                    : "Every booked ULD is on the deck."}
                            </Typography>
                        ) : (
                            <List dense>
                                {withoutPosition.map(uld => {
                                    const text = (
                                        <ListItemText primary={uld.code}
                                                      secondary={`${uld.destination} · ${uld.weight} ${uld.weightUnit}`}/>
                                    )
                                    return canChange ? (
                                        <ListItemButton key={uld.code} selected={uld.code === selectedCode}
                                                        onClick={() => setSelectedCode(uld.code === selectedCode ? null : uld.code)}>
                                            {text}
                                        </ListItemButton>
                                    ) : (
                                        <ListItem key={uld.code} disableGutters>{text}</ListItem>
                                    )
                                })}
                            </List>
                        )}
                    </Paper>

                    <ChecksPanel report={load.report} isChecking={isChecking}
                                 onRunChecks={canChange ? () => checkLoad(undefined, callbacks) : undefined}/>

                    {canChange && (
                        <Paper variant="outlined" sx={{p: 2}}>
                            <Button variant="contained" disabled={failingHardChecks.length > 0}
                                    onClick={() => setFinalDialogOpen(true)}>
                                Declare the load final
                            </Button>
                            {failingHardChecks.length > 0 && (
                                <Typography variant="body2" sx={{color: "text.secondary", mt: 1}}>
                                    Every hard check must pass first, now failing:
                                    {" "}{failingHardChecks.map(check => check.name).join(", ")}.
                                </Typography>
                            )}
                        </Paper>
                    )}
                </Stack>
            </Stack>

            {isFinalDialogOpen && (
                <ConfirmDialog title="Declare the load final?" message={finalMessage}
                               confirmLabel={warnings.length === 0 ? "Declare final" : "Accept the warnings and declare final"}
                               isPending={isDeclaring} error={finalError ?? undefined}
                               onConfirm={handleDeclareFinal} onClose={closeFinalDialog}/>
            )}
        </Stack>
    )
}
