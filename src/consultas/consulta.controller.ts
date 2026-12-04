import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ConsultasService } from './consultas.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';

@Controller('consultas')
export class ConsultasController {
  constructor(private readonly service: ConsultasService) {}

  @Post()
  create(@Body() dto: CreateConsultaDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('paciente/:idPa')
  findByPaciente(@Param('idPa', ParseIntPipe) idPa: number) {
    return this.service.findByPaciente(idPa);
  }

  @Get('nutriologo/:idNu')
  findByNutriologo(@Param('idNu', ParseIntPipe) idNu: number) {
    return this.service.findByNutriologo(idNu);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateConsultaDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Query('usrMod', new ParseIntPipe({ optional: true })) usrMod?: number,
  ) {
    return this.service.remove(id, usrMod);
  }
}