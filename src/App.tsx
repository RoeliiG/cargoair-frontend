import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import {AppLayout} from "./components/layout/AppLayout.tsx"
import {FlightListPage} from "./pages/FlightListPage.tsx"

const queryClient = new QueryClient()

const theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    },
})

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <BrowserRouter>
                    <Routes>
                        <Route element={<AppLayout/>}>
                            <Route path="/flights" element={<FlightListPage/>}/>
                            <Route path="/" element={<Navigate to="/flights"/>}/>
                        </Route>
                    </Routes>
                </BrowserRouter>
            </ThemeProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}

export default App
