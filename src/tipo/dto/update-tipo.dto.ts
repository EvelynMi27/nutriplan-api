import { CreateTipoDto } from "./create-tipo.dto.js";
import { PartialType } from "@nestjs/mapped-types";

export class UpdateTipoDto extends PartialType(CreateTipoDto){}