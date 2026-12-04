import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alimento } from './entities/alimento.entity.js';
import { AlimentosService } from './alimentos.service.js';
import { AlimentosController } from './alimentos.controller.js';

@Module({
  imports: [TypeOrmModule.forFeature([Alimento])],
  controllers: [AlimentosController],
  providers: [AlimentosService],
  exports: [AlimentosService, TypeOrmModule],
})
export class AlimentosModule {}
