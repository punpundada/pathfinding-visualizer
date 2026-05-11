import { END_TILE_CONFIG, START_TILE_CONFIG } from "@/utils/constants"
import type { TileType } from "@/utils/types"
import React from "react"

interface TileContextInterface {
  startTile: TileType
  endTile: TileType
  setStartTile: (startTile: TileType) => void
  setEndTile: (endTile: TileType) => void
}

export const TileContext = React.createContext<
  TileContextInterface | undefined
>(undefined)

export const TileContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [startTile, setStartTile] = React.useState<TileType>(START_TILE_CONFIG)

  const [endTile, setEndTile] = React.useState<TileType>(END_TILE_CONFIG)

  return (
    <TileContext.Provider
      value={{ startTile, endTile, setStartTile, setEndTile }}
    >
      {children}
    </TileContext.Provider>
  )
}
