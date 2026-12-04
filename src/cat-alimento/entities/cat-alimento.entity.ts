import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('CAT_ALIMENTO')
export class CatAlimento {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50, unique: true })
  nombre: string;
}
