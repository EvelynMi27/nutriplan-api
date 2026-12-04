import { IsString, IsNotEmpty, Length, IsOptional, MaxLength } from "class-validator";

export class CreateTipoDto{
    @IsString() @IsNotEmpty() @Length(1, 30)
    nombre:string;

    @IsString() @MaxLength(255) @IsOptional()
    descr:string;

    @IsString() @MaxLength(255) @IsOptional()
    obj_gen:string;
}