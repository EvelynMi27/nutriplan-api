import { CreateTipoDto } from "./dto/create-tipo.dto.js";
import { UpdateTipoDto } from "./dto/update-tipo.dto.js";
import { TipoService } from "./mision.service.js";
import { Controller, ParseIntPipe } from "@nestjs/common";
import {Post, Body, Get, Patch, Delete, Param} from "@nestjs/common";

@Controller('tipo-plan')
export class TipoController{
    constructor(
        private readonly service: TipoService
    ){}

    @Post()
    create(@Body() dto:CreateTipoDto){
        return this.service.create(dto);
    }

    @Get()
    findAll(){
        return this.service.findAll();
    }

    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id:number
    ){
        return this.service.findOne(id);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id:number, @Body() dto:UpdateTipoDto){
        return this.service.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id:number){
        return this.service.remove(id);
    }
}