import { CatAlimento } from './entities/cat-alimento.entity.js';
import { CatAlimentoResponseDto } from './dto/cat-alimento-response.dto.js';

export function toCatAlimentoResponse(e: CatAlimento): CatAlimentoResponseDto {
  return { id: e.id, nombre: e.nombre };
}
