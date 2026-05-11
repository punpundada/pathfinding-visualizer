import { TileContext } from "@/context/TileContext"
import React from "react"

export function useTileContext() {
    const context = React.useContext(TileContext)
    if (!context) {
        throw new Error("useTileContext must be used within a TileProvider")
    }
    return context
}