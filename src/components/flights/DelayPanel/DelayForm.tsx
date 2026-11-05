import {Alert, Autocomplete, Button, DialogActions, DialogContent, MenuItem, Stack, TextField} from "@mui/material"
import {zodResolver} from "@hookform/resolvers/zod"
import {Controller, useForm} from "react-hook-form"
import type {DelayCode} from "../../../model/DelayCode.ts"
import {type DelayFormData, type DelayKind, delayKindLabels} from "../../../model/Flight.ts"
import {delayFormSchema, MAX_DELAY_MINUTES} from "../../../model/schemas.ts"

interface DelayFormProps {
    defaultValues: Partial<DelayFormData>
    kinds: DelayKind[]
    delayCodes: DelayCode[]
    // a registered delay keeps its kind and code
    isChange: boolean
    isPending: boolean
    serverError?: string
    onSubmit: (values: DelayFormData) => void
    onCancel: () => void
}

export function DelayForm({defaultValues, kinds, delayCodes, isChange, isPending, serverError, onSubmit, onCancel}: DelayFormProps) {
    const {register, control, handleSubmit, formState: {errors}} = useForm<DelayFormData>({
        resolver: zodResolver(delayFormSchema),
        mode: "onTouched",
        defaultValues,
    })

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <DialogContent sx={{pt: 1}}>
                <Stack spacing={2} sx={{pt: 1}}>
                    <Controller name="kind" control={control} render={({field}) => (
                        <TextField select label="Delay on" {...field} disabled={isChange}>
                            {kinds.map(kind => <MenuItem key={kind} value={kind}>{delayKindLabels[kind]}</MenuItem>)}
                        </TextField>
                    )}/>
                    <Controller name="code" control={control} render={({field}) => (
                        <Autocomplete options={delayCodes} disabled={isChange}
                                      value={delayCodes.find(delayCode => delayCode.code === field.value) ?? null}
                                      onChange={(_, delayCode) => field.onChange(delayCode?.code)}
                                      onBlur={field.onBlur}
                                      getOptionLabel={delayCode => `${delayCode.code} · ${delayCode.description}`}
                                      renderInput={params => (
                                          <TextField {...params} label="IATA delay code" inputRef={field.ref}
                                                     placeholder="Type a number or a word, like 93 or weather"
                                                     error={!!errors.code} helperText={errors.code?.message}/>
                                      )}/>
                    )}/>
                    <TextField label="Minutes" type="number" {...register("minutes", {valueAsNumber: true})}
                               error={!!errors.minutes} helperText={errors.minutes?.message}
                               slotProps={{htmlInput: {min: 1, max: MAX_DELAY_MINUTES}}}/>
                    <TextField label="Description" multiline minRows={2} {...register("description")}
                               error={!!errors.description} helperText={errors.description?.message}/>
                    {serverError && <Alert severity="error">{serverError}</Alert>}
                </Stack>
            </DialogContent>
            <DialogActions>
                <Button onClick={onCancel}>Cancel</Button>
                <Button type="submit" variant="contained" loading={isPending}>
                    {isChange ? "Save changes" : "Register delay"}
                </Button>
            </DialogActions>
        </form>
    )
}
