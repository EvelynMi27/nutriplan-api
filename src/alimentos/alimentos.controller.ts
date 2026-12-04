import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { AlimentosService } from './alimentos.service.js';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { UpdateAlimentoDto } from './dto/update-alimento.dto.js';

@Controller('alimentos')
export class AlimentosController {
  constructor(private readonly service: AlimentosService) {}

  @Post()
  create(@Body() dto: CreateAlimentoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  // Las rutas fijas van antes de ':id'
  @Get('buscar')
  buscar(@Query('q', new DefaultValuePipe('')) texto: string) {
    return this.service.buscar(texto);
  }

  @Get('categoria/:idCat')
  findByCategoria(@Param('idCat', ParseIntPipe) idCat: number) {
    return this.service.findByCategoria(idCat);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAlimentoDto,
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