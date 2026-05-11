import type { MazeType } from "@/utils/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"

export type SelectComponentProps = {
  placeholder: string
  options: { value: string; name: string }[]
  value: string
  onChange: (value: MazeType) => void
}

const SelectComponent = ({
  placeholder,
  options,
  value,
  onChange,
}: SelectComponentProps) => {


  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-56 text-white cursor-pointer">
        <SelectValue placeholder={placeholder} className="text-white"/>
      </SelectTrigger>
      <SelectContent >
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default SelectComponent
