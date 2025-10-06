import { Module } from '@nestjs/common'
import { RobotController } from './robot.controller';
import { RobotService } from './robot.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [RobotController],
  providers: [RobotService]
})
export class RobotModule {}
