import { BadRequestException, ConflictException } from '@nestjs/common';

// Traduce errores de llaves de Oracle a respuestas HTTP claras
export function traducirErrorOracle(error: any, mensajes: { fk?: string; unique?: string }): never {
  const errorNum = error?.driverError?.errorNum ?? error?.errorNum;
  // ORA-02291: la llave foránea apunta a un registro que no existe
  if (errorNum === 2291 && mensajes.fk) throw new BadRequestException(mensajes.fk);
  // ORA-00001: se violó una restricción UNIQUE
  if (errorNum === 1 && mensajes.unique) throw new ConflictException(mensajes.unique);
  throw error;
}
