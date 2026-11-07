import {Box, Link as MuiLink, Skeleton, Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material"
import {Link, useNavigate} from "react-router"
import type {FlightSummary} from "../../../model/Flight.ts"
import {timeZoneLabel} from "../../../utils/time.ts"
import {FlightStateChip} from "../FlightStateChip.tsx"
import {FlightTime} from "./FlightTime.tsx"

// the aircraft and state columns do not fit on a phone, there the state goes under the flight number
const wideOnly = {display: {xs: "none", sm: "table-cell"}}
const cells = {"& th, & td": {px: {xs: 1, sm: 2}, whiteSpace: "nowrap"}}

interface FlightTableProps {
    flights?: FlightSummary[]
    isPending: boolean
}

export function FlightTable({flights, isPending}: FlightTableProps) {
    const navigate = useNavigate()

    return (
        <Table size="small" sx={cells}>
            <TableHead>
                <TableRow>
                    <TableCell>Flight</TableCell>
                    <TableCell>
                        Departure
                        <Typography variant="caption" sx={{display: "block", color: "text.secondary"}}>{timeZoneLabel}</Typography>
                    </TableCell>
                    <TableCell>
                        Arrival
                        <Typography variant="caption" sx={{display: "block", color: "text.secondary"}}>{timeZoneLabel}</Typography>
                    </TableCell>
                    <TableCell sx={wideOnly}>Aircraft</TableCell>
                    <TableCell sx={wideOnly}>State</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {isPending && [1, 2, 3, 4].map(row => (
                    <TableRow key={row}>
                        <TableCell><Skeleton width={70}/><Skeleton width={60}/></TableCell>
                        <TableCell><Skeleton width={45}/></TableCell>
                        <TableCell><Skeleton width={45}/></TableCell>
                        <TableCell sx={wideOnly}><Skeleton width={60}/></TableCell>
                        <TableCell sx={wideOnly}><Skeleton width={80}/></TableCell>
                    </TableRow>
                ))}
                {flights?.map(flight => (
                    <TableRow key={flight.id} hover sx={{cursor: "pointer"}}
                              onClick={() => navigate(`/flights/${flight.id}`)}>
                        <TableCell>
                            <MuiLink component={Link} to={`/flights/${flight.id}`} underline="hover"
                                     sx={{fontWeight: 600}} onClick={event => event.stopPropagation()}>
                                {flight.flightNumber}
                            </MuiLink>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                {flight.departureAirport} → {flight.arrivalAirport}
                            </Typography>
                            <Box sx={{display: {sm: "none"}, mt: 0.5}}><FlightStateChip state={flight.state}/></Box>
                        </TableCell>
                        <TableCell>
                            <FlightTime scheduled={flight.std} estimated={flight.etd} actual={flight.atd}
                                        departure={flight.std}/>
                        </TableCell>
                        <TableCell>
                            <FlightTime scheduled={flight.sta} estimated={flight.eta} actual={flight.ata}
                                        departure={flight.std}/>
                        </TableCell>
                        <TableCell sx={wideOnly}>{flight.aircraftRegistration}</TableCell>
                        <TableCell sx={wideOnly}><FlightStateChip state={flight.state}/></TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
