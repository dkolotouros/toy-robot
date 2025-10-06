export enum Direction {
  NORTH = 'NORTH',
  SOUTH = 'SOUTH',
  EAST = 'EAST',
  WEST = 'WEST',
}

export interface RobotPosition {
  x: number;
  y: number;
  direction: Direction;
}
