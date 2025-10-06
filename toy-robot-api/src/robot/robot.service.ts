import { Injectable } from '@nestjs/common';
import {Repository} from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Robot } from './entities/robot.entity';
import { PositionHistory } from './entities/position-history.entity';
import { PlaceRobotDto } from './dto/place-robot.dto';
import { RobotResponseDto } from './dto/robot-response.dto';
import { Direction } from './enums/direction.enum';

@Injectable()
export class RobotService {
  constructor(
    @InjectRepository(Robot)
    private readonly robotCurrentRepository: Repository<Robot>,
    @InjectRepository(PositionHistory)
    private readonly robotHistoryRepository: Repository<PositionHistory>,
  ) {}

  async getCurrentRobot(): Promise<Robot | null> {
    const robot = await this.robotCurrentRepository.findOne({
      where: { isActive: true },
    });

    if (!robot) {
      return null;
    }

    return robot;
  }

  async placeRobot(dto:PlaceRobotDto): Promise<RobotResponseDto> {
    const {x, y, direction} = dto;


    if (!this.isValidPosition(x, y)) {
        throw new Error(`Invalid position: (${x}, ${y})`);
      }

      let robot = await this.getCurrentRobot();

      if (robot) {
        robot.x = x;
        robot.y = y;
        robot.direction = direction;
        await this.robotCurrentRepository.save(robot);
      } else {
        robot = await this.robotCurrentRepository.save({
          x,
          y,
          direction,
          isActive: true,
        });
      }

      await this.robotHistoryRepository.save({
        robotId: robot.id,
        x,
        y,
        direction,
      });

      return { x, y, direction  };
    }

    async moveRobot(): Promise<RobotResponseDto> {
        const currentRobot = await this.getCurrentRobot();

        if (!currentRobot) {
          throw new Error('Robot not placed on the table');
        }

        const { x, y, direction } = currentRobot;
        const nextPosition = this.calculateNextPosition(x, y, direction);

        if (!this.isValidPosition(nextPosition.x, nextPosition.y)) {
           throw new Error('Cannot move: robot would fall off the table');
        }
    
         await this.robotCurrentRepository.save({
          id: currentRobot.id,
          x: nextPosition.x,
          y: nextPosition.y,
          direction,
        });
    
         await this.robotHistoryRepository.save({
          robotId: currentRobot.id,
          x: nextPosition.x,
          y: nextPosition.y,
          direction,
         });
    
        return {
          x: nextPosition.x,
          y: nextPosition.y,
          direction,
        };
      }

  async rotateLeft(): Promise<RobotResponseDto> {
    const currentRobot = await this.getCurrentRobot();

    if (!currentRobot) {
      throw new Error('Robot not placed on the table');
    }

    const newDirection = this.calculateLeftRotation(currentRobot.direction);

    currentRobot.direction = newDirection;
    await this.robotCurrentRepository.save(currentRobot);

    await this.robotHistoryRepository.save({
      robotId: currentRobot.id,
      x: currentRobot.x,
      y: currentRobot.y,
      direction: newDirection,
    });

    return {
      x: currentRobot.x,
      y: currentRobot.y,
      direction: newDirection,
    };
  }

  async rotateRight(): Promise<RobotResponseDto> {
    const currentRobot = await this.getCurrentRobot();

    if (!currentRobot) {
      throw new Error('Robot not placed on the table');
    }

    const newDirection = this.calculateRightRotation(currentRobot.direction);

    currentRobot.direction = newDirection;
    await this.robotCurrentRepository.save(currentRobot);

    await this.robotHistoryRepository.save({
      robotId: currentRobot.id,
      x: currentRobot.x,
      y: currentRobot.y,
      direction: newDirection,
    });

    return {
      x: currentRobot.x,
      y: currentRobot.y,
      direction: newDirection,
    };
  }

  async getReport(): Promise<RobotResponseDto> {
    const currentRobot = await this.getCurrentRobot();

    if (!currentRobot) {
      throw new Error('Robot not placed on the table');
    }

    return {
      x: currentRobot.x,
      y: currentRobot.y,
      direction: currentRobot.direction,
    };
  }

    private isValidPosition(x: number, y: number): boolean {
        return x >= 0 && x <= 4 && y >= 0 && y <= 4;
      }

      private calculateNextPosition(
        x: number,
        y: number,
        direction: Direction,
      ): { x: number; y: number } {
        switch (direction) {
          case Direction.NORTH:
            return { x, y: y + 1 };
          case Direction.EAST:
            return { x: x + 1, y };
          case Direction.SOUTH:
            return { x, y: y - 1 };
          case Direction.WEST:
            return { x: x - 1, y };
        }
      }

  private calculateLeftRotation(current: Direction): Direction {
    switch (current) {
      case Direction.NORTH:
        return Direction.WEST;
      case Direction.WEST:
        return Direction.SOUTH;
      case Direction.SOUTH:
        return Direction.EAST;
      case Direction.EAST:
        return Direction.NORTH;
    }
  }

  private calculateRightRotation(current: Direction): Direction {
    switch (current) {
      case Direction.NORTH:
        return Direction.EAST;
      case Direction.EAST:
        return Direction.SOUTH;
      case Direction.SOUTH:
        return Direction.WEST;
      case Direction.WEST:
        return Direction.NORTH;
    }
  }
  };

  