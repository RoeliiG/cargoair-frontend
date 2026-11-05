import {Button, MenuItem, Stack, TextField} from "@mui/material"
import {zodResolver} from "@hookform/resolvers/zod"
import {Controller, useForm} from "react-hook-form"
import {z} from "zod"
import {type FlightSearch, flightStateLabels, flightStates} from "../../model/Flight.ts"

const airportCode = z.string().trim().regex(/^([A-Za-z]{3})?$/, "Use the 3-letter IATA code")

const searchSchema = z.object({
    date: z.string().min(1, "Choose a date"),
    flightNumber: z.string().trim(),
    departureAirport: airportCode,
    arrivalAirport: airportCode,
    state: z.enum([...flightStates, ""]),
})

type SearchFormValues = z.infer<typeof searchSchema>

interface FlightSearchFormProps {
    search: FlightSearch
    onSearch: (search: FlightSearch) => void
    onClear: () => void
}

export function FlightSearchForm({search, onSearch, onClear}: FlightSearchFormProps) {
    const {register, control, handleSubmit, formState: {errors}} = useForm<SearchFormValues>({
        resolver: zodResolver(searchSchema),
        defaultValues: {
            date: search.date,
            flightNumber: search.flightNumber ?? "",
            departureAirport: search.departureAirport ?? "",
            arrivalAirport: search.arrivalAirport ?? "",
            state: search.state ?? "",
        },
    })

    function onSubmit(values: SearchFormValues) {
        // the backend expects upper case codes, the planner may type them in lower case
        onSearch({
            date: values.date,
            flightNumber: values.flightNumber.toUpperCase(),
            departureAirport: values.departureAirport.toUpperCase(),
            arrivalAirport: values.arrivalAirport.toUpperCase(),
            state: values.state || undefined,
        })
    }

    return (
        <Stack component="form" onSubmit={handleSubmit(onSubmit)} noValidate
               direction={{xs: "column", md: "row"}} spacing={2} sx={{alignItems: {md: "flex-start"}}}>
            <TextField label="Date" type="date" size="small" {...register("date")}
                       error={!!errors.date} helperText={errors.date?.message}
                       slotProps={{inputLabel: {shrink: true}}}/>
            <TextField label="Flight number" size="small" placeholder="HJ221" {...register("flightNumber")}/>
            <Stack direction="row" spacing={2}>
                <TextField label="From" size="small" placeholder="BRU" {...register("departureAirport")}
                           error={!!errors.departureAirport} helperText={errors.departureAirport?.message}
                           sx={{flex: 1, minWidth: {md: 110}}}/>
                <TextField label="To" size="small" placeholder="ATH" {...register("arrivalAirport")}
                           error={!!errors.arrivalAirport} helperText={errors.arrivalAirport?.message}
                           sx={{flex: 1, minWidth: {md: 110}}}/>
            </Stack>
            <Controller name="state" control={control} render={({field}) => (
                <TextField select label="State" size="small" {...field} sx={{minWidth: 150}}>
                    <MenuItem value="">Any state</MenuItem>
                    {flightStates.map(state => (
                        <MenuItem key={state} value={state}>{flightStateLabels[state]}</MenuItem>
                    ))}
                </TextField>
            )}/>
            <Stack direction="row" spacing={1}>
                <Button type="submit" variant="contained">Search</Button>
                <Button onClick={onClear}>Today</Button>
            </Stack>
        </Stack>
    )
}
