import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCatAlimentoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nombre: string;
}
