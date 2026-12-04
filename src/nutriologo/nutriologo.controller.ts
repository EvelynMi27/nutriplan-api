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
import { NutriologoService } from './nutriologo.service.js';
import { CreateNutriologoDto } from './dto/create-nutriologo.dto.js';
import { UpdateNutriologoDto } from './dto/update-nutriologo.dto.js';

@Controller('nutriologos')
export class NutriologoController {
  constructor(private readonly service: NutriologoService) {}

  @Post()
  create(@Body() dto: CreateNutriologoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('consultorio/:idCon')
  findByConsultorio(@Param('idCon', ParseIntPipe) idCon: number) {
    return this.service.findByConsultorio(idCon);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateNutriologoDto,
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