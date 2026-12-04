import { ResumenDto } from '../../common/resumen.mapper.js';

export class UsrRolResponseDto {
  id: number;
  idUsr: number;
  idRol: number;
  usuario?: ResumenDto;
  rol?: ResumenDto;
}
