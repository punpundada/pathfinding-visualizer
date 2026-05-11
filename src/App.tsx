import { PathfindingProvider } from "./context/pathfinding-context"
import { TileContextProvider } from "./context/TileContext"
import { SpeedContextProvider } from "./context/SpeedContext"
import { Grid } from "./components/Grid"
import React from "react"
import { Navbar } from "./components/Navbar"

export function App() {
    const isVisualizationRunningRef = React.useRef(false)

    return (
        <PathfindingProvider>
            <TileContextProvider>
                <SpeedContextProvider>
                    <div className="w-screen h-screen flex flex-col bg-black">
                        <Navbar />
                        <Grid isVisualizationRunningRef={isVisualizationRunningRef} />
                    </div>
                </SpeedContextProvider>
            </TileContextProvider>
        </PathfindingProvider>
    )
}

export default App
