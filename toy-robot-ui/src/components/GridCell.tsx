import type { Direction } from '../types/robot';

interface GridCellProps {
  hasRobot: boolean;
  direction?: Direction;
  onClick: () => void;
}

const directionArrows: Record<Direction, string> = {
  NORTH: '▲',
  EAST: '▶',
  SOUTH: '▼',
  WEST: '◀',
};

export function GridCell({ hasRobot, direction, onClick }: GridCellProps) {
  return (
    <div
      className="w-16 h-16 border border-gray-400 flex items-center justify-center bg-gray-500 cursor-pointer hover:bg-gray-600"
      onClick={onClick}
    >
      {hasRobot && direction && (
        <span className="text-3xl text-blue-300">{directionArrows[direction]}</span>
      )}
    </div>
  );
}
