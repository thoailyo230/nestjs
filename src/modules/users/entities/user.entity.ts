import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column('varchar', { name: 'email', unique: true })
  email: string;

  @Column('varchar', { name: 'fullName' })
  fullName: string;

  @Column('varchar', { name: 'password', nullable: true })
  password?: string;

  @Column('varchar', { name: 'role', nullable: true })
  role?: string;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt: Date;
}
