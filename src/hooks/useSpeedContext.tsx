import { SpeedContext } from "@/context/SpeedContext"
import React from "react"

export function useSpeedContext() {
  const context = React.useContext(SpeedContext)
  if (context === undefined) {
    throw new Error("useSpeedContext must be used within a SpeedProvider")
  }
  return context
}
