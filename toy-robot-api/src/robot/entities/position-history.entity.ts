import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Direction } from '../enums/direction.enum';
import { Robot } from './robot.entity';

@Entity()
export class PositionHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  x: number;

  @Column()
  y: number;

  @Column()
  direction: Direction;

  @CreateDateColumn()
  timestamp: Date;

  @ManyToOne(() => Robot, robot => robot.positionHistory)
  @JoinColumn({ name: 'robotId' })
  robot: Robot;

  @Column()
  robotId: number;
}