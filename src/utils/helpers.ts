import { MAX_COLS, MAX_ROWS } from "./constants"
import type { GridType, TileType } from "./types"

export const createRow = (
  row: number,
  startTile: TileType,
  endTile: TileType
) => {
  const currentRow: TileType[] = []
  for (let col = 0; col < MAX_COLS; col++) {
    currentRow.push({
      row,
      col,
      isStart: row === startTile.row && col === startTile.col,
      isEnd: row === endTile.row && col === endTile.col,
      isWall: false,
      isPath: false,
      distance: Infinity,
      parent: null,
      isTraversed: false,
    })
  }
  return currentRow
}

export const createGrid = (startTile: TileType, endTile: TileType) => {
  const grid: GridType = []
  for (let row = 0; row < MAX_ROWS; row++) {
    grid.push(createRow(row, startTile, endTile))
  }
  return grid
}

export const checkIfStartOrEnd = (row: number, col: number) => {
  return (
    (row === 1 && col === 1) || (row === MAX_ROWS - 2 && col === MAX_COLS - 2)
  )
}

export const createNewGrid = (grid: GridType, row: number, col: number) => {
  const newGrid = grid.slice()
  const tile = newGrid[row][col]
  const newTile = {
    ...tile,
    isWall: !tile.isWall,
  }
  newGrid[row][col] = newTile
  return newGrid
}

export function isEqual(tile1: TileType, tile2: TileType) {
  return tile1.row === tile2.row && tile1.col === tile2.col
}
