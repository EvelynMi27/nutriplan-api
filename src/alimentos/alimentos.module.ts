import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alimento } from './entities/alimento.entity';
import { AlimentosService } from './alimentos.service';

@Module({
  imports: [TypeOrmModule.forFeature([Alimento])],
  providers: [AlimentosService],
  exports: [AlimentosService, TypeOrmModule],
})
export class AlimentosModule {}
