import { IsInt, Min, Max, IsEnum, IsOptional } from 'class-validator';
import { Direction } from '../enums/direction.enum';

export class PlaceRobotDto {
  @IsInt()
  @Min(0)
  @Max(4)
  x: number;

  @IsInt()
  @Min(0)
  @Max(4)
  y: number;

  @IsEnum(Direction)
  @IsOptional()
  direction?: Direction = Direction.NORTH;
}
