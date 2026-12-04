import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seguimiento } from './entities/seguimiento.entity.js';
import { SeguimientoService } from './seguimiento.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Seguimiento])],
  providers: [SeguimientoService],
  exports: [SeguimientoService, TypeOrmModule],
})
export class SeguimientoModule {}