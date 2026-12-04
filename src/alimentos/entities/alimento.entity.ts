import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';
import { CatAlimento } from '../../cat-alimento/entities/cat-alimento.entity.js';

@Entity('ALIMENTOS')
export class Alimento extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_CAT', type: 'number' })
  idCat: number;

  @ManyToOne(() => CatAlimento)
  @JoinColumn({ name: 'ID_CAT' })
  categoria: CatAlimento;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50 })
  nombre: string;

  @Column({ name: 'CALO_100G', type: 'number', precision: 6, scale: 2, nullable: true })
  calo100g?: number;

  @Column({ name: 'PROTE_100G', type: 'number', precision: 6, scale: 2, nullable: true })
  prote100g?: number;

  @Column({ name: 'CARBO_100G', type: 'number', precision: 6, scale: 2, nullable: true })
  carbo100g?: number;

  @Column({ name: 'GRASAS_100G', type: 'number', precision: 6, scale: 2, nullable: true })
  grasas100g?: number;

  @Column({ name: 'UNIDAD_BASE', type: 'varchar2', length: 10, nullable: true })
  unidadBase?: string;
}
