import { PlanResponseDto } from '../../planes/dto/plan-response.dto.js';

export class SeguimientoResponseDto {
  id: number;
  idPlan: number;
  fechaMed: Date;
  peso?: number;
  estatura?: number;
  circCint?: number;
  porcGrasa?: number;
  comentarios?: string;
  plan?: PlanResponseDto;
}
