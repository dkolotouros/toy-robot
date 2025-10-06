import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { Direction } from '../../../../schemas/index';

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
}