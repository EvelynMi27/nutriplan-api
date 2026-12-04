import { Type } from 'class-transformer';
import {
  IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  apellido: string;

  @IsEmail()
  @MaxLength(100)
  correo: string;

  @IsString()
  @MinLength(8)
  @MaxLength(72) // límite de bcrypt
  passw: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}
