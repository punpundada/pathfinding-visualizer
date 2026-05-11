export type AlgorithmType = "Dijkstra" | "A*" | "BFS" | "DFS"

export type MazeType =
  | "NONE"
  | "RECURSIVE_DIVISION"
  | "BINARY_TREE"
  | "ELLER"
  | "HUNT_AND_KILL"
  | "PRIM"
  | "WILSON"

export type GridType = TileType[][]

export type TileType = {
  row: number
  col: number
  isStart: boolean
  isEnd: boolean
  isWall: boolean
  isPath: boolean
  distance: number
  parent: TileType | null
  isTraversed?: boolean
}

export type SPEED_TYPE = 2 | 1 | 0.5

export type MazeSelectType ={
  name:string,
  value:MazeType
}