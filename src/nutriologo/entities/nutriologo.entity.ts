import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../common/entities/auditoria-base.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Consultorio } from '../../consultorio/entities/consultorio.entity';

@Entity('NUTRIOLOGO')
export class Nutriologo extends AuditoriaBase {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id: number;

  @Column({ name: 'ID_USR', type: 'number', unique: true })
  idUsr: number;

  @OneToOne(() => Usuario)
  @JoinColumn({ name: 'ID_USR' })
  usuario: Usuario;

  @Column({ name: 'ID_CON', type: 'number' })
  idCon: number;

  @ManyToOne(() => Consultorio)
  @JoinColumn({ name: 'ID_CON' })
  consultorio: Consultorio;

  @Column({ name: 'CEDULA', type: 'varchar2', length: 20, unique: true })
  cedula: string;

  @Column({ name: 'ESPECIALIDAD', type: 'varchar2', length: 60, nullable: true })
  especialidad?: string;

  @Column({ name: 'TELEFONO', type: 'varchar2', length: 15, nullable: true })
  telefono?: string;
}
