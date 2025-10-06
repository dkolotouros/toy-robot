import { Module } from '@nestjs/common'
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Robot } from './entities/robot.entity';
import { PositionHistory } from './entities/position-history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Robot, PositionHistory])],
  controllers: [RobotController],
  providers: [RobotService]
})
export class RobotModule {}
