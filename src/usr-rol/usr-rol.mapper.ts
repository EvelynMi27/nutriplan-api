import { UsrRol } from './entities/usr-rol.entity.js';
import { UsrRolResponseDto } from './dto/usr-rol-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';

export function toUsrRolResponse(e: UsrRol): UsrRolResponseDto {
  return {
    id: e.id,
    idUsr: e.idUsr,
    idRol: e.idRol,
    usuario: toResumen(e.usuario),
    rol: toResumen(e.rol),
  };
}
