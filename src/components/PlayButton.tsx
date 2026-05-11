import { Play, RotateCcw } from "lucide-react"
import { Button } from "./ui/button"

export type PlayButtonProps = {
  handleRunVisualizer: () => void
  isDisabled: boolean
  isGraphVisualized: boolean
}

function PlayButton({
  handleRunVisualizer,
  isDisabled,
  isGraphVisualized,
}: PlayButtonProps) {
  return (
    <Button
      className="cursor-pointer"
      variant="outline"
      onClick={handleRunVisualizer}
      disabled={isDisabled}
    >
      {isGraphVisualized ? (
        <RotateCcw className="h-5 w-5" />
      ) : (
        <Play className="h-5 w-5" />
      )}
    </Button>
  )
}

export default PlayButton
