import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Request {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  employeeId: number;

  @Column()
  leaveType: string;

  @Column()
  startDate: string;

  @Column()
  endDate: string;

  @Column({ default: 'pending' })
  status: string;

  @Column({ nullable: true })
  reason: string;
}