import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../base.entity.js';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';

@Entity('PACIENTE')
export class Paciente extends AuditoriaBase {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_USR', type: 'number', unique: true })
  idUsr: number;

  @OneToOne(() => Usuario)
  @JoinColumn({ name: 'ID_USR' })
  usuario: Usuario;

  @Column({ name: 'FECHA_NAC', type: 'date', nullable: true, utc: true })
  fechaNac?: Date;

  @Column({ name: 'SEXO', type: 'char', length: 1, nullable: true })
  sexo?: string; // 'M' | 'F'

  @Column({ name: 'TELEFONO', type: 'varchar2', length: 15, nullable: true })
  telefono?: string;

  @Column({ name: 'PESO_INI', type: 'number', precision: 5, scale: 2, nullable: true })
  pesoIni?: number;

  @Column({ name: 'EST_INI', type: 'number', precision: 3, scale: 2, nullable: true })
  estIni?: number;

  @Column({ name: 'CIRC_CINT', type: 'number', precision: 5, scale: 2, nullable: true })
  circCint?: number;

  @Column({ name: 'PORC_GRASA', type: 'number', precision: 4, scale: 1, nullable: true })
  porcGrasa?: number;

  @Column({ name: 'ANTECED', type: 'clob', nullable: true })
  anteced?: string;
}