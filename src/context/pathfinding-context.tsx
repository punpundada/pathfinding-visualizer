import { END_TILE_CONFIG, START_TILE_CONFIG } from "@/utils/constants"
import { createGrid } from "@/utils/helpers"
import type { AlgorithmType, GridType, MazeType } from "@/utils/types"
import React from "react"

interface PathfindingContextInterface {
  algorithm: AlgorithmType
  setAlgorithm: (algorithm: AlgorithmType) => void
  maze: MazeType
  setMaze: (maze: MazeType) => void
  grid: GridType
  setGrid: (grid: GridType) => void
  isGraphVisualized: boolean
  setGraphVisualized: (isGraphVisualized: boolean) => void
}

export const PathfindingContext = React.createContext<
  PathfindingContextInterface | undefined
>(undefined)

export const PathfindingProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [algorithm, setAlgorithm] = React.useState<AlgorithmType>("BFS")
  const [maze, setMaze] = React.useState<MazeType>("NONE")
  const [grid, setGrid] = React.useState<GridType>(
    createGrid(START_TILE_CONFIG, END_TILE_CONFIG)
  )
  const [isGraphVisualized, setGraphVisualized] = React.useState<boolean>(false)

  return (
    <PathfindingContext.Provider
      value={{
        algorithm,
        setAlgorithm,
        maze,
        setMaze,
        grid,
        setGrid,
        isGraphVisualized,
        setGraphVisualized,
      }}
    >
      {children}
    </PathfindingContext.Provider>
  )
}
