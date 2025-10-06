import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RobotModule } from './robot/robot.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [RobotModule, TypeOrmModule.forRoot({
    type: 'sqlite',
    database: 'robot.db',
    entities: [__dirname + '/**/*.entity{.ts,.js}'],
    synchronize: true,
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
