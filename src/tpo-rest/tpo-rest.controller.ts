import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TpoRestService } from './tpo-rest.service.js';
import { CreateTpoRestDto } from './dto/create-tpo-rest.dto.js';
import { UpdateTpoRestDto } from './dto/update-tpo-rest.dto.js';

@Controller('tpo-rest')
export class TpoRestController {
  constructor(private readonly service: TpoRestService) {}

  @Post()
  create(@Body() dto: CreateTpoRestDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  // Las rutas fijas van antes de ':id'
  @Get('tipo/:idTipo')
  findByTipo(@Param('idTipo', ParseIntPipe) idTipo: number) {
    return this.service.findByTipo(idTipo);
  }

  @Get('restriccion/:idRes')
  findByRestriccion(@Param('idRes', ParseIntPipe) idRes: number) {
    return this.service.findByRestriccion(idRes);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTpoRestDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
