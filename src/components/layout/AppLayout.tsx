import {AppBar, Container, Toolbar, Typography} from "@mui/material"
import {Outlet} from "react-router"

export function AppLayout() {
    return (
        <>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div">CargoAir</Typography>
                </Toolbar>
            </AppBar>
            <Container sx={{mt: 3}}>
                <Outlet/>
            </Container>
        </>
    )
}
