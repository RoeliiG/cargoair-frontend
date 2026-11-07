import {CircularProgress, Stack, Typography} from "@mui/material"
import {type PropsWithChildren, useContext, useEffect} from "react"
import {SecurityContext} from "../../context/SecurityContext.ts"

// what the browser shows; the backend still checks the token and the role on every request
export function RouteGuard({children}: PropsWithChildren) {
    const {isInitialised, isAuthenticated, login} = useContext(SecurityContext)

    useEffect(() => {
        if (isInitialised && !isAuthenticated) {
            login()
        }
    }, [isInitialised, isAuthenticated, login])

    if (!isAuthenticated) {
        return (
            <Stack spacing={2} sx={{alignItems: "center", mt: 8}}>
                <CircularProgress/>
                <Typography sx={{color: "text.secondary"}}>Logging in…</Typography>
            </Stack>
        )
    }
    return children
}
