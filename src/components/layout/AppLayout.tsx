import {AppBar, Box, Button, Container, Toolbar, Typography} from "@mui/material"
import {useContext} from "react"
import {Outlet} from "react-router"
import {SecurityContext} from "../../context/SecurityContext.ts"

export function AppLayout() {
    const {loggedInUser, logout} = useContext(SecurityContext)

    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{flexGrow: 1}}>CargoAir</Typography>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <Typography variant="body2">{loggedInUser?.name}</Typography>
                        <Button color="inherit" onClick={logout}>Log out</Button>
                    </Box>
                </Toolbar>
            </AppBar>
            <Container sx={{mt: 3}}>
                <Outlet/>
            </Container>
        </>
    )
}
