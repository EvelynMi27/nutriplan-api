import { Type } from 'class-transformer';
import {
    IsDate, IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';
import { EstadoPlan } from '../entities/plan.entity.js';

export class CreatePlanDto {
    @Type(() => Number)
    @IsInt()
    idNu: number;

    @Type(() => Number)
    @IsInt()
    idTipo: number;

    @Type(() => Number)
    @IsInt()
    idPa: number;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    fechaIni?: Date;

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    fechaFin?: Date;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    objetivo?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(99999)
    caloriasDiarias?: number;

    @IsOptional()
    @IsEnum(EstadoPlan)
    estado?: EstadoPlan;

    @IsOptional()
    @IsString()
    observaciones?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    usrCrea?: number;
}