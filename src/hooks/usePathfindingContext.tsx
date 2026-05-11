import { PathfindingContext } from "@/context/pathfinding-context"
import React from "react"

export function usePathfinding() {
    const context = React.useContext(PathfindingContext)
    if (!context) {
        throw new Error("usePathfinding must be used within a PathfindingProvider")
    }
    return context
}