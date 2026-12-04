import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity.js';
import { Rol } from '../../rol/entities/rol.entity.js';

@Entity('USR_ROL')
export class UsrRol {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_USR', type: 'number' })
  idUsr: number;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'ID_USR' })
  usuario: Usuario;

  @Column({ name: 'ID_ROL', type: 'number' })
  idRol: number;

  @ManyToOne(() => Rol)
  @JoinColumn({ name: 'ID_ROL' })
  rol: Rol;
}
