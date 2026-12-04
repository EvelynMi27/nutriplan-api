import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateRestriccionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  descr?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}
