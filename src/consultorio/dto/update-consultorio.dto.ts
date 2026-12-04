import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsInt, IsOptional, Min, ValidateIf } from 'class-validator';
import { ConsultorioStatus } from '../entities/consultorio.entity.js';
import { CreateConsultorioDto } from './create-consultorio.dto.js';

export class UpdateConsultorioDto extends PartialType(
  OmitType(CreateConsultorioDto, ['usrCrea'] as const),
) {
  // STATUS es NOT NULL: se puede omitir, pero no mandar null
  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ConsultorioStatus)
  status?: ConsultorioStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  usrMod?: number;
}
