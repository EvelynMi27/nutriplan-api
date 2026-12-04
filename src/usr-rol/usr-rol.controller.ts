import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { UsrRolService } from './usr-rol.service.js';
import { CreateUsrRolDto } from './dto/create-usr-rol.dto.js';
import { UpdateUsrRolDto } from './dto/update-usr-rol.dto.js';

@Controller('usr-rol')
export class UsrRolController {
  constructor(private readonly service: UsrRolService) {}

  @Post()
  create(@Body() dto: CreateUsrRolDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  // Las rutas fijas van antes de ':id'
  @Get('usuario/:idUsr')
  findByUsuario(@Param('idUsr', ParseIntPipe) idUsr: number) {
    return this.service.findByUsuario(idUsr);
  }

  @Get('rol/:idRol')
  findByRol(@Param('idRol', ParseIntPipe) idRol: number) {
    return this.service.findByRol(idRol);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateUsrRolDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
