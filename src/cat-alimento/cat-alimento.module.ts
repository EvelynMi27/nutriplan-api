import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatAlimento } from './entities/cat-alimento.entity.js';
import { CatAlimentoController } from './cat-alimento.controller.js';
import { CatAlimentoService } from './cat-alimento.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([CatAlimento])],
  controllers: [CatAlimentoController],
  providers: [CatAlimentoService],
  exports: [CatAlimentoService, TypeOrmModule],
})
export class CatAlimentoModule {}