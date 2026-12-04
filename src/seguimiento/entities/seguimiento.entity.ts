import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';
import { Plan } from '../../planes/entities/plan.entity.js';

@Entity('SEGUIMIENTO')
export class Seguimiento extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_PLAN', type: 'number' })
  idPlan: number;

  @ManyToOne(() => Plan)
  @JoinColumn({ name: 'ID_PLAN' })
  plan: Plan;

  @Column({ name: 'FECHA_MED', type: 'date', utc: true })
  fechaMed: Date;

  @Column({ name: 'PESO', type: 'number', precision: 5, scale: 2, nullable: true })
  peso?: number;

  @Column({ name: 'ESTATURA', type: 'number', precision: 3, scale: 2, nullable: true })
  estatura?: number;

  @Column({ name: 'CIRC_CINT', type: 'number', precision: 5, scale: 2, nullable: true })
  circCint?: number;

  @Column({ name: 'PORC_GRASA', type: 'number', precision: 4, scale: 1, nullable: true })
  porcGrasa?: number;

  @Column({ name: 'COMENTARIOS', type: 'varchar2', length: 255, nullable: true })
  comentarios?: string;
}