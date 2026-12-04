import { BadRequestException, ConflictException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { traducirErrorOracle } from './oracle-errors.js';

const mensajes = { fk: 'no existe', unique: 'repetido' };

describe('traducirErrorOracle', () => {
  it('ORA-02291 (llave foránea) se vuelve 400', () => {
    expect(() => traducirErrorOracle({ driverError: { errorNum: 2291 } }, mensajes)).toThrow(BadRequestException);
  });

  it('ORA-00001 (UNIQUE) se vuelve 409', () => {
    expect(() => traducirErrorOracle({ driverError: { errorNum: 1 } }, mensajes)).toThrow(ConflictException);
  });

  it('cualquier otro error se propaga tal cual', () => {
    const error = new Error('ORA-03113');
    expect(() => traducirErrorOracle(error, mensajes)).toThrow(error);
  });
});
