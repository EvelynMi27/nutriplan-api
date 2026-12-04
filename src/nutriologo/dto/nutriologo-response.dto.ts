import { ResumenDto } from '../../common/resumen.mapper.js';

export class NutriologoResponseDto {
  id: number;
  idUsr: number;
  idCon: number;
  cedula: string;
  especialidad?: string;
  telefono?: string;
  usuario?: ResumenDto;
  consultorio?: ResumenDto;
}
