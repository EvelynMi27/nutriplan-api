import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class CreateTpoRestDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  idRes: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  idTipo: number;
}
