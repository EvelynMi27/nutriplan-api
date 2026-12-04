import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class CreateUsrRolDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  idUsr: number;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  idRol: number;
}
