import { PartialType } from '@nestjs/mapped-types';
import { CreatePlanAliDto } from './create-plan-ali.dto.js';

export class UpdatePlanAliDto extends PartialType(CreatePlanAliDto) {}