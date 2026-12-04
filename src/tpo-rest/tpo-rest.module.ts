import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TpoRest } from './entities/tpo-rest.entity.js';
import { TpoRestController } from './tpo-rest.controller.js';
import { TpoRestService } from './tpo-rest.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([TpoRest])],
  controllers: [TpoRestController],
  providers: [TpoRestService],
  exports: [TpoRestService, TypeOrmModule],
})
export class TpoRestModule {}
