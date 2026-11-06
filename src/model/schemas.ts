import {z} from "zod"
import {fromInputValue} from "../utils/time.ts"

// the same limits as the backend checks in Delay
export const MAX_DELAY_MINUTES = 720
export const MAX_DELAY_DESCRIPTION_LENGTH = 255

export const delayFormSchema = z.object({
    kind: z.enum(["DEPARTURE", "ARRIVAL"]),
    code: z.number({error: "Choose a delay code"}),
    minutes: z.number({error: "Enter the minutes"})
        .int("Whole minutes only")
        .min(1, "At least 1 minute")
        .max(MAX_DELAY_MINUTES, `At most ${MAX_DELAY_MINUTES} minutes`),
    description: z.string().trim()
        .min(1, "Describe the reason")
        .max(MAX_DELAY_DESCRIPTION_LENGTH, `At most ${MAX_DELAY_DESCRIPTION_LENGTH} characters`),
})

// the input gives "" until the date and the time are both filled in
export const actualTimeFormSchema = z.object({
    time: z.string()
        .min(1, "Enter the date and the time")
        .refine(time => time === "" || Date.parse(fromInputValue(time)) <= Date.now(), "This time is still in the future"),
})
