import {
  END_TILE_CONFIG,
  MAX_COLS,
  MAX_ROWS,
  START_TILE_CONFIG,
  TILE_STYLE,
} from "./constants"
import { isEqual } from "./helpers"
import type { GridType, TileType } from "./types"

export function resetGrid(
  grid: GridType,
  startTile: TileType = START_TILE_CONFIG,
  endTile: TileType = END_TILE_CONFIG
): GridType {
  for (let row = 0; row < MAX_ROWS - 1; row++) {
    for (let col = 0; col < MAX_COLS - 1; col++) {
      const tile = grid[row][col]
      tile.isWall = false
      tile.isPath = false
      tile.distance = Infinity
      tile.parent = null
      tile.isTraversed = false
      if (!isEqual(tile, startTile) && !isEqual(tile, endTile)) {
        const tileElement = document.getElementById(`tile-${row}-${col}`)
        if (tileElement) {
          tileElement.className = TILE_STYLE
        }
        if (tile.row === MAX_ROWS - 1) {
          tileElement?.classList.add("border-b")
        }
        if (tile.col === 0) {
          tileElement?.classList.add("border-l")
        }
        if (tile.col === MAX_COLS - 1) {
          tileElement?.classList.add("border-r")
        }
        
      }
    }
  }

  return grid
}
