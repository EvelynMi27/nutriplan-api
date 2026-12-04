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
import { SeguimientoService } from './seguimiento.service.js';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto.js';
import { UpdateSeguimientoDto } from './dto/update-seguimiento.dto.js';

@Controller('seguimientos')
export class SeguimientoController {
  constructor(private readonly service: SeguimientoService) {}

  @Post()
  create(@Body() dto: CreateSeguimientoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('plan/:idPlan')
  findByPlan(@Param('idPlan', ParseIntPipe) idPlan: number) {
    return this.service.findByPlan(idPlan);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSeguimientoDto,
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