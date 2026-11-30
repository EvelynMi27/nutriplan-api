import { InvalidMiddlewareConfigurationException } from "@nestjs/core/errors/exceptions/invalid-middleware-configuration.exception.js";
import { IsString, IsNotEmpty, Length, IsOptional, MaxLength } from "class-validator";

export class CreateTipoDto{
    @IsString() @IsNotEmpty() @Length(1, 30)
    nombre:string;

    @IsString() @MaxLength(255) @IsOptional()
    descr:string;

    @IsString() @MaxLength(255) @IsOptional()
    obj_gen:string;
}