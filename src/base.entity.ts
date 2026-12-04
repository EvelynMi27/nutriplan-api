import { Column } from 'typeorm';

export abstract class AuditoriaBase {
  @Column({ name: 'USR_CREA', type: 'number', nullable: true, update: false })
  usrCrea?: number;

  @Column({ name: 'FE_CREA', type: 'date', default: () => 'SYSDATE', update: false })
  feCrea: Date;

  @Column({ name: 'USR_MOD', type: 'number', nullable: true })
  usrMod?: number;

  @Column({ name: 'FE_MOD', type: 'date', nullable: true })
  feMod?: Date;

  @Column({ name: 'STATUS', type: 'char', length: 1, default: 'O' })
  status: string; // 'O' = activo, 'X' = baja lógica
}