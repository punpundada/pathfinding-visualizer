import type { MazeSelectType } from "./types"

export const MAX_ROWS = 39
export const MAX_COLS = 49

export const START_TILE_CONFIG = {
  row: 1,
  col: 1,
  isStart: false,
  isEnd: false,
  isWall: false,
  isPath: false,
  distance: 0,
  parent: null,
  isTraversed: false,
}

export const END_TILE_CONFIG = {
  row: MAX_ROWS - 2,
  col: MAX_COLS - 2,
  isStart: false,
  isEnd: true,
  isWall: false,
  isPath: false,
  distance: Infinity,
  parent: null,
  isTraversed: false,
}

export const TILE_STYLE =
  "w-[7px] xs:w-[8px] md:w-[15px] lg:w-[17px] h-[7px] xs:h-[8px] md:h-[15px] lg:h-[17px] border-t border-l border-sky-200 cursor-pointer"

export const TRAVERSED_TILE_STYLE = TILE_STYLE + " bg-cyan-500 "

export const START_TILE_STYLE = TILE_STYLE + " bg-green-400 "

export const END_TILE_STYLE = TILE_STYLE + " bg-red-500 "

export const PATH_TILE_STYLE = TILE_STYLE + " bg-green-500 "

export const MAZES: MazeSelectType[] = [
  { name: "No Maze", value: "NONE" },
  { name: "Binary Tree Maze", value: "BINARY_TREE" },
  { name: "Recursive Division Maze", value: "RECURSIVE_DIVISION" },
  { name: "Eller's Maze", value: "ELLER" },
]
