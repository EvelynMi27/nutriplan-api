import { TypeOrmModule } from "@nestjs/typeorm";
import { Tipo } from "./entities/tipo.entity.js";
import { TipoController } from "./tipo.controller.js";
import { TipoService } from "./mision.service.js";
import { Module } from "@nestjs/common";

@Module({
    imports:[TypeOrmModule.forFeature([Tipo])],
    controllers:[TipoController],
    providers:[TipoService],
})

export class TipoModule{}