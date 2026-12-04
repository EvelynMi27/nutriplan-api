import { Rol } from './entities/rol.entity.js';
import { RolResponseDto } from './dto/rol-response.dto.js';

export function toRolResponse(e: Rol): RolResponseDto {
  return { id: e.id, nombre: e.nombre, descr: e.descr };
}
