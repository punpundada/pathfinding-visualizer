import { cn } from "@/lib/utils"
import { MAX_COLS, MAX_ROWS } from "@/utils/constants"
import { Tile } from "./Tile"
import React from "react"
import { checkIfStartOrEnd, createNewGrid } from "@/utils/helpers"
import { usePathfinding } from "@/hooks/usePathfindingContext"

export function Grid({
  isVisualizationRunningRef,
}: {
  isVisualizationRunningRef: React.RefObject<boolean>
}) {
  const { grid, setGrid } = usePathfinding()
  const [isMouseDown, setIsMouseDown] = React.useState(false)

  const handleMouseDown = (row: number, col: number) => {
    if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
    setIsMouseDown(true)
    const newGrid = createNewGrid(grid, row, col)
    setGrid(newGrid)
  }

  const handleMouseUp = (row: number, col: number) => {
    if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
    setIsMouseDown(false)
  }

  const handleMouseEnter = (row: number, col: number) => {
    if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
    if (!isMouseDown) return
    const newGrid = createNewGrid(grid, row, col)
    setGrid(newGrid)
  }

  return (
    <div
      className={cn(
        `mt-2 flex h-full w-full flex-col items-center xs:min-h-[${MAX_ROWS * 8}px] md:min-h-[${MAX_ROWS * 15}px] lg:min-h-[${MAX_ROWS * 17}px] min-h-[${MAX_ROWS * 7}px] xs:min-w-[${MAX_COLS * 8}px] md:min-w-[${MAX_COLS * 15}px] lg:min-w-[${MAX_COLS * 17}px] min-w-[${MAX_COLS * 7}px] `
      )}
    >
      {grid.map((row, rowIndex) => {
        return (
          <div key={rowIndex} className="flex">
            {row.map((tile, colIndex) => {
              return (
                <Tile
                  key={colIndex}
                  tile={tile}
                  colIndex={colIndex}
                  handleMouseDown={handleMouseDown}
                  handleMouseUp={handleMouseUp}
                  handleMouseEnter={handleMouseEnter}
                />
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
