import type { GridType, MazeType, SPEED_TYPE, TileType } from "./types"

export type RunMazeAlgorithmargs = {
  maze: MazeType
  grid: GridType
  startTile: TileType
  endTile: TileType
  setIsDisabled: (isDisabled: boolean) => void
  speed: SPEED_TYPE
}

export const runMazeAlgorithm = async ({
  maze,
  grid,
  startTile,
  endTile,
  setIsDisabled,
  speed,
}: RunMazeAlgorithmargs) => {
    if (maze === "BINARY_TREE") {
        
    }
}
