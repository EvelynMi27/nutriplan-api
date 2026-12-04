import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { PlanAliService } from './plan-ali.service.js';
import { CreatePlanAliDto } from './dto/create-plan-ali.dto.js';
import { UpdatePlanAliDto } from './dto/update-plan.dto.js';

@Controller('plan-ali')
export class PlanAliController {
  constructor(private readonly service: PlanAliService) {}

  @Post()
  create(@Body() dto: CreatePlanAliDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('plan/:idPlan')
  findByPlan(@Param('idPlan', ParseIntPipe) idPlan: number) {
    return this.service.findByPlan(idPlan);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePlanAliDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}