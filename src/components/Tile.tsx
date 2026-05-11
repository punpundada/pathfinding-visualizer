import { cn } from "@/lib/utils"
import {
  START_TILE_STYLE,
  END_TILE_STYLE,
  TILE_STYLE,
  PATH_TILE_STYLE,
  MAX_ROWS,
  TRAVERSED_TILE_STYLE,
  MAX_COLS,
} from "@/utils/constants"
import type { TileType } from "@/utils/types"

type TileProps = {
  tile: TileType
  colIndex: number
  handleMouseDown: (row: number, col: number) => void
  handleMouseUp: (row: number, col: number) => void
  handleMouseEnter: (row: number, col: number) => void
}

export function Tile({
  tile,
  colIndex,
  handleMouseDown,
  handleMouseUp,
  handleMouseEnter,
}: TileProps) {
  let tileStyle = ""
  if (tile.isStart) {
    tileStyle = START_TILE_STYLE
  } else if (tile.isEnd) {
    tileStyle = END_TILE_STYLE
  } else if (tile.isWall) {
    tileStyle = TILE_STYLE + " bg-gray-500"
  } else if (tile.isPath) {
    tileStyle = PATH_TILE_STYLE
  } else if (tile.isTraversed && !tile.isStart && !tile.isEnd && !tile.isWall) {
    tileStyle = TRAVERSED_TILE_STYLE
  } else if (tile.col === MAX_COLS - 1) {
    tileStyle = TILE_STYLE + " border-r"
  } else {
    tileStyle = TILE_STYLE
  }

  const borderStyle =
    tile.row === MAX_ROWS - 1 ? "border-b" : tile.col === 0 ? "border-l" : ""
  const edgeStyle =
    tile.row === MAX_ROWS - 1 && tile.col === 0 ? "border-l" : ""

  return (
    <div
      key={colIndex}
      className={cn(tileStyle, borderStyle, edgeStyle)}
      id={`tile-${tile.row}-${tile.col}`}
      onMouseDown={() => handleMouseDown(tile.row, tile.col)}
      onMouseUp={() => handleMouseUp(tile.row, tile.col)}
      onMouseEnter={() => handleMouseEnter(tile.row, tile.col)}
    ></div>
  )
}
