import { PartialType } from '@nestjs/mapped-types';
import { CreateCatAlimentoDto } from './create-cat-alimento.dto.js';

export class UpdateCatAlimentoDto extends PartialType(CreateCatAlimentoDto) {}
