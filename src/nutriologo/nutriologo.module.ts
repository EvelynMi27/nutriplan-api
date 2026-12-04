import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nutriologo } from './entities/nutriologo.entity';
import { NutriologoService } from './nutriologo.service';

@Module({
  imports: [TypeOrmModule.forFeature([Nutriologo])],
  providers: [NutriologoService],
  exports: [NutriologoService, TypeOrmModule],
})
export class NutriologoModule {}
