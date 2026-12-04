import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ROL')
export class Rol {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 30, unique: true })
  nombre: string;

  @Column({ name: 'DESCR', type: 'varchar2', length: 255, nullable: true })
  descr?: string;
}
