import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Restriccion } from '../../restriccion/entities/restriccion.entity.js';
import { Tipo } from '../../tipo/entities/tipo.entity.js';

@Entity('TPO_REST')
export class TpoRest {
  @PrimaryGeneratedColumn('identity', { name: 'ID' })
  id: number;

  @Column({ name: 'ID_RES', type: 'number' })
  idRes: number;

  @ManyToOne(() => Restriccion)
  @JoinColumn({ name: 'ID_RES' })
  restriccion: Restriccion;

  @Column({ name: 'ID_TIPO', type: 'number' })
  idTipo: number;

  @ManyToOne(() => Tipo)
  @JoinColumn({ name: 'ID_TIPO' })
  tipo: Tipo;
}
