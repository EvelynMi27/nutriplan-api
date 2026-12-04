import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';
import { Paciente } from '../../paciente/entities/paciente.entity.js';
import { Nutriologo } from '../../nutriologo/entities/nutriologo.entity.js';

export enum TipoConsulta {
  EVALUACION_INICIAL = 'EVALUACION_INICIAL',
  SEGUIMIENTO = 'SEGUIMIENTO',
  AJUSTE = 'AJUSTE',
  CIERRE = 'CIERRE',
  RENOVACION = 'RENOVACION',
}

export enum EstadoConsulta {
  AGENDADA = 'AGENDADA',
  REALIZADA = 'REALIZADA',
  CANCELADA = 'CANCELADA',
}

@Entity('CONSULTAS')
export class Consulta extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_PA', type: 'number' })
  idPa: number;

  @ManyToOne(() => Paciente)
  @JoinColumn({ name: 'ID_PA' })
  paciente: Paciente;

  @Column({ name: 'ID_NU', type: 'number' })
  idNu: number;

  @ManyToOne(() => Nutriologo)
  @JoinColumn({ name: 'ID_NU' })
  nutriologo: Nutriologo;

  @Column({ name: 'FECHA_HORA', type: 'timestamp' }) // timestamp para conservar la hora (en Oracle la columna es DATE)
  fechaHora: Date;

  @Column({ name: 'TIPO', type: 'varchar2', length: 20 })
  tipo: TipoConsulta;

  @Column({ name: 'ESTADO', type: 'varchar2', length: 15, default: EstadoConsulta.AGENDADA })
  estado: EstadoConsulta;

  @Column({ name: 'NOTAS', type: 'clob', nullable: true })
  notas?: string;
}
