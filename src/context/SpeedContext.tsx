import type { SPEED_TYPE } from "@/utils/types"
import React from "react"

interface SpeedContextInterface {
  speed: SPEED_TYPE
  setSpeed: (speed: SPEED_TYPE) => void
}

export const SpeedContext = React.createContext<
  SpeedContextInterface | undefined
>(undefined)

export const SpeedContextProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [speed, setSpeed] = React.useState<SPEED_TYPE>(1)
  return (
    <SpeedContext.Provider value={{ speed, setSpeed }}>
      {children}
    </SpeedContext.Provider>
  )
}
