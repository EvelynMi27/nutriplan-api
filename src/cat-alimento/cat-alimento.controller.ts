import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CatAlimentoService } from './cat-alimento.service.js';
import { CreateCatAlimentoDto } from './dto/create-cat-alimento.dto.js';
import { UpdateCatAlimentoDto } from './dto/update-cat-alimento.dto.js';

@Controller('cat-alimento')
export class CatAlimentoController {
  constructor(private readonly service: CatAlimentoService) {}

  @Post()
  create(@Body() dto: CreateCatAlimentoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCatAlimentoDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}