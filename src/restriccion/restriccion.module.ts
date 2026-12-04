import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Restriccion } from './entities/restriccion.entity.js';
import { RestriccionController } from './restriccion.controller.js';
import { RestriccionService } from './restriccion.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Restriccion])],
  controllers: [RestriccionController],
  providers: [RestriccionService],
  exports: [RestriccionService, TypeOrmModule],
})
export class RestriccionModule {}
