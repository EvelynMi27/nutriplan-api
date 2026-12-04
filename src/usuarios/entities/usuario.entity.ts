import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { AuditoriaBase } from '../../common/entities/auditoria-base.entity';

@Entity('USUARIOS')
export class Usuario extends AuditoriaBase {
  @PrimaryGeneratedColumn({ name: 'ID' })
  id: number;

  @Column({ name: 'NOMBRE', type: 'varchar2', length: 50 })
  nombre: string;

  @Column({ name: 'APELLIDO', type: 'varchar2', length: 80 })
  apellido: string;

  @Column({ name: 'CORREO', type: 'varchar2', length: 100, unique: true })
  correo: string;

  // select: false evita que la contraseña salga en los find()
  @Column({ name: 'PASSW', type: 'varchar2', length: 255, select: false })
  passw: string;
}
