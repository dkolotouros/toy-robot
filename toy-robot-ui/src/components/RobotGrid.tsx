import type { RobotPosition } from '../types/robot';
import { GridCell } from './GridCell';

interface RobotGridProps {
  robotPosition: RobotPosition | null;
  onCellClick: (x: number, y: number) => void;
}

export function RobotGrid({ robotPosition, onCellClick }: RobotGridProps) {
  const gridSize = 5;
  const cells = [];

  for (let y = gridSize - 1; y >= 0; y--) {
    for (let x = 0; x < gridSize; x++) {
      const hasRobot = robotPosition?.x === x && robotPosition?.y === y;
      cells.push(
        <GridCell
          key={`${x}-${y}`}
          hasRobot={hasRobot}
          direction={hasRobot ? robotPosition?.direction : undefined}
          onClick={() => onCellClick(x, y)}
        />
      );
    }
  }

  return (
    <div className="grid grid-cols-5 gap-0 w-fit mx-auto">
      {cells}
    </div>
  );
}
