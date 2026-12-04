import { Tipo } from './entities/tipo.entity.js';
import { TipoResponseDto } from './dto/tipo-response.dto.js';

export function toTipoResponse(e: Tipo): TipoResponseDto {
  return { id: e.id, nombre: e.nombre, descr: e.descr, obj_gen: e.obj_gen };
}
