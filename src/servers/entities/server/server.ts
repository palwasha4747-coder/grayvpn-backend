import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Server {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  country!: string;

  @Column()
  city!: string;

  @Column()
  ping!: string;

  @Column()
  flag!: string;

  @Column()
  status!: string;

  @Column()
  load!: number;
}