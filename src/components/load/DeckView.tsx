import {Box, ButtonBase, Stack, Typography} from "@mui/material"
import type {DeckPosition, FloorPlan, LoadUld} from "../../model/Load.ts"

interface DeckViewProps {
    floorPlan: FloorPlan
    ulds: LoadUld[]
    destination: string
    selectedCode: string | null
    // undefined while the load cannot change, the deck is then read-only
    onPositionClick?: (position: string) => void
}

// top view of the main deck, nose at the top and tail at the bottom
export function DeckView({floorPlan, ulds, destination, selectedCode, onPositionClick}: DeckViewProps) {
    const uldsByPosition = new Map<string, LoadUld>()
    for (const uld of ulds) {
        if (uld.position) {
            uldsByPosition.set(uld.position, uld)
        }
    }

    return (
        <Box sx={{maxWidth: 420, mx: "auto"}}>
            <Typography variant="caption" component="p" sx={{textAlign: "center", color: "text.secondary"}}>
                Nose
            </Typography>
            <Stack spacing={0.5}>
                {deckRows(floorPlan.positions).map(row => (
                    <Stack key={row[0].code} direction="row" spacing={0.5}>
                        {row.map(position => (
                            <DeckCell key={position.code} code={position.code} uld={uldsByPosition.get(position.code)}
                                      destination={destination} isDoor={position.code === floorPlan.door}
                                      selected={uldsByPosition.get(position.code)?.code === selectedCode}
                                      onClick={onPositionClick && (() => onPositionClick(position.code))}/>
                        ))}
                    </Stack>
                ))}
            </Stack>
            <Typography variant="caption" component="p" sx={{textAlign: "center", color: "text.secondary"}}>
                Tail
            </Typography>
        </Box>
    )
}

// the left and right position of a row share their letter, the nose and tail positions are a row on their own
function deckRows(positions: DeckPosition[]) {
    const rows: DeckPosition[][] = []
    for (const position of positions) {
        const last = rows[rows.length - 1]
        if (position.side === "RIGHT" && last && last[0].side === "LEFT" && last[0].code[0] === position.code[0]) {
            last.push(position)
        } else {
            rows.push([position])
        }
    }
    return rows
}

interface DeckCellProps {
    code: string
    uld?: LoadUld
    destination: string
    isDoor: boolean
    selected: boolean
    onClick?: () => void
}

function DeckCell({code, uld, destination, isDoor, selected, onClick}: DeckCellProps) {
    const blocked = uld !== undefined && uld.blockedBy.length > 0
    const otherDestination = uld !== undefined && uld.destination !== destination

    let borderColor = "divider"
    let background = "transparent"
    if (blocked) {
        borderColor = "error.main"
    } else if (otherDestination) {
        borderColor = "secondary.main"
    } else if (uld) {
        borderColor = "primary.main"
    }
    if (uld) {
        background = "action.hover"
    }
    if (selected) {
        background = "action.selected"
    }

    return (
        <ButtonBase onClick={onClick} disabled={!onClick}
                    aria-label={uld ? `${code}: ${uld.code}` : `${code}: free`} aria-pressed={selected}
                    sx={{
                        flex: 1, minWidth: 0, minHeight: 56, px: 1, py: 0.5, borderRadius: 1,
                        display: "block", textAlign: "left",
                        border: 2, borderColor, bgcolor: background,
                        borderLeftStyle: isDoor ? "dashed" : "solid",
                        outline: selected ? 2 : 0, outlineColor: "text.primary", outlineOffset: 1,
                    }}>
            <Typography variant="caption" sx={{color: "text.secondary"}}>
                {code}{isDoor && " · door"}
            </Typography>
            {uld && (
                <>
                    <Typography variant="body2" sx={{fontWeight: 600, overflowWrap: "anywhere"}}>
                        {uld.code}
                    </Typography>
                    <Typography variant="caption" component="p" sx={{color: "text.secondary"}}>
                        {uld.destination} · {uld.weight} {uld.weightUnit}
                    </Typography>
                    {blocked && (
                        <Typography variant="caption" component="p" sx={{color: "error.main"}}>
                            Blocked by {uld.blockedBy.join(", ")}
                        </Typography>
                    )}
                </>
            )}
        </ButtonBase>
    )
}
