import SelectComponent from "./SelectComponent"
import { Button } from "./ui/button"
import { Play } from "lucide-react"
import { useTileContext } from "@/hooks/useTileContext"
import { MAZES } from "@/utils/constants"
import type { MazeType } from "@/utils/types"
import { resetGrid } from "@/utils/resetGrid"
import { usePathfinding } from "@/hooks/usePathfindingContext"
import React from "react"

export function Navbar() {

  const [isDisabled, setIsDisabled] = React.useState<boolean>(false)

  const { maze, setMaze, grid } = usePathfinding()
  const { startTile, endTile } = useTileContext()

  const handleGenerateMaze = (maze: MazeType) => {
    setMaze(maze)
    if (maze === "NONE") {
      resetGrid(grid, startTile, endTile)
      return
    }
    setIsDisabled(true)
    
  }
  return (
    <nav className="flex min-h-16 w-full border-b shadow-gray-600">
      <h1 className="p-4 text-xl font-bold text-white">
        Pathfinding Visualizer
      </h1>
      <div className="flex items-center justify-end gap-10">
        <SelectComponent
          onChange={handleGenerateMaze}
          options={MAZES}
          value={maze}
          placeholder="Maze"
        />
        <Button className="cursor-pointer" variant="outline">
          <Play />
        </Button>
      </div>
    </nav>
  )
}
