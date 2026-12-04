import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatAlimento } from './entities/cat-alimento.entity';
import { CatAlimentoService } from './cat-alimento.service';

@Module({
  imports: [TypeOrmModule.forFeature([CatAlimento])],
  providers: [CatAlimentoService],
  exports: [CatAlimentoService, TypeOrmModule],
})
export class CatAlimentoModule {}
