import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';

@Entity('RESTRICCION')
export class Restriccion extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 30, unique: true })
  nombre: string;

  @Column({ name: 'DESCR', type: 'varchar2', length: 255, nullable: true })
  descr?: string;
}
