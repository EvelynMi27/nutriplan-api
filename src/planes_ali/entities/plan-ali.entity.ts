import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Plan } from '../../planes/entities/plan.entity.js';
import { Alimento } from '../../alimentos/entities/alimento.entity.js';

export enum Comida {
  DESAYUNO = 'DESAYUNO',
  COLACION_1 = 'COLACION_1',
  COMIDA = 'COMIDA',
  COLACION_2 = 'COLACION_2',
  CENA = 'CENA',
}

@Entity('PLAN_ALI')
export class PlanAli {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_PLAN', type: 'number' })
  idPlan: number;

  @ManyToOne(() => Plan)
  @JoinColumn({ name: 'ID_PLAN' })
  plan: Plan;

  @Column({ name: 'ID_AL', type: 'number' })
  idAl: number;

  @ManyToOne(() => Alimento)
  @JoinColumn({ name: 'ID_AL' })
  alimento: Alimento;

  @Column({ name: 'COMIDA', type: 'varchar2', length: 20 })
  comida: Comida;

  @Column({ name: 'DIA_SEMANA', type: 'number', precision: 1 })
  diaSemana: number; // 1 a 7

  @Column({ name: 'CANTIDAD', type: 'number', precision: 6, scale: 2 })
  cantidad: number;

  @Column({ name: 'UNIDAD', type: 'varchar2', length: 15, nullable: true })
  unidad?: string;

  @Column({ name: 'NOTAS', type: 'varchar2', length: 150, nullable: true })
  notas?: string;
}