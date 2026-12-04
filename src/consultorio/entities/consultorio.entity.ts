import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';

export enum ConsultorioStatus {
  ACTIVO = 'O',
  INACTIVO = 'X',
}

// Oracle guarda en MAYÚSCULAS los nombres creados sin comillas
@Entity({ name: 'CONSULTORIO' })
export class Consultorio {
  @PrimaryGeneratedColumn({ name: 'ID', type: 'number' })
  id: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50 })
  nombre: string;

  @Column({ name: 'UBICACION', type: 'varchar2', length: 100, nullable: true })
  ubicacion: string | null;

  @Column({ name: 'TELEFONO', type: 'varchar2', length: 15, nullable: true })
  telefono: string | null;

  @Column({ name: 'HORARIO_APER', type: 'timestamp', nullable: true })
  horarioAper: Date | null;

  @Column({ name: 'HORARIO_CIE', type: 'timestamp', nullable: true })
  horarioCie: Date | null;

  @Column({ name: 'USR_CREA', type: 'number', nullable: true })
  usrCrea: number | null;

  @ManyToOne(() => Usuario, { nullable: true })
  @JoinColumn({ name: 'USR_CREA' })
  usuarioCrea?: Usuario;

  @CreateDateColumn({ name: 'FE_CREA', type: 'date' })
  feCrea: Date;

  @Column({ name: 'USR_MOD', type: 'number', nullable: true })
  usrMod: number | null;

  @ManyToOne(() => Usuario, { nullable: true })
  @JoinColumn({ name: 'USR_MOD' })
  usuarioMod?: Usuario;

  @Column({ name: 'FE_MOD', type: 'date', nullable: true })
  feMod: Date | null;

  @Column({
    name: 'STATUS',
    type: 'char',
    length: 1,
    default: ConsultorioStatus.ACTIVO,
  })
  status: ConsultorioStatus;
}
