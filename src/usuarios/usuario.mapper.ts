import { Usuario } from './entities/usuario.entity.js';
import { UsuarioResponseDto } from './dto/usuario-response.dto.js';

// Nunca incluye passw ni columnas de auditoría
export function toUsuarioResponse(e: Usuario): UsuarioResponseDto {
  return {
    id: e.id,
    nombre: e.nombre,
    apellido: e.apellido,
    correo: e.correo,
  };
}
