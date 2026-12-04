import { ResumenDto } from '../../common/resumen.mapper.js';
import { PacienteResponseDto } from '../../paciente/dto/paciente-response.dto.js';
import { EstadoConsulta, TipoConsulta } from '../entities/consulta.entity.js';

export class ConsultaResponseDto {
  id: number;
  idPa: number;
  idNu: number;
  fechaHora: Date;
  tipo: TipoConsulta;
  estado: EstadoConsulta;
  notas?: string;
  paciente?: PacienteResponseDto;
  nutriologo?: ResumenDto;
}
