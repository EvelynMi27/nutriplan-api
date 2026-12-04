import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';
import { Nutriologo } from '../../nutriologo/entities/nutriologo.entity.js';
import { Tipo } from '../../tipo/entities/tipo.entity.js';
import { Paciente } from '../../paciente/entities/paciente.entity.js';

export enum EstadoPlan {
  PLANEAMIENTO = 'PLANEAMIENTO',
  ASIGNADO = 'ASIGNADO',
  SEGUIMIENTO = 'SEGUIMIENTO',
  AJUSTE = 'AJUSTE',
  CERRADO = 'CERRADO',
  RENOVADO = 'RENOVADO',
}

@Entity('PLANES')
export class Plan extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_NU', type: 'number' })
  idNu: number;

  @ManyToOne(() => Nutriologo)
  @JoinColumn({ name: 'ID_NU' })
  nutriologo: Nutriologo;

  @Column({ name: 'ID_TIPO', type: 'number' })
  idTipo: number;

  @ManyToOne(() => Tipo)
  @JoinColumn({ name: 'ID_TIPO' })
  tipo: Tipo;

  @Column({ name: 'ID_PA', type: 'number' })
  idPa: number;

  @ManyToOne(() => Paciente)
  @JoinColumn({ name: 'ID_PA' })
  paciente: Paciente;

  @Column({ name: 'FECHA_INI', type: 'date', nullable: true, utc: true })
  fechaIni?: Date;

  @Column({ name: 'FECHA_FIN', type: 'date', nullable: true, utc: true })
  fechaFin?: Date;

  @Column({ name: 'OBJETIVO', type: 'varchar2', length: 255, nullable: true })
  objetivo?: string;

  @Column({ name: 'CALORIAS_DIARIAS', type: 'number', precision: 5, nullable: true })
  caloriasDiarias?: number;

  @Column({ name: 'ESTADO', type: 'varchar2', length: 20, default: EstadoPlan.PLANEAMIENTO })
  estado: EstadoPlan;

  @Column({ name: 'OBSERVACIONES', type: 'clob', nullable: true })
  observaciones?: string;
}