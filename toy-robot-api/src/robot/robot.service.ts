import { Injectable } from '@nestjs/common';
import {Repository} from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Robot } from './entities/robot.entity';
import { PositionHistory } from './entities/position-history.entity';

@Injectable()
export class RobotService {
  constructor(
    @InjectRepository(Robot)
    private readonly robotCurrentRepository: Repository<Robot>,
    @InjectRepository(PositionHistory)
    private readonly robotHistoryRepository: Repository<PositionHistory>,
  ) {}
};