import { Restriccion } from './entities/restriccion.entity.js';
import { RestriccionResponseDto } from './dto/restriccion-response.dto.js';

export function toRestriccionResponse(e: Restriccion): RestriccionResponseDto {
  return { id: e.id, nombre: e.nombre, descr: e.descr };
}
