import {Button, Chip, List, ListItem, ListItemText, Paper, Stack, Typography} from "@mui/material"
import type {CheckResult} from "../../model/Load.ts"

interface ChecksPanelProps {
    report: CheckResult[]
    // undefined while the load cannot change, the checks are then only shown
    onRunChecks?: () => void
    isChecking: boolean
}

// what every load check says, they run again after each change on the deck
export function ChecksPanel({report, onRunChecks, isChecking}: ChecksPanelProps) {
    return (
        <Paper variant="outlined" sx={{p: 2}}>
            <Stack direction="row" sx={{alignItems: "center", justifyContent: "space-between"}}>
                <Typography variant="h6" component="h2">Load checks</Typography>
                {onRunChecks && (
                    <Button size="small" onClick={onRunChecks} loading={isChecking}>Run the checks</Button>
                )}
            </Stack>
            <List dense>
                {report.map(check => (
                    <ListItem key={check.name} disableGutters alignItems="flex-start">
                        <ListItemText
                            primary={
                                <Stack direction="row" spacing={1} sx={{alignItems: "center", flexWrap: "wrap"}}>
                                    <span>{check.name}</span>
                                    <Chip size="small" variant="outlined" label={check.kind === "HARD" ? "Hard" : "Soft"}/>
                                    <Chip size="small" color={check.passed ? "success" : check.kind === "HARD" ? "error" : "warning"}
                                          label={check.passed ? "Passes" : "Fails"}/>
                                </Stack>
                            }
                            secondary={check.reason || undefined}/>
                    </ListItem>
                ))}
            </List>
        </Paper>
    )
}
